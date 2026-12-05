import { materializeRules } from '../../configuration/materialize-rules.ts';

import { unicornSafetyRulesOptions } from './unicorn-safety.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const unicornSafetyAsynchronousRules = materializeRules({
  'unicorn/no-async-iterator-callback': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-async-iterator-callback']],
    explanation:
      'Keep synchronous iterator callbacks synchronous because these helpers do not await promises returned by async callbacks.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-await-in-promise-methods': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-await-in-promise-methods']],
    explanation:
      'Catch awaited inputs to Promise combinators before premature sequencing defeats the intended concurrent operation.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-multiple-promise-resolver-calls': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-multiple-promise-resolver-calls']],
    explanation:
      'Catch repeated resolver calls on one path because only the first settlement takes effect and later results are silently ignored.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-process-exit': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-process-exit']],
    explanation:
      'Avoid process.exit() so abrupt termination cannot truncate pending output or bypass asynchronous cleanup.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-thenable': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-thenable']],
    explanation:
      'Avoid incidental then properties because promise resolution can treat such objects as thenables and invoke them unexpectedly.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-unnecessary-await': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-unnecessary-await']],
    explanation:
      'Catch awaits on known non-promises that can hide a missing asynchronous call or add unintended scheduling.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-unsafe-promise-all-settled-values': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-unsafe-promise-all-settled-values']],
    explanation: 'Guard allSettled() results by fulfilled status because rejected results have no fulfillment value.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-using-resource-escape': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-using-resource-escape']],
    explanation:
      'Keep using resources within their disposal scope so callers cannot receive or capture an already disposed resource.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/prefer-top-level-await': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/prefer-top-level-await']],
    explanation:
      'Await asynchronous module initialization at top level so dependent modules do not observe exports before initialization finishes.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
} satisfies RuleDecisions);
