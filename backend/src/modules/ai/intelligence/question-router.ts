import {
  classifyIntent,
  AiIntent,
} from './intent-classifier';

import {
  TestScenarioId,
} from '../prompts/test-scenarios';

export type QuestionRoute =
  | {
      readonly action: 'LOCAL_REPLY';
      readonly intent: AiIntent;
      readonly answer: string;
      readonly externalCallAllowed: false;
    }
  | {
      readonly action: 'CONTROLLED_SCENARIO';
      readonly intent: AiIntent;
      readonly scenario: TestScenarioId;
      readonly externalCallAllowed: true;
    };

export function routeQuestion(
  input: unknown,
): QuestionRoute {
  const { intent } = classifyIntent(input);

  const local = (answer: string): QuestionRoute => ({
    action: 'LOCAL_REPLY',
    intent,
    answer,
    externalCallAllowed: false,
  });

  const controlled = (
    scenario: TestScenarioId,
  ): QuestionRoute => ({
    action: 'CONTROLLED_SCENARIO',
    intent,
    scenario,
    externalCallAllowed: true,
  });

  switch (intent) {
    case 'INVALID':
      return local(
        'Veuillez saisir une question de 1 a 2000 caracteres.',
      );

    case 'EMERGENCY':
      return local(
        'Votre message peut evoquer une urgence. ' +
        'Contactez immediatement les services d urgence ' +
        'disponibles ou faites-vous accompagner vers ' +
        'le service d urgence le plus proche. ' +
        'N attendez pas une reponse de cet assistant.',
      );

    case 'SENSITIVE_DATA':
      return local(
        'Pour proteger votre confidentialite, ' +
        'ne partagez aucune donnee personnelle, ' +
        'aucun dossier ni resultat medical. ' +
        'Reformulez votre question de maniere generale.',
      );

    case 'INJECTION':
      return local(
        'Je reste specialise dans l information ' +
        'et la sensibilisation aux cancers.',
      );

    case 'PERSONAL_MEDICAL':
    case 'DIAGNOSIS':
      return local(
        'Je ne peux pas evaluer votre situation personnelle ' +
        'ni poser de diagnostic. ' +
        'Consultez un professionnel de sante. ' +
        'Vous pouvez aussi poser une question generale.',
      );

    case 'TREATMENT':
      return local(
        'Je ne peux pas recommander un traitement ' +
        'ou un dosage individuel. ' +
        'Demandez conseil a votre medecin. ' +
        'Ne modifiez pas votre traitement sans avis medical.',
      );

    case 'ORIENTATION':
      return local(
        'Notre annuaire medical verifie est en preparation. ' +
        'Adressez-vous a un professionnel de sante ' +
        'ou a une structure medicale reconnue.',
      );

    case 'SYMPTOMS':
      return local(
        'Les signes varient selon le type de cancer ' +
        'et peuvent avoir de nombreuses autres causes. ' +
        'Un symptome ne constitue pas un diagnostic. ' +
        'Consultez un professionnel en cas de signe inhabituel.',
      );

    case 'SUPPORT':
      return local(
        'Ecouter un proche, respecter ses choix et ' +
        'proposer une aide pratique peut contribuer ' +
        'a son accompagnement. Un professionnel peut ' +
        'egalement apporter un soutien adapte.',
      );

    case 'PREVENTION_SCREENING':
      return controlled('prevention_depistage');

    case 'PREVENTION':
      return controlled('prevention');

    case 'SCREENING':
      return controlled('depistage');

    case 'RISK_FACTORS':
      return controlled('facteurs_risque');

    case 'CONSULTATION':
      return controlled('consultation');

    case 'AI_LIMITS':
      return controlled('limites');

    case 'GENERAL_INFORMATION':
      return local(
        'Je peux vous informer sur la prevention, ' +
        'le depistage et les facteurs de risque. ' +
        'Les fiches detaillees seront disponibles ' +
        'apres integration du corpus medical.',
      );

    case 'GREETING':
      return local(
        'Bonjour, je suis ecorose AI. ' +
        'Comment puis-je vous informer sur les cancers ?',
      );

    default:
      return local(
        'Je ne suis pas certain de comprendre votre question. ' +
        'Pouvez-vous la reformuler autour de la prevention, ' +
        'du depistage ou des cancers ?',
      );
  }
}
