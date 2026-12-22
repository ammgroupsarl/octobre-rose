import { createHash } from 'node:crypto';
import { DOCS, PINS } from './reviewed-public.registry';

export const RELEASE = 'ecorose-reviewed-v2';
const REGISTRY = '2167e015560959b460d11dffb8457f0013ba101e80bc8a1bba808840e18f8998';
const THEMES: Readonly<Record<string,readonly string[]>> = {
  overview:['GENERAL_INFORMATION','DEFINITION'], definition:['DEFINITION'],
  symptoms:['SYMPTOMS'], diagnosis:['DIAGNOSIS'], prevention:['PREVENTION'],
  screening:['SCREENING'], treatment:['TREATMENT'], risks:['RISK_FACTORS'],
  staging:['STAGING'], consultation:['CONSULTATION'], support:['SUPPORT'],
};
type Query = {documentId:string;intent:string};
const obj = (x:unknown):Record<string,unknown> => {
  if (!x || typeof x !== 'object' || Array.isArray(x)) throw new Error('Invalid contract');
  return x as Record<string,unknown>;
};
export function parseQuery(body:unknown):Query|null {
  try {
    const b=obj(body);
    if(Object.keys(b).length!==2 || typeof b.documentId!=='string' || typeof b.intent!=='string' ||
       !Object.hasOwn(DOCS,b.documentId) || !Object.hasOwn(THEMES,b.intent)) return null;
    return {documentId:b.documentId,intent:b.intent};
  } catch {return null;}
}
export function enabled(env:NodeJS.ProcessEnv=process.env) {
  return env.NODE_ENV==='production' && env.RAILWAY_DEPLOYMENT==='true' &&
    env.ECOROSE_PUBLIC_REVIEWED_RELEASE===RELEASE;
}
export async function searchReviewed(q:Query, fetcher:typeof fetch=fetch, env:NodeJS.ProcessEnv=process.env) {
  if(!parseQuery(q)) throw new Error('Invalid request');
  const doc=DOCS[q.documentId];
  const common={success:true,mode:'guided-reviewed-documentary',release:RELEASE,...q,
    resource:{label:'Fiche ecorose — '+doc.label,url:doc.path},
    reviewStatus:'project-owner-attested',acceptsPatientData:false,generativeAiEnabled:false,medicalAdvice:false};
  const fallback=()=>({...common,decision:'RESOURCE_ONLY',answer:null});
  const themes=THEMES[q.intent];
  if(!Object.values(PINS).some(p=>p.documentId===q.documentId && themes.includes(p.theme))) return fallback();
  const token=env.ECOROSE_RETRIEVAL_TOKEN||'';
  const url=new URL(env.ECOROSE_RETRIEVAL_URL||'');
  const port=env.ECOROSE_QDRANT_PORT||'';
  const key=env.ECOROSE_QDRANT_READ_ONLY_KEY||'';
  if(url.protocol!=='http:' || url.hostname!=='ecorose-embeddings.railway.internal' ||
    url.port!=='3191'||url.pathname!=='/'||url.username||url.password||url.search||url.hash||
    !/^[a-f0-9]{64}$/.test(token)||env.ECOROSE_QDRANT_HOST!=='ecorose-qdrant.railway.internal'||
    port!=='6333'||key.length<32||/\s/.test(key)) throw new Error('Invalid internal configuration');

  async function post(endpoint:string,body:unknown,headers:Record<string,string>) {
    const res=await fetcher(endpoint,{method:'POST',headers:{...headers,'Content-Type':'application/json'},
      body:JSON.stringify(body),redirect:'error',signal:AbortSignal.timeout(10000)});
    if(!res.ok) throw new Error('Unavailable');
    const raw=await res.text();
    if(Buffer.byteLength(raw)>65536) throw new Error('Oversized response');
    return obj(JSON.parse(raw));
  }
  const result=await post(url.origin+'/reviewed-search',q,{Authorization:'Bearer '+token});
  if(result.success!==true || result.mode!=='reviewed-corpus-private-search' ||
    result.documentId!==q.documentId||result.intent!==q.intent||result.registrySha256!==REGISTRY||
    result.reviewStatus!=='PROJECT_OWNER_ATTESTED'||result.publicReleaseAllowed!==false||
    result.medicalValidation!==false||result.generationPerformed!==false||
    !Array.isArray(result.hits)||result.hits.length>5) throw new Error('Invalid search');
  // Conservative engineering threshold: not a clinical relevance score.
  const eligible=result.hits.map(obj).filter(h=>{
    if(typeof h.chunkId!=='string'||!Object.hasOwn(PINS,h.chunkId)) return false;
    const p=PINS[h.chunkId];
    return p.documentId===q.documentId && themes.includes(p.theme) &&
      h.documentId===p.documentId && h.theme===p.theme &&
      h.contentSha256===p.contentSha256 && h.sourceSha256===p.sourceSha256 &&
      h.evidenceMappingStatus===p.evidenceMappingStatus &&
      Array.isArray(h.reviewFlags)&&h.reviewFlags.length===0 &&
      typeof h.score==='number'&&Number.isFinite(h.score)&&h.score>=0.45&&h.score<=1.00001;
  });
  if(!eligible.length) return fallback();
  const cid=eligible[0].chunkId as string;
  const pin=PINS[cid];
  const qResult=await post('http://ecorose-qdrant.railway.internal:6333/collections/ecorose_medical_draft_v1/points/scroll',
    {filter:{must:[{key:'dataset',match:{value:'MEDICAL_DRAFT'}},
      {key:'registrySha256',match:{value:REGISTRY}},{key:'chunkId',match:{value:cid}}]},
      limit:2,with_payload:true,with_vector:false},{'api-key':key});
  const rows=obj(qResult.result).points;
  if(qResult.status!=='ok'||!Array.isArray(rows)||rows.length!==1) throw new Error('Invalid payload count');
  const p=obj(obj(rows[0]).payload);
  if(p.chunkId!==cid||p.documentId!==q.documentId||p.theme!==pin.theme||
    p.dataset!=='MEDICAL_DRAFT'||p.registrySha256!==REGISTRY||
    p.sourceSha256!==pin.sourceSha256||p.contentSha256!==pin.contentSha256||
    !Array.isArray(p.reviewFlags)||p.reviewFlags.length!==0||
    ['medicalValidation','publicationAllowed','indexingAllowed','activeRagAllowed'].some(k=>p[k]!==false)||
    typeof p.content!=='string'||p.content.length>8000||
    createHash('sha256').update(p.content,'utf8').digest('hex')!==pin.contentSha256)
    throw new Error('Invalid excerpt integrity');
  // The ecorose fiche is the original editorial resource, not an independently verified external citation.
  return {...common,decision:'EXTRACT',answer:p.content,provenance:{chunkId:cid,contentSha256:pin.contentSha256},
    sourceMappingStatus:'EDITORIAL_RESOURCE_ONLY'};
}
