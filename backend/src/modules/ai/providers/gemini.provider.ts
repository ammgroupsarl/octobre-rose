import {
  AiProvider,
  AiGenerationRequest,
  AiGenerationResult,
  AiProviderError,
} from '../interfaces/ai-provider.interface';

interface GeminiPart {
  text?: string;
  thought?: boolean;
}

interface GeminiResponse {
  candidates?: Array<{
    finishReason?: string;
    content?: {
      parts?: GeminiPart[];
    };
  }>;
  modelVersion?: string;
  usageMetadata?: {
    promptTokenCount?: number;
    candidatesTokenCount?: number;
    totalTokenCount?: number;
  };
}

export class GeminiProvider implements AiProvider {
  readonly name = 'gemini';

  constructor(
    private readonly apiKey: string,
    private readonly model = 'gemini-3.1-flash-lite',
    private readonly fetcher: typeof fetch = fetch,
    private readonly timeoutMs = 30000,
  ) {
    if (!apiKey.trim()) {
      throw new AiProviderError('AUTHENTICATION_FAILED');
    }

    if (!/^[a-zA-Z0-9._-]{1,100}$/.test(model)) {
      throw new AiProviderError('INVALID_REQUEST');
    }

    if (
      !Number.isInteger(timeoutMs) ||
      timeoutMs < 1 ||
      timeoutMs > 120000
    ) {
      throw new AiProviderError('INVALID_REQUEST');
    }
  }

  async generate(
    request: AiGenerationRequest,
  ): Promise<AiGenerationResult> {
    const message = request.message.trim();
    const instructions = request.instructions.trim();

    const maxTokens = request.maxOutputTokens ?? 1024;

    if (
      !message ||
      message.length > 2000 ||
      !instructions ||
      instructions.length > 8000 ||
      !Number.isInteger(maxTokens) ||
      maxTokens < 1 ||
      maxTokens > 2048
    ) {
      throw new AiProviderError('INVALID_REQUEST');
    }

    const started = performance.now();
    const signal = AbortSignal.timeout(this.timeoutMs);

    const url =
      'https://generativelanguage.googleapis.com/v1beta/models/' +
      encodeURIComponent(this.model) +
      ':generateContent';

    let data: GeminiResponse;

    try {
      const response = await this.fetcher(url, {
        method: 'POST',
        redirect: 'error',
        signal,
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': this.apiKey,
        },
        body: JSON.stringify({
          system_instruction: {
            parts: [{ text: instructions }],
          },
          contents: [
            {
              role: 'user',
              parts: [{ text: message }],
            },
          ],
          generationConfig: {
            maxOutputTokens: maxTokens,
          },
        }),
      });

      if (!response.ok) {
        const status = response.status;

        if ([401, 403].includes(status)) {
          throw new AiProviderError(
            'AUTHENTICATION_FAILED',
            status,
          );
        }

        if (status === 429) {
          throw new AiProviderError('RATE_LIMITED', status);
        }

        if ([500, 502, 503, 504].includes(status)) {
          throw new AiProviderError('UNAVAILABLE', status);
        }

        if (status === 400) {
          throw new AiProviderError('INVALID_REQUEST', status);
        }

        throw new AiProviderError('PROVIDER_ERROR', status);
      }

      try {
        data = (await response.json()) as GeminiResponse;
      } catch {
        if (signal.aborted) {
          throw new AiProviderError('TIMEOUT');
        }

        throw new AiProviderError('INVALID_RESPONSE');
      }
    } catch (error) {
      if (error instanceof AiProviderError) {
        throw error;
      }

      if (signal.aborted) {
        throw new AiProviderError('TIMEOUT');
      }

      throw new AiProviderError('UNAVAILABLE');
    }

    if (!data || typeof data !== 'object') {
      throw new AiProviderError('INVALID_RESPONSE');
    }

    const candidate = data.candidates?.[0];

    if (!candidate || candidate.finishReason !== 'STOP') {
      throw new AiProviderError('RESPONSE_BLOCKED');
    }

    const parts = candidate.content?.parts;

    if (!Array.isArray(parts)) {
      throw new AiProviderError('INVALID_RESPONSE');
    }

    const text = parts
      .filter(
        (part) =>
          part &&
          typeof part.text === 'string' &&
          !part.thought,
      )
      .map((part) => part.text)
      .join('\n')
      .trim();

    if (!text) {
      throw new AiProviderError('INVALID_RESPONSE');
    }

    const usage = data.usageMetadata;

    function tokenCount(value: unknown): number | null {
      return typeof value === 'number' &&
        Number.isInteger(value) &&
        value >= 0
        ? value
        : null;
    }

    return {
      provider: this.name,
      model: data.modelVersion || this.model,
      text,
      durationMs: Math.round(performance.now() - started),
      usage: {
        inputTokens: tokenCount(usage?.promptTokenCount),
        outputTokens: tokenCount(usage?.candidatesTokenCount),
        totalTokens: tokenCount(usage?.totalTokenCount),
      },
    };
  }
}
