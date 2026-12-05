import { materializeRules } from '../../configuration/materialize-rules.ts';

import { unicornApiRulesOptions } from './unicorn-api.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const unicornApiAsynchronousRules = materializeRules({
  'unicorn/prefer-aggregate-error': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-aggregate-error']],
    explanation:
      'Use AggregateError for collected failures so consumers inspect them through the standard errors property.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-await': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-await']],
    explanation:
      'Use await for asynchronous sequencing so reviewers follow one control-flow style rather than mixed promise chains.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-optional-catch-binding': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-optional-catch-binding']],
    explanation: 'Omit unused catch bindings so error handling does not declare a value it never inspects.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-promise-static-methods': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-promise-static-methods']],
    explanation:
      'Use Promise.resolve() or Promise.reject() for trivial settlement so reviewers do not inspect an unnecessary executor.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-promise-try': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-promise-try']],
    explanation:
      'Use Promise.try() for supported promise-wrapping patterns so generated code follows one API for invoking a potentially throwing operation.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-promise-with-resolvers': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-promise-with-resolvers']],
    explanation:
      'Use Promise.withResolvers() when resolvers must escape construction so the promise and resolver contract is explicit.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-queue-microtask': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-queue-microtask']],
    explanation:
      "Use queueMicrotask() for the rule's deferred-callback patterns so generated code follows the selected microtask scheduling contract.",
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-type-error': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-type-error']],
    explanation:
      'Throw TypeError for type-check failures so consumers can recognize invalid argument types through the standard error class.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
} satisfies RuleDecisions);
