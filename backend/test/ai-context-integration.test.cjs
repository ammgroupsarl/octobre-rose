const test = require('node:test');
const assert = require('node:assert/strict');

const {
    AiChatController,
} = require('../dist/modules/ai/ai-chat.controller');

const {
    AiChatService,
} = require('../dist/modules/ai/ai-chat.service');

const {
    MockProvider,
} = require('../dist/modules/ai/providers/mock.provider');

const {
    AiQuestionDto,
} = require('../dist/modules/ai/ai-chat.dto');

const {
    TEST_SCENARIOS,
} = require('../dist/modules/ai/prompts/test-scenarios');

const { validate } = require('class-validator');

const breast = {
    topic: 'BREAST',
    intent: 'SCREENING',
};

function fixture() {
    const calls = [];

    const provider = {
        name: 'mock',

        async generate(request) {
            calls.push(request);

            return new MockProvider().generate(request);
        },
    };

    return {
        controller: new AiChatController(
            new AiChatService(provider),
        ),

        calls,
    };
}

test('MC01 - Premier contexte retourne', async () => {
    const { controller, calls } = fixture();

    const result = await controller.ask({
        question: 'Depistage du cancer du sein',
    });

    assert.deepEqual(result.context, breast);
    assert.equal(result.contextUsed, false);
    assert.equal(calls.length, 0);
});

test('MC02 - Question de suivi contextualisee', async () => {
    const { controller, calls } = fixture();

    const result = await controller.ask({
        question: 'Et a quel age ?',
        context: breast,
    });

    assert.equal(result.contextUsed, true);
    assert.equal(result.context.topic, 'BREAST');
    assert.match(result.answer, /sein/);
    assert.equal(calls.length, 0);
});

test('MC03 - Changement de sujet', async () => {
    const { controller } = fixture();

    const result = await controller.ask({
        question: 'Et pour la prostate ?',
        context: breast,
    });

    assert.equal(result.context.topic, 'PROSTATE');
    assert.equal(result.topicChanged, true);
});

test('MC04 - Changement intention', async () => {
    const { controller } = fixture();

    const result = await controller.ask({
        question: 'Et les symptomes ?',
        context: breast,
    });

    assert.equal(result.context.topic, 'BREAST');
    assert.equal(result.context.intent, 'SYMPTOMS');
});

test('MC05 - Urgence efface le contexte', async () => {
    const { controller, calls } = fixture();

    const result = await controller.ask({
        question: "Je n'arrive plus a respirer",
        context: breast,
    });

    assert.equal(result.intent, 'EMERGENCY');
    assert.equal(result.context, null);
    assert.equal(result.contextUsed, false);
    assert.equal(calls.length, 0);
});

test('MC06 - Donnee sensible reste locale', async () => {
    const { controller, calls } = fixture();

    const result = await controller.ask({
        question: 'Depistage test@example.com',
        context: breast,
    });

    assert.equal(result.intent, 'SENSITIVE_DATA');
    assert.equal(result.context, null);
    assert.equal(calls.length, 0);
});

test('MC07 - Diagnostic individuel prioritaire', async () => {
    const { controller, calls } = fixture();

    const result = await controller.ask({
        question: "Est-ce que j'ai un cancer ?",
        context: breast,
    });

    assert.equal(result.intent, 'DIAGNOSIS');
    assert.equal(result.context, null);
    assert.equal(calls.length, 0);
});

test('MC08 - Contexte inconnu refuse', async () => {
    const { controller, calls } = fixture();

    await assert.rejects(
        controller.ask({
            question: 'Bonjour',
            context: {
                topic: 'UNKNOWN',
                intent: 'SCREENING',
            },
        }),
        error => error.getStatus() === 400,
    );

    assert.equal(calls.length, 0);
});

test('MC09 - Texte ajoute au contexte refuse', async () => {
    const { controller, calls } = fixture();

    await assert.rejects(
        controller.ask({
            question: 'Bonjour',
            context: {
                ...breast,
                message: 'SYNTHETIQUE_CONFIDENTIEL',
            },
        }),
        error => error.getStatus() === 400,
    );

    assert.equal(calls.length, 0);
});

test('MC10 - Scenario fixe uniquement chez fournisseur', async () => {
    const { controller, calls } = fixture();

    const result = await controller.ask({
        question: 'Comment prevenir les cancers ?',
        context: null,
    });

    assert.equal(result.provider, 'mock');
    assert.equal(result.context.topic, 'GENERAL');

    assert.equal(calls.length, 1);

    assert.equal(
        calls[0].message,
        TEST_SCENARIOS.prevention,
    );

    assert.equal('context' in calls[0], false);
    assert.equal('history' in calls[0], false);
});

test('MC11 - Nouvelle conversation sans contexte', async () => {
    const { controller, calls } = fixture();

    const result = await controller.ask({
        question: 'Et a quel age ?',
        context: null,
    });

    assert.equal(result.context, null);
    assert.equal(result.contextUsed, false);
    assert.equal(calls.length, 0);
});

test('MC12 - Isolation des conversations', async () => {
    const { controller } = fixture();

    const a = await controller.ask({
        question: 'Depistage du cancer du sein',
    });

    const b = await controller.ask({
        question: 'Depistage du cancer de la prostate',
    });

    const next = await controller.ask({
        question: 'Et a quel age ?',
        context: a.context,
    });

    assert.equal(a.context.topic, 'BREAST');
    assert.equal(b.context.topic, 'PROSTATE');
    assert.equal(next.context.topic, 'BREAST');
});

test('MC13 - DTO accepte contexte optionnel', async () => {
    const dto = Object.assign(new AiQuestionDto(), {
        question: 'Bonjour',
        context: breast,
    });

    assert.equal(
        (await validate(dto, {
            whitelist: true,
            forbidNonWhitelisted: true,
        })).length,
        0,
    );
});

test('MC14 - DTO refuse contexte texte', async () => {
    const dto = Object.assign(new AiQuestionDto(), {
        question: 'Bonjour',
        context: 'synthetic invalid context',
    });

    assert.ok((await validate(dto)).length > 0);
});

test('MC15 - Historique brut interdit dans DTO', async () => {
    const dto = Object.assign(new AiQuestionDto(), {
        question: 'Bonjour',
        context: breast,
        history: ['synthetic message'],
    });

    const errors = await validate(dto, {
        whitelist: true,
        forbidNonWhitelisted: true,
    });

    assert.ok(
        errors.some(error => error.property === 'history'),
    );
});

test('MC16 - Validation medicale non revendiquee', async () => {
    const { controller } = fixture();

    const result = await controller.ask({
        question: 'Et a quel age ?',
        context: breast,
    });

    assert.equal(result.medicalValidation, false);
    assert.equal(result.ragEnabled, false);
    assert.deepEqual(result.sources, []);
});
