const test = require('node:test');
const assert = require('node:assert/strict');

const {
    LabNaturalRagService,
} = require(
    '../dist/modules/ai/retrieval/lab-rag-natural.service'
);

const TEXT =
    'Une bicyclette permet de se deplacer en pedalant.';

function setup(options = {}) {

    const calls = [];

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
                score: options.lowScore ? 0.30 : 0.71,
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

    if (options.wrongDocument) {
        result.hits[1].score = 0.99;
    }

    const retrieval = {
        search: async () => {
            if (options.retrievalError) {
                throw new Error('Retrieval failure');
            }

            return result;
        },
    };

    const provider = {
        name: 'mock',

        generate: async request => {

            calls.push(request);

            if (options.providerError) {
                throw new Error('Provider failure');
            }

            return {
                provider: 'mock',
                model: 'natural-test',

                text: options.raw ??
                    JSON.stringify({
                        answer:
                            'Le velo est un moyen de transport a pedales.',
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
        calls,
        service:
            new LabNaturalRagService(
                retrieval,
                provider
            ),
    };
}

test('GN01 - Natural answer produced for review', async () => {

    const env = setup();
    const value = await env.service.generate('Q01');

    assert.equal(
        value.decision,
        'REVIEW_REQUIRED'
    );

    assert.equal(
        value.answer,
        'Le velo est un moyen de transport a pedales. [E1]'
    );
});

test('GN02 - Original evidence preserved', async () => {

    const value =
        await setup().service.generate('Q01');

    assert.equal(
        value.sources[0].originalQuote,
        TEXT
    );

    assert.equal(
        value.sources[0].documentId,
        'LAB-01'
    );
});

test('GN03 - Citation integrity checked', async () => {

    const value =
        await setup().service.generate('Q01');

    assert.equal(
        value.citationIntegrityVerified,
        true
    );
});

test('GN04 - Invented citation rejected', async () => {

    const value = await setup({
        output: {citations: ['E99']},
    }).service.generate('Q01');

    assert.equal(value.reason, 'INVALID_CITATIONS');
    assert.deepEqual(value.sources, []);
});

test('GN05 - Altered original quotation rejected', async () => {

    const value = await setup({
        output: {
            evidenceQuote: 'Invented quotation',
        },
    }).service.generate('Q01');

    assert.equal(
        value.reason,
        'INVALID_EVIDENCE_QUOTE'
    );
});

test('GN06 - Insufficient evidence blocks provider', async () => {

    const env = setup({lowScore: true});

    const value = await env.service.generate('Q01');

    assert.equal(value.decision, 'ABSTAIN');
    assert.equal(env.calls.length, 0);
});

test('GN07 - Retrieval outage blocks provider', async () => {

    const env = setup({retrievalError: true});

    const value = await env.service.generate('Q01');

    assert.equal(value.decision, 'ABSTAIN');
    assert.equal(env.calls.length, 0);
});

test('GN08 - Invalid JSON rejected', async () => {

    const value = await setup({
        raw: 'Not JSON',
    }).service.generate('Q01');

    assert.equal(value.reason, 'INVALID_GENERATION');
});

test('GN09 - Provider failure handled', async () => {

    const value = await setup({
        providerError: true,
    }).service.generate('Q01');

    assert.equal(value.reason, 'GENERATOR_UNAVAILABLE');
});

test('GN10 - Unknown scenario blocked', async () => {

    const env = setup();

    await assert.rejects(
        env.service.generate('Arbitrary question')
    );

    assert.equal(env.calls.length, 0);
});

test('GN11 - Wrong evidence blocked', async () => {

    const env = setup({wrongDocument: true});

    const value = await env.service.generate('Q01');

    assert.equal(value.reason, 'EVIDENCE_MISMATCH');
    assert.equal(env.calls.length, 0);
});

test('GN12 - Invented URL rejected', async () => {

    const value = await setup({
        output: {
            answer: 'Consultez https://example.com',
        },
    }).service.generate('Q01');

    assert.equal(value.reason, 'INVALID_ANSWER');
});

test('GN13 - Empty answer rejected', async () => {

    const value = await setup({
        output: {answer: ''},
    }).service.generate('Q01');

    assert.equal(value.decision, 'ABSTAIN');
});

test('GN14 - Medical activation forbidden', async () => {

    const value =
        await setup().service.generate('Q01');

    assert.equal(value.medicalValidation, false);
    assert.equal(value.activeRagAllowed, false);
});

test('GN15 - Semantic correctness not falsely claimed', async () => {

    const value = await setup({
        output: {
            answer: 'Une bicyclette vole sans moteur.',
        },
    }).service.generate('Q01');

    // Valid quotation does not prove a valid paraphrase.

    assert.equal(value.citationIntegrityVerified, true);
    assert.equal(value.semanticValidation, false);
    assert.equal(value.reviewRequired, true);
    assert.equal(value.decision, 'REVIEW_REQUIRED');
});

test('GN16 - Only controlled data sent to provider', async () => {

    const env = setup();

    await env.service.generate('Q01');

    assert.deepEqual(
        JSON.parse(env.calls[0].message),
        {
            question:
                'Quel moyen de transport utilise des pedales ?',

            evidence: [{
                id: 'E1',
                text: TEXT,
            }],
        }
    );
});
