import { materializeRules } from '../../configuration/materialize-rules.ts';

import { coreRuleReplacementsOptions } from './core-replacement.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const coreRuleReplacements = materializeRules({
  camelcase: {
    configuration: ['off', ...coreRuleReplacementsOptions.camelcase],
    explanation:
      '@typescript-eslint/naming-convention owns the selected value/type naming policy, including PascalCase components and permitted underscores.',
    kind: 'relax',
    purposes: ['standardization'],
    reason: 'covered',
  },

  'class-methods-use-this': {
    configuration: ['off', ...coreRuleReplacementsOptions['class-methods-use-this']],
    explanation:
      '@typescript-eslint/class-methods-use-this checks receiver ownership without misreading typed class declarations.',
    kind: 'relax',
    purposes: ['architectural-prevention'],
    reason: 'covered',
  },

  'consistent-return': {
    configuration: ['off', ...coreRuleReplacementsOptions['consistent-return']],
    explanation:
      '@typescript-eslint/consistent-return detects inconsistent value paths while recognizing void and Promise<void> contracts.',
    kind: 'relax',
    purposes: ['correctness'],
    reason: 'covered',
  },

  'default-case': {
    configuration: ['off', ...coreRuleReplacementsOptions['default-case']],
    explanation:
      '@typescript-eslint/switch-exhaustiveness-check requires union cases and, with requireDefaultForNonUnion, a fallback for other switch domains.',
    kind: 'relax',
    purposes: ['correctness'],
    reason: 'covered',
  },

  'default-param-last': {
    configuration: ['off', ...coreRuleReplacementsOptions['default-param-last']],
    explanation:
      '@typescript-eslint/default-param-last applies the selected positional-call convention to optional TypeScript parameters too.',
    kind: 'relax',
    purposes: ['standardization'],
    reason: 'covered',
  },

  'dot-notation': {
    configuration: ['off', ...coreRuleReplacementsOptions['dot-notation']],
    explanation:
      '@typescript-eslint/dot-notation selects property syntax with knowledge of typed accessibility and index signatures.',
    kind: 'relax',
    purposes: ['standardization'],
    reason: 'covered',
  },

  'import-x/consistent-type-specifier-style': {
    configuration: ['off', ...coreRuleReplacementsOptions['import-x/consistent-type-specifier-style']],
    explanation:
      '@typescript-eslint/consistent-type-imports requires separate type imports, so import-x/consistent-type-specifier-style must not select competing syntax.',
    kind: 'relax',
    purposes: ['standardization'],
    reason: 'covered',
  },

  'init-declarations': {
    configuration: ['off', ...coreRuleReplacementsOptions['init-declarations']],
    explanation:
      '@typescript-eslint/init-declarations requires initialized runtime bindings without treating ambient declarations as missing initialization.',
    kind: 'relax',
    purposes: ['architectural-prevention'],
    reason: 'covered',
  },

  'max-params': {
    configuration: ['off', ...coreRuleReplacementsOptions['max-params']],
    explanation:
      '@typescript-eslint/max-params applies the callable review ceiling without counting an erased void this parameter.',
    kind: 'relax',
    purposes: ['architectural-prevention'],
    reason: 'covered',
  },

  'no-array-constructor': {
    configuration: ['off', ...coreRuleReplacementsOptions['no-array-constructor']],
    explanation:
      '@typescript-eslint/no-array-constructor selects array literals while recognizing generic Array<T> construction.',
    kind: 'relax',
    purposes: ['standardization'],
    reason: 'covered',
  },

  'no-dupe-class-members': {
    configuration: ['off', ...coreRuleReplacementsOptions['no-dupe-class-members']],
    explanation:
      '@typescript-eslint/no-dupe-class-members rejects overwriting members while accepting TypeScript overload signatures.',
    kind: 'relax',
    purposes: ['correctness'],
    reason: 'covered',
  },

  'no-empty-function': {
    configuration: ['off', ...coreRuleReplacementsOptions['no-empty-function']],
    explanation:
      '@typescript-eslint/no-empty-function rejects empty implementations while recognizing TypeScript-specific constructor contracts.',
    kind: 'relax',
    purposes: ['enforcement-integrity'],
    reason: 'covered',
  },

  'no-implied-eval': {
    configuration: ['off', ...coreRuleReplacementsOptions['no-implied-eval']],
    explanation:
      '@typescript-eslint/no-implied-eval rejects string execution while distinguishing typed callable timer arguments.',
    kind: 'relax',
    purposes: ['correctness'],
    reason: 'covered',
  },

  'no-invalid-this': {
    configuration: ['off', ...coreRuleReplacementsOptions['no-invalid-this']],
    explanation:
      '@typescript-eslint/no-invalid-this checks receiver validity while recognizing explicit typed this parameters.',
    kind: 'relax',
    purposes: ['correctness'],
    reason: 'covered',
  },

  'no-magic-numbers': {
    configuration: ['off', ...coreRuleReplacementsOptions['no-magic-numbers']],
    explanation:
      '@typescript-eslint/no-magic-numbers applies the selected constant-naming policy to enums and type-level numeric syntax too.',
    kind: 'relax',
    purposes: ['standardization'],
    reason: 'covered',
  },

  'no-redeclare': {
    configuration: ['off', ...coreRuleReplacementsOptions['no-redeclare']],
    explanation:
      '@typescript-eslint/no-redeclare rejects conflicting bindings while accepting legal type/value declaration merging.',
    kind: 'relax',
    purposes: ['correctness'],
    reason: 'covered',
  },

  'no-shadow': {
    configuration: ['off', ...coreRuleReplacementsOptions['no-shadow']],
    explanation:
      '@typescript-eslint/no-shadow checks binding ambiguity without conflating separate type and value namespaces.',
    kind: 'relax',
    purposes: ['architectural-prevention'],
    reason: 'covered',
  },

  'no-throw-literal': {
    configuration: ['off', ...coreRuleReplacementsOptions['no-throw-literal']],
    explanation:
      "@typescript-eslint/only-throw-error checks the thrown value's type rather than only rejecting literal throw syntax.",
    kind: 'relax',
    purposes: ['correctness'],
    reason: 'covered',
  },

  'no-unused-expressions': {
    configuration: ['off', ...coreRuleReplacementsOptions['no-unused-expressions']],
    explanation:
      '@typescript-eslint/no-unused-expressions detects discarded computations even through TypeScript assertions.',
    kind: 'relax',
    purposes: ['correctness'],
    reason: 'covered',
  },

  'no-unused-private-class-members': {
    configuration: ['off', ...coreRuleReplacementsOptions['no-unused-private-class-members']],
    explanation:
      '@typescript-eslint/no-unused-private-class-members detects unconsumed implementation members with TypeScript accessibility syntax.',
    kind: 'relax',
    purposes: ['architectural-prevention'],
    reason: 'covered',
  },

  'no-unused-vars': {
    configuration: ['off', ...coreRuleReplacementsOptions['no-unused-vars']],
    explanation:
      '@typescript-eslint/no-unused-vars counts type references when identifying declarations that add unused dependencies or code.',
    kind: 'relax',
    purposes: ['architectural-prevention'],
    reason: 'covered',
  },

  'no-use-before-define': {
    configuration: ['off', ...coreRuleReplacementsOptions['no-use-before-define']],
    explanation:
      '@typescript-eslint/no-use-before-define applies declaration ordering without treating erased type references as runtime accesses.',
    kind: 'relax',
    purposes: ['standardization'],
    reason: 'covered',
  },

  'no-useless-constructor': {
    configuration: ['off', ...coreRuleReplacementsOptions['no-useless-constructor']],
    explanation:
      '@typescript-eslint/no-useless-constructor removes redundant syntax without deleting constructors that define accessibility.',
    kind: 'relax',
    purposes: ['standardization'],
    reason: 'covered',
  },

  'prefer-destructuring': {
    configuration: ['off', ...coreRuleReplacementsOptions['prefer-destructuring']],
    explanation:
      '@typescript-eslint/prefer-destructuring selects extraction syntax without discarding typed binding annotations.',
    kind: 'relax',
    purposes: ['standardization'],
    reason: 'covered',
  },

  'prefer-promise-reject-errors': {
    configuration: ['off', ...coreRuleReplacementsOptions['prefer-promise-reject-errors']],
    explanation:
      '@typescript-eslint/prefer-promise-reject-errors checks rejection reason types so handlers can consume Error diagnostics.',
    kind: 'relax',
    purposes: ['correctness'],
    reason: 'covered',
  },

  'require-await': {
    configuration: ['off', ...coreRuleReplacementsOptions['require-await']],
    explanation:
      '@typescript-eslint/require-await checks unnecessary async boundaries while accepting promise-valued return paths.',
    kind: 'relax',
    purposes: ['architectural-prevention'],
    reason: 'covered',
  },

  'unicorn/consistent-class-member-order': {
    configuration: ['off', ...coreRuleReplacementsOptions['unicorn/consistent-class-member-order']],
    explanation:
      '@typescript-eslint/member-ordering owns member layout with typed accessibility and overload groups instead of competing Unicorn groups.',
    kind: 'relax',
    purposes: ['standardization'],
    reason: 'covered',
  },

  'unicorn/no-unnecessary-await': {
    configuration: ['off', ...coreRuleReplacementsOptions['unicorn/no-unnecessary-await']],
    explanation:
      '@typescript-eslint/await-thenable rejects awaits of non-thenables using inferred types instead of syntax-only guesses.',
    kind: 'relax',
    purposes: ['correctness'],
    reason: 'covered',
  },
} satisfies RuleDecisions);
