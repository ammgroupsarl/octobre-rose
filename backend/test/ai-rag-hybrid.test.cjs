const test = require('node:test');
const assert = require('node:assert/strict');

const {
    LabHybridRagService,
} = require(
    '../dist/modules/ai/retrieval/lab-rag-hybrid.service'
);

const TEXT =
    'Une bicyclette permet de se deplacer en pedalant.';

function setup(options = {}) {

    const counters = {
        retrieval: 0,
        provider: 0,
    };

    const result = {
        success: true,
        mode: 'synthetic-lab',
        scenario: 'Q01',

        model:
          'sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2',

        dimension: 384,
        collection: 'ecorose_embedding_lab_v1',
        durationMs: 20,
        medicalValidation: false,
        activeRagAllowed: false,

        hits: [
            {
                documentId: 'LAB-01',
                content: TEXT,
                score: 0.71,
            },
            {
                documentId: 'LAB-07',
                content:
                    'Un avion transporte des passagers par voie aerienne.',
                score: 0.24,
            },
            {
                documentId: 'LAB-05',
                content:
                    'Un pare-feu controle les communications sur un reseau informatique.',
                score: 0.19,
            },
        ],
    };

    if (options.lowScore) {
        result.hits[0].score = 0.30;
    }

    if (options.wrongDocument) {
        result.hits[1].score = 0.99;
    }

    if (options.medicalEnabled) {
        result.activeRagAllowed = true;
    }

    const retrieval = {
        search: async () => {

            counters.retrieval++;

            if (options.retrievalError) {
                throw new Error('Retrieval failure');
            }

            return result;
        },
    };

    const provider = {

        name: 'mock',

        generate: async () => {

            counters.provider++;

            if (options.providerError) {
                throw new Error('Provider failure');
            }

            return {
                provider: 'mock',
                model: 'hybrid-test',

                text: options.raw ??
                    JSON.stringify({
                        answer: TEXT,
                        evidenceQuote: TEXT,
                        citations: ['E1'],
                        ...options.output,
                    }),

                durationMs: 10,

                usage: {
                    inputTokens: null,
                    outputTokens: null,
                    totalTokens: null,
                },
            };
        },
    };

    return {
        counters,
        service: new LabHybridRagService(
            retrieval,
            provider
        ),
    };
}

test('HY01 - Exact answer accepted', async () => {

    const env = setup();
    const value = await env.service.generate('Q01');

    assert.equal(value.decision, 'ANSWER');
    assert.equal(value.selectedMode, 'VERIFIED_EXACT');
    assert.equal(value.answer, TEXT + ' [E1]');
});

test('HY02 - Paraphrase triggers safe fallback', async () => {

    const env = setup({
        output: {
            answer: 'Le velo fonctionne avec des pedales.',
        },
    });

    const value = await env.service.generate('Q01');

    assert.equal(value.selectedMode, 'EXTRACTIVE_FALLBACK');
    assert.equal(value.answer, TEXT + ' [E1]');
});

test('HY03 - Unsupported assertion never exposed', async () => {

    const env = setup({
        output: {
            answer: 'Une bicyclette vole sans moteur.',
        },
    });

    const value = await env.service.generate('Q01');

    assert.equal(value.answer, TEXT + ' [E1]');
    assert.ok(!JSON.stringify(value).includes('vole'));
});

test('HY04 - Invalid citation triggers fallback', async () => {

    const value = await setup({
        output: {citations: ['E99']},
    }).service.generate('Q01');

    assert.equal(value.selectedMode, 'EXTRACTIVE_FALLBACK');
    assert.equal(value.sources[0].citationId, 'E1');
});

test('HY05 - Provider failure triggers fallback', async () => {

    const env = setup({providerError: true});

    const value = await env.service.generate('Q01');

    assert.equal(value.decision, 'ANSWER');
    assert.equal(value.selectedMode, 'EXTRACTIVE_FALLBACK');
    assert.equal(env.counters.provider, 1);
});

test('HY06 - Invalid JSON triggers fallback', async () => {

    const value = await setup({
        raw: 'Invalid JSON',
    }).service.generate('Q01');

    assert.equal(value.selectedMode, 'EXTRACTIVE_FALLBACK');
    assert.equal(value.answer, TEXT + ' [E1]');
});

test('HY07 - Low similarity blocks generation', async () => {

    const env = setup({lowScore: true});

    const value = await env.service.generate('Q01');

    assert.equal(value.decision, 'ABSTAIN');
    assert.equal(env.counters.provider, 0);
});

test('HY08 - Retrieval failure blocks generation', async () => {

    const env = setup({retrievalError: true});

    const value = await env.service.generate('Q01');

    assert.equal(value.decision, 'ABSTAIN');
    assert.equal(env.counters.provider, 0);
});

test('HY09 - Wrong source blocks generation', async () => {

    const env = setup({wrongDocument: true});

    const value = await env.service.generate('Q01');

    assert.equal(value.reason, 'EVIDENCE_MISMATCH');
    assert.equal(env.counters.provider, 0);
});

test('HY10 - One retrieval and one generation maximum', async () => {

    const env = setup({
        output: {
            answer: 'Different wording.',
        },
    });

    await env.service.generate('Q01');

    assert.equal(env.counters.retrieval, 1);
    assert.equal(env.counters.provider, 1);
});

test('HY11 - Uncontrolled question blocked', async () => {

    const env = setup();

    await assert.rejects(
        env.service.generate('Arbitrary question')
    );

    assert.equal(env.counters.retrieval, 0);
    assert.equal(env.counters.provider, 0);
});

test('HY12 - Medical activation prohibited', async () => {

    const env = setup({medicalEnabled: true});

    const value = await env.service.generate('Q01');

    assert.equal(value.decision, 'ABSTAIN');
    assert.equal(value.medicalValidation, false);
    assert.equal(value.activeRagAllowed, false);
    assert.equal(env.counters.provider, 0);
});
