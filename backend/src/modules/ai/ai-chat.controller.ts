import { BadRequestException } from '@nestjs/common';

import {
  resolveContext,
} from './intelligence/context-resolver';

import {
  validateContext,
} from './intelligence/conversation-context';

import {
  Body,
  Controller,
  Header,
  HttpCode,
  Post,
  UseGuards,
} from '@nestjs/common';

import { ApiExcludeController } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';

import { AiChatService } from './ai-chat.service';
import { AiChatDto, AiQuestionDto } from './ai-chat.dto';
import { AiInternalGuard } from './ai-internal.guard';

@ApiExcludeController()
@Controller('ai')
@UseGuards(AiInternalGuard)
export class AiChatController {
  constructor(
    private readonly service: AiChatService,
  ) {}

  @Post('chat')
  @HttpCode(200)
  @Header('Cache-Control', 'no-store')
  @Throttle({
    default: {
      limit: 6,
      ttl: 60000,
    },
  })
  async chat(@Body() body: AiChatDto) {
    return this.service.chat(body.scenario);
  }

  @Post('ask')
  @HttpCode(200)
  @Header('Cache-Control', 'no-store')
  @Throttle({
    default: {
      limit: 6,
      ttl: 60000,
    },
  })
  async ask(@Body() body: AiQuestionDto) {
    const suppliedContext = body.context;

    if (
      suppliedContext !== undefined &&
      suppliedContext !== null &&
      !validateContext(suppliedContext)
    ) {
      throw new BadRequestException('Invalid context');
    }

    const resolution = resolveContext(
      body.question,
      suppliedContext,
    );

    const route = resolution.route;

    const contextMetadata = {
      context: resolution.context,
      contextUsed: resolution.contextUsed,
      topicChanged: resolution.topicChanged,
    };

    if (route.action === 'LOCAL_REPLY') {
      return {
        success: true,
        mode: 'internal-test',
        assistant: 'ecorose AI',
        provider: 'local',
        model: 'ecorose-rules-v1',
        simulated: false,
        intent: route.intent,
        action: route.action,
        answer: route.answer,
        durationMs: 0,
        usage: {
          inputTokens: null,
          outputTokens: null,
          totalTokens: null,
        },
        externalCallAllowed: false,
        ...contextMetadata,
        sources: [],
        ragEnabled: false,
        medicalValidation: false,
        disclaimer:
          'Prototype interne non valide medicalement.',
      };
    }

    // Le texte original n'est jamais transmis.
    // Seul un identifiant de scenario fixe est utilise.

    const result = await this.service.chat(
      route.scenario,
    );

    return {
      ...result,
      intent: route.intent,
      action: route.action,
      externalCallAllowed: true,
      ...contextMetadata,
    };
  }
}
