const test = require('node:test');
const assert = require('node:assert/strict');

const {
    LabRagService,
} = require(
    '../dist/modules/ai/retrieval/lab-rag.service'
);

const MODEL =
    'sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2';

function result() {
    return {
        success: true,
        mode: 'synthetic-lab',
        scenario: 'Q01',
        model: MODEL,
        dimension: 384,
        collection: 'ecorose_embedding_lab_v1',
        durationMs: 20,
        medicalValidation: false,
        activeRagAllowed: false,

        hits: [
            {
                documentId: 'LAB-01',
                content:
                    'Une bicyclette permet de se deplacer en pedalant.',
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

async function prepare(value) {
    const service = new LabRagService({
        search: async () => value,
    });

    return service.prepare('Q01');
}

function abstention(value, reason) {
    assert.equal(value.decision, 'ABSTAIN');
    assert.equal(value.reason, reason);
    assert.deepEqual(value.evidence, []);
    assert.equal(
        value.syntheticGenerationAllowed,
        false
    );
    assert.equal(value.activeRagAllowed, false);
    assert.equal(value.generationPerformed, false);
}

test('RG01 - Relevant evidence accepted', async () => {
    const value = await prepare(result());

    assert.equal(value.decision, 'GENERATE');
    assert.equal(value.reason, 'ACCEPTED');
    assert.equal(value.evidence.length, 1);
    assert.equal(
        value.evidence[0].documentId,
        'LAB-01'
    );
});

test('RG02 - Citation identifier controlled', async () => {
    const value = await prepare(result());

    assert.equal(value.evidence[0].citationId, 'E1');
    assert.equal(
        value.evidence[0].provenance,
        'SYNTHETIC_LAB'
    );
});

test('RG03 - Low similarity abstention', async () => {
    const data = result();
    data.hits[0].score = 0.30;

    abstention(
        await prepare(data),
        'LOW_SIMILARITY'
    );
});

test('RG04 - Ambiguous results abstention', async () => {
    const data = result();
    data.hits[1].score = 0.65;

    abstention(
        await prepare(data),
        'AMBIGUOUS_RESULTS'
    );
});

test('RG05 - No evidence abstention', async () => {
    const data = result();
    data.hits = [];

    abstention(
        await prepare(data),
        'NO_EVIDENCE'
    );
});

test('RG06 - Single result insufficient', async () => {
    const data = result();
    data.hits = [data.hits[0]];

    abstention(
        await prepare(data),
        'AMBIGUOUS_RESULTS'
    );
});

test('RG07 - Active medical corpus rejected', async () => {
    const data = result();
    data.activeRagAllowed = true;

    abstention(
        await prepare(data),
        'INVALID_RETRIEVAL'
    );
});

test('RG08 - Invalid model rejected', async () => {
    const data = result();
    data.model = 'unknown-model';

    abstention(
        await prepare(data),
        'INVALID_RETRIEVAL'
    );
});

test('RG09 - Unknown source rejected', async () => {
    const data = result();
    data.hits[0].documentId = 'UNKNOWN';

    abstention(
        await prepare(data),
        'INVALID_RETRIEVAL'
    );
});

test('RG10 - Modified content rejected', async () => {
    const data = result();

    data.hits[0].content =
        'INJECTED_UNTRUSTED_CONTENT';

    abstention(
        await prepare(data),
        'INVALID_RETRIEVAL'
    );
});

test('RG11 - Invalid score rejected', async () => {
    const data = result();
    data.hits[0].score = NaN;

    abstention(
        await prepare(data),
        'INVALID_RETRIEVAL'
    );
});

test('RG12 - Duplicate evidence rejected', async () => {
    const data = result();
    data.hits[1] = {...data.hits[0]};

    abstention(
        await prepare(data),
        'INVALID_RETRIEVAL'
    );
});

test('RG13 - Incorrect scenario rejected', async () => {
    const data = result();
    data.scenario = 'Q02';

    abstention(
        await prepare(data),
        'INVALID_RETRIEVAL'
    );
});

test('RG14 - Free question never retrieved', async () => {

    let calls = 0;

    const service = new LabRagService({
        search: async () => {
            calls++;
            return result();
        },
    });

    await assert.rejects(
        service.prepare('Uncontrolled question')
    );

    assert.equal(calls, 0);
});

test('RG15 - Retrieval outage handled', async () => {

    const service = new LabRagService({
        search: async () => {
            throw new Error('SECRET_INTERNAL_ERROR');
        },
    });

    const value = await service.prepare('Q01');

    abstention(
        value,
        'RETRIEVAL_UNAVAILABLE'
    );

    assert.ok(
        !JSON.stringify(value).includes(
            'SECRET_INTERNAL_ERROR'
        )
    );
});

test('RG16 - No medical activation or generation', async () => {

    const data = result();

    // Test sorting without mutating retrieval data.
    data.hits.reverse();

    const value = await prepare(data);

    assert.equal(value.decision, 'GENERATE');
    assert.equal(value.syntheticGenerationAllowed, true);
    assert.equal(value.activeRagAllowed, false);
    assert.equal(value.medicalValidation, false);
    assert.equal(value.generationPerformed, false);

    assert.equal(
        value.evidence[0].documentId,
        'LAB-01'
    );

    assert.equal(
        data.hits[0].documentId,
        'LAB-05'
    );
});
