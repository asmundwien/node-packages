import { typeConventionsOptions } from './type-convention.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const typeExpressionConventionDecisions = {
  '@typescript-eslint/dot-notation': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/dot-notation']],
    explanation:
      'Choose dot access when the property permits it so generated property reads use one searchable spelling rather than arbitrary bracket notation.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/no-array-constructor': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/no-array-constructor']],
    explanation:
      'Choose array literals instead of ambiguous Array constructor syntax; generic Array<T> calls remain available to state element types explicitly.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/no-deprecated': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/no-deprecated']],
    explanation:
      'Exclude APIs marked @deprecated from newly generated code so it follows the declared supported API rather than adding migration work.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/no-dynamic-delete': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/no-dynamic-delete']],
    explanation:
      'Restrict computed deletion because dynamic structural mutation makes property ownership and object-shape changes harder to inspect locally.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },

  '@typescript-eslint/no-invalid-void-type': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/no-invalid-void-type']],
    explanation:
      'Reserve void for supported return and generic positions so generated contracts do not alternate it with value-level undefined types.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/no-magic-numbers': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/no-magic-numbers']],
    explanation:
      'Name domain numbers with const for reviewable meaning, but allow -1, 0, 1, indexes, type indexes, defaults, fields, enums, literal types, readonly properties and object values where syntax supplies context without proving domain meaning.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/no-meaningless-void-operator': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/no-meaningless-void-operator']],
    explanation:
      'Remove void applied to already void or undefined expressions so generated code does not add a discard marker where no value exists to discard.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/no-shadow': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/no-shadow']],
    explanation:
      'Prevent shadowed bindings from hiding which value a generated reference uses without conflating independent type and value namespaces.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },

  '@typescript-eslint/prefer-as-const': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/prefer-as-const']],
    explanation:
      'Choose as const for matching literal assertions so generated declarations preserve literal types without repeating the value as a type.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/prefer-destructuring': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/prefer-destructuring']],
    explanation:
      'Choose destructuring for supported extraction patterns so generated bindings use one recognizable extraction form without losing typed annotations.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/prefer-find': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/prefer-find']],
    explanation:
      'Choose find over filtering to select one result so generated searches express single-result intent without constructing a result array.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/prefer-for-of': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/prefer-for-of']],
    explanation:
      'Choose for-of for element-only loops so generated traversal does not introduce an index solely to retrieve the current value.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/prefer-includes': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/prefer-includes']],
    explanation:
      'Choose includes for supported containment checks so generated membership tests do not encode boolean intent through numeric search results.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/prefer-optional-chain': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/prefer-optional-chain']],
    explanation:
      'Choose optional chaining for supported nullable access so generated guards use a predictable form; default fixes avoid changing the result type unsafely.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/prefer-readonly-parameter-types': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/prefer-readonly-parameter-types']],
    explanation:
      'Require readonly explicit input contracts while permitting inferred callback state such as fresh reducer accumulators; inferred inputs do not establish ownership.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },

  '@typescript-eslint/prefer-regexp-exec': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/prefer-regexp-exec']],
    explanation:
      "Choose RegExp.exec for non-global matching so generated callers use the matching API without String.match's global-dependent result contract.",
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/prefer-string-starts-ends-with': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/prefer-string-starts-ends-with']],
    explanation:
      'Choose startsWith and endsWith for supported boundary tests so generated string checks state the comparison without index or regex encodings.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/promise-function-async': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/promise-function-async']],
    explanation:
      'Mark promise-returning functions async so generated declarations expose the asynchronous boundary rather than relying only on an inferred promise result.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/require-await': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/require-await']],
    explanation:
      'Reject async wrappers with no awaits or promise-valued returns because they add an asynchronous caller contract without asynchronous work.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },

  '@typescript-eslint/restrict-template-expressions': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/restrict-template-expressions']],
    explanation:
      'Require explicit formatting for any, booleans, nullish values, numbers, regexes and never-typed expressions because their types do not define an output-format contract.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'unicorn/no-non-function-verb-prefix': {
    configuration: ['error', ...typeConventionsOptions['unicorn/no-non-function-verb-prefix']],
    explanation:
      'Reserve function verb prefixes for callable values so generated names communicate whether consumers can invoke them; the configured type checker resolves callability.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
} satisfies RuleDecisions;
