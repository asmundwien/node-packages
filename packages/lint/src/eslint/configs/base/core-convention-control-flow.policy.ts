import { materializeRules } from '../../configuration/materialize-rules.ts';

import { coreConventionRulesOptions } from './core-convention.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const coreConventionControlFlowRules = materializeRules({
  'default-case-last': {
    configuration: ['error', ...coreConventionRulesOptions['default-case-last']],
    explanation: 'Put switch defaults last so reviewers find fallback behavior in a predictable position.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-alert': {
    configuration: ['error', ...coreConventionRulesOptions['no-alert']],
    explanation:
      'Avoid alert(), confirm(), and prompt() so generated UI behavior does not introduce browser modal dialogs as an alternate interaction convention.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-console': {
    configuration: ['error', ...coreConventionRulesOptions['no-console']],
    explanation:
      'Keep console calls out of generated source so diagnostics do not introduce an unstructured alternate output convention.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-empty-static-block': {
    configuration: ['error', ...coreConventionRulesOptions['no-empty-static-block']],
    explanation: 'Remove empty static blocks so class declarations do not imply initialization work that never occurs.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-extra-boolean-cast': {
    configuration: ['error', ...coreConventionRulesOptions['no-extra-boolean-cast']],
    explanation:
      'Omit redundant boolean casts in conditions so reviewers inspect the predicate without an unnecessary conversion layer.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-extra-label': {
    configuration: ['error', ...coreConventionRulesOptions['no-extra-label']],
    explanation:
      'Remove labels unnecessary to an exit target so explicit labels identify control flow that actually needs naming.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-labels': {
    configuration: ['error', ...coreConventionRulesOptions['no-labels']],
    explanation:
      'Avoid labeled statements so generated control flow follows ordinary structured loop and branch conventions.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-lone-blocks': {
    configuration: ['error', ...coreConventionRulesOptions['no-lone-blocks']],
    explanation:
      'Remove unnecessary blocks so reviewers do not infer a meaningful scope boundary where none is needed.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-lonely-if': {
    configuration: ['error', ...coreConventionRulesOptions['no-lonely-if']],
    explanation:
      'Use else if instead of an else containing only if so generated branch chains have one selected layout.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-plusplus': {
    configuration: ['error', ...coreConventionRulesOptions['no-plusplus']],
    explanation:
      'Use explicit assignment updates instead of ++ or -- so reviewers do not need to distinguish prefix and postfix result semantics.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-return-assign': {
    configuration: ['error', ...coreConventionRulesOptions['no-return-assign']],
    explanation:
      "Separate assignment from returned values so reviewers can distinguish state updates from the function's output contract.",
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-sequences': {
    configuration: ['error', ...coreConventionRulesOptions['no-sequences']],
    explanation:
      'Use separate expressions instead of comma operators so reviewers do not overlook effects hidden inside a value expression.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-unneeded-ternary': {
    configuration: ['error', ...coreConventionRulesOptions['no-unneeded-ternary']],
    explanation:
      'Use direct boolean or fallback expressions instead of redundant ternaries so reviewers inspect the effective value operation.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-unused-labels': {
    configuration: ['error', ...coreConventionRulesOptions['no-unused-labels']],
    explanation: 'Remove unused labels so reviewers do not infer a jump target that no control-flow statement uses.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-useless-catch': {
    configuration: ['error', ...coreConventionRulesOptions['no-useless-catch']],
    explanation:
      'Remove catch clauses that only rethrow unchanged errors so visible handlers identify actual recovery or translation.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-useless-return': {
    configuration: ['error', ...coreConventionRulesOptions['no-useless-return']],
    explanation: 'Remove redundant returns so explicit exits identify control flow that changes execution.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-void': {
    configuration: ['error', ...coreConventionRulesOptions['no-void']],
    explanation:
      'Permit standalone void only to mark deliberate result discard; keep it out of value expressions where it hides the resulting undefined value.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'require-await': {
    configuration: ['error', ...coreConventionRulesOptions['require-await']],
    explanation:
      'Reserve async for functions containing await so promise-returning boundaries are not added through an unexplained async marker.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  yoda: {
    configuration: ['error', ...coreConventionRulesOptions.yoda],
    explanation: 'Put values before comparison constants so generated comparisons follow one reading order.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
} satisfies RuleDecisions);
