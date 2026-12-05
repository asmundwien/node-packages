import { materializeRules } from '../../configuration/materialize-rules.ts';

import { unicornSafetyRulesOptions } from './unicorn-safety.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const unicornSafetyValuesRules = materializeRules({
  'unicorn/no-accidental-bitwise-operator': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-accidental-bitwise-operator']],
    explanation:
      'Catch bitwise operators mistaken for logical operators before coercion changes the intended condition.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-chained-comparison': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-chained-comparison']],
    explanation:
      'Catch chained comparisons because JavaScript compares the first boolean result rather than expressing a mathematical range.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-constant-zero-expression': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-constant-zero-expression']],
    explanation:
      'Catch arithmetic that always yields zero before a mistaken calculation silently discards its operands.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-duplicate-logical-operands': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-duplicate-logical-operands']],
    explanation:
      'Catch repeated adjacent logical operands that can hide an omitted condition or repeat an effectful expression.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-incorrect-template-string-interpolation': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-incorrect-template-string-interpolation']],
    explanation:
      'Catch malformed interpolation markers before generated strings contain placeholder text instead of the intended value.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-invalid-character-comparison': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-invalid-character-comparison']],
    explanation: 'Catch single-character comparisons to longer strings because the intended branch can never match.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-invalid-intl-options': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-invalid-intl-options']],
    explanation:
      'Catch invalid or ignored Intl options before formatting throws or silently differs from the requested output.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-invalid-temporal-arithmetic': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-invalid-temporal-arithmetic']],
    explanation: 'Catch statically invalid Temporal arithmetic before date or time operations throw at runtime.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-new-buffer': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-new-buffer']],
    explanation:
      'Use Buffer.from() or Buffer.alloc() so construction distinguishes data conversion from allocation and does not expose uninitialized memory.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-unsafe-buffer-conversion': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-unsafe-buffer-conversion']],
    explanation:
      'Preserve ArrayBuffer view offsets and lengths so buffer conversion does not expose bytes outside the intended view.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-unsafe-json-serialization': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-unsafe-json-serialization']],
    explanation: 'Catch known lossy or invalid JSON values before serialization drops information or throws.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-unsafe-sqlite-interpolation': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-unsafe-sqlite-interpolation']],
    explanation:
      'Avoid interpolating data into SQLite SQL strings so input cannot become SQL syntax instead of a bound value.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-unsafe-string-replacement': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-unsafe-string-replacement']],
    explanation:
      'Use replacement callbacks for dynamic text so dollar sequences in data are not interpreted as replacement directives.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-xor-as-exponentiation': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-xor-as-exponentiation']],
    explanation: 'Catch XOR written as exponentiation before numeric calculations silently produce bitwise results.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/prefer-code-point': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/prefer-code-point']],
    explanation:
      'Use code-point APIs so characters outside the basic multilingual plane are not treated as independent surrogate halves.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/prefer-math-constants': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/prefer-math-constants']],
    explanation:
      'Use named Math constants instead of hand-written approximations that can introduce avoidable numeric error.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/prefer-number-is-safe-integer': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/prefer-number-is-safe-integer']],
    explanation:
      'Check safe integer representability rather than integrality alone so integer operations do not silently accept imprecise numbers.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/prefer-regexp-escape': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/prefer-regexp-escape']],
    explanation:
      'Use RegExp.escape() so interpolated text cannot accidentally become regex syntax through incomplete manual escaping.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
} satisfies RuleDecisions);
