import { materializeRules } from '../../configuration/materialize-rules.ts';

import { nodeRulesOptions } from './node.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const nodeRules = materializeRules({
  'n/callback-return': {
    configuration: ['error', ...nodeRulesOptions['n/callback-return']],
    explanation: 'Return after error-first callbacks so execution cannot continue after completion.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  'n/handle-callback-err': {
    configuration: ['error', ...nodeRulesOptions['n/handle-callback-err']],
    explanation:
      'Handle conventional err/error/*Error callback parameters so a named failure cannot be discarded silently.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  'n/hashbang': {
    configuration: ['error', ...nodeRulesOptions['n/hashbang']],
    explanation:
      'Require valid Node hashbangs so executable scripts and installed bin entries launch with the intended runtime.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  'n/no-callback-literal': {
    configuration: ['error', ...nodeRulesOptions['n/no-callback-literal']],
    explanation: 'Pass Error objects to error-first callbacks so callers can inspect failure details consistently.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  'n/no-deprecated-api': {
    configuration: ['error', ...nodeRulesOptions['n/no-deprecated-api']],
    explanation:
      'Reject deprecated Node APIs before removal breaks runtime behavior; import and type checks cover different declarations.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  'n/no-path-concat': {
    configuration: ['error', ...nodeRulesOptions['n/no-path-concat']],
    explanation:
      'Resolve import.meta paths with path utilities so path separators do not depend on the operating system.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  'n/no-process-env': {
    configuration: ['error', ...nodeRulesOptions['n/no-process-env']],
    explanation:
      'Pass environment-derived configuration explicitly so function behavior does not depend on hidden process state.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },

  'n/no-sync': {
    configuration: ['error', ...nodeRulesOptions['n/no-sync']],
    explanation: 'Use asynchronous Node APIs so one operation does not block unrelated work on the event loop.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },

  'n/no-unpublished-bin': {
    configuration: ['error', ...nodeRulesOptions['n/no-unpublished-bin']],
    explanation:
      'Require package executables to survive npm publication so installed bin entries point to shipped files.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  'n/no-unpublished-import': {
    configuration: ['error', ...nodeRulesOptions['n/no-unpublished-import']],
    explanation:
      'Reject imports excluded by npm publication so a working checkout cannot hide a broken installed package.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  'n/no-unsupported-features/es-builtins': {
    configuration: ['error', ...nodeRulesOptions['n/no-unsupported-features/es-builtins']],
    explanation:
      'Restrict ECMAScript built-ins to the Node 26.0.0 minimum so supported installations can execute them.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  'n/no-unsupported-features/es-syntax': {
    configuration: ['error', ...nodeRulesOptions['n/no-unsupported-features/es-syntax']],
    explanation:
      'Reject syntax unsupported by the Node minimum; allow native ESM modules because this package requires ESM.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  'n/no-unsupported-features/node-builtins': {
    configuration: ['error', ...nodeRulesOptions['n/no-unsupported-features/node-builtins']],
    explanation:
      'Restrict Node-specific built-ins to the Node 26.0.0 minimum so newer development runtimes cannot hide incompatibility.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  'n/prefer-global/buffer': {
    configuration: ['error', ...nodeRulesOptions['n/prefer-global/buffer']],
    explanation: "Use Node's global Buffer so access to the same constructor has one spelling.",
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'n/prefer-global/console': {
    configuration: ['error', ...nodeRulesOptions['n/prefer-global/console']],
    explanation: "Use Node's global console so permitted logging does not introduce an equivalent import spelling.",
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'n/prefer-global/crypto': {
    configuration: ['error', ...nodeRulesOptions['n/prefer-global/crypto']],
    explanation: 'Use the global Web Crypto object so the same implementation has one access pattern.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'n/prefer-global/process': {
    configuration: ['error', ...nodeRulesOptions['n/prefer-global/process']],
    explanation: "Use Node's global process so process operations have one recognizable access pattern.",
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'n/prefer-global/text-decoder': {
    configuration: ['error', ...nodeRulesOptions['n/prefer-global/text-decoder']],
    explanation: 'Use the global TextDecoder so decoding does not alternate between equivalent bindings.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'n/prefer-global/text-encoder': {
    configuration: ['error', ...nodeRulesOptions['n/prefer-global/text-encoder']],
    explanation: 'Use the global TextEncoder so encoding does not alternate between equivalent bindings.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'n/prefer-global/timers': {
    configuration: ['error', ...nodeRulesOptions['n/prefer-global/timers']],
    explanation: 'Use global callback timers so scheduling does not alternate between global and imported spellings.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'n/prefer-global/url': {
    configuration: ['error', ...nodeRulesOptions['n/prefer-global/url']],
    explanation: 'Use the global URL so URL construction does not alternate between equivalent bindings.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'n/prefer-global/url-search-params': {
    configuration: ['error', ...nodeRulesOptions['n/prefer-global/url-search-params']],
    explanation: 'Use the global URLSearchParams so query parsing does not alternate between equivalent bindings.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'n/prefer-import/assert-strict': {
    configuration: ['error', ...nodeRulesOptions['n/prefer-import/assert-strict']],
    explanation: 'Use strict Node assertions so equality checks cannot pass because of type coercion.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  'n/prefer-promises/dns': {
    configuration: ['error', ...nodeRulesOptions['n/prefer-promises/dns']],
    explanation: 'Use promise-based DNS operations so lookup failures follow the selected async/await control flow.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'n/prefer-promises/fs': {
    configuration: ['error', ...nodeRulesOptions['n/prefer-promises/fs']],
    explanation: 'Use promise-based filesystem operations so IO failures follow the selected async/await control flow.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
} satisfies RuleDecisions);
