// Private SSH preview only; never a public HTTP handler.
require('reflect-metadata');
const {NestFactory}=require('@nestjs/core');
const {AppModule}=require('../dist/app.module');
const {AiModule}=require('../dist/modules/ai/ai.module');
const {DraftConversationService}=require('../dist/modules/ai/retrieval/draft-conversation.service');
const assert=require('node:assert/strict');
async function main(){
 const args=process.argv.slice(2);
 if(args.length!==1 || !(/^M0[1-7]$/.test(args[0]) || args[0]==='--smoke'))
  throw new Error('Use --smoke or M01 through M07');
 const app=await NestFactory.createApplicationContext(AppModule,{logger:false,abortOnError:false});
 try{
  const s=app.select(AiModule).get(DraftConversationService,{strict:true});
  const start=await s.turn({action:'START'});
  assert.equal(start.options.length,7);
  const ids=args[0]==='--smoke'?start.options.map(x=>x.id):args;
  for(const id of ids){
   const chosen=await s.turn({action:'SELECT',topic:id});
   const answer=await s.turn({action:'ASK'},chosen.context);
   assert.equal(answer.activeRagAllowed,false);
   assert.equal(answer.publicationAllowed,false);
   assert.equal(answer.medicalValidation,false);
   assert.equal(answer.decision,['M06','M07'].includes(id)?'REVIEW_REQUIRED':'DRAFT_EXTRACT');
   const follow=await s.turn({action:'SOURCES'},chosen.context);
   assert.equal(follow.answer,null);
   assert.equal(follow.decision,answer.decision==='DRAFT_EXTRACT'?'SOURCE_CANDIDATES':'REVIEW_REQUIRED');
   if(args[0]!=='--smoke'){
    console.log('PRIVATE DRAFT - NOT MEDICALLY VALIDATED');
    console.log(chosen.question);
    console.log(answer.answer??answer.message);
    console.log('INTERNAL PROVENANCE:',answer.citations);
    console.log('UNVERIFIED REFERENCE CANDIDATES:',follow.referenceCandidates);
    console.log('PRELIMINARY EVIDENCE:',follow.preliminaryEvidence);
   }
   console.log('PASS | '+id+' | '+answer.decision+' | '+follow.decision);
  }
  assert.equal((await s.turn({action:'RESET'})).context,null);
  console.log('=== ECO-B-06 : PASS ===');
 }finally{await app.close();}
}
main().catch(()=>{console.error('FAIL | Private preview unavailable or rejected');process.exitCode=1;});
