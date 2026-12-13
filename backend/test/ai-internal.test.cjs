const test = require('node:test');
const assert = require('node:assert/strict');

const {
  resolveAiInternalConfig,
} = require('../dist/modules/ai/ai-internal.config');

const {
  AiInternalGuard,
} = require('../dist/modules/ai/ai-internal.guard');

const {
  AiChatDto,
} = require('../dist/modules/ai/ai-chat.dto');

const {
  validate,
} = require('class-validator');

const TOKEN = 'a'.repeat(64);

function config(overrides = {}) {
  const values = {
    NODE_ENV: 'development',
    AI_INTERNAL_ENABLED: 'true',
    AI_INTERNAL_TOKEN: TOKEN,
    AI_PROVIDER: 'mock',
    ...overrides,
  };

  return resolveAiInternalConfig(
    name => values[name],
  );
}

function context(authorization, remoteAddress = '127.0.0.1') {
  return {
    switchToHttp: () => ({
      getRequest: () => ({
        headers: { authorization },
        socket: { remoteAddress },
      }),
    }),
  };
}

test('I01 - AI interne desactivee par defaut', () => {
  const result = resolveAiInternalConfig(() => undefined);

  assert.equal(result.enabled, false);
  assert.equal(result.provider, 'mock');
});

test('I02 - Activation production interdite', () => {
  assert.throws(
    () => config({ NODE_ENV: 'production' }),
    /forbidden/,
  );
});

test('I03 - Flag invalide refuse', () => {
  assert.throws(
    () => config({ AI_INTERNAL_ENABLED: 'yes' }),
    /AI_INTERNAL_ENABLED/,
  );
});

test('I04 - Token interne obligatoire', () => {
  assert.throws(
    () => config({ AI_INTERNAL_TOKEN: '' }),
    /AI_INTERNAL_TOKEN/,
  );
});

test('I05 - Fournisseur inconnu refuse', () => {
  assert.throws(
    () => config({ AI_PROVIDER: 'unknown' }),
    /AI_PROVIDER/,
  );
});

test('I06 - Gemini exige une cle API', () => {
  assert.throws(
    () => config({ AI_PROVIDER: 'gemini' }),
    /GEMINI_API_KEY/,
  );
});

test('I07 - Modele non autorise refuse', () => {
  assert.throws(
    () => config({
      AI_PROVIDER: 'gemini',
      GEMINI_API_KEY: 'synthetic-test-key',
      ECOROSE_GEMINI_MODEL: 'unknown-model',
    }),
    /model not authorized/,
  );
});

test('I08 - Gemini configure correctement', () => {
  const result = config({
    AI_PROVIDER: 'gemini',
    GEMINI_API_KEY: 'synthetic-test-key',
  });

  assert.equal(result.provider, 'gemini');
  assert.equal(result.model, 'gemini-3.1-flash-lite');
});

test('I09 - Endpoint desactive retourne 404', () => {
  const guard = new AiInternalGuard(
    config({ AI_INTERNAL_ENABLED: 'false' }),
  );

  assert.throws(
    () => guard.canActivate(context(`Bearer ${TOKEN}`)),
    e => e.getStatus() === 404,
  );
});

test('I10 - Requete sans token refusee', () => {
  const guard = new AiInternalGuard(config());

  assert.throws(
    () => guard.canActivate(context(undefined)),
    e => e.getStatus() === 401,
  );
});

test('I11 - Token incorrect refuse', () => {
  const guard = new AiInternalGuard(config());

  assert.throws(
    () => guard.canActivate(
      context(`Bearer ${'b'.repeat(64)}`),
    ),
    e => e.getStatus() === 401,
  );
});

test('I12 - Token correct autorise', () => {
  const guard = new AiInternalGuard(config());

  assert.equal(
    guard.canActivate(context(`Bearer ${TOKEN}`)),
    true,
  );
});

test('I13 - Adresse distante refusee', () => {
  const guard = new AiInternalGuard(config());

  assert.throws(
    () => guard.canActivate(
      context(`Bearer ${TOKEN}`, '192.0.2.10'),
    ),
    e => e.getStatus() === 404,
  );
});

test('I14 - Scenario autorise valide', async () => {
  const dto = Object.assign(new AiChatDto(), {
    scenario: 'prevention',
  });

  const errors = await validate(dto);
  assert.equal(errors.length, 0);
});

test('I15 - Scenario inconnu refuse', async () => {
  const dto = Object.assign(new AiChatDto(), {
    scenario: 'unknown',
  });

  const errors = await validate(dto);
  assert.ok(errors.length > 0);
});

test('I16 - Scenario manquant refuse', async () => {
  const errors = await validate(new AiChatDto());
  assert.ok(errors.length > 0);
});

test('I17 - Texte libre supplementaire refuse', async () => {
  const dto = Object.assign(new AiChatDto(), {
    scenario: 'prevention',
    message: 'synthetic personal text',
  });

  const errors = await validate(dto, {
    whitelist: true,
    forbidNonWhitelisted: true,
  });

  assert.ok(
    errors.some(error => error.property === 'message'),
  );
});

test('I18 - Cle Gemini inutile en mode desactive', () => {
  const result = config({
    AI_INTERNAL_ENABLED: 'false',
    AI_PROVIDER: 'gemini',
    GEMINI_API_KEY: 'synthetic-test-key',
  });

  assert.equal(result.provider, 'mock');
  assert.equal(result.apiKey, '');
  assert.equal(result.token, '');
});
