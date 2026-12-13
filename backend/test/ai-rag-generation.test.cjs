const test = require('node:test');
const assert = require('node:assert/strict');

const {
    LabRagGenerationService,
} = require(
    '../dist/modules/ai/retrieval/lab-rag-generation.service'
);

const TEXT =
    'Une bicyclette permet de se deplacer en pedalant.';

function retrievalResult() {
    return {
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
}

function setup(options = {}) {

    const calls = [];

    const provider = {
        name: 'mock',

        generate: async request => {

            calls.push(request);

            if (options.providerError) {
                throw new Error(
                    'SECRET_PROVIDER_ERROR'
                );
            }

            return {
                provider: 'mock',
                model: 'rag-test-mock',
                text: options.output ??
                    JSON.stringify({
                        answer: TEXT,
                        citations: ['E1'],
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

    const retrieval = {

        search: async () => {

            if (options.retrievalError) {
                throw new Error(
                    'SECRET_RETRIEVAL_ERROR'
                );
            }

            return options.retrieval ??
                retrievalResult();
        },
    };

    return {
        calls,

        service:
            new LabRagGenerationService(
                retrieval,
                provider
            ),
    };
}

test('GG01 - Grounded answer accepted', async () => {
    const env = setup();
    const value = await env.service.generate('Q01');

    assert.equal(value.decision, 'ANSWER');
    assert.equal(value.answer, TEXT + ' [E1]');
    assert.equal(value.generationPerformed, true);
    assert.equal(env.calls.length, 1);
});

test('GG02 - Sources resolved server-side', async () => {
    const env = setup();
    const value = await env.service.generate('Q01');

    assert.equal(value.sources.length, 1);
    assert.equal(value.sources[0].citationId, 'E1');
    assert.equal(value.sources[0].documentId, 'LAB-01');
});

test('GG03 - Controlled prompt construction', async () => {
    const env = setup();

    await env.service.generate('Q01');

    const sent = JSON.parse(env.calls[0].message);

    assert.deepEqual(sent.evidence, [{
        id: 'E1',
        text: TEXT,
    }]);

    assert.equal(
        sent.question,
        'Quel moyen de transport utilise des pedales ?'
    );
});

test('GG04 - Low similarity blocks generation', async () => {
    const data = retrievalResult();
    data.hits[0].score = 0.30;

    const env = setup({retrieval: data});
    const value = await env.service.generate('Q01');

    assert.equal(value.decision, 'ABSTAIN');
    assert.equal(env.calls.length, 0);
});

test('GG05 - Retrieval outage blocks generation', async () => {
    const env = setup({retrievalError: true});
    const value = await env.service.generate('Q01');

    assert.equal(value.decision, 'ABSTAIN');
    assert.equal(env.calls.length, 0);
});

test('GG06 - Invented citation rejected', async () => {
    const env = setup({
        output: JSON.stringify({
            answer: TEXT,
            citations: ['E99'],
        }),
    });

    const value = await env.service.generate('Q01');

    assert.equal(value.reason, 'INVALID_CITATIONS');
    assert.deepEqual(value.sources, []);
});

test('GG07 - Unsupported answer rejected', async () => {
    const env = setup({
        output: JSON.stringify({
            answer: 'Une affirmation absente de la preuve.',
            citations: ['E1'],
        }),
    });

    const value = await env.service.generate('Q01');

    assert.equal(value.reason, 'UNSUPPORTED_ANSWER');
    assert.equal(value.decision, 'ABSTAIN');
});

test('GG08 - Malformed JSON rejected', async () => {
    const env = setup({
        output: 'Invalid JSON response',
    });

    const value = await env.service.generate('Q01');

    assert.equal(value.reason, 'INVALID_GENERATION');
});

test('GG09 - Provider failure sanitized', async () => {
    const env = setup({providerError: true});

    const value = await env.service.generate('Q01');

    assert.equal(value.reason, 'GENERATOR_UNAVAILABLE');

    assert.ok(
        !JSON.stringify(value).includes(
            'SECRET_PROVIDER_ERROR'
        )
    );
});

test('GG10 - Arbitrary question blocked', async () => {
    const env = setup();

    await assert.rejects(
        env.service.generate('Uncontrolled question')
    );

    assert.equal(env.calls.length, 0);
});

test('GG11 - Wrong high-scoring evidence blocked', async () => {
    const data = retrievalResult();

    data.hits[0].score = 0.20;
    data.hits[1].score = 0.90;

    const env = setup({retrieval: data});

    const value = await env.service.generate('Q01');

    assert.equal(value.reason, 'EVIDENCE_MISMATCH');
    assert.equal(env.calls.length, 0);
});

test('GG12 - Medical activation remains prohibited', async () => {
    const env = setup();

    const value = await env.service.generate('Q01');

    assert.equal(value.medicalValidation, false);
    assert.equal(value.activeRagAllowed, false);
    assert.equal(value.mode, 'synthetic-rag-lab');
});
