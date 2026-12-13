import type {
  LabSearchResult,
} from './lab-retrieval.client';

export const LAB_RAG_POLICY = Object.freeze({
  minimumScore: 0.45,
  minimumMargin: 0.12,
  maximumEvidence: 1,
});

const MODEL =
  'sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2';

const DOCUMENTS: Readonly<Record<string, string>> =
  Object.freeze({
    'LAB-01':
      'Une bicyclette permet de se deplacer en pedalant.',

    'LAB-02':
      'Une base de donnees organise et conserve des informations.',

    'LAB-03':
      'Les panneaux solaires transforment la lumiere en electricite.',

    'LAB-04':
      'Une bibliotheque propose des livres aux lecteurs.',

    'LAB-05':
      'Un pare-feu controle les communications sur un reseau informatique.',

    'LAB-06':
      "La pluie apporte de l'eau aux cultures agricoles.",

    'LAB-07':
      'Un avion transporte des passagers par voie aerienne.',

    'LAB-08':
      "La soudure permet d'assembler des pieces metalliques.",
  });

export interface LabEvidence {
  readonly citationId: string;
  readonly documentId: string;
  readonly content: string;
  readonly score: number;
  readonly provenance: 'SYNTHETIC_LAB';
}

type DecisionReason =
  | 'ACCEPTED'
  | 'INVALID_RETRIEVAL'
  | 'NO_EVIDENCE'
  | 'LOW_SIMILARITY'
  | 'AMBIGUOUS_RESULTS'
  | 'RETRIEVAL_UNAVAILABLE';

export interface LabRagContext {
  readonly success: true;
  readonly mode: 'synthetic-rag-lab';
  readonly scenario: string;

  readonly decision:
    | 'GENERATE'
    | 'ABSTAIN';

  readonly reason: DecisionReason;

  readonly evidence: readonly LabEvidence[];

  readonly syntheticGenerationAllowed: boolean;
  readonly medicalValidation: false;
  readonly activeRagAllowed: false;
  readonly generationPerformed: false;
}

export interface LabSearchPort {
  search(
    scenario: string,
  ): Promise<LabSearchResult>;
}

export class LabRagService {

  constructor(
    private readonly retrieval: LabSearchPort,
  ) {}

  private decision(
    scenario: string,
    reason: DecisionReason,
    evidence: readonly LabEvidence[] = [],
  ): LabRagContext {

    const accepted = reason === 'ACCEPTED';

    return {
      success: true,
      mode: 'synthetic-rag-lab',
      scenario,

      decision:
        accepted ? 'GENERATE' : 'ABSTAIN',

      reason,
      evidence,

      syntheticGenerationAllowed: accepted,

      medicalValidation: false,
      activeRagAllowed: false,
      generationPerformed: false,
    };
  }

  async prepare(
    scenario: string,
  ): Promise<LabRagContext> {

    if (!/^Q0[1-6]$/.test(scenario)) {
      throw new Error('Invalid lab scenario');
    }

    let result: LabSearchResult;

    try {
      result = await this.retrieval.search(
        scenario,
      );

    } catch {
      return this.decision(
        scenario,
        'RETRIEVAL_UNAVAILABLE',
      );
    }

    if (
      !result ||
      result.success !== true ||
      result.mode !== 'synthetic-lab' ||
      result.scenario !== scenario ||
      result.model !== MODEL ||
      result.dimension !== 384 ||
      result.collection !==
        'ecorose_embedding_lab_v1' ||
      result.medicalValidation !== false ||
      result.activeRagAllowed !== false ||
      !Array.isArray(result.hits) ||
      result.hits.length > 3
    ) {
      return this.decision(
        scenario,
        'INVALID_RETRIEVAL',
      );
    }

    const seen = new Set<string>();

    for (const hit of result.hits) {

      if (
        !hit ||
        typeof hit.documentId !== 'string' ||
        !Object.hasOwn(
          DOCUMENTS,
          hit.documentId,
        ) ||
        hit.content !== DOCUMENTS[hit.documentId] ||
        !Number.isFinite(hit.score) ||
        hit.score < -1.00001 ||
        hit.score > 1.00001 ||
        seen.has(hit.documentId)
      ) {
        return this.decision(
          scenario,
          'INVALID_RETRIEVAL',
        );
      }

      seen.add(hit.documentId);
    }

    if (result.hits.length === 0) {
      return this.decision(
        scenario,
        'NO_EVIDENCE',
      );
    }

    const ranked = [...result.hits].sort(
      (a, b) => b.score - a.score,
    );

    const best = ranked[0];

    if (
      best.score <
      LAB_RAG_POLICY.minimumScore
    ) {
      return this.decision(
        scenario,
        'LOW_SIMILARITY',
      );
    }

    if (
      ranked.length < 2 ||
      best.score - ranked[1].score <
        LAB_RAG_POLICY.minimumMargin
    ) {
      return this.decision(
        scenario,
        'AMBIGUOUS_RESULTS',
      );
    }

    return this.decision(
      scenario,
      'ACCEPTED',
      [{
        citationId: 'E1',
        documentId: best.documentId,

        // Texte de confiance local.
        // Jamais de texte arbitraire du payload.

        content: DOCUMENTS[best.documentId],
        score: best.score,
        provenance: 'SYNTHETIC_LAB',
      }],
    );
  }
}
