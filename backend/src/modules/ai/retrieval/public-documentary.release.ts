import { createHash } from 'node:crypto';
import type { DraftDocumentaryService } from './draft-documentary.service';

// Separate publication allowlist. Never changes draft collection safety flags.
// Owner attested medical review of these final passages, sources and redistribution
// rights, and confirmed review after finalization. Exact clinical review date unknown.
export const RELEASE = Object.freeze({
  id: 'ecorose-five-v1',
  registrySha256: '2167e015560959b460d11dffb8457f0013ba101e80bc8a1bba808840e18f8998',
  ownerAttestedMedicalReview: true,
  ownerAttestedSources: true,
  ownerAttestedRights: true,
  reviewAfterFinalizationConfirmed: true,
  clinicalReviewDate: null,
});
type Pin = {chunkId:string;documentId:string;contentSha256:string;sourceSha256:string;sources:{label:string;url:string}[]};
const PINS: Readonly<Record<string,Pin>> = {
  "M01": {
    "chunkId": "ECO-CANCER-SEIN-C002",
    "documentId": "ECO-CANCER-SEIN",
    "contentSha256": "82b3ebe403acc0568fb632aa567e2ffbe5fe498bfeb9089d2fb9783876d5148c",
    "sourceSha256": "01157f5f35f68abfcd4f75ae3ef8cc07496bd7c064621bb7500308ba38ac20b5",
    "sources": [
      {
        "label": "OMS — Cancer du sein",
        "url": "https://www.who.int/fr/news-room/fact-sheets/detail/breast-cancer"
      }
    ]
  },
  "M02": {
    "chunkId": "ECO-CANCER-COL-UTERUS-C004",
    "documentId": "ECO-CANCER-COL-UTERUS",
    "contentSha256": "679f54586e76bf305c507e70295f9a3f0492f0771403903315fbfb576e3334ae",
    "sourceSha256": "613d40cb1a9194e38896e84f351b53809baf46857a98014228a5a713c634fc51",
    "sources": [
      {
        "label": "OMS — Cancer du col de l’utérus",
        "url": "https://www.who.int/fr/news-room/fact-sheets/detail/cervical-cancer"
      },
      {
        "label": "NCI — Symptômes du cancer du col de l’utérus (anglais)",
        "url": "https://www.cancer.gov/types/cervical/symptoms"
      }
    ]
  },
  "M03": {
    "chunkId": "ECO-CANCER-COLORECTAL-C005",
    "documentId": "ECO-CANCER-COLORECTAL",
    "contentSha256": "5479216b56f6741f26d2fc227f8962ebc7f255d53dacfe3a0484d927626b95f5",
    "sourceSha256": "271ef72eac99855c33657bc0eec889e394e3f242b2268669ae150278c16dde98",
    "sources": [
      {
        "label": "OMS — Cancer colorectal",
        "url": "https://www.who.int/fr/news-room/fact-sheets/detail/colorectal-cancer"
      }
    ]
  },
  "M04": {
    "chunkId": "ECO-CANCER-PROSTATE-C002",
    "documentId": "ECO-CANCER-PROSTATE",
    "contentSha256": "55800ac20396910fdfc24699539b4cf26b8f2663eb1d54d4d7040476c2b62b22",
    "sourceSha256": "116c5ce593eba72cf66b543431c08724de1632a84a28996524cf6e08d2340904",
    "sources": [
      {
        "label": "NCI — Cancer de la prostate (anglais)",
        "url": "https://www.cancer.gov/types/prostate/patient/prostate-treatment-pdq"
      }
    ]
  },
  "M05": {
    "chunkId": "ECO-CANCER-POUMON-C005",
    "documentId": "ECO-CANCER-POUMON",
    "contentSha256": "aea309edd235b1e9c11f4ba6a63393b57800426c8fffaa341573ffccb364491f",
    "sourceSha256": "0fc06fe554fa23891181a202b1818550aa690ce8adc559abd767c5ce22e22986",
    "sources": [
      {
        "label": "OMS — Cancer du poumon",
        "url": "https://www.who.int/fr/news-room/fact-sheets/detail/lung-cancer"
      }
    ]
  }
};

export function publicReleaseEnabled(env: NodeJS.ProcessEnv = process.env): boolean {
  return env.NODE_ENV === 'production' && env.RAILWAY_DEPLOYMENT === 'true' &&
    env.ECOROSE_PUBLIC_DOCUMENTARY_RELEASE === RELEASE.id;
}

export function publicScenario(body: unknown): string | null {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return null;
  const b = body as Record<string, unknown>;
  return Object.keys(b).length === 1 && Object.hasOwn(b,'scenario') &&
    typeof b.scenario === 'string' && /^M0[1-5]$/.test(b.scenario) ? b.scenario : null;
}

export async function releasedAnswer(service: Pick<DraftDocumentaryService,'answer'>, scenario: string) {
  if (!/^M0[1-5]$/.test(scenario)) throw new Error('Scenario not released');
  const p = PINS[scenario];
  const d = await service.answer(scenario);
  if (d.decision !== 'DRAFT_EXTRACT' || typeof d.answer !== 'string' ||
      d.scenario !== scenario || d.collection !== 'ecorose_medical_draft_v1' ||
      d.activeRagAllowed !== false || d.publicationAllowed !== false ||
      d.medicalValidation !== false || d.generationPerformed !== false ||
      d.externalCallAttempted !== false || !Array.isArray(d.citations) ||
      d.citations.length !== 1) throw new Error('Publication unavailable');
  const c = d.citations[0];
  if (!c || c.chunkId !== p.chunkId || c.documentId !== p.documentId ||
      c.registrySha256 !== RELEASE.registrySha256 || c.contentSha256 !== p.contentSha256 ||
      c.sourceSha256 !== p.sourceSha256 || c.status !== 'INTERNAL_DRAFT_PROVENANCE' ||
      createHash('sha256').update(d.answer,'utf8').digest('hex') !== p.contentSha256) {
    throw new Error('Publication unavailable');
  }
  // Only the explicitly released exact bytes and checked official links leave this layer.
  return {success:true, mode:'guided-documentary', release:RELEASE.id, scenario,
    answer:d.answer, sources:p.sources.map(s=>({...s})),
    provenance:{chunkId:p.chunkId,contentSha256:p.contentSha256},
    reviewStatus:'project-owner-attested', clinicalReviewDate:null,
    acceptsPatientData:false, generativeAiEnabled:false, medicalAdvice:false,
    disclaimer:'Information générale : ne constitue ni un diagnostic ni une prescription. Pour une situation personnelle, consultez un professionnel de santé.'};
}
