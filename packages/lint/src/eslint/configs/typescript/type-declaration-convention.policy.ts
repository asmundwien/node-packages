import { typeConventionsOptions } from './type-convention.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const typeDeclarationConventionDecisions = {
  '@typescript-eslint/adjacent-overload-signatures': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/adjacent-overload-signatures']],
    explanation:
      'Keep overloads adjacent so reviewers can compare the complete callable contract without searching through generated declarations.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/array-type': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/array-type']],
    explanation:
      'Choose T[] array syntax so generated contracts do not alternate it with the equivalent Array<T> spelling.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/consistent-generic-constructors': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/consistent-generic-constructors']],
    explanation:
      'Put generic arguments on constructor calls so generated initialization code has one predictable place for its instantiated type.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/consistent-indexed-object-style': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/consistent-indexed-object-style']],
    explanation:
      'Choose Record for indexed object contracts so review and search do not need to account for equivalent index-signature spellings.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/consistent-type-assertions': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/consistent-type-assertions']],
    explanation:
      'Choose as assertions over angle-bracket assertions so generated TypeScript uses syntax that also parses in TSX.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/consistent-type-definitions': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/consistent-type-definitions']],
    explanation:
      'Choose interfaces for object contracts so generated APIs use a predictable declaration form; aliases remain available for other type expressions.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/consistent-type-exports': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/consistent-type-exports']],
    explanation:
      'Mark erased exports with export type so reviewers can distinguish runtime exports from type-only contracts without resolving each declaration.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/consistent-type-imports': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/consistent-type-imports']],
    explanation:
      'Require separate import type declarations so erased dependencies remain distinct from runtime imports during review and dependency search.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/default-param-last': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/default-param-last']],
    explanation:
      'Put required parameters first so generated positional APIs do not require callers to pass undefined merely to reach a required argument.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/init-declarations': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/init-declarations']],
    explanation:
      'Initialize runtime bindings at declaration so reviewers need not trace a separate assignment before the binding acquires its intended value.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },

  '@typescript-eslint/max-params': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/max-params']],
    explanation:
      'Use three parameters as a chosen callable review ceiling to limit positional coupling, not a safety threshold; an erased void this parameter does not count.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },

  '@typescript-eslint/naming-convention': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/naming-convention']],
    explanation:
      'Use camelCase values and PascalCase types, allow PascalCase imports, variables and functions for components, and UPPER_CASE variables and object-literal keys for constants; permit boundary underscores without implying privacy or exemption from unused checks.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/no-namespace': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/no-namespace']],
    explanation:
      'Choose ESM for runtime organization instead of TypeScript namespaces; declaration-file namespaces remain accepted for ambient API descriptions.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/no-require-imports': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/no-require-imports']],
    explanation:
      'Require ESM imports rather than require or import-equals so generated dependency declarations follow the same module convention and import checks.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/no-unused-vars': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/no-unused-vars']],
    explanation:
      'Remove unused value and type bindings so generated code does not accumulate unconsumed declarations or unnecessary dependency references.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },

  '@typescript-eslint/no-use-before-define': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/no-use-before-define']],
    explanation:
      'Declare runtime values before references so generated execution order is locally readable; erased type references do not need runtime ordering.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/prefer-function-type': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/prefer-function-type']],
    explanation:
      'Choose function type syntax for callable-only contracts so generated APIs do not alternate equivalent call-signature interface forms.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/prefer-namespace-keyword': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/prefer-namespace-keyword']],
    explanation:
      'Choose namespace rather than legacy module spelling for accepted ambient namespaces so declarations distinguish them from actual modules.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/triple-slash-reference': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/triple-slash-reference']],
    explanation:
      'Choose imports for type and path dependencies so generated module dependencies remain visible to the ordinary import tooling rather than legacy triple-slash directives.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
} satisfies RuleDecisions;
