const {test}=require('node:test');
const assert=require('node:assert/strict');
const {enabled,parseQuery,searchReviewed}=require('../dist/modules/ai/retrieval/reviewed-public.release');
const f={"chunkId": "ECO-CANCER-SEIN-C002", "documentId": "ECO-CANCER-SEIN", "theme": "DEFINITION", "contentSha256": "82b3ebe403acc0568fb632aa567e2ffbe5fe498bfeb9089d2fb9783876d5148c", "sourceSha256": "01157f5f35f68abfcd4f75ae3ef8cc07496bd7c064621bb7500308ba38ac20b5", "evidenceMappingStatus": "PRELIMINARY_SUPPORT", "content": "Le cancer du sein se développe à partir de cellules du sein. Il existe différentes formes. Il touche principalement les femmes, mais les hommes peuvent aussi être concernés.\nSource : OMS — Cancer du sein ↗", "reviewFlags": []};
const registry='2167e015560959b460d11dffb8457f0013ba101e80bc8a1bba808840e18f8998';
const q={documentId:f.documentId,intent:'definition'};
const env={NODE_ENV:'production',RAILWAY_DEPLOYMENT:'true',ECOROSE_PUBLIC_REVIEWED_RELEASE:'ecorose-reviewed-v2',
ECOROSE_RETRIEVAL_TOKEN:'a'.repeat(64),ECOROSE_RETRIEVAL_URL:'http://ecorose-embeddings.railway.internal:3191',
ECOROSE_QDRANT_HOST:'ecorose-qdrant.railway.internal',ECOROSE_QDRANT_PORT:'6333',ECOROSE_QDRANT_READ_ONLY_KEY:'b'.repeat(64)};
const flags={medicalValidation:false,publicationAllowed:false,indexingAllowed:false,activeRagAllowed:false};
function mock(tamper=false,empty=false){
 let calls=0;
 return async(url,options)=>{
  calls++;
  assert.equal(options.redirect,'error');
  if(calls===1){
   assert.equal(url,'http://ecorose-embeddings.railway.internal:3191/reviewed-search');
   assert.deepEqual(JSON.parse(options.body),q);
   const {content,...hit}=f;
   return Response.json({success:true,mode:'reviewed-corpus-private-search',...q,registrySha256:registry,
     reviewStatus:'PROJECT_OWNER_ATTESTED',publicReleaseAllowed:false,medicalValidation:false,generationPerformed:false,
     hits:empty?[]:[{...hit,score:0.8}]});
  }
  assert.match(url,/^http:\/\/ecorose-qdrant\.railway\.internal:6333\/collections\/ecorose_medical_draft_v1\/points\/scroll$/);
  return Response.json({status:'ok',result:{points:[{payload:{...f,...flags,dataset:'MEDICAL_DRAFT',
    registrySha256:registry,content:f.content+(tamper?'!':'')}}]}});
 };
}
test('release defaults off, arbitrary input rejected',()=>{
 assert.equal(enabled({}),false); assert.equal(enabled(env),true);
 assert.equal(parseQuery({...q,question:'TEST'}),null);
 assert.equal(parseQuery({documentId:'__proto__',intent:'overview'}),null);
});
test('private vector hits yield only exact pinned extract and editorial resource',async()=>{
 const r=await searchReviewed(q,mock(),env);assert.equal(r.decision,'EXTRACT');
 assert.equal(r.answer,f.content);assert.equal(r.sourceMappingStatus,'EDITORIAL_RESOURCE_ONLY');
 assert.equal(r.resource.url,'/cancer-sein.html');
 assert.equal(r.medicalAdvice,false);
 await assert.rejects(searchReviewed(q,mock(true),env));
});
test('missing eligible evidence yields no medical answer',async()=>{
 assert.equal((await searchReviewed(q,mock(false,true),env)).decision,'RESOURCE_ONLY');
 assert.equal((await searchReviewed({documentId:'ECO-SOUTIEN',intent:'overview'},()=>{throw new Error('unexpected')},env)).answer,null);
});
