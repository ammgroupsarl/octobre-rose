export const CANCER_TOPICS = [
  'GENERAL',
  'BREAST',
  'CERVICAL',
  'PROSTATE',
  'LUNG',
  'COLORECTAL',
  'LIVER',
  'SKIN',
  'BLOOD',
] as const;

export type CancerTopic =
  typeof CANCER_TOPICS[number];

export const CONTEXT_INTENTS = [
  'GENERAL_INFORMATION',
  'PREVENTION',
  'SCREENING',
  'PREVENTION_SCREENING',
  'RISK_FACTORS',
  'SYMPTOMS',
  'CONSULTATION',
  'SUPPORT',
] as const;

export type ContextIntent =
  typeof CONTEXT_INTENTS[number];

export interface ConversationContext {
  readonly topic: CancerTopic;
  readonly intent: ContextIntent;
}

export const TOPIC_LABELS:
  Readonly<Record<CancerTopic, string>> = Object.freeze({
    GENERAL: 'les cancers',
    BREAST: 'le cancer du sein',
    CERVICAL: 'le cancer du col de l\u0027uterus',
    PROSTATE: 'le cancer de la prostate',
    LUNG: 'le cancer du poumon',
    COLORECTAL: 'le cancer colorectal',
    LIVER: 'le cancer du foie',
    SKIN: 'le cancer de la peau',
    BLOOD: 'les cancers du sang',
  });

export function isContextIntent(
  value: unknown,
): value is ContextIntent {
  return CONTEXT_INTENTS.some(
    intent => intent === value,
  );
}

export function validateContext(
  value: unknown,
): ConversationContext | null {
  if (
    !value ||
    typeof value !== 'object' ||
    Array.isArray(value)
  ) {
    return null;
  }

  const record = value as Record<string, unknown>;

  if (
    Object.keys(record).length !== 2 ||
    !Object.hasOwn(record, 'topic') ||
    !Object.hasOwn(record, 'intent')
  ) {
    return null;
  }

  const topic = record.topic;
  const intent = record.intent;

  if (
    !CANCER_TOPICS.some(item => item === topic) ||
    !isContextIntent(intent)
  ) {
    return null;
  }

  return Object.freeze({
    topic: topic as CancerTopic,
    intent,
  });
}

export function normalizeContextText(
  value: string,
): string {
  return value
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .replace(/[\u2018\u2019]/g, "'")
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

export function detectTopic(
  input: string,
): CancerTopic | null {
  const text = normalizeContextText(input);

  const patterns:
    Array<[CancerTopic, RegExp]> = [
      ['BREAST', /\bseins?\b|mammographie/],
      ['CERVICAL', /col.*uterus|cervico-uterin|cervical/],
      ['PROSTATE', /\bprostate\b/],
      ['LUNG', /\bpoumons?\b|cancer pulmonaire/],
      ['COLORECTAL', /colorectal|\bcolon\b|\brectum\b/],
      ['LIVER', /\bfoie\b|hepatocarcinome/],
      ['SKIN', /melanome|cancer.*peau/],
      ['BLOOD', /leucemie|lymphome|cancer.*sang/],
    ];

  const matches = patterns.filter(
    ([, pattern]) => pattern.test(text),
  );

  // Ne pas choisir arbitrairement entre plusieurs cancers.
  if (matches.length > 1) {
    return null;
  }

  return matches[0]?.[0] ?? null;
}
