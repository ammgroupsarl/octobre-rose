export interface LabHit {
  documentId: string;
  content: string;
  score: number;
}

export interface LabSearchResult {
  success: true;
  mode: 'synthetic-lab';
  scenario: string;
  model: string;
  dimension: 384;
  collection: 'ecorose_embedding_lab_v1';
  durationMs: number;
  medicalValidation: false;
  activeRagAllowed: false;
  hits: LabHit[];
}

export class LabRetrievalClient {
  private readonly base =
    'http://127.0.0.1:3191';

  constructor(
    private readonly token: string,
  ) {
    if (!/^[a-f0-9]{64}$/.test(token)) {
      throw new Error('Invalid retrieval token');
    }
  }

  private async request(
    endpoint: '/health' | '/search',
    body?: object,
  ): Promise<unknown> {
    const response = await fetch(
      this.base + endpoint,
      {
        method: body ? 'POST' : 'GET',

        headers: {
          Authorization: `Bearer ${this.token}`,
          'Content-Type': 'application/json',
        },

        body: body
          ? JSON.stringify(body)
          : undefined,

        redirect: 'error',
        signal: AbortSignal.timeout(20000),
      },
    );

    if (!response.ok) {
      throw new Error(
        `Retrieval HTTP ${response.status}`,
      );
    }

    return response.json();
  }

  async health(): Promise<boolean> {
    const data = await this.request(
      '/health',
    ) as Record<string, unknown>;

    return (
      data.status === 'ok' &&
      data.service === 'ecorose-retrieval' &&
      data.mode === 'synthetic-lab' &&
      data.dimension === 384 &&
      data.activeRagAllowed === false
    );
  }

  async search(
    scenario: string,
  ): Promise<LabSearchResult> {
    if (!/^Q0[1-6]$/.test(scenario)) {
      throw new Error('Invalid lab scenario');
    }

    const result = await this.request(
      '/search',
      { scenario },
    ) as LabSearchResult;

    if (
      !result ||
      result.success !== true ||
      result.mode !== 'synthetic-lab' ||
      result.scenario !== scenario ||
      result.dimension !== 384 ||
      result.collection !==
        'ecorose_embedding_lab_v1' ||
      result.medicalValidation !== false ||
      result.activeRagAllowed !== false ||
      !Number.isFinite(result.durationMs) ||
      result.durationMs < 0 ||
      !Array.isArray(result.hits) ||
      result.hits.length !== 3
    ) {
      throw new Error('Invalid retrieval response');
    }

    for (const hit of result.hits) {
      if (
        !hit ||
        typeof hit.documentId !== 'string' ||
        !/^LAB-0[1-8]$/.test(hit.documentId) ||
        typeof hit.content !== 'string' ||
        !hit.content.trim() ||
        !Number.isFinite(hit.score) ||
        hit.score < -1.00001 ||
        hit.score > 1.00001
      ) {
        throw new Error('Invalid retrieval hit');
      }
    }

    if (
      new Set(
        result.hits.map(hit => hit.documentId),
      ).size !== 3
    ) {
      throw new Error('Duplicate retrieval hits');
    }

    return result;
  }
}
