import {
  AiProvider,
  AiGenerationRequest,
  AiGenerationResult,
} from '../interfaces/ai-provider.interface';

export class MockProvider implements AiProvider {
  readonly name = 'mock';

  async generate(
    _request: AiGenerationRequest,
  ): Promise<AiGenerationResult> {
    return {
      provider: this.name,
      model: 'ecorose-mock-v1',
      text:
        'REPONSE SIMULEE - TEST TECHNIQUE UNIQUEMENT.',
      durationMs: 0,
      usage: {
        inputTokens: null,
        outputTokens: null,
        totalTokens: null,
      },
    };
  }
}
