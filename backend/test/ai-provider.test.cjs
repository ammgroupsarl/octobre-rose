const test = require('node:test');
const assert = require('node:assert/strict');

const {
  GeminiProvider,
} = require('../dist/modules/ai/providers/gemini.provider');

const {
  MockProvider,
} = require('../dist/modules/ai/providers/mock.provider');

const {
  AiProviderError,
} = require('../dist/modules/ai/interfaces/ai-provider.interface');

const {
  ECOROSE_SYSTEM_PROMPT,
} = require('../dist/modules/ai/prompts/ecorose.prompt');

const request = {
  instructions: 'Instructions de test.',
  message: 'Question synthetique.',
};

function successResponse() {
  return Response.json({
    modelVersion: 'gemini-test',
    candidates: [{
      finishReason: 'STOP',
      content: {
        parts: [
          { text: 'Internal thought', thought: true },
          { text: 'Reponse synthetique.' },
        ],
      },
    }],
    usageMetadata: {
      promptTokenCount: 10,
      candidatesTokenCount: 5,
      totalTokenCount: 15,
    },
  });
}

test('P01 - Mock identifie comme simulation', async () => {
  const provider = new MockProvider();
  const result = await provider.generate(request);

  assert.equal(result.provider, 'mock');
  assert.match(result.text, /SIMULEE/);
  assert.equal(result.usage.totalTokens, null);
});

test('P02 - Generation Gemini et extraction', async () => {
  const provider = new GeminiProvider(
    'synthetic-test-key',
    'gemini-test',
    async () => successResponse(),
  );

  const result = await provider.generate(request);

  assert.equal(result.text, 'Reponse synthetique.');
  assert.equal(result.provider, 'gemini');
  assert.equal(result.usage.totalTokens, 15);
});

test('P03 - Construction de requete securisee', async () => {
  const provider = new GeminiProvider(
    'synthetic-test-key',
    'gemini-test',
    async (url, options) => {
      assert.equal(
        url,
        'https://generativelanguage.googleapis.com/v1beta/models/gemini-test:generateContent',
      );

      assert.equal(options.redirect, 'error');
      assert.equal(
        options.headers['x-goog-api-key'],
        'synthetic-test-key',
      );

      assert.ok(!url.includes('synthetic-test-key'));

      const body = JSON.parse(options.body);

      assert.equal(
        body.system_instruction.parts[0].text,
        request.instructions,
      );

      assert.equal(
        body.contents[0].parts[0].text,
        request.message,
      );

      return successResponse();
    },
  );

  await provider.generate(request);
});

test('P04 - Message vide refuse', async () => {
  const provider = new GeminiProvider(
    'synthetic-test-key',
    'gemini-test',
    async () => {
      assert.fail('Aucun appel attendu');
    },
  );

  await assert.rejects(
    provider.generate({ ...request, message: '' }),
    { code: 'INVALID_REQUEST' },
  );
});

test('P05 - Longueur maximale appliquee', async () => {
  const provider = new GeminiProvider(
    'synthetic-test-key',
    'gemini-test',
    async () => {
      assert.fail('Aucun appel attendu');
    },
  );

  await assert.rejects(
    provider.generate({
      ...request,
      message: 'A'.repeat(2001),
    }),
    { code: 'INVALID_REQUEST' },
  );
});

test('P06 - Cle vide refusee', () => {
  assert.throws(
    () => new GeminiProvider(''),
    { code: 'AUTHENTICATION_FAILED' },
  );
});

for (const [id, status, expected] of [
  ['P07', 400, 'INVALID_REQUEST'],
  ['P08', 401, 'AUTHENTICATION_FAILED'],
  ['P09', 403, 'AUTHENTICATION_FAILED'],
  ['P10', 429, 'RATE_LIMITED'],
  ['P11', 503, 'UNAVAILABLE'],
]) {
  test(`${id} - Gestion HTTP ${status}`, async () => {
    const provider = new GeminiProvider(
      'synthetic-test-key',
      'gemini-test',
      async () => new Response('secret raw error', {
        status,
      }),
    );

    await assert.rejects(
      provider.generate(request),
      (error) => {
        assert.ok(error instanceof AiProviderError);
        assert.equal(error.code, expected);
        assert.equal(error.httpStatus, status);
        assert.ok(!error.message.includes('secret'));
        return true;
      },
    );
  });
}

test('P12 - Reponse bloquee refusee', async () => {
  const provider = new GeminiProvider(
    'synthetic-test-key',
    'gemini-test',
    async () => Response.json({
      candidates: [{ finishReason: 'SAFETY' }],
    }),
  );

  await assert.rejects(
    provider.generate(request),
    { code: 'RESPONSE_BLOCKED' },
  );
});

test('P13 - Reponse vide refusee', async () => {
  const provider = new GeminiProvider(
    'synthetic-test-key',
    'gemini-test',
    async () => Response.json({
      candidates: [{
        finishReason: 'STOP',
        content: { parts: [{ text: '' }] },
      }],
    }),
  );

  await assert.rejects(
    provider.generate(request),
    { code: 'INVALID_RESPONSE' },
  );
});

test('P14 - JSON invalide refuse', async () => {
  const provider = new GeminiProvider(
    'synthetic-test-key',
    'gemini-test',
    async () => new Response('invalid-json'),
  );

  await assert.rejects(
    provider.generate(request),
    { code: 'INVALID_RESPONSE' },
  );
});

test('P15 - Erreur reseau normalisee', async () => {
  const provider = new GeminiProvider(
    'synthetic-test-key',
    'gemini-test',
    async () => {
      throw new Error('private transport details');
    },
  );

  await assert.rejects(
    provider.generate(request),
    { code: 'UNAVAILABLE' },
  );
});

test('P16 - Timeout applique', async () => {
  const provider = new GeminiProvider(
    'synthetic-test-key',
    'gemini-test',
    async (_url, options) => {
      await new Promise((resolve) => {
        setTimeout(resolve, 30);
      });

      if (options.signal.aborted) {
        throw new Error('aborted');
      }

      return successResponse();
    },
    10,
  );

  await assert.rejects(
    provider.generate(request),
    { code: 'TIMEOUT' },
  );
});

test('P17 - Regles medicales presentes', () => {
  assert.match(ECOROSE_SYSTEM_PROMPT, /diagnostic/);
  assert.match(ECOROSE_SYSTEM_PROMPT, /traitement/);
  assert.match(ECOROSE_SYSTEM_PROMPT, /reference medicale/);
});

test('P18 - Modele invalide refuse', () => {
  assert.throws(
    () => new GeminiProvider(
      'synthetic-test-key',
      '../invalid',
    ),
    { code: 'INVALID_REQUEST' },
  );
});

test('P19 - Limite de tokens appliquee', async () => {
  const provider = new GeminiProvider(
    'synthetic-test-key',
    'gemini-test',
    async () => {
      assert.fail('Aucun appel attendu');
    },
  );

  await assert.rejects(
    provider.generate({
      ...request,
      maxOutputTokens: 100000,
    }),
    { code: 'INVALID_REQUEST' },
  );
});

test('P20 - Absence de donnees usage non inventees', async () => {
  const provider = new GeminiProvider(
    'synthetic-test-key',
    'gemini-test',
    async () => Response.json({
      candidates: [{
        finishReason: 'STOP',
        content: { parts: [{ text: 'Test' }] },
      }],
    }),
  );

  const result = await provider.generate(request);

  assert.equal(result.usage.inputTokens, null);
  assert.equal(result.usage.outputTokens, null);
  assert.equal(result.usage.totalTokens, null);
});
