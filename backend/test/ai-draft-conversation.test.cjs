const {test}=require('node:test');
const assert=require('node:assert/strict');
const {DraftConversationService}=require('../dist/modules/ai/retrieval/draft-conversation.service.js');

test('guided documentary conversation, safe follow-ups and failures',async()=>{
 let calls=[];
 const s=new DraftConversationService({answer:async(id)=>{
  calls.push(id);
  if(id==='M07') return {decision:'REVIEW_REQUIRED'};
  if(id==='M06') throw new Error('private detail');
  return {decision:'DRAFT_EXTRACT',answer:'synthetic fixture',citations:[{citationId:'E1'}],
   referenceCandidates:[{url:'https://example.org'}],preliminaryEvidence:[]};
 }});
 const start=await s.turn({action:'START'});
 assert.equal(start.options.length,7);
 assert.equal((await s.turn({action:'ASK'})).decision,'CHOOSE_TOPIC');
 const selected=await s.turn({action:'SELECT',topic:'M01'});
 assert.equal(selected.decision,'QUESTION_AVAILABLE');
 assert.equal(calls.length,0);
 const answer=await s.turn({action:'ASK'},selected.context);
 assert.equal(answer.answer,'synthetic fixture');
 assert.equal(answer.publicationAllowed,false);
 assert.equal(answer.activeRagAllowed,false);
 const sources=await s.turn({action:'SOURCES'},selected.context);
 assert.equal(sources.decision,'SOURCE_CANDIDATES');
 assert.equal(sources.answer,null);
 assert.equal(sources.referenceCandidates.length,1);
 const next=await s.turn({action:'SELECT',topic:'M07'},selected.context);
 const review=await s.turn({action:'ASK'},next.context);
 assert.equal(review.decision,'REVIEW_REQUIRED');
 assert.equal(review.answer,null);
 assert.equal((await s.turn({action:'ASK'},{topic:'M06'})).decision,'UNAVAILABLE');
 assert.equal((await s.turn({action:'RESET'},next.context)).context,null);
 const count=calls.length;
 for(const bad of [{action:'ASK',question:'TEST'},{action:'SELECT',topic:'bad'},{action:'UNKNOWN'}])
  await assert.rejects(s.turn(bad));
 await assert.rejects(s.turn({action:'ASK'},{topic:'M01',extra:true}));
 assert.equal(calls.length,count);
});
