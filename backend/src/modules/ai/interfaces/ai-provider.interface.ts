export interface AiGenerationRequest {
  readonly instructions: string;
  readonly message: string;
  readonly maxOutputTokens?: number;
}

export interface AiTokenUsage {
  readonly inputTokens: number | null;
  readonly outputTokens: number | null;
  readonly totalTokens: number | null;
}

export interface AiGenerationResult {
  readonly provider: string;
  readonly model: string;
  readonly text: string;
  readonly durationMs: number;
  readonly usage: AiTokenUsage;
}

export interface AiProvider {
  readonly name: string;

  generate(
    request: AiGenerationRequest,
  ): Promise<AiGenerationResult>;
}

export type AiProviderErrorCode =
  | 'INVALID_REQUEST'
  | 'AUTHENTICATION_FAILED'
  | 'RATE_LIMITED'
  | 'UNAVAILABLE'
  | 'TIMEOUT'
  | 'RESPONSE_BLOCKED'
  | 'INVALID_RESPONSE'
  | 'PROVIDER_ERROR';

export class AiProviderError extends Error {
  constructor(
    public readonly code: AiProviderErrorCode,
    public readonly httpStatus: number | null = null,
  ) {
    super(code);
    this.name = 'AiProviderError';
  }
}
