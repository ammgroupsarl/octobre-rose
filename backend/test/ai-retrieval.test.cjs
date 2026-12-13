const test = require('node:test');
const assert = require('node:assert/strict');

const {
    plainToInstance,
} = require('class-transformer');

const {
    validateSync,
} = require('class-validator');

const {
    LabRetrievalController,
    RetrievalSearchDto,
} = require(
    '../dist/modules/ai/retrieval/lab-retrieval.controller'
);

const TOKEN = 'a'.repeat(64);

function configure(t, options = {}) {

    const values = {
        NODE_ENV: 'test',
        AI_RETRIEVAL_LAB_ENABLED: 'true',
        ECOROSE_RETRIEVAL_TOKEN: TOKEN,
        ...options,
    };

    const previous = {};

    for (const [key, value] of Object.entries(values)) {
        previous[key] = process.env[key];

        if (value === undefined) {
            delete process.env[key];
        } else {
            process.env[key] = value;
        }
    }

    t.after(() => {

        for (const [key, value] of Object.entries(previous)) {

            if (value === undefined) {
                delete process.env[key];
            } else {
                process.env[key] = value;
            }
        }
    });
}

function mockFetch(t, handler) {

    const original = global.fetch;

    global.fetch = handler;

    t.after(() => {
        global.fetch = original;
    });
}

function errors(body) {

    return validateSync(
        plainToInstance(RetrievalSearchDto, body),
        {
            whitelist: true,
            forbidNonWhitelisted: true,
            forbidUnknownValues: true,
        }
    );
}

function status(expected) {

    return error =>
        error.getStatus() === expected;
}

const HEALTH = {
    status: 'ok',
    service: 'ecorose-retrieval',
    mode: 'synthetic-lab',
    dimension: 384,
    activeRagAllowed: false,
};

function result() {

    return {
        success: true,
        mode: 'synthetic-lab',
        scenario: 'Q01',
        model: 'sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2',
        dimension: 384,
        collection: 'ecorose_embedding_lab_v1',
        durationMs: 20,
        medicalValidation: false,
        activeRagAllowed: false,

        hits: [
            {
                documentId: 'LAB-01',
                content: 'Synthetic document A',
                score: 0.7,
            },
            {
                documentId: 'LAB-07',
                content: 'Synthetic document B',
                score: 0.2,
            },
            {
                documentId: 'LAB-05',
                content: 'Synthetic document C',
                score: 0.1,
            },
        ],
    };
}

test('RT01 - Disabled by default', async t => {

    configure(t, {
        AI_RETRIEVAL_LAB_ENABLED: undefined,
    });

    mockFetch(t, async () => {
        assert.fail('External call forbidden');
    });

    await assert.rejects(
        new LabRetrievalController().health(),
        status(404)
    );
});

test('RT02 - Production forbidden', async t => {

    configure(t, {
        NODE_ENV: 'production',
    });

    await assert.rejects(
        new LabRetrievalController().health(),
        status(404)
    );
});

test('RT03 - Missing token rejected', async t => {

    configure(t, {
        ECOROSE_RETRIEVAL_TOKEN: undefined,
    });

    await assert.rejects(
        new LabRetrievalController().health(),
        status(503)
    );
});

test('RT04 - Invalid token rejected', async t => {

    configure(t, {
        ECOROSE_RETRIEVAL_TOKEN: 'invalid',
    });

    await assert.rejects(
        new LabRetrievalController().health(),
        status(503)
    );
});

test('RT05 - Valid scenarios accepted', () => {

    for (let i = 1; i <= 6; i++) {

        assert.equal(
            errors({scenario: `Q0${i}`}).length,
            0
        );
    }
});

test('RT06 - Unknown scenario rejected', () => {

    assert.ok(
        errors({scenario: 'Q07'}).length > 0
    );
});

test('RT07 - Free text rejected', () => {

    assert.ok(
        errors({
            scenario: 'Uncontrolled question'
        }).length > 0
    );
});

test('RT08 - Missing scenario rejected', () => {

    assert.ok(errors({}).length > 0);
});

test('RT09 - Extra fields rejected', () => {

    assert.ok(
        errors({
            scenario: 'Q01',
            question: 'Synthetic extra data',
        }).length > 0
    );
});

test('RT10 - Health contract verified', async t => {

    configure(t);

    mockFetch(t, async (url, options) => {

        assert.equal(
            url,
            'http://127.0.0.1:3191/health'
        );

        assert.equal(
            options.headers.Authorization,
            `Bearer ${TOKEN}`
        );

        return Response.json(HEALTH);
    });

    const value =
        await new LabRetrievalController().health();

    assert.equal(value.success, true);
    assert.equal(value.dimension, 384);
    assert.equal(value.activeRagAllowed, false);
});

test('RT11 - Search contract verified', async t => {

    configure(t);

    mockFetch(t, async (url, options) => {

        assert.equal(
            url,
            'http://127.0.0.1:3191/search'
        );

        assert.deepEqual(
            JSON.parse(options.body),
            {scenario: 'Q01'}
        );

        return Response.json(result());
    });

    const value =
        await new LabRetrievalController().search({
            scenario: 'Q01',
        });

    assert.equal(value.hits.length, 3);
    assert.equal(value.activeRagAllowed, false);
});

test('RT12 - Active RAG payload rejected', async t => {

    configure(t);

    mockFetch(t, async () =>
        Response.json({
            ...result(),
            activeRagAllowed: true,
        })
    );

    await assert.rejects(
        new LabRetrievalController().search({
            scenario: 'Q01',
        }),
        status(503)
    );
});

test('RT13 - Invalid vector dimension rejected', async t => {

    configure(t);

    mockFetch(t, async () =>
        Response.json({
            ...result(),
            dimension: 1024,
        })
    );

    await assert.rejects(
        new LabRetrievalController().search({
            scenario: 'Q01',
        }),
        status(503)
    );
});

test('RT14 - Network failure sanitized', async t => {

    configure(t);

    mockFetch(t, async () => {
        throw new Error('INTERNAL_SECRET_MARKER');
    });

    await assert.rejects(
        new LabRetrievalController().health(),
        error =>
            error.getStatus() === 503 &&
            !error.message.includes(
                'INTERNAL_SECRET_MARKER'
            )
    );
});

test('RT15 - Invalid health rejected', async t => {

    configure(t);

    mockFetch(t, async () =>
        Response.json({
            ...HEALTH,
            activeRagAllowed: true,
        })
    );

    await assert.rejects(
        new LabRetrievalController().health(),
        status(503)
    );
});

test('RT16 - Unknown document rejected', async t => {

    configure(t);

    const invalid = result();

    invalid.hits[0].documentId =
        'UNAPPROVED-MEDICAL-DOCUMENT';

    mockFetch(t, async () =>
        Response.json(invalid)
    );

    await assert.rejects(
        new LabRetrievalController().search({
            scenario: 'Q01',
        }),
        status(503)
    );
});
