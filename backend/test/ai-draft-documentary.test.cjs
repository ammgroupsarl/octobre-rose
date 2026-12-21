const { test } = require('node:test');
const assert = require('node:assert/strict');
const { DraftDocumentaryService } = require('../dist/modules/ai/retrieval/draft-documentary.service.js');

const abstention = {
    success: true, mode: 'medical-draft-extractive-lab', scenario: 'M06',
    collection: 'ecorose_medical_draft_v1', medicalValidation: false,
    publicationAllowed: false, activeRagAllowed: false, generationPerformed: false,
    externalCallAttempted: false, answer: null, citations: [],
    referenceCandidates: [], preliminaryEvidence: [],
    decision: 'REVIEW_REQUIRED', reason: 'NO_ORIGINAL_REFERENCE_MAPPING'
};

test('Private documentary client rejects unsafe contracts', async () => {
    const saved = { ...process.env };
    const originalFetch = global.fetch;
    try {
        process.env.NODE_ENV = 'test';
        process.env.ECOROSE_RETRIEVAL_TOKEN = 'a'.repeat(64);
        const service = new DraftDocumentaryService();
        let calls = 0;
        let data = abstention;
        global.fetch = async (url, opts) => {
            calls++;
            assert.equal(url, 'http://127.0.0.1:3191/draft-answer');
            assert.equal(opts.redirect, 'error');
            assert.equal(opts.headers.Authorization, 'Bearer ' + 'a'.repeat(64));
            assert.deepEqual(JSON.parse(opts.body), { scenario: 'M06' });
            return new Response(JSON.stringify(data), { status: 200 });
        };
        await assert.rejects(service.answer('free question'), /Invalid documentary scenario/);
        assert.equal(calls, 0);
        assert.deepEqual(await service.answer('M06'), abstention);
        for (const bad of [
            { activeRagAllowed: true }, { medicalValidation: true },
            { publicationAllowed: true }, { generationPerformed: true },
            { externalCallAttempted: true }, { answer: 'unexpected text' },
            { scenario: 'M07' }, { citations: [{}] }, { unknown: true },
            { reason: 'unexpected' }
        ]) {
            data = { ...abstention, ...bad };
            await assert.rejects(service.answer('M06'), /unavailable or rejected/);
        }
        const before = calls;
        process.env.NODE_ENV = 'production';
        process.env.RAILWAY_DEPLOYMENT = 'true';
        process.env.ECOROSE_RETRIEVAL_URL = 'https://example.com';
        await assert.rejects(service.answer('M06'), /Invalid documentary endpoint/);
        assert.equal(calls, before);
        process.env.NODE_ENV = 'test';
        global.fetch = async () => { throw new Error('sensitive internal detail'); };
        await assert.rejects(service.answer('M06'), /^Error: Documentary retrieval unavailable or rejected$/);
    } finally {
        global.fetch = originalFetch;
        for (const key of Object.keys(process.env)) if (!(key in saved)) delete process.env[key];
        Object.assign(process.env, saved);
    }
});
