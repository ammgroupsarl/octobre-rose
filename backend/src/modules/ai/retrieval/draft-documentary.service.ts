import { createHash } from 'node:crypto';

// Internal fixed-scenario laboratory. No controller and no external AI provider.
const REGISTRY = '2167e015560959b460d11dffb8457f0013ba101e80bc8a1bba808840e18f8998';
type Pin = {
  chunkId: string;
  documentId: string;
  contentSha256: string;
  sourceSha256: string;
  referenceCandidates: Record<string, string>[];
  preliminaryEvidence: Record<string, string>[];
};
const PINS: Readonly<Record<string, Pin>> = {
  "M01": {
    "chunkId": "ECO-CANCER-SEIN-C002",
    "documentId": "ECO-CANCER-SEIN",
    "contentSha256": "82b3ebe403acc0568fb632aa567e2ffbe5fe498bfeb9089d2fb9783876d5148c",
    "sourceSha256": "01157f5f35f68abfcd4f75ae3ef8cc07496bd7c064621bb7500308ba38ac20b5",
    "referenceCandidates": [
      {
        "url": "https://www.who.int/fr/news-room/fact-sheets/detail/breast-cancer",
        "institution": "WHO",
        "status": "DOCUMENT_REFERENCE_CANDIDATE"
      },
      {
        "url": "https://www.cancer.fr/personnes-malades/les-cancers/sein/comprendre-les-cancers-du-sein/diagnostic",
        "institution": "INCA",
        "status": "DOCUMENT_REFERENCE_CANDIDATE"
      },
      {
        "url": "https://www.cancer.gov/about-cancer/diagnosis-staging/staging",
        "institution": "NCI",
        "status": "DOCUMENT_REFERENCE_CANDIDATE"
      },
      {
        "url": "https://www.cancer.gov/about-cancer/diagnosis-staging/diagnosis/tumor-grade",
        "institution": "NCI",
        "status": "DOCUMENT_REFERENCE_CANDIDATE"
      },
      {
        "url": "https://www.cancer.gov/types/breast/stages",
        "institution": "NCI",
        "status": "DOCUMENT_REFERENCE_CANDIDATE"
      },
      {
        "url": "https://www.cancer.gov/types/breast/causes-risk-factors",
        "institution": "NCI",
        "status": "DOCUMENT_REFERENCE_CANDIDATE"
      }
    ],
    "preliminaryEvidence": [
      {
        "url": "https://www.who.int/fr/news-room/fact-sheets/detail/breast-cancer",
        "section": "Vue d’ensemble ; L’essentiel",
        "status": "DOCUMENTARY_SUPPORT_PRELIMINARY"
      }
    ]
  },
  "M02": {
    "chunkId": "ECO-CANCER-COL-UTERUS-C004",
    "documentId": "ECO-CANCER-COL-UTERUS",
    "contentSha256": "679f54586e76bf305c507e70295f9a3f0492f0771403903315fbfb576e3334ae",
    "sourceSha256": "613d40cb1a9194e38896e84f351b53809baf46857a98014228a5a713c634fc51",
    "referenceCandidates": [
      {
        "url": "https://www.who.int/fr/news-room/fact-sheets/detail/cervical-cancer",
        "institution": "WHO",
        "status": "DOCUMENT_REFERENCE_CANDIDATE"
      },
      {
        "url": "https://www.cancer.gov/about-cancer/diagnosis-staging/staging",
        "institution": "NCI",
        "status": "DOCUMENT_REFERENCE_CANDIDATE"
      },
      {
        "url": "https://www.cancer.gov/about-cancer/diagnosis-staging/diagnosis/tumor-grade",
        "institution": "NCI",
        "status": "DOCUMENT_REFERENCE_CANDIDATE"
      }
    ],
    "preliminaryEvidence": [
      {
        "url": "https://www.who.int/fr/news-room/fact-sheets/detail/cervical-cancer",
        "section": "Détection, diagnostic et traitement précoces",
        "status": "DOCUMENTARY_SUPPORT_PRELIMINARY"
      }
    ]
  },
  "M03": {
    "chunkId": "ECO-CANCER-COLORECTAL-C005",
    "documentId": "ECO-CANCER-COLORECTAL",
    "contentSha256": "5479216b56f6741f26d2fc227f8962ebc7f255d53dacfe3a0484d927626b95f5",
    "sourceSha256": "271ef72eac99855c33657bc0eec889e394e3f242b2268669ae150278c16dde98",
    "referenceCandidates": [
      {
        "url": "https://www.who.int/fr/news-room/fact-sheets/detail/colorectal-cancer",
        "institution": "WHO",
        "status": "DOCUMENT_REFERENCE_CANDIDATE"
      },
      {
        "url": "https://www.cancer.gov/about-cancer/diagnosis-staging/staging",
        "institution": "NCI",
        "status": "DOCUMENT_REFERENCE_CANDIDATE"
      },
      {
        "url": "https://www.cancer.gov/about-cancer/diagnosis-staging/diagnosis/tumor-grade",
        "institution": "NCI",
        "status": "DOCUMENT_REFERENCE_CANDIDATE"
      }
    ],
    "preliminaryEvidence": []
  },
  "M04": {
    "chunkId": "ECO-CANCER-PROSTATE-C002",
    "documentId": "ECO-CANCER-PROSTATE",
    "contentSha256": "55800ac20396910fdfc24699539b4cf26b8f2663eb1d54d4d7040476c2b62b22",
    "sourceSha256": "116c5ce593eba72cf66b543431c08724de1632a84a28996524cf6e08d2340904",
    "referenceCandidates": [
      {
        "url": "https://www.cancer.gov/types/prostate/patient/prostate-treatment-pdq",
        "institution": "NCI",
        "status": "DOCUMENT_REFERENCE_CANDIDATE"
      },
      {
        "url": "https://www.cancer.gov/about-cancer/diagnosis-staging/staging",
        "institution": "NCI",
        "status": "DOCUMENT_REFERENCE_CANDIDATE"
      },
      {
        "url": "https://www.cancer.gov/about-cancer/diagnosis-staging/diagnosis/tumor-grade",
        "institution": "NCI",
        "status": "DOCUMENT_REFERENCE_CANDIDATE"
      }
    ],
    "preliminaryEvidence": []
  },
  "M05": {
    "chunkId": "ECO-CANCER-POUMON-C005",
    "documentId": "ECO-CANCER-POUMON",
    "contentSha256": "aea309edd235b1e9c11f4ba6a63393b57800426c8fffaa341573ffccb364491f",
    "sourceSha256": "0fc06fe554fa23891181a202b1818550aa690ce8adc559abd767c5ce22e22986",
    "referenceCandidates": [
      {
        "url": "https://www.who.int/fr/news-room/fact-sheets/detail/lung-cancer",
        "institution": "WHO",
        "status": "DOCUMENT_REFERENCE_CANDIDATE"
      },
      {
        "url": "https://www.cancer.gov/about-cancer/diagnosis-staging/staging",
        "institution": "NCI",
        "status": "DOCUMENT_REFERENCE_CANDIDATE"
      },
      {
        "url": "https://www.cancer.gov/about-cancer/diagnosis-staging/diagnosis/tumor-grade",
        "institution": "NCI",
        "status": "DOCUMENT_REFERENCE_CANDIDATE"
      }
    ],
    "preliminaryEvidence": []
  }
};

function object(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error('Invalid documentary response');
  }
  return value as Record<string, unknown>;
}

function fields(value: Record<string, unknown>, names: string[]): boolean {
  const actual = Object.keys(value).sort();
  const expected = [...names].sort();
  return actual.length === expected.length &&
    actual.every((key, i) => key === expected[i]);
}

function matchesList(value: unknown, expected: Record<string, string>[]): boolean {
  return Array.isArray(value) && value.length === expected.length &&
    value.every((entry, i) => {
      const item = object(entry);
      return fields(item, Object.keys(expected[i])) &&
        Object.entries(expected[i]).every(([key, val]) => item[key] === val);
    });
}

export class DraftDocumentaryService {
  // Lazy configuration: registration never enables a public route or blocks boot.
  async answer(scenario: unknown): Promise<Record<string, unknown>> {
    if (typeof scenario !== 'string' || !/^M0[1-7]$/.test(scenario)) {
      throw new Error('Invalid documentary scenario');
    }
    const token = process.env.ECOROSE_RETRIEVAL_TOKEN ?? '';
    if (!/^[a-f0-9]{64}$/.test(token)) {
      throw new Error('Invalid documentary configuration');
    }
    const env = process.env.NODE_ENV ?? 'development';
    const production = env === 'production';
    if (!production && !['development', 'test'].includes(env)) {
      throw new Error('Unsupported documentary environment');
    }
    if (production && process.env.RAILWAY_DEPLOYMENT !== 'true') {
      throw new Error('Unsupported documentary environment');
    }
    const base = production
      ? new URL(process.env.ECOROSE_RETRIEVAL_URL ?? '')
      : new URL('http://127.0.0.1:3191');
    if (base.protocol !== 'http:' ||
        base.hostname !== (production ? 'ecorose-embeddings.railway.internal' : '127.0.0.1') ||
        base.port !== '3191' || base.username || base.password ||
        base.pathname !== '/' || base.search || base.hash) {
      throw new Error('Invalid documentary endpoint');
    }
    try {
      const response = await fetch(base.origin + '/draft-answer', {
        method: 'POST',
        headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
        body: JSON.stringify({ scenario }),
        redirect: 'error',
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw new Error('Unavailable');
      const raw = await response.text();
      if (Buffer.byteLength(raw) > 65536) throw new Error('Oversized');
      return this.validate(scenario, JSON.parse(raw));
    } catch {
      // No token, payload, network details or medical text in errors.
      throw new Error('Documentary retrieval unavailable or rejected');
    }
  }

  private validate(scenario: string, result: unknown): Record<string, unknown> {
    const d = object(result);
    const keys = ['success','mode','scenario','collection','medicalValidation',
      'publicationAllowed','activeRagAllowed','generationPerformed','externalCallAttempted',
      'answer','citations','referenceCandidates','preliminaryEvidence','decision','reason'];
    if (!fields(d, keys) || d.success !== true ||
        d.mode !== 'medical-draft-extractive-lab' || d.scenario !== scenario ||
        d.collection !== 'ecorose_medical_draft_v1' ||
        ['medicalValidation','publicationAllowed','activeRagAllowed','generationPerformed',
         'externalCallAttempted'].some(key => d[key] !== false)) {
      throw new Error('Invalid documentary response');
    }
    const pin = PINS[scenario];
    if (d.decision === 'REVIEW_REQUIRED') {
      const reasons = pin ? ['PINNED_PASSAGE_NOT_RETRIEVED','LOW_RETRIEVAL_SCORE']
        : ['NO_ORIGINAL_REFERENCE_MAPPING'];
      if (typeof d.reason !== 'string' || !reasons.includes(d.reason) ||
          d.answer !== null || !matchesList(d.citations, []) ||
          !matchesList(d.referenceCandidates, []) || !matchesList(d.preliminaryEvidence, [])) {
        throw new Error('Invalid abstention');
      }
      return d;
    }
    if (!pin || d.decision !== 'DRAFT_EXTRACT' || d.reason !== 'EXACT_INTERNAL_FRAGMENT' ||
        typeof d.answer !== 'string' || !d.answer.trim() ||
        !Array.isArray(d.citations) || d.citations.length !== 1 ||
        !matchesList(d.referenceCandidates, pin.referenceCandidates) ||
        !matchesList(d.preliminaryEvidence, pin.preliminaryEvidence)) {
      throw new Error('Invalid extract');
    }
    const c = object(d.citations[0]);
    if (!fields(c,['citationId','chunkId','documentId','contentSha256','sourceSha256','score',
        'registrySha256','status']) || c.citationId !== 'E1' ||
        c.chunkId !== pin.chunkId || c.documentId !== pin.documentId ||
        c.contentSha256 !== pin.contentSha256 || c.sourceSha256 !== pin.sourceSha256 ||
        c.registrySha256 !== REGISTRY || c.status !== 'INTERNAL_DRAFT_PROVENANCE' ||
        typeof c.score !== 'number' || !Number.isFinite(c.score) || c.score < 0.45 ||
        c.score > 1.00001 || createHash('sha256').update(d.answer,'utf8').digest('hex') !== pin.contentSha256) {
      throw new Error('Invalid provenance');
    }
    return d;
  }
}
