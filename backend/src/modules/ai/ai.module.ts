import { WhatsAppWebhookController } from './whatsapp/whatsapp-webhook.controller';
import { ReviewedPublicController } from './retrieval/reviewed-public.controller';
import { PublicDocumentaryController } from './retrieval/public-documentary.controller';
import { DraftConversationService } from './retrieval/draft-conversation.service';
import { DraftDocumentaryService } from './retrieval/draft-documentary.service';
import { AiOrientationController } from './ai-orientation.controller';
import { LabRetrievalController } from './retrieval/lab-retrieval.controller';
import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import { AiController } from './ai.controller';
import { AiChatController } from './ai-chat.controller';
import { AiChatService } from './ai-chat.service';
import { AiInternalGuard } from './ai-internal.guard';

import {
  AI_INTERNAL_CONFIG,
  AiInternalConfig,
  resolveAiInternalConfig,
} from './ai-internal.config';

import { AI_PROVIDER } from './ai-provider.token';

import { GeminiProvider } from './providers/gemini.provider';
import { MockProvider } from './providers/mock.provider';

@Module({
  controllers: [LabRetrievalController, 
    AiController,
    AiOrientationController,
    AiChatController,
    PublicDocumentaryController,
    ReviewedPublicController,
    WhatsAppWebhookController,
  ],
  providers: [
    {
      provide: AI_INTERNAL_CONFIG,
      inject: [ConfigService],
      useFactory: (config: ConfigService) =>
        resolveAiInternalConfig(
          (name) => config.get(name),
        ),
    },
    {
      provide: AI_PROVIDER,
      inject: [AI_INTERNAL_CONFIG],
      useFactory: (config: AiInternalConfig) => {
        if (
          config.enabled &&
          config.provider === 'gemini'
        ) {
          return new GeminiProvider(
            config.apiKey,
            config.model,
          );
        }

        return new MockProvider();
      },
    },
    AiInternalGuard,
    AiChatService,
    DraftDocumentaryService,
    {
      provide: DraftConversationService,
      inject: [DraftDocumentaryService],
      useFactory: (documentary: DraftDocumentaryService) =>
        new DraftConversationService(documentary),
    },
  ],
})
export class AiModule {}
