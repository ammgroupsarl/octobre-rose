const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { once } = require('node:events');
const path = require('node:path');

const port = 3100;
const baseUrl = `http://127.0.0.1:${port}/api/v1`;

let server;
let serverOutput = '';

before(async () => {
  server = spawn(
    process.execPath,
    [path.join(__dirname, '../dist/main.js')],
    {
      env: {
        ...process.env,
        PORT: String(port),
      },
      stdio: ['ignore', 'pipe', 'pipe'],
      windowsHide: true,
    },
  );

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

      if (response.ok) {
        await response.text();
        return;
      }
    } catch {
      // Server startup in progress.
    }

    await new Promise((resolve) => setTimeout(resolve, 250));
  }

  throw new Error(`Server startup timeout: ${serverOutput}`);
});

after(async () => {
  if (server && server.exitCode === null) {
    const exited = once(server, 'exit');
    server.kill();

    let timer;
    try {
      await Promise.race([
        exited,
        new Promise((_, reject) => {
          timer = setTimeout(
            () => reject(new Error('Server shutdown timeout')),
            5000,
          );
        }),
      ]);
    } finally {
      clearTimeout(timer);
    }
  }
});

test('T01 - Health endpoint returns HTTP 200', async () => {
  const response = await fetch(`${baseUrl}/health`);
  assert.equal(response.status, 200);
  await response.text();
});

test('T02 - Health status is ok', async () => {
  const response = await fetch(`${baseUrl}/health`);
  const data = await response.json();
  assert.equal(data.status, 'ok');
});

test('T03 - Backend identity is correct', async () => {
  const response = await fetch(`${baseUrl}/health`);
  const data = await response.json();
  assert.equal(data.service, 'ecorose-backend');
});

test('T04 - AI status endpoint returns HTTP 200', async () => {
  const response = await fetch(`${baseUrl}/ai/status`);
  assert.equal(response.status, 200);
  await response.text();
});

test('T05 - AI is disabled by default', async () => {
  const response = await fetch(`${baseUrl}/ai/status`);
  const data = await response.json();

  assert.equal(data.status, 'disabled');
  assert.equal(data.provider, null);
  assert.equal(data.rag, false);
});

test('T06 - Patient data processing is disabled', async () => {
  const response = await fetch(`${baseUrl}/ai/status`);
  const data = await response.json();

  assert.equal(data.acceptsPatientData, false);
  assert.equal(data.medicalValidation, false);
});

test('T07 - Unknown endpoint returns HTTP 404', async () => {
  const response = await fetch(`${baseUrl}/unknown`);
  assert.equal(response.status, 404);
  await response.text();
});

test('T08 - Unversioned health endpoint is not exposed', async () => {
  const response = await fetch(
    `http://127.0.0.1:${port}/health`,
  );

  assert.equal(response.status, 404);
  await response.text();
});

test('T09 - AI chat endpoint is not enabled', async () => {
  const response = await fetch(`${baseUrl}/ai/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: 'Synthetic test' }),
  });

  assert.equal(response.status, 404);
  await response.text();
});

test('T10 - Response contains a valid timestamp', async () => {
  const response = await fetch(`${baseUrl}/health`);
  const data = await response.json();

  assert.equal(typeof data.timestamp, 'string');
  assert.equal(Number.isNaN(Date.parse(data.timestamp)), false);
});