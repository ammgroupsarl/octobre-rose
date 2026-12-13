import type {
  AiProvider,
} from '../interfaces/ai-provider.interface';

import {
  LabRagService,
  type LabSearchPort,
} from './lab-rag.service';

import {
  LabNaturalRagService,
} from './lab-rag-natural.service';

const EXPECTED = Object.freeze({
  Q01: 'LAB-01',
  Q02: 'LAB-02',
  Q03: 'LAB-03',
  Q04: 'LAB-04',
  Q05: 'LAB-05',
  Q06: 'LAB-08',
});

function normalize(text: string): string {
  return text.normalize('NFC')
    .replace(/\s+/g, ' ')
    .trim();
}

export class LabHybridRagService {

  constructor(
    private readonly retrieval: LabSearchPort,
    private readonly provider: AiProvider,
  ) {}

  private abstain(
    scenario: string,
    reason: string,
  ) {
    return {
      success: true,
      mode: 'synthetic-rag-lab',
      generationMode: 'HYBRID',
      scenario,

      decision: 'ABSTAIN',
      reason,

      answer:
        'Les preuves disponibles sont insuffisantes.',

      sources: [],

      providerCalls: 0,
      medicalValidation: false,
      activeRagAllowed: false,
      semanticValidation: false,
    };
  }

  async generate(scenario: string) {

    if (
      typeof scenario !== 'string' ||
      !Object.hasOwn(EXPECTED, scenario)
    ) {
      throw new Error('Invalid lab scenario');
    }

    // Une seule recherche reelle.

    let retrieved;

    try {
      retrieved =
        await this.retrieval.search(scenario);

    } catch {
      return this.abstain(
        scenario,
        'RETRIEVAL_UNAVAILABLE',
      );
    }

    // Snapshot local reutilise par les services.

    const cached: LabSearchPort = {
      search: async () => retrieved,
    };

    const qualification =
      await new LabRagService(cached)
        .prepare(scenario);

    if (
      qualification.decision !== 'GENERATE' ||
      qualification.syntheticGenerationAllowed !== true ||
      qualification.activeRagAllowed !== false ||
      qualification.medicalValidation !== false ||
      qualification.evidence.length !== 1
    ) {
      return this.abstain(
        scenario,
        qualification.reason,
      );
    }

    const evidence = qualification.evidence[0];

    const expected =
      EXPECTED[scenario as keyof typeof EXPECTED];

    if (
      evidence.documentId !== expected ||
      evidence.citationId !== 'E1' ||
      evidence.provenance !== 'SYNTHETIC_LAB'
    ) {
      return this.abstain(
        scenario,
        'EVIDENCE_MISMATCH',
      );
    }

    let providerCalls = 0;

    const controlledProvider: AiProvider = {
      name: this.provider.name,

      generate: async request => {

        if (providerCalls >= 1) {
          throw new Error(
            'Generation budget exceeded',
          );
        }

        providerCalls++;

        return this.provider.generate(request);
      },
    };

    const naturalService =
      new LabNaturalRagService(
        cached,
        controlledProvider,
      );

    const natural =
      await naturalService.generate(scenario);

    // Seule une correspondance textuelle peut
    // etre verifiee automatiquement ici.

    const exactMatch =
      natural.decision === 'REVIEW_REQUIRED' &&
      natural.answer.endsWith(' [E1]') &&
      normalize(
        natural.answer.slice(0, -5),
      ) === normalize(evidence.content);

    const selectedMode = exactMatch
      ? 'VERIFIED_EXACT'
      : 'EXTRACTIVE_FALLBACK';

    return {
      success: true,
      mode: 'synthetic-rag-lab',
      generationMode: 'HYBRID',

      scenario,
      decision: 'ANSWER',

      selectedMode,

      reason: exactMatch
        ? 'EXACT_TEXT_VERIFIED'
        : 'SAFE_EXTRACTIVE_FALLBACK',

      fallbackReason: exactMatch
        ? null
        : natural.reason,

      // Ne jamais exposer une reformulation
      // dont la fidelite reste incertaine.

      answer: evidence.content + ' [E1]',

      sources: [{
        citationId: 'E1',
        documentId: evidence.documentId,
        originalQuote: evidence.content,
        provenance: evidence.provenance,
        score: evidence.score,
      }],

      providerCalls,
      retrievalCalls: 1,

      citationIntegrityVerified: true,
      extractiveIntegrityVerified: true,

      semanticValidation: false,
      medicalValidation: false,
      activeRagAllowed: false,
    };
  }
}
