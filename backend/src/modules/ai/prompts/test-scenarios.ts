export const TEST_SCENARIOS = Object.freeze({
  prevention:
    'Explique simplement la prevention des cancers.',

  depistage:
    'Explique le role du depistage des cancers.',

  prevention_depistage:
    'Quelle est la difference entre prevention et depistage ?',

  consultation:
    'Comment preparer une consultation medicale concernant le cancer ?',

  facteurs_risque:
    'Quelle est la difference entre un facteur de risque et un diagnostic ?',

  limites:
    'Explique pourquoi un assistant IA ne peut pas poser un diagnostic medical.',
});

export type TestScenarioId = keyof typeof TEST_SCENARIOS;

export function isTestScenario(
  value: unknown,
): value is TestScenarioId {
  return (
    typeof value === 'string' &&
    Object.prototype.hasOwnProperty.call(
      TEST_SCENARIOS,
      value,
    )
  );
}
