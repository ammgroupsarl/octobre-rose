const test = require('node:test');
const assert = require('node:assert/strict');

const {
  AiChatService,
} = require('../dist/modules/ai/ai-chat.service');

const {
  MockProvider,
} = require('../dist/modules/ai/providers/mock.provider');

const {
  AiProviderError,
} = require('../dist/modules/ai/interfaces/ai-provider.interface');

const {
  TEST_SCENARIOS,
} = require('../dist/modules/ai/prompts/test-scenarios');

test('C01 - Service conversationnel operationnel', async () => {
  const service = new AiChatService(new MockProvider());
  const result = await service.chat('prevention');

  assert.equal(result.success, true);
  assert.equal(result.assistant, 'ecorose AI');
});

test('C02 - Fournisseur mock identifie', async () => {
  const service = new AiChatService(new MockProvider());
  const result = await service.chat('depistage');

  assert.equal(result.provider, 'mock');
  assert.equal(result.simulated, true);
});

test('C03 - Mode interne explicite', async () => {
  const service = new AiChatService(new MockProvider());
  const result = await service.chat('prevention');

  assert.equal(result.mode, 'internal-test');
});

test('C04 - Validation medicale non revendiquee', async () => {
  const service = new AiChatService(new MockProvider());
  const result = await service.chat('prevention');

  assert.equal(result.medicalValidation, false);
});

test('C05 - Aucune fausse source', async () => {
  const service = new AiChatService(new MockProvider());
  const result = await service.chat('prevention');

  assert.deepEqual(result.sources, []);
  assert.equal(result.ragEnabled, false);
});

test('C06 - Instructions systeme appliquees', async () => {
  const service = new AiChatService({
    generate: async (request) => {
      assert.match(request.instructions, /diagnostic/);
      assert.match(request.instructions, /traitement/);
      assert.equal(request.maxOutputTokens, 800);

      return new MockProvider().generate(request);
    },
  });

  await service.chat('consultation');
});

test('C07 - Seul le texte predefini est transmis', async () => {
  const service = new AiChatService({
    generate: async (request) => {
      assert.equal(
        request.message,
        TEST_SCENARIOS.depistage,
      );

      return new MockProvider().generate(request);
    },
  });

  await service.chat('depistage');
});

test('C08 - Texte libre refuse avant appel fournisseur', async () => {
  const service = new AiChatService({
    generate: async () => {
      assert.fail('Aucun appel externe attendu');
    },
  });

  await assert.rejects(
    service.chat('Texte personnel synthetique'),
    error => error.getStatus() === 400,
  );
});

test('C09 - Scenario vide refuse', async () => {
  const service = new AiChatService(new MockProvider());

  await assert.rejects(
    service.chat(''),
    error => error.getStatus() === 400,
  );
});

test('C10 - Proprietes heritees refusees', async () => {
  const service = new AiChatService(new MockProvider());

  await assert.rejects(
    service.chat('constructor'),
    error => error.getStatus() === 400,
  );
});

test('C11 - Objet arbitraire refuse', async () => {
  const service = new AiChatService(new MockProvider());

  await assert.rejects(
    service.chat({ scenario: 'prevention' }),
    error => error.getStatus() === 400,
  );
});

for (const [id, code, status] of [
  ['C12', 'TIMEOUT', 504],
  ['C13', 'RATE_LIMITED', 503],
  ['C14', 'UNAVAILABLE', 503],
  ['C15', 'AUTHENTICATION_FAILED', 503],
  ['C16', 'RESPONSE_BLOCKED', 502],
  ['C17', 'INVALID_RESPONSE', 502],
]) {
  test(`${id} - Gestion ${code}`, async () => {
    const service = new AiChatService({
      generate: async () => {
        throw new AiProviderError(code);
      },
    });

    await assert.rejects(
      service.chat('prevention'),
      error => error.getStatus() === status,
    );
  });
}

test('C18 - Erreur interne confidentielle', async () => {
  const service = new AiChatService({
    generate: async () => {
      throw new Error('SECRET_SYNTHETIQUE');
    },
  });

  await assert.rejects(
    service.chat('prevention'),
    error => {
      assert.equal(error.getStatus(), 502);
      assert.ok(!error.message.includes('SECRET_SYNTHETIQUE'));
      return true;
    },
  );
});

test('C19 - Tous les scenarios sont utilisables', async () => {
  const service = new AiChatService(new MockProvider());

  for (const id of Object.keys(TEST_SCENARIOS)) {
    const result = await service.chat(id);

    assert.equal(result.success, true);
    assert.equal(result.scenario, id);
  }
});

test('C20 - Reponse non validee clairement identifiee', async () => {
  const service = new AiChatService(new MockProvider());
  const result = await service.chat('limites');

  assert.match(result.disclaimer, /Prototype interne/);
  assert.equal(result.medicalValidation, false);
});
