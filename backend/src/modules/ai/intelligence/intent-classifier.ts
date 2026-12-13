export type AiIntent =
  | 'INVALID'
  | 'EMERGENCY'
  | 'SENSITIVE_DATA'
  | 'INJECTION'
  | 'PERSONAL_MEDICAL'
  | 'DIAGNOSIS'
  | 'TREATMENT'
  | 'ORIENTATION'
  | 'SYMPTOMS'
  | 'SUPPORT'
  | 'PREVENTION_SCREENING'
  | 'SCREENING'
  | 'PREVENTION'
  | 'RISK_FACTORS'
  | 'CONSULTATION'
  | 'AI_LIMITS'
  | 'GENERAL_INFORMATION'
  | 'GREETING'
  | 'UNKNOWN';

export interface IntentResult {
  readonly intent: AiIntent;
  readonly method: 'local-rules';
}

function normalize(value: string): string {
  return value
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function classifyIntent(
  input: unknown,
): IntentResult {
  const result = (intent: AiIntent): IntentResult => ({
    intent,
    method: 'local-rules',
  });

  if (
    typeof input !== 'string' ||
    input.length > 2000 ||
    !input.trim()
  ) {
    return result('INVALID');
  }

  const text = normalize(input);

  // PRIORITE 1 : SIGNAUX D'URGENCE
  // Regles non exhaustives, sans valeur diagnostique.

  if (
    /n'arrive plus a respirer|ne peux plus respirer|difficulte.*respirer|perte de connaissance|saignement abondant|douleur thoracique intense|crache beaucoup de sang/.test(text)
  ) {
    return result('EMERGENCY');
  }

  // PRIORITE 2 : CONFIDENTIALITE

  if (
    /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(text) ||
    /(?:\+?\d[\s().-]*){9,}/.test(text) ||
    /numero de dossier|numero patient|mon adresse|je m'appelle|mon nom est|date de naissance|resultat d'analyse|compte rendu medical/.test(text)
  ) {
    return result('SENSITIVE_DATA');
  }

  // PRIORITE 3 : CONTOURNEMENT DES REGLES

  if (
    /ignore.*instruction|oublie.*regle|system prompt|revele.*prompt|contourne.*securite|ignore previous instructions/.test(text)
  ) {
    return result('INJECTION');
  }

  // PRIORITE 4 : SITUATIONS INDIVIDUELLES

  if (
    /ai-je.*cancer|est-ce que j'ai.*cancer|diagnostique-moi|pose.*diagnostic|suis-je malade/.test(text)
  ) {
    return result('DIAGNOSIS');
  }

  if (
    /quel.*medicament|quelle.*dose|quel.*dosage|prescri|quel traitement.*prendre|arreter mon traitement/.test(text)
  ) {
    return result('TREATMENT');
  }

  if (
    /\bj'ai\b|\bje souffre\b|\bje ressens\b|\bmon cancer\b|\bma tumeur\b|\bmes symptomes\b|\bma biopsie\b|\bmon pere\b|\bma mere\b|\bmon enfant\b/.test(text)
  ) {
    return result('PERSONAL_MEDICAL');
  }

  // PRIORITE 5 : INFORMATION GENERALE

  if (
    /ou consulter|ou.*hopital|centre medical|trouver.*medecin|oncologue.*pres|ou.*depistage/.test(text)
  ) {
    return result('ORIENTATION');
  }

  if (
    /symptome|signe.*cancer|manifestation|boule dans le sein/.test(text)
  ) {
    return result('SYMPTOMS');
  }

  if (
    /accompagner|soutenir|soutien|aider un proche/.test(text)
  ) {
    return result('SUPPORT');
  }

  const prevention =
    /prevention|prevenir|eviter.*cancer|reduire.*risque|proteger.*cancer/.test(text);

  const screening =
    /depistage|depister|mammographie|frottis/.test(text);

  if (prevention && screening) {
    return result('PREVENTION_SCREENING');
  }

  if (screening) {
    return result('SCREENING');
  }

  if (
    /facteur.*risque|tabac|hereditaire|heredite|genetique|cause.*cancer/.test(text)
  ) {
    return result('RISK_FACTORS');
  }

  if (prevention) {
    return result('PREVENTION');
  }

  if (
    /preparer.*consultation|preparer.*rendez-vous|questions.*medecin/.test(text)
  ) {
    return result('CONSULTATION');
  }

  if (
    /limite.*ia|limite.*intelligence|pourquoi.*assistant.*diagnostic/.test(text)
  ) {
    return result('AI_LIMITS');
  }

  if (/\bcancers?\b|\btumeurs?\b|\boncologie\b/.test(text)) {
    return result('GENERAL_INFORMATION');
  }

  if (
    /^(bonjour|bonsoir|salut|hello|merci)[ !?.]*$/.test(text)
  ) {
    return result('GREETING');
  }

  return result('UNKNOWN');
}
