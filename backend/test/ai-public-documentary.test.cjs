const {test}=require('node:test');
const assert=require('node:assert/strict');
const {publicReleaseEnabled,publicScenario,releasedAnswer,RELEASE}=require('../dist/modules/ai/retrieval/public-documentary.release');
test('public release is opt in and refuses arbitrary input and unpublished material',async()=>{
 assert.equal(publicReleaseEnabled({NODE_ENV:'production',RAILWAY_DEPLOYMENT:'true'}),false);
 assert.equal(publicReleaseEnabled({NODE_ENV:'production',RAILWAY_DEPLOYMENT:'true',ECOROSE_PUBLIC_DOCUMENTARY_RELEASE:RELEASE.id}),true);
 assert.equal(publicReleaseEnabled({NODE_ENV:'test',RAILWAY_DEPLOYMENT:'true',ECOROSE_PUBLIC_DOCUMENTARY_RELEASE:RELEASE.id}),false);
 assert.equal(RELEASE.clinicalReviewDate,null);
 for(const invalid of [null,[],{scenario:'M06'},{scenario:'M07'},{scenario:'M01',question:'test'},{scenario:'constructor'}])assert.equal(publicScenario(invalid),null);
 assert.equal(publicScenario({scenario:'M05'}),'M05');
 let calls=0;
 const s={answer:async()=>{calls++;return {decision:'REVIEW_REQUIRED'}}};
 await assert.rejects(releasedAnswer(s,'M06'));
 assert.equal(calls,0);
 await assert.rejects(releasedAnswer(s,'M01'));
 assert.equal(calls,1);
});
