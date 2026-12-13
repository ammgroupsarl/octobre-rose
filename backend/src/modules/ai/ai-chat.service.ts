import {
  Inject,
  Injectable,
  BadRequestException,
  ServiceUnavailableException,
  GatewayTimeoutException,
  BadGatewayException,
} from '@nestjs/common';

import {
  AiProvider,
  AiProviderError,
} from './interfaces/ai-provider.interface';

import { AI_PROVIDER } from './ai-provider.token';

import {
  ECOROSE_SYSTEM_PROMPT,
} from './prompts/ecorose.prompt';

import {
  TEST_SCENARIOS,
  isTestScenario,
} from './prompts/test-scenarios';

@Injectable()
export class AiChatService {
  constructor(
    @Inject(AI_PROVIDER)
    private readonly provider: AiProvider,
  ) {}

  async chat(scenario: unknown) {
    if (!isTestScenario(scenario)) {
      throw new BadRequestException(
        'Invalid test scenario',
      );
    }

    try {
      const result = await this.provider.generate({
        instructions: ECOROSE_SYSTEM_PROMPT,
        message: TEST_SCENARIOS[scenario],
        maxOutputTokens: 800,
      });

      return {
        success: true,
        mode: 'internal-test',
        scenario,
        assistant: 'ecorose AI',
        provider: result.provider,
        model: result.model,
        simulated: result.provider === 'mock',
        answer: result.text,
        durationMs: result.durationMs,
        usage: result.usage,

        sources: [],
        ragEnabled: false,
        medicalValidation: false,

        disclaimer:
          'Prototype interne non valide medicalement.',
      };
    } catch (error) {
      if (error instanceof AiProviderError) {
        switch (error.code) {
          case 'TIMEOUT':
            throw new GatewayTimeoutException();

          case 'RATE_LIMITED':
          case 'UNAVAILABLE':
          case 'AUTHENTICATION_FAILED':
            throw new ServiceUnavailableException();

          default:
            throw new BadGatewayException();
        }
      }

      throw new BadGatewayException();
    }
  }
}
