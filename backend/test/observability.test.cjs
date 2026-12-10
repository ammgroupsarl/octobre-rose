const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { once } = require('node:events');
const path = require('node:path');

const port = 3100;
const baseUrl = `http://127.0.0.1:${port}/api/v1`;

const uuidPattern =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const sensitiveMarker =
  'SYNTHETIC_CONFIDENTIAL_MARKER_ECOROSE';

let server;
let serverOutput = '';

const env = {
  ...process.env,
  NODE_ENV: 'test',
  HOST: '127.0.0.1',
  PORT: String(port),
  AI_ENABLED: 'false',
  CORS_ORIGINS: 'http://localhost:8080',
  RATE_LIMIT_TTL_MS: '60000',
  RATE_LIMIT_MAX: '60',
};

function startServer() {
  const child = spawn(
    process.execPath,
    [path.join(__dirname, '../dist/main.js')],
    {
      env,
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

function checkError(
  data,
  response,
  statusCode,
  code,
) {
  assert.equal(response.status, statusCode);
  assert.equal(data.success, false);
  assert.equal(data.statusCode, statusCode);
  assert.equal(data.code, code);
  assert.equal(typeof data.message, 'string');
  assert.match(data.requestId, uuidPattern);

  assert.equal(
    data.requestId,
    response.headers.get('x-request-id'),
  );

  assert.equal(
    Number.isNaN(Date.parse(data.timestamp)),
    false,
  );

  assert.deepEqual(
    Object.keys(data).sort(),
    [
      'success',
      'statusCode',
      'code',
      'message',
      'requestId',
      'timestamp',
    ].sort(),
  );
}

before(async () => {
  server = startServer();

  for (let attempt = 0; attempt < 60; attempt++) {
    if (
      server.exitCode !== null ||
      server.signalCode !== null
    ) {
      throw new Error('Backend exited during startup');
    }

    try {
      const response = await fetch(
        `${baseUrl}/health`,
        {
          signal: AbortSignal.timeout(1000),
        },
      );

      await response.text();

      if (response.ok) {
        return;
      }
    } catch {
      // Startup in progress.
    }

    await new Promise((resolve) =>
      setTimeout(resolve, 250),
    );
  }

  throw new Error('Server startup timeout');
});

after(async () => {
  await stopServer();
});

test('O01 - Request ID is a valid UUID', async () => {
  const response = await fetch(`${baseUrl}/health`);

  assert.match(
    response.headers.get('x-request-id'),
    uuidPattern,
  );

  await response.text();
});

test('O02 - Request IDs are unique', async () => {
  const first = await fetch(`${baseUrl}/health`);
  const second = await fetch(`${baseUrl}/health`);

  assert.notEqual(
    first.headers.get('x-request-id'),
    second.headers.get('x-request-id'),
  );

  await first.text();
  await second.text();
});

test('O03 - Client request ID is not trusted', async () => {
  const response = await fetch(`${baseUrl}/health`, {
    headers: {
      'X-Request-Id': sensitiveMarker,
    },
  });

  const requestId =
    response.headers.get('x-request-id');

  assert.match(requestId, uuidPattern);
  assert.notEqual(requestId, sensitiveMarker);

  await response.text();
});

test('O04 - HTTP 404 uses the error contract', async () => {
  const response = await fetch(
    `${baseUrl}/unknown-${sensitiveMarker}`,
  );

  const data = await response.json();

  checkError(data, response, 404, 'NOT_FOUND');

  assert.equal(
    JSON.stringify(data).includes(sensitiveMarker),
    false,
  );
});

test('O05 - Malformed JSON returns safe HTTP 400', async () => {
  const response = await fetch(`${baseUrl}/ai/chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: `{"message":"${sensitiveMarker}`,
  });

  const data = await response.json();

  checkError(data, response, 400, 'BAD_REQUEST');

  assert.equal(
    JSON.stringify(data).includes(sensitiveMarker),
    false,
  );
});

test('O06 - Oversized JSON uses error contract', async () => {
  const response = await fetch(`${baseUrl}/ai/chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message: 'x'.repeat(40000),
    }),
  });

  const data = await response.json();

  checkError(
    data,
    response,
    413,
    'PAYLOAD_TOO_LARGE',
  );
});

test('O07 - Errors are not cacheable', async () => {
  const response = await fetch(`${baseUrl}/unknown`);

  assert.equal(
    response.headers.get('cache-control'),
    'no-store',
  );

  await response.text();
});

test('O08 - Request ID is exposed to allowed origins', async () => {
  const response = await fetch(`${baseUrl}/health`, {
    headers: {
      Origin: 'http://localhost:8080',
    },
  });

  const headers = response.headers.get(
    'access-control-expose-headers',
  );

  assert.ok(
    headers?.toLowerCase().includes('x-request-id'),
  );

  await response.text();
});

test('O09 - HTTP 429 uses the error contract', async () => {
  let limited = false;

  for (let index = 0; index < 70; index++) {
    const response = await fetch(`${baseUrl}/health`);

    if (response.status === 429) {
      const data = await response.json();

      checkError(
        data,
        response,
        429,
        'TOO_MANY_REQUESTS',
      );

      limited = true;
      break;
    }

    assert.equal(response.status, 200);
    await response.text();
  }

  assert.equal(limited, true);
});

test('O10 - Logs contain technical metadata only', async () => {
  const response = await fetch(
    `${baseUrl}/ai/status?secret=${sensitiveMarker}`,
    {
      headers: {
        Authorization: `Bearer ${sensitiveMarker}`,
        'X-Request-Id': sensitiveMarker,
      },
    },
  );

  const requestId =
    response.headers.get('x-request-id');

  assert.equal(response.status, 200);

  await response.text();

  let found;

  for (let attempt = 0; attempt < 40; attempt++) {
    const records = serverOutput
      .split(/\r?\n/)
      .map((line) => {
        try {
          return JSON.parse(line);
        } catch {
          return null;
        }
      })
      .filter(Boolean);

    found = records.find(
      (record) =>
        record.event === 'http.request.completed' &&
        record.requestId === requestId,
    );

    if (found) {
      break;
    }

    await new Promise((resolve) =>
      setTimeout(resolve, 25),
    );
  }

  assert.ok(found);

  assert.deepEqual(
    Object.keys(found).sort(),
    [
      'event',
      'requestId',
      'method',
      'statusCode',
      'durationMs',
      'timestamp',
    ].sort(),
  );

  assert.equal(found.method, 'GET');
  assert.equal(found.statusCode, 200);
  assert.ok(found.durationMs >= 0);

  assert.equal(
    serverOutput.includes(sensitiveMarker),
    false,
  );
});

test('O11 - Internal errors are sanitized', async () => {
  const {
    sendHttpError,
  } = require('../dist/common/http/error-response.js');

  const headers = {};

  const mockResponse = {
    locals: {},
    headersSent: false,

    setHeader(name, value) {
      headers[name] = value;
      return this;
    },

    status(value) {
      this.statusCode = value;
      return this;
    },

    json(value) {
      this.body = value;
      return this;
    },
  };

  sendHttpError(
    mockResponse,
    new Error(sensitiveMarker),
  );

  assert.equal(mockResponse.statusCode, 500);

  assert.equal(
    mockResponse.body.code,
    'INTERNAL_ERROR',
  );

  assert.equal(
    JSON.stringify(mockResponse.body)
      .includes(sensitiveMarker),
    false,
  );
});

test('O12 - AI is still disabled', async () => {
  const response = await fetch(`${baseUrl}/ai/status`);
  const data = await response.json();

  assert.equal(response.status, 200);
  assert.equal(data.status, 'disabled');
  assert.equal(data.provider, null);
  assert.equal(data.rag, false);
  assert.equal(data.medicalValidation, false);
  assert.equal(data.acceptsPatientData, false);
});