import { materializeRules } from '../../configuration/materialize-rules.ts';

import { coreConventionRulesOptions } from './core-convention.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const coreConventionLiteralsRules = materializeRules({
  'no-array-constructor': {
    configuration: ['error', ...coreConventionRulesOptions['no-array-constructor']],
    explanation: 'Use array literals so reviewers do not decode constructor overloads to determine initial contents.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-bitwise': {
    configuration: ['error', ...coreConventionRulesOptions['no-bitwise']],
    explanation:
      'Avoid bitwise operators so generated arithmetic does not introduce implicit fixed-width integer coercion under this policy.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-control-regex': {
    configuration: ['error', ...coreConventionRulesOptions['no-control-regex']],
    explanation:
      'Use named control escapes instead of raw or hexadecimal control characters so reviewers can identify nonprinting regex contents.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-div-regex': {
    configuration: ['error', ...coreConventionRulesOptions['no-div-regex']],
    explanation:
      'Escape a leading regex equals sign so reviewers do not confuse the literal opening with a division assignment.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-eq-null': {
    configuration: ['error', ...coreConventionRulesOptions['no-eq-null']],
    explanation:
      'Compare null explicitly with strict operators so nullish matching does not introduce loose-equality conventions.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-implicit-coercion': {
    configuration: ['error', ...coreConventionRulesOptions['no-implicit-coercion']],
    explanation: 'Use explicit conversions so reviewers do not decode boolean, numeric, or string coercion shortcuts.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-magic-numbers': {
    configuration: ['error', ...coreConventionRulesOptions['no-magic-numbers']],
    explanation:
      'Name unexplained numbers with const; allow -1/0/1 and indexes as common structural values, and object values, defaults, fields, enums, readonly properties, and numeric type positions where the surrounding declaration supplies their role.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-multi-str': {
    configuration: ['error', ...coreConventionRulesOptions['no-multi-str']],
    explanation:
      'Use template literals or explicit escapes instead of line-continued strings so reviewers can see intended string boundaries.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-nonoctal-decimal-escape': {
    configuration: ['error', ...coreConventionRulesOptions['no-nonoctal-decimal-escape']],
    explanation:
      'Avoid legacy non-octal decimal escapes so generated strings use supported unambiguous escape notation.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-object-constructor': {
    configuration: ['error', ...coreConventionRulesOptions['no-object-constructor']],
    explanation:
      'Use object literals for empty objects so reviewers do not infer a conversion operation from Object construction.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-octal': {
    configuration: ['error', ...coreConventionRulesOptions['no-octal']],
    explanation:
      'Avoid legacy octal literal notation so generated constants do not depend on leading-zero interpretation.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-proto': {
    configuration: ['error', ...coreConventionRulesOptions['no-proto']],
    explanation:
      'Avoid legacy __proto__ access so prototype operations use explicit standard APIs rather than a special property convention.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-regex-spaces': {
    configuration: ['error', ...coreConventionRulesOptions['no-regex-spaces']],
    explanation:
      'Express repeated regex spaces explicitly so reviewers can count required whitespace without comparing invisible gaps.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-useless-escape': {
    configuration: ['error', ...coreConventionRulesOptions['no-useless-escape']],
    explanation:
      'Remove ineffective escapes so source spelling does not imply a special character interpretation that never occurs.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'prefer-exponentiation-operator': {
    configuration: ['error', ...coreConventionRulesOptions['prefer-exponentiation-operator']],
    explanation:
      'Use ** for exponentiation so generated arithmetic follows the selected operator syntax rather than an equivalent Math call.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'prefer-named-capture-group': {
    configuration: ['error', ...coreConventionRulesOptions['prefer-named-capture-group']],
    explanation:
      'Name capture groups so reviewers can connect extracted regex data to meaningful names instead of unexplained numeric positions.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'prefer-numeric-literals': {
    configuration: ['error', ...coreConventionRulesOptions['prefer-numeric-literals']],
    explanation:
      'Use numeric literals for statically known parsed constants so reviewers read their radix and value without evaluating a parser call.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'prefer-regex-literals': {
    configuration: ['error', ...coreConventionRulesOptions['prefer-regex-literals']],
    explanation:
      'Use regex literals for static patterns so reviewers can inspect regex syntax without constructor-string escaping.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'prefer-template': {
    configuration: ['error', ...coreConventionRulesOptions['prefer-template']],
    explanation:
      'Use template literals for interpolation so reviewers can distinguish literal text from embedded values without tracing concatenation.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'require-unicode-regexp': {
    configuration: ['error', ...coreConventionRulesOptions['require-unicode-regexp']],
    explanation:
      'Require u or v regex flags so generated patterns use the selected Unicode-aware interpretation rather than legacy code-unit syntax.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
} satisfies RuleDecisions);
