import { materializeRules } from '../../configuration/materialize-rules.ts';

import { reactHookRulesOptions } from './react-hook.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const reactHookRules = materializeRules({
  'react-hooks/capitalized-calls': {
    configuration: ['error', ...reactHookRulesOptions['react-hooks/capitalized-calls']],
    explanation: "Calling components as functions bypasses React's component identity and hook lifecycle management.",
    kind: 'enforce',
    purposes: ['correctness'],
  },

  'react-hooks/config': {
    configuration: ['error', ...reactHookRulesOptions['react-hooks/config']],
    explanation:
      'Invalid React Compiler options can prevent compilation or apply a different transformation policy than intended.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  'react-hooks/error-boundaries': {
    configuration: ['error', ...reactHookRulesOptions['react-hooks/error-boundaries']],
    explanation: "try/catch around JSX construction cannot catch failures from React's later rendering of the child.",
    kind: 'enforce',
    purposes: ['correctness'],
  },

  'react-hooks/exhaustive-deps': {
    configuration: ['error', ...reactHookRulesOptions['react-hooks/exhaustive-deps']],
    explanation: 'Missing reactive dependencies leave hooks using captured values after those values have changed.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  'react-hooks/gating': {
    configuration: ['error', ...reactHookRulesOptions['react-hooks/gating']],
    explanation:
      'Invalid compiler gating configuration can break the runtime selection of compiled component implementations.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  'react-hooks/globals': {
    configuration: ['error', ...reactHookRulesOptions['react-hooks/globals']],
    explanation:
      "Render-time global mutations escape React's commit lifecycle and can survive abandoned or repeated renders.",
    kind: 'enforce',
    purposes: ['correctness'],
  },

  'react-hooks/immutability': {
    configuration: ['error', ...reactHookRulesOptions['react-hooks/immutability']],
    explanation:
      'Mutating React-owned immutable inputs bypasses identity-based update detection and can leave output stale.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  'react-hooks/incompatible-library': {
    configuration: ['error', ...reactHookRulesOptions['react-hooks/incompatible-library']],
    explanation: 'Known incompatible library APIs can return stale UI when React Compiler memoizes their results.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  'react-hooks/memoized-effect-dependencies': {
    configuration: ['error', ...reactHookRulesOptions['react-hooks/memoized-effect-dependencies']],
    explanation:
      'Fresh object or function effect dependencies repeat effects even when their meaningful inputs have not changed.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },

  'react-hooks/no-deriving-state-in-effects': {
    configuration: ['error', ...reactHookRulesOptions['react-hooks/no-deriving-state-in-effects']],
    explanation:
      'Copying derived values into state through effects adds render passes and a second value that must stay synchronized.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },

  'react-hooks/preserve-manual-memoization': {
    configuration: ['error', ...reactHookRulesOptions['react-hooks/preserve-manual-memoization']],
    explanation:
      'Compiler transformations must preserve existing manual memoization dependencies so cached behavior does not change.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  'react-hooks/purity': {
    configuration: ['error', ...reactHookRulesOptions['react-hooks/purity']],
    explanation: 'Impure render APIs can return different output for identical inputs when React repeats a render.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  'react-hooks/refs': {
    configuration: ['error', ...reactHookRulesOptions['react-hooks/refs']],
    explanation:
      'Mutable ref reads or writes during rendering can make repeated renders disagree before React commits.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  'react-hooks/rule-suppression': {
    configuration: ['error', ...reactHookRulesOptions['react-hooks/rule-suppression']],
    explanation: 'Suppressing React checks hides unresolved hook or compiler obligations from the preventive policy.',
    kind: 'enforce',
    purposes: ['enforcement-integrity'],
  },

  'react-hooks/rules-of-hooks': {
    configuration: ['error', ...reactHookRulesOptions['react-hooks/rules-of-hooks']],
    explanation:
      'React associates hook state with call order, so conditional or unsupported hook calls can read the wrong state or fail.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  'react-hooks/set-state-in-effect': {
    configuration: ['error', ...reactHookRulesOptions['react-hooks/set-state-in-effect']],
    explanation:
      'Synchronous effect state updates add avoidable render passes when render or event handling can compute the value.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },

  'react-hooks/set-state-in-render': {
    configuration: ['error', ...reactHookRulesOptions['react-hooks/set-state-in-render']],
    explanation: 'Unconditional render-time state updates trigger another render and can loop until React aborts.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  'react-hooks/static-components': {
    configuration: ['error', ...reactHookRulesOptions['react-hooks/static-components']],
    explanation: 'Dynamic component identities during rendering can remount children and discard their state.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  'react-hooks/unsupported-syntax': {
    configuration: ['error', ...reactHookRulesOptions['react-hooks/unsupported-syntax']],
    explanation:
      'Generate syntax supported by React Compiler so components stay within the selected compilation contract.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'react-hooks/use-memo': {
    configuration: ['error', ...reactHookRulesOptions['react-hooks/use-memo']],
    explanation:
      'Async or argument-taking useMemo callbacks violate its synchronous computation contract and can produce the wrong cached value.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  'react-hooks/void-use-memo': {
    configuration: ['error', ...reactHookRulesOptions['react-hooks/void-use-memo']],
    explanation:
      'Reserve useMemo for returned values that callers use rather than generated discarded calculations or effect-like callbacks.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
} satisfies RuleDecisions);
