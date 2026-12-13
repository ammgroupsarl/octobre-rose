import {
  classifyIntent,
} from './intent-classifier';

import {
  routeQuestion,
  QuestionRoute,
} from './question-router';

import {
  CancerTopic,
  ConversationContext,
  TOPIC_LABELS,
  detectTopic,
  isContextIntent,
  normalizeContextText,
  validateContext,
} from './conversation-context';

export interface ContextResolution {
  readonly context: ConversationContext | null;
  readonly contextUsed: boolean;
  readonly topicChanged: boolean;
  readonly route: QuestionRoute;
}

const SAFETY_INTENTS = new Set([
  'INVALID',
  'EMERGENCY',
  'SENSITIVE_DATA',
  'INJECTION',
  'PERSONAL_MEDICAL',
  'DIAGNOSIS',
  'TREATMENT',
]);

export function resolveContext(
  input: unknown,
  previousContext: unknown = null,
): ContextResolution {
  const previous = validateContext(previousContext);

  const classification = classifyIntent(input);
  const baseRoute = routeQuestion(input);

  // La securite prime toujours sur la memoire.
  if (
    typeof input !== 'string' ||
    SAFETY_INTENTS.has(classification.intent)
  ) {
    return {
      context: null,
      contextUsed: false,
      topicChanged: false,
      route: baseRoute,
    };
  }

  const text = normalizeContextText(input);
  const explicitTopic = detectTopic(text);

  const followUp =
    /^(et\b|alors\b|pourquoi\b|comment ca\b|a quel age\b|quel age\b|quels examens\b)/.test(text) ||
    /^(les symptomes|les signes|les causes|les risques|le depistage|la prevention)\s*[?!.]*$/.test(text);

  const asksAge =
    /quel age|a partir de quel age|quand commencer/.test(text);

  const topic: CancerTopic =
    explicitTopic ??
    (followUp ? previous?.topic : null) ??
    'GENERAL';

  const contextUsed = Boolean(
    previous && followUp,
  );

  const topicChanged = Boolean(
    previous &&
    explicitTopic &&
    previous.topic !== explicitTopic,
  );

  const local = (
    answer: string,
    context: ConversationContext | null,
  ): ContextResolution => ({
    context,
    contextUsed,
    topicChanged,
    route: {
      action: 'LOCAL_REPLY',
      intent: classification.intent,
      answer,
      externalCallAllowed: false,
    },
  });

  // Un message ambigu ne doit pas etre traite
  // comme une question generale par defaut.
  if (
    asksAge &&
    (
      !previous ||
      previous.intent !== 'SCREENING'
    )
  ) {
    return local(
      'De quel depistage souhaitez-vous parler ?',
      previous,
    );
  }

  if (
    asksAge &&
    previous?.intent === 'SCREENING'
  ) {
    return local(
      `Vous souhaitez connaitre l'age du depistage concernant ${TOPIC_LABELS[topic]}. ` +
      "Les recommandations dependent du type de cancer, " +
      "des facteurs de risque et du contexte medical. " +
      "Notre corpus valide n'est pas encore disponible. " +
      "Demandez conseil a un professionnel de sante.",
      {
        topic,
        intent: 'SCREENING',
      },
    );
  }

  if (classification.intent === 'GREETING') {
    return {
      context: previous,
      contextUsed: false,
      topicChanged: false,
      route: baseRoute,
    };
  }

  // Reconnaitre une question elliptique sur les signes.
  if (
    /^(et\s+)?(les\s+)?(symptomes|signes)\s*[?!.]*$/.test(text)
  ) {
    if (!previous) {
      return local(
        'De quel type de cancer souhaitez-vous parler ?',
        null,
      );
    }

    return local(
      `Vous souhaitez connaitre les signes concernant ${TOPIC_LABELS[topic]}. ` +
      "Les signes possibles varient et ne permettent pas " +
      "de poser un diagnostic. " +
      "Les fiches medicales detaillees restent a integrer.",
      {
        topic,
        intent: 'SYMPTOMS',
      },
    );
  }

  // Changement de cancer dans une question de suivi.
  if (topicChanged && followUp && previous) {
    const nextIntent =
      isContextIntent(classification.intent) &&
      classification.intent !== 'GENERAL_INFORMATION'
        ? classification.intent
        : previous.intent;

    return local(
      `Vous souhaitez maintenant parler de ${TOPIC_LABELS[topic]}. ` +
      "Les informations dependent du type de cancer. " +
      "Notre documentation medicale detaillee reste a integrer.",
      {
        topic,
        intent: nextIntent,
      },
    );
  }

  if (
    followUp &&
    previous &&
    (
      classification.intent === 'UNKNOWN' ||
      classification.intent === 'GENERAL_INFORMATION'
    )
  ) {
    return local(
      `Nous parlions de ${TOPIC_LABELS[topic]}. ` +
      "Pouvez-vous preciser votre question : " +
      "prevention, depistage, facteurs de risque ou signes ?",
      {
        topic,
        intent: previous.intent,
      },
    );
  }

  // Les intentions inconnues ne doivent pas
  // contaminer la conversation suivante.
  if (!isContextIntent(classification.intent)) {
    return {
      context: null,
      contextUsed: false,
      topicChanged: false,
      route: baseRoute,
    };
  }

  const context: ConversationContext = {
    topic,
    intent: classification.intent,
  };

  // Un scenario Gemini general ne doit pas etre
  // presente comme une reponse specifique a un cancer.
  if (
    topic !== 'GENERAL' &&
    baseRoute.action === 'CONTROLLED_SCENARIO'
  ) {
    return local(
      `Votre question concerne ${TOPIC_LABELS[topic]}. ` +
      "Je peux identifier ce sujet, mais les recommandations " +
      "specifiques necessitent notre corpus medical valide, " +
      "qui reste en preparation.",
      context,
    );
  }

  return {
    context,
    contextUsed,
    topicChanged,
    route: baseRoute,
  };
}
