const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { once } = require('node:events');
const path = require('node:path');

const port = 3100;
const baseUrl = `http://127.0.0.1:${port}`;

const main = path.join(
  __dirname,
  '../dist/main.js',
);

let server;
let serverOutput = '';

function launch(extra = {}) {
  const child = spawn(
    process.execPath,
    [main],
    {
      env: {
        ...process.env,
        NODE_ENV: 'test',
        HOST: '127.0.0.1',
        PORT: String(port),
        AI_ENABLED: 'false',
        SWAGGER_ENABLED: 'true',
        CORS_ORIGINS: 'http://localhost:8080',
        RATE_LIMIT_TTL_MS: '60000',
        RATE_LIMIT_MAX: '60',
        ...extra,
      },
      stdio: ['ignore', 'pipe', 'pipe'],
      windowsHide: true,
    },
  );

  child.stdout.on('data', (data) => {
    serverOutput += data.toString();
  });

  child.stderr.on('data', (data) => {
    serverOutput += data.toString();
  });

  return child;
}

async function stopServer() {
  if (
    !server ||
    server.exitCode !== null ||
    server.signalCode !== null
  ) {
    return;
  }

  const exited = once(server, 'exit');

  server.kill();

  let timer;

  try {
    await Promise.race([
      exited,
      new Promise((_, reject) => {
        timer = setTimeout(
          () => reject(new Error('Shutdown timeout')),
          5000,
        );
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}

async function startServer(extra = {}) {
  serverOutput = '';
  server = launch(extra);

  for (let attempt = 0; attempt < 60; attempt++) {
    if (
      server.exitCode !== null ||
      server.signalCode !== null
    ) {
      throw new Error('Backend exited during startup');
    }

    try {
      const response = await fetch(
        `${baseUrl}/api/v1/health`,
        { signal: AbortSignal.timeout(1000) },
      );

      await response.text();

      if (response.ok) return;
    } catch {
      // Startup in progress.
    }

    await new Promise((resolve) =>
      setTimeout(resolve, 250),
    );
  }

  throw new Error('Server startup timeout');
}

before(async () => {
  await startServer();
});

after(async () => {
  await stopServer();
});

async function getDocument() {
  const response = await fetch(
    `${baseUrl}/api/docs-json`,
  );

  assert.equal(response.status, 200);

  return response.json();
}

test('D01 - Swagger UI is available', async () => {
  const response = await fetch(
    `${baseUrl}/api/docs`,
  );

  assert.equal(response.status, 200);

  const html = await response.text();

  assert.ok(html.includes('swagger-ui'));
});

test('D02 - OpenAPI JSON is available', async () => {
  const document = await getDocument();

  assert.ok(document.openapi.startsWith('3.'));
});

test('D03 - API identity and version are correct', async () => {
  const document = await getDocument();

  assert.equal(
    document.info.title,
    'ecorose API',
  );

  assert.equal(
    document.info.version,
    '0.1.0',
  );
});

test('D04 - Health route is documented', async () => {
  const document = await getDocument();

  assert.ok(
    document.paths['/api/v1/health'].get,
  );

  assert.ok(
    document.paths['/api/v1/health']
      .get.responses['200'],
  );
});

test('D05 - AI status route is documented', async () => {
  const document = await getDocument();

  assert.ok(
    document.paths['/api/v1/ai/status'].get,
  );
});

test('D06 - Disabled AI chat is not documented', async () => {
  const document = await getDocument();

  assert.equal(
    Object.hasOwn(
      document.paths,
      '/api/v1/ai/chat',
    ),
    false,
  );
});

test('D07 - Response schemas are documented', async () => {
  const document = await getDocument();

  const schemas = document.components.schemas;

  assert.ok(schemas.HealthResponseDto);
  assert.ok(schemas.AiStatusDto);
  assert.ok(schemas.ApiErrorDto);

  assert.ok(
    schemas.AiStatusDto.properties
      .acceptsPatientData,
  );
});

test('D08 - OpenAPI YAML is available', async () => {
  const response = await fetch(
    `${baseUrl}/api/docs-yaml`,
  );

  assert.equal(response.status, 200);

  const yaml = await response.text();

  assert.ok(yaml.includes('openapi:'));
  assert.ok(yaml.includes('ecorose API'));
});

test('D09 - Documentation is not cacheable', async () => {
  const response = await fetch(
    `${baseUrl}/api/docs-json`,
  );

  assert.equal(
    response.headers.get('cache-control'),
    'no-store',
  );

  await response.text();
});

test('D10 - Regular API CSP stays enabled', async () => {
  const response = await fetch(
    `${baseUrl}/api/v1/health`,
  );

  const csp = response.headers.get(
    'content-security-policy',
  );

  assert.ok(csp);

  const scriptPolicy = csp
    .split(';')
    .find((part) =>
      part.trim().startsWith('script-src '),
    );

  assert.ok(scriptPolicy);

  assert.equal(
    scriptPolicy.includes("'unsafe-inline'"),
    false,
  );

  await response.text();
});

test('D11 - Production cannot activate Swagger', () => {
  const {
    validateEnvironment,
  } = require(
    '../dist/config/env.validation.js',
  );

  assert.throws(
    () => validateEnvironment({
      NODE_ENV: 'production',
      SWAGGER_ENABLED: 'true',
    }),
    /Swagger is forbidden in production/,
  );
});

test('D12 - Disabled documentation returns 404', async () => {
  await stopServer();

  await startServer({
    SWAGGER_ENABLED: 'false',
  });

  for (const route of [
    '/api/docs',
    '/api/docs-json',
    '/api/docs-yaml',
  ]) {
    const response = await fetch(
      `${baseUrl}${route}`,
    );

    assert.equal(response.status, 404);

    await response.text();
  }

  const health = await fetch(
    `${baseUrl}/api/v1/health`,
  );

  assert.equal(health.status, 200);

  await health.text();
});