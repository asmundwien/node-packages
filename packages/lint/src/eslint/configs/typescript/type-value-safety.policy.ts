import { typeSafetyOptions } from './type-safety.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const typeValueSafetyDecisions = {
  '@typescript-eslint/ban-ts-comment': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/ban-ts-comment']],
    explanation:
      'Reject compiler-check bypasses; expected errors need at least ten description characters to make suppression intent reviewable, not to prove it justified.',
    kind: 'enforce',
    purposes: ['enforcement-integrity'],
  },

  '@typescript-eslint/ban-tslint-comment': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/ban-tslint-comment']],
    explanation:
      'Remove obsolete TSLint suppressions so generated code does not imply that an inactive exception satisfies current verification obligations.',
    kind: 'enforce',
    purposes: ['enforcement-integrity'],
  },

  '@typescript-eslint/method-signature-style': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/method-signature-style']],
    explanation:
      'Use function-valued properties so strictFunctionTypes can reject unsafe parameter narrowing that method bivariance would accept; consumer strictFunctionTypes must be enabled.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/no-array-delete': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/no-array-delete']],
    explanation:
      'Reject deleting array elements because the resulting holes retain length and change iteration behavior rather than removing an item.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/no-base-to-string': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/no-base-to-string']],
    explanation:
      'Reject default object stringification that would replace useful output with values such as [object Object] in messages or stored strings.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/no-dupe-class-members': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/no-dupe-class-members']],
    explanation:
      'Reject duplicate runtime members that overwrite earlier behavior while retaining overload declarations that describe one implementation.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/no-duplicate-enum-values': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/no-duplicate-enum-values']],
    explanation:
      'Give enum members distinct literal values so separate states do not become indistinguishable at runtime.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/no-empty-function': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/no-empty-function']],
    explanation:
      'Reject empty implementations that can satisfy a generated signature without doing the promised work; typed constructor exceptions retain their declaration contracts.',
    kind: 'enforce',
    purposes: ['enforcement-integrity'],
  },

  '@typescript-eslint/no-empty-object-type': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/no-empty-object-type']],
    explanation:
      'Reject empty object contracts that accept every non-nullish value when callers may expect an object with a meaningful shape.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/no-for-in-array': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/no-for-in-array']],
    explanation:
      'Iterate array values instead of for-in keys, which are strings and may include inherited properties unrelated to the intended elements.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/no-generated-empty-object-type': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/no-generated-empty-object-type']],
    explanation:
      'Reject generated empty object types because mapped or utility operations can silently admit non-nullish primitives instead of the intended object contract.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/no-implied-eval': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/no-implied-eval']],
    explanation:
      'Reject strings passed to timer evaluation and Function constructors because executing constructed source permits code injection beyond ordinary typed calls.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/no-import-type-side-effects': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/no-import-type-side-effects']],
    explanation:
      'Prevent inline type-only imports from retaining a runtime module import that can execute side effects despite importing no runtime values.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/no-invalid-this': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/no-invalid-this']],
    explanation:
      'Reject this where no receiver contract exists so generated functions do not depend on a binding their callers cannot supply safely.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/no-misused-new': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/no-misused-new']],
    explanation:
      'Keep constructor signatures separate from instance interfaces so a contract does not claim that existing instances are constructable.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/no-misused-spread': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/no-misused-spread']],
    explanation:
      'Reject typed spreads whose enumerable properties differ from the apparent value, such as spreading a Promise instead of its resolved object.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/no-redeclare': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/no-redeclare']],
    explanation:
      "Reject runtime redeclarations that can replace an existing binding while accepting TypeScript's intentional declaration-merging contracts.",
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/no-unnecessary-condition': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/no-unnecessary-condition']],
    explanation:
      'Flag conditions that resolved types say cannot change the path because they may hide a mistaken branch or an inaccurate input contract.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/no-unused-expressions': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/no-unused-expressions']],
    explanation:
      'Reject effect-free expressions that may be missing an assignment or call, including expressions hidden inside TypeScript assertions.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/no-useless-default-assignment': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/no-useless-default-assignment']],
    explanation:
      'Flag defaults that the inferred input type cannot use because the apparent fallback may conceal a mistaken argument contract.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/prefer-nullish-coalescing': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/prefer-nullish-coalescing']],
    explanation:
      'Prefer nullish defaults so valid false, zero or empty-string inputs are not replaced merely because a generated fallback used truthiness.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/prefer-reduce-type-parameter': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/prefer-reduce-type-parameter']],
    explanation:
      'Put reduce accumulator types in generic arguments so the compiler checks the initial value against the accumulator contract instead of trusting an assertion.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/related-getter-setter-pairs': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/related-getter-setter-pairs']],
    explanation:
      "Require setter inputs to accept getter results so assigning a property's own value back does not violate its paired accessor contract.",
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/require-array-sort-compare': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/require-array-sort-compare']],
    explanation:
      'Require comparators for typed non-string arrays because default sort compares string forms and can silently produce the wrong numeric or object order.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/restrict-plus-operands': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/restrict-plus-operands']],
    explanation:
      'Reject any, booleans, nullish values, regexes and mixed number/string addition so unchecked coercion cannot turn arithmetic into concatenation or an unintended value.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/strict-boolean-expressions': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/strict-boolean-expressions']],
    explanation:
      'Require boolean conditions, including explicit handling of every nullable category; reject any and number/string truthiness so zero, empty strings and missing values cannot silently choose an unintended branch.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/switch-exhaustiveness-check': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/switch-exhaustiveness-check']],
    explanation:
      'Require every union case even when a default exists so new variants cannot silently take a fallback; non-union switches need defaults because their possible inputs cannot be enumerated.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
} satisfies RuleDecisions;
