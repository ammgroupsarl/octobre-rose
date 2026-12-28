import 'reflect-metadata';

import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';

import helmet from 'helmet';
import express from 'express';

import type {
  Request,
  Response,
  NextFunction,
} from 'express';

import { AppModule } from './app.module';
import { WEBHOOK_PATH } from './modules/ai/whatsapp/webhook.security';
import { GeminiProvider } from './modules/ai/providers/gemini.provider';
import { AiProviderError } from './modules/ai/interfaces/ai-provider.interface';

import {
  configureSwagger,
} from './common/swagger/swagger.config';

import {
  requestContextMiddleware,
} from './common/middleware/request-context.middleware';

import {
  GlobalHttpExceptionFilter,
} from './common/filters/http-exception.filter';

import {
  sendHttpError,
} from './common/http/error-response';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule, {
    bodyParser: false,
    abortOnError: false,
    logger: ['log', 'warn'],
  });

  const config = app.get(ConfigService);

  const port = config.getOrThrow<number>('PORT');
  const host = config.getOrThrow<string>('HOST');

  const origins = config
    .getOrThrow<string>('CORS_ORIGINS')
    .split(',')
    .filter(Boolean);

  app.getHttpAdapter()
    .getInstance()
    .disable('x-powered-by');

  // Request ID must exist before CORS and parsing.
  app.use(requestContextMiddleware);

  app.use(
    helmet({
      strictTransportSecurity: false,
    }),
  );

  app.enableCors({
    origin: origins,
    credentials: false,
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    exposedHeaders: ['X-Request-Id'],
    maxAge: 600,
  });

  app.use(
    express.json({
      limit: '32kb',
      strict: true,
      verify: (req, _res, buf) => {
        if (req.url?.split('?')[0] === WEBHOOK_PATH && req.method === 'POST') {
          (req as Request & { ecoroseWhatsAppRaw?: Buffer }).ecoroseWhatsAppRaw = Buffer.from(buf);
        }
      },
    }),
  );

  // Handle errors emitted before NestJS controllers.
  app.use(
    (
      error: unknown,
      _request: Request,
      response: Response,
      _next: NextFunction,
    ): void => {
      if (response.headersSent) {
        if (!response.writableEnded) {
          response.destroy();
        }

        return;
      }

      let status = 500;

      if (
        typeof error === 'object' &&
        error !== null &&
        'type' in error
      ) {
        switch (error.type) {
          case 'entity.too.large':
            status = 413;
            break;

          case 'entity.parse.failed':
          case 'request.aborted':
          case 'request.size.invalid':
            status = 400;
            break;

          case 'encoding.unsupported':
          case 'charset.unsupported':
            status = 415;
            break;
        }
      }

      sendHttpError(response, status);
    },
  );

  app.useGlobalFilters(
    new GlobalHttpExceptionFilter(),
  );

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
      forbidUnknownValues: true,
      validationError: {
        target: false,
        value: false,
      },
    }),
  );

  app.setGlobalPrefix('api/v1');

  configureSwagger(app);

  app.enableShutdownHooks();

  await app.listen(port, host);

  // Synthetic Gemini smoke test. No patient data.
  if (
    process.env.NODE_ENV === 'production' &&
    process.env.RAILWAY_DEPLOYMENT === 'true' &&
    process.env.ECOROSE_GEMINI_SMOKE === 'true'
  ) {
    void (async () => {
      try {
        const provider = new GeminiProvider(
          process.env.GEMINI_API_KEY ?? '',
          'gemini-3.1-flash-lite',
          fetch,
          15000,
        );

        const result = await provider.generate({
          instructions: 'Reply with the single word PONG.',
          message: 'PING',
          maxOutputTokens: 64,
        });

        console.log(
          result.text.trim() === 'PONG'
            ? 'ECOROSE_GEMINI_SMOKE PASS'
            : 'ECOROSE_GEMINI_SMOKE UNEXPECTED_RESPONSE',
        );
      } catch (error) {
        console.warn(
          'ECOROSE_GEMINI_SMOKE FAIL ' +
          (error instanceof AiProviderError
            ? error.code
            : 'UNKNOWN'),
        );
      }
    })();
  }

  console.log(
    `ecorose API available at http://${host}:${port}/api/v1`,
  );
}

bootstrap().catch(() => {
  console.error('ecorose API startup failed');
  process.exit(1);
});