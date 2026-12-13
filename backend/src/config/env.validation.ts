type Environment = Record<string, unknown>;

function readInteger(
  value: unknown,
  fallback: number,
  min: number,
  max: number,
  name: string,
): number {
  const parsed = Number(value ?? fallback);

  if (
    !Number.isInteger(parsed) ||
    parsed < min ||
    parsed > max
  ) {
    throw new Error(`Invalid configuration: ${name}`);
  }

  return parsed;
}

export function validateEnvironment(
  config: Environment,
): Environment {
  const nodeEnv = String(
    config.NODE_ENV ?? 'development',
  );

  if (!['development', 'test', 'production'].includes(nodeEnv)) {
    throw new Error('Invalid configuration: NODE_ENV');
  }

  const host = String(config.HOST ?? '127.0.0.1');

  // Local-only policy until deployment approval.
  const railwayDeployment =
    nodeEnv === 'production' &&
    config.RAILWAY_DEPLOYMENT === 'true';

  if (
    host !== '127.0.0.1' &&
    !(railwayDeployment && host === '0.0.0.0')
  ) {
    throw new Error('Only loopback binding is authorized');
  }

  const port = readInteger(
    config.PORT, 3100, 1024, 65535, 'PORT',
  );

  const ttl = readInteger(
    config.RATE_LIMIT_TTL_MS,
    60000,
    1000,
    3600000,
    'RATE_LIMIT_TTL_MS',
  );

  const limit = readInteger(
    config.RATE_LIMIT_MAX,
    60,
    1,
    1000,
    'RATE_LIMIT_MAX',
  );

  const aiEnabled = String(
    config.AI_ENABLED ?? 'false',
  );

  // AI cannot be activated at this implementation stage.
  if (aiEnabled !== 'false') {
    throw new Error('AI activation is not authorized');
  }

  const corsOrigins = String(
    config.CORS_ORIGINS ??
    'http://127.0.0.1:8080,http://localhost:8080',
  )
    .split(',')
    .map((value) => value.trim())
    .filter(Boolean);

  for (const origin of corsOrigins) {
    let parsed: URL;

    try {
      parsed = new URL(origin);
    } catch {
      throw new Error('Invalid CORS origin');
    }

    if (
      !['http:', 'https:'].includes(parsed.protocol) ||
      parsed.origin !== origin ||
      parsed.username ||
      parsed.password
    ) {
      throw new Error('Invalid CORS origin');
    }

    // No external origins during local development.
    if (
      !['localhost', '127.0.0.1', '[::1]']
        .includes(parsed.hostname) &&
      !(railwayDeployment &&
        origin === 'https://ecorose.fr')
    ) {
      throw new Error('External CORS origin not authorized');
    }
  }

  const swaggerFlag = String(
    config.SWAGGER_ENABLED ?? 'false',
  );

  if (!['true', 'false'].includes(swaggerFlag)) {
    throw new Error('Invalid configuration: SWAGGER_ENABLED');
  }

  if (
    nodeEnv === 'production' &&
    swaggerFlag === 'true'
  ) {
    throw new Error('Swagger is forbidden in production');
  }

  return {
    ...config,
    NODE_ENV: nodeEnv,
    HOST: host,
    PORT: port,
    RATE_LIMIT_TTL_MS: ttl,
    RATE_LIMIT_MAX: limit,
    CORS_ORIGINS: [...new Set(corsOrigins)].join(','),
    AI_ENABLED: false,
    SWAGGER_ENABLED: swaggerFlag === 'true',
  };
}