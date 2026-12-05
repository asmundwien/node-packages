import { materializeRules } from '../../configuration/materialize-rules.ts';

import { unicornRedundancyRulesOptions } from './unicorn-redundancy.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const unicornRedundancyRules = materializeRules({
  'unicorn/no-useless-boolean-cast': {
    configuration: ['error', ...unicornRedundancyRulesOptions['unicorn/no-useless-boolean-cast']],
    explanation:
      'Omit redundant Boolean() in array predicates so reviewers see the predicate itself; core separately covers boolean control contexts.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-useless-coercion': {
    configuration: ['error', ...unicornRedundancyRulesOptions['unicorn/no-useless-coercion']],
    explanation:
      'Remove coercions of values already in the target type so reviewers do not infer an actual representation change.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-useless-collection-argument': {
    configuration: ['error', ...unicornRedundancyRulesOptions['unicorn/no-useless-collection-argument']],
    explanation:
      'Omit ineffective collection arguments and fallbacks so constructor inputs express actual initial contents.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-useless-concat': {
    configuration: ['error', ...unicornRedundancyRulesOptions['unicorn/no-useless-concat']],
    explanation:
      'Combine adjacent literal fragments so reviewers read the resulting text directly rather than reconstructing concatenation.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-useless-continue': {
    configuration: ['error', ...unicornRedundancyRulesOptions['unicorn/no-useless-continue']],
    explanation:
      'Remove redundant continue statements so explicit loop exits identify control flow that changes execution.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-useless-delete-check': {
    configuration: ['error', ...unicornRedundancyRulesOptions['unicorn/no-useless-delete-check']],
    explanation:
      'Delete optional properties directly in matched cases so reviewers do not infer that a redundant existence guard changes behavior.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-useless-error-capture-stack-trace': {
    configuration: ['error', ...unicornRedundancyRulesOptions['unicorn/no-useless-error-capture-stack-trace']],
    explanation:
      'Omit redundant captureStackTrace() calls so manual stack handling identifies cases that actually need customization.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-useless-fallback-in-spread': {
    configuration: ['error', ...unicornRedundancyRulesOptions['unicorn/no-useless-fallback-in-spread']],
    explanation:
      'Omit object-spread fallbacks that cannot affect the result so reviewers do not infer a required absence-handling branch.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-useless-length-check': {
    configuration: ['error', ...unicornRedundancyRulesOptions['unicorn/no-useless-length-check']],
    explanation:
      'Omit length guards made redundant by the matched array operation so reviewers inspect only conditions that change behavior.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-useless-logical-operand': {
    configuration: ['error', ...unicornRedundancyRulesOptions['unicorn/no-useless-logical-operand']],
    explanation: 'Remove ineffective boolean operands so reviewers can read the effective logical condition directly.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-useless-promise-resolve-reject': {
    configuration: ['error', ...unicornRedundancyRulesOptions['unicorn/no-useless-promise-resolve-reject']],
    explanation:
      'Return or throw directly in supported async contexts so redundant promise settlement wrappers do not obscure the outcome.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-useless-spread': {
    configuration: ['error', ...unicornRedundancyRulesOptions['unicorn/no-useless-spread']],
    explanation:
      'Omit spreads that add no behavior so reviewers can distinguish necessary iterable expansion from redundant syntax.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-useless-switch-case': {
    configuration: ['error', ...unicornRedundancyRulesOptions['unicorn/no-useless-switch-case']],
    explanation:
      'Remove switch cases equivalent to the default path so reviewers inspect only branches with distinct behavior.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-useless-template-literals': {
    configuration: ['error', ...unicornRedundancyRulesOptions['unicorn/no-useless-template-literals']],
    explanation:
      'Remove redundant template expressions so reviewers can read literal text without tracing needless interpolation.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-useless-undefined': {
    configuration: ['error', ...unicornRedundancyRulesOptions['unicorn/no-useless-undefined']],
    explanation:
      'Omit ineffective explicit undefined values so visible absence handling identifies cases that change the contract.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
} satisfies RuleDecisions);
