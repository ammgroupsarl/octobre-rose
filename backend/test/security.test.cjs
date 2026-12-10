const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { once } = require('node:events');
const path = require('node:path');

const port = 3100;
const baseUrl = `http://127.0.0.1:${port}/api/v1`;

const main = path.join(__dirname, '../dist/main.js');

let server;
let serverOutput = '';

before(async () => {
  server = spawn(process.execPath, [main], {
    env: {
      ...process.env,
      NODE_ENV: 'test',
      HOST: '127.0.0.1',
      PORT: String(port),
      AI_ENABLED: 'false',
      CORS_ORIGINS: 'http://localhost:8080',
      RATE_LIMIT_TTL_MS: '60000',
      RATE_LIMIT_MAX: '60',
    },
    stdio: ['ignore', 'pipe', 'pipe'],
    windowsHide: true,
  });

  server.stdout.on('data', (data) => {
    serverOutput += data.toString();
  });

  server.stderr.on('data', (data) => {
    serverOutput += data.toString();
  });

  for (let attempt = 0; attempt < 40; attempt++) {
    if (server.exitCode !== null) {
      throw new Error(`Server exited: ${serverOutput}`);
    }

    try {
      const response = await fetch(
        `${baseUrl}/health`,
        { signal: AbortSignal.timeout(1000) },
      );

      await response.text();

      if (response.ok) return;
    } catch {
      // Startup in progress.
    }

    await new Promise((resolve) => setTimeout(resolve, 250));
  }

  throw new Error(`Startup timeout: ${serverOutput}`);
});

after(async () => {
  if (
    server &&
    server.exitCode === null &&
    server.signalCode === null
  ) {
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
});

test('S01 - X-Powered-By header is removed', async () => {
  const response = await fetch(`${baseUrl}/health`);

  assert.equal(response.headers.has('x-powered-by'), false);
  await response.text();
});

test('S02 - MIME sniffing protection is enabled', async () => {
  const response = await fetch(`${baseUrl}/health`);

  assert.equal(
    response.headers.get('x-content-type-options'),
    'nosniff',
  );

  await response.text();
});

test('S03 - Clickjacking protection is enabled', async () => {
  const response = await fetch(`${baseUrl}/health`);

  assert.ok(
    ['DENY', 'SAMEORIGIN'].includes(
      response.headers.get('x-frame-options'),
    ),
  );

  await response.text();
});

test('S04 - Content Security Policy is present', async () => {
  const response = await fetch(`${baseUrl}/health`);

  assert.ok(
    response.headers.get('content-security-policy'),
  );

  await response.text();
});

test('S05 - Authorized CORS origin is accepted', async () => {
  const response = await fetch(`${baseUrl}/health`, {
    headers: {
      Origin: 'http://localhost:8080',
    },
  });

  assert.equal(
    response.headers.get('access-control-allow-origin'),
    'http://localhost:8080',
  );

  await response.text();
});

test('S06 - Unauthorized origin receives no CORS permission', async () => {
  const response = await fetch(`${baseUrl}/health`, {
    headers: {
      Origin: 'https://unauthorized.example',
    },
  });

  assert.equal(
    response.headers.has('access-control-allow-origin'),
    false,
  );

  await response.text();
});

test('S07 - Cross-origin credentials are disabled', async () => {
  const response = await fetch(`${baseUrl}/health`, {
    headers: {
      Origin: 'http://localhost:8080',
    },
  });

  assert.notEqual(
    response.headers.get('access-control-allow-credentials'),
    'true',
  );

  await response.text();
});

test('S08 - Oversized JSON payload is rejected', async () => {
  const response = await fetch(`${baseUrl}/ai/chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message: 'x'.repeat(40000),
    }),
  });

  assert.equal(response.status, 413);
  await response.text();
});

test('S09 - AI remains disabled', async () => {
  const response = await fetch(`${baseUrl}/ai/status`);
  const data = await response.json();

  assert.equal(data.status, 'disabled');
  assert.equal(data.provider, null);
  assert.equal(data.rag, false);
  assert.equal(data.acceptsPatientData, false);
});

test('S10 - Rate limiting eventually returns HTTP 429', async () => {
  let limited = false;

  for (let index = 0; index < 70; index++) {
    const response = await fetch(`${baseUrl}/health`);

    await response.text();

    if (response.status === 429) {
      limited = true;
      break;
    }

    assert.equal(response.status, 200);
  }

  assert.equal(limited, true);
});