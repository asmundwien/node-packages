import { typeSafetyOptions } from './type-safety.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const typeCallableSafetyDecisions = {
  '@typescript-eslint/await-thenable': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/await-thenable']],
    explanation:
      'Reject awaits of non-thenables and iteration patterns that leave promised elements unresolved instead of producing the values callers expect.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/consistent-return': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/consistent-return']],
    explanation:
      'Reject inconsistent value-return paths that can give callers undefined instead of the result supplied by other branches.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/no-confusing-void-expression': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/no-confusing-void-expression']],
    explanation:
      'Keep void-valued calls out of value expressions so callers do not accidentally consume the missing result of a side-effect-only operation.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/no-floating-promises': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/no-floating-promises']],
    explanation:
      'Require promise handling because rejected work can escape callers; void is not handling, and custom thenables are checked because they can reject too.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/no-misused-promises': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/no-misused-promises']],
    explanation:
      'Reject promises in synchronous conditions, spreads and void callbacks where truthiness or a discarded rejection replaces the intended resolved result.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/only-throw-error': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/only-throw-error']],
    explanation:
      'Throw Error values, including narrowed or wrapped caught values, so consumers receive messages and stack diagnostics instead of unchecked unknown or any data.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/prefer-promise-reject-errors': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/prefer-promise-reject-errors']],
    explanation:
      'Reject non-Error promise rejection reasons so asynchronous consumers retain ordinary message and stack diagnostics when handling failures.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/prefer-return-this-type': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/prefer-return-this-type']],
    explanation:
      'Return this in fluent contracts so subclass callers retain their receiver type instead of losing subclass members after chaining.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/return-await': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/return-await']],
    explanation:
      'Await promise returns so local catch observes rejections and finally waits for settlement; always awaiting also preserves async stack context outside those blocks.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/strict-void-return': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/strict-void-return']],
    explanation:
      'Reject value-returning callbacks in void contracts because callers discard those results, which can hide an omitted consumption step or an unhandled promise.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/unbound-method': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/unbound-method']],
    explanation:
      'Bind receiver-dependent methods before passing them as callbacks so invocation does not lose the this value their implementations require.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
} satisfies RuleDecisions;
