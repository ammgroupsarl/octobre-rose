import type { DraftDocumentaryService } from './draft-documentary.service';

const TOPICS = [
  { id: 'M01', label: 'Cancer du sein', question: 'Que signifie cancer du sein ?', url: '/cancer-sein.html' },
  { id: 'M02', label: 'Cancer du col de l’utérus', question: 'Quels changements peuvent conduire à demander un examen du col de l’utérus ?', url: '/cancer-col-uterus.html' },
  { id: 'M03', label: 'Cancer colorectal', question: 'Comment est recherché le cancer colorectal ?', url: '/cancer-colorectal.html' },
  { id: 'M04', label: 'Cancer de la prostate', question: 'Comment est défini le cancer de la prostate ?', url: '/cancer-prostate.html' },
  { id: 'M05', label: 'Cancer du poumon', question: 'Quels examens sont utilisés pour le cancer du poumon ?', url: '/cancer-poumon.html' },
  { id: 'M06', label: 'Antécédents familiaux', question: 'Comment organiser l’historique de cancer dans ma famille ?', url: '/antecedents-familiaux.html' },
  { id: 'M07', label: 'Soutien', question: 'Comment accompagner un proche atteint de cancer ?', url: '/soutien.html' },
] as const;

function record(v: unknown): Record<string, unknown> {
  if (!v || typeof v !== 'object' || Array.isArray(v)) throw new Error('Invalid preview input');
  return v as Record<string, unknown>;
}
function exact(o: Record<string, unknown>, names: string[]) {
  return Object.keys(o).length === names.length && names.every(k => Object.hasOwn(o,k));
}

export class DraftConversationService {
  private readonly documentary: Pick<DraftDocumentaryService, 'answer'>;
  constructor(documentary: Pick<DraftDocumentaryService, 'answer'>) {
    this.documentary = documentary;
  }

  async turn(input: unknown, context: unknown = null) {
    const action = record(input);
    if (typeof action.action !== 'string') throw new Error('Invalid preview action');
    // No free text, patient input, persistent state, or public route.
    if (!exact(action, action.action === 'SELECT' ? ['action','topic'] : ['action'])) {
      throw new Error('Invalid preview input');
    }
    const flags = {
      mode: 'private-documentary-conversation', medicalValidation: false,
      activeRagAllowed: false, publicationAllowed: false,
      acceptsPatientData: false, externalCallAttempted: false,
      generationPerformed: false,
    };
    const base = {
      ...flags,
      answer: null as string | null,
      citations: [] as unknown[],
      referenceCandidates: [] as unknown[],
      preliminaryEvidence: [] as unknown[],
    };
    if (action.action === 'START' || action.action === 'RESET') {
      return { ...base, decision: 'CHOOSE_TOPIC', context: null,
        message: 'Choisissez un sujet pour la consultation documentaire privée.',
        options: TOPICS.map(({id,label}) => ({id,label})) };
    }
    if (action.action === 'SELECT') {
      const topic = TOPICS.find(t => t.id === action.topic);
      if (!topic) throw new Error('Invalid preview topic');
      return { ...base, decision: 'QUESTION_AVAILABLE', context: {topic: topic.id},
        message: topic.label, question: topic.question, resource: topic.url };
    }
    if (action.action !== 'ASK' && action.action !== 'SOURCES') {
      throw new Error('Invalid preview action');
    }
    if (context === null || context === undefined) {
      return { ...base, decision: 'CHOOSE_TOPIC', context: null,
        message: 'Choisissez un sujet avant de consulter les documents.',
        options: TOPICS.map(({id,label}) => ({id,label})) };
    }
    const previous = record(context);
    if (!exact(previous,['topic'])) throw new Error('Invalid preview context');
    const topic = TOPICS.find(t => t.id === previous.topic);
    if (!topic) throw new Error('Invalid preview context');
    const next = { ...base, context: {topic: topic.id}, question: topic.question, resource: topic.url };
    try {
      const result = await this.documentary.answer(topic.id);
      if (result.decision === 'REVIEW_REQUIRED') {
        return { ...next, decision: 'REVIEW_REQUIRED',
          message: 'Ce passage ne peut pas encore être présenté comme une réponse sourcée.' };
      }
      if (result.decision !== 'DRAFT_EXTRACT' || typeof result.answer !== 'string' ||
          !Array.isArray(result.citations) || !Array.isArray(result.referenceCandidates) ||
          !Array.isArray(result.preliminaryEvidence)) throw new Error('Invalid documentary extract');
      return { ...next,
        decision: action.action === 'SOURCES' ? 'SOURCE_CANDIDATES' : 'DRAFT_EXTRACT',
        message: 'Brouillon documentaire privé ; références candidates, non validées médicalement.',
        answer: action.action === 'SOURCES' ? null : result.answer,
        citations: result.citations, referenceCandidates: result.referenceCandidates,
        preliminaryEvidence: result.preliminaryEvidence };
    } catch {
      return { ...next, decision: 'UNAVAILABLE',
        message: 'La documentation est momentanément indisponible. Aucun extrait n’est affiché.' };
    }
  }
}
