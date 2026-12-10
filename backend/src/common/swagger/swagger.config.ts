import type {
  INestApplication,
} from '@nestjs/common';

import { ConfigService } from '@nestjs/config';

import {
  DocumentBuilder,
  SwaggerModule,
} from '@nestjs/swagger';

import type {
  Request,
  Response,
  NextFunction,
} from 'express';

import helmet from 'helmet';

function isDocumentationPath(
  path: string,
): boolean {
  return (
    path === '/api/docs' ||
    path.startsWith('/api/docs/') ||
    path === '/api/docs-json' ||
    path === '/api/docs-yaml'
  );
}

export function configureSwagger(
  app: INestApplication,
): void {
  const config = app.get(ConfigService);

  const enabled =
    config.get<boolean>('SWAGGER_ENABLED') === true;

  const environment =
    config.get<string>('NODE_ENV');

  if (!enabled || environment === 'production') {
    return;
  }

  // CSP adjustment is limited to documentation paths.
  // The security policy of regular API routes stays intact.
  const documentationHelmet = helmet({
    strictTransportSecurity: false,

    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", 'data:'],
        connectSrc: ["'self'"],
        objectSrc: ["'none'"],
        frameAncestors: ["'none'"],
        upgradeInsecureRequests: null,
      },
    },
  });

  app.use(
    (
      request: Request,
      response: Response,
      next: NextFunction,
    ) => {
      if (!isDocumentationPath(request.path)) {
        next();
        return;
      }

      response.setHeader(
        'Cache-Control',
        'no-store',
      );

      documentationHelmet(
        request,
        response,
        next,
      );
    },
  );

  const options = new DocumentBuilder()
    .setTitle('ecorose API')
    .setDescription(
      'Cancer information, prevention and orientation. ' +
      'AI remains disabled pending medical validation.',
    )
    .setVersion('0.1.0')
    .addTag('Health', 'Backend availability')
    .addTag('AI', 'AI service availability')
    .build();

  const document = SwaggerModule.createDocument(
    app,
    options,
  );

  SwaggerModule.setup(
    'api/docs',
    app,
    document,
    {
      useGlobalPrefix: false,

      jsonDocumentUrl: 'api/docs-json',
      yamlDocumentUrl: 'api/docs-yaml',

      customSiteTitle: 'ecorose API Documentation',

      swaggerOptions: {
        persistAuthorization: false,
        validatorUrl: null,
        displayRequestDuration: true,
        docExpansion: 'list',
        supportedSubmitMethods: ['get'],
      },
    },
  );
}