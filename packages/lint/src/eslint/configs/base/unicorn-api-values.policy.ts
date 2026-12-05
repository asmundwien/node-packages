import { materializeRules } from '../../configuration/materialize-rules.ts';

import { unicornApiRulesOptions } from './unicorn-api.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const unicornApiValuesRules = materializeRules({
  'unicorn/prefer-bigint-literals': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-bigint-literals']],
    explanation:
      'Spell constant BigInt values as literals so their value and numeric kind are visible without a conversion call.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-date-now': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-date-now']],
    explanation:
      'Use Date.now() for epoch milliseconds so timestamp reads do not masquerade as Date object construction.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-escaped-irregular-whitespace': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-escaped-irregular-whitespace']],
    explanation:
      'Escape irregular whitespace so reviewers can distinguish intended characters from invisible source formatting.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-flat-math-min-max': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-flat-math-min-max']],
    explanation: 'Flatten nested min() and max() calls so reviewers inspect the compared values in one argument list.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-global-number-constants': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-global-number-constants']],
    explanation:
      'Use global numeric constants so these values have one spelling distinct from Number conversion and checking methods.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-literal-ascii': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-literal-ascii']],
    explanation: 'Write printable ASCII literally so reviewers read source text without decoding unnecessary escapes.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-math-abs': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-math-abs']],
    explanation:
      'Use Math.abs() for absolute values and symmetric bounds so reviewers need not reconstruct the numeric operation.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-math-min-max': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-math-min-max']],
    explanation:
      'Use Math.min() and Math.max() for simple extrema so reviewers see the numeric operation rather than repeated branches.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-math-trunc': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-math-trunc']],
    explanation:
      'Use Math.trunc() for truncation so generated numeric code states its operation rather than relying on coercion tricks.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-modern-math-apis': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-modern-math-apis']],
    explanation:
      'Use dedicated Math APIs for recognized operations so reviewers do not have to derive their meaning from legacy formulas.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-native-coercion-functions': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-native-coercion-functions']],
    explanation:
      'Pass native coercion functions directly for supported callbacks so wrappers do not obscure a plain conversion.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-number-coercion': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-number-coercion']],
    explanation:
      'Use Number() for recognized numeric coercions so conversion intent is distinct from explicit radix parsing.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-number-properties': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-number-properties']],
    explanation:
      'Use Number static parsing and checking methods so numeric operations have a consistent namespace while constants retain their selected global spelling.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-regexp-test': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-regexp-test']],
    explanation:
      'Use test() for regex boolean questions so reviewers do not have to infer intent from discarded match data.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-short-escape-sequences': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-short-escape-sequences']],
    explanation: 'Use shorter standard escapes so equivalent characters have one selected source spelling.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-string-match-all': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-string-match-all']],
    explanation:
      "Use matchAll() for regex match iteration so reviewers do not need to trace an exec() loop's mutable lastIndex state.",
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-string-pad-start-end': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-string-pad-start-end']],
    explanation:
      'Use padStart() and padEnd() so padding direction and target length are explicit instead of reconstructed from manual operations.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-string-raw': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-string-raw']],
    explanation:
      'Use String.raw for supported backslash-heavy strings so reviewers read intended text without duplicated escaping.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-string-repeat': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-string-repeat']],
    explanation:
      'Use repeat() for repeated whitespace so reviewers see the repetition count rather than a manually constructed string.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-string-replace-all': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-string-replace-all']],
    explanation:
      'Use replaceAll() for supported global replacements so all-occurrence intent is explicit without split/join or regex flags.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-string-slice': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-string-slice']],
    explanation:
      'Use slice() for substring extraction so reviewers need not switch between APIs with different index conventions.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-string-starts-ends-with': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-string-starts-ends-with']],
    explanation:
      'Use startsWith() and endsWith() so prefix and suffix tests do not require decoding index or slice arithmetic.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-string-trim-start-end': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-string-trim-start-end']],
    explanation:
      'Use trimStart() and trimEnd() so generated code follows the selected names rather than legacy left/right aliases.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-unary-minus': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-unary-minus']],
    explanation:
      'Use unary minus for sign inversion so reviewers do not mistake it for meaningful multiplication or division.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-unicode-code-point-escapes': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-unicode-code-point-escapes']],
    explanation:
      'Use Unicode code-point escapes so escaped characters have a consistent notation without manually paired surrogate escapes.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
} satisfies RuleDecisions);
