import { vitestRulesOptions } from './vitest.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const vitestAssertionDecisions = {
  'vitest/expect-expect': {
    configuration: ['error', ...vitestRulesOptions['vitest/expect-expect']],
    explanation:
      'Require recognizable assertions, accepting value and type assertion APIs plus dotted expect calls for test-context expect, but not arbitrary helper names.',
    kind: 'enforce',
    purposes: ['enforcement-integrity'],
  },

  'vitest/no-conditional-expect': {
    configuration: ['error', ...vitestRulesOptions['vitest/no-conditional-expect']],
    explanation:
      'Conditional assertions may never execute; assertion-count guards do not waive the requirement to run each declared check.',
    kind: 'enforce',
    purposes: ['enforcement-integrity'],
  },

  'vitest/no-interpolation-in-snapshots': {
    configuration: ['error', ...vitestRulesOptions['vitest/no-interpolation-in-snapshots']],
    explanation:
      'Interpolated snapshot expectations can derive the expected output from runtime data instead of checking a fixed contract.',
    kind: 'enforce',
    purposes: ['enforcement-integrity'],
  },

  'vitest/no-standalone-expect': {
    configuration: ['error', ...vitestRulesOptions['vitest/no-standalone-expect']],
    explanation:
      'Assertions in suite-definition code run outside the intended test lifecycle and can fail before a case owns the failure.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  'vitest/no-unneeded-async-expect-function': {
    configuration: ['error', ...vitestRulesOptions['vitest/no-unneeded-async-expect-function']],
    explanation:
      'Assert promises directly instead of generating redundant async expectation wrappers that obscure the tested operation.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'vitest/padding-around-expect-groups': {
    configuration: ['error', ...vitestRulesOptions['vitest/padding-around-expect-groups']],
    explanation:
      'Keep adjacent assertions together and separate them from setup and actions so the checked contract is easy to locate.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'vitest/prefer-called-exactly-once-with': {
    configuration: ['error', ...vitestRulesOptions['vitest/prefer-called-exactly-once-with']],
    explanation:
      'Express matching once-and-arguments checks with one matcher so the generated assertion names the complete invocation contract.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'vitest/prefer-called-times': {
    configuration: ['error', ...vitestRulesOptions['vitest/prefer-called-times']],
    explanation:
      'Use count matchers for both one and many calls so generated invocation counts have one representation.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'vitest/prefer-called-with': {
    configuration: ['error', ...vitestRulesOptions['vitest/prefer-called-with']],
    explanation:
      'Positive call checks must name arguments so an unrelated invocation cannot satisfy the intended interaction contract.',
    kind: 'enforce',
    purposes: ['enforcement-integrity'],
  },

  'vitest/prefer-comparison-matcher': {
    configuration: ['error', ...vitestRulesOptions['vitest/prefer-comparison-matcher']],
    explanation:
      'Use comparison matchers so generated failures report compared operands rather than only a boolean result.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'vitest/prefer-equality-matcher': {
    configuration: ['error', ...vitestRulesOptions['vitest/prefer-equality-matcher']],
    explanation:
      'Use equality matchers so generated failures report both compared values rather than only the comparison result.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'vitest/prefer-expect-assertions': {
    configuration: ['error', ...vitestRulesOptions['vitest/prefer-expect-assertions']],
    explanation:
      'Require assertion-count guards for callback and loop assertions that may execute zero times, without imposing counts on every straight-line case.',
    kind: 'enforce',
    purposes: ['enforcement-integrity'],
  },

  'vitest/prefer-expect-resolves': {
    configuration: ['error', ...vitestRulesOptions['vitest/prefer-expect-resolves']],
    explanation:
      'Use resolves assertions rather than awaiting inside expect so generated promise checks retain matcher-specific failure context.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'vitest/prefer-expect-type-of': {
    configuration: ['error', ...vitestRulesOptions['vitest/prefer-expect-type-of']],
    explanation:
      'Use type matchers rather than comparing typeof strings so generated failures identify the expected runtime type directly.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'vitest/prefer-snapshot-hint': {
    configuration: ['error', ...vitestRulesOptions['vitest/prefer-snapshot-hint']],
    explanation:
      'Require a hint on every external snapshot assertion so generated snapshot names identify the checked output.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'vitest/prefer-strict-boolean-matchers': {
    configuration: ['error', ...vitestRulesOptions['vitest/prefer-strict-boolean-matchers']],
    explanation:
      'Exact boolean expectations reject unrelated truthy or falsy values that could otherwise satisfy the test.',
    kind: 'enforce',
    purposes: ['enforcement-integrity'],
  },

  'vitest/prefer-strict-equal': {
    configuration: ['error', ...vitestRulesOptions['vitest/prefer-strict-equal']],
    explanation:
      'Strict equality checks retain distinctions in prototypes, sparse arrays and undefined-valued properties that loose structural checks can miss.',
    kind: 'enforce',
    purposes: ['enforcement-integrity'],
  },

  'vitest/prefer-to-be': {
    configuration: ['error', ...vitestRulesOptions['vitest/prefer-to-be']],
    explanation:
      'Use dedicated primitive and absent-value matchers so generated assertions name the specific value contract.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'vitest/prefer-to-contain': {
    configuration: ['error', ...vitestRulesOptions['vitest/prefer-to-contain']],
    explanation:
      'Use containment matchers so generated failures show the missing item rather than only an includes result.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'vitest/prefer-to-have-been-called-times': {
    configuration: ['error', ...vitestRulesOptions['vitest/prefer-to-have-been-called-times']],
    explanation:
      'Check invocation counts through matchers instead of coupling generated assertions to the mock.calls array representation.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'vitest/prefer-to-have-length': {
    configuration: ['error', ...vitestRulesOptions['vitest/prefer-to-have-length']],
    explanation: 'Use length matchers so generated failures include the collection and its expected size.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'vitest/require-awaited-expect-poll': {
    configuration: ['error', ...vitestRulesOptions['vitest/require-awaited-expect-poll']],
    explanation:
      'Unawaited polling or element assertions can outlive the test and leave their verification unfinished.',
    kind: 'enforce',
    purposes: ['enforcement-integrity'],
  },

  'vitest/require-local-test-context-for-concurrent-snapshots': {
    configuration: ['error', ...vitestRulesOptions['vitest/require-local-test-context-for-concurrent-snapshots']],
    explanation:
      "Concurrent snapshots need the current test's expect so Vitest does not attribute a snapshot to another running case.",
    kind: 'enforce',
    purposes: ['correctness'],
  },

  'vitest/require-to-throw-message': {
    configuration: ['error', ...vitestRulesOptions['vitest/require-to-throw-message']],
    explanation:
      'Positive throw assertions must identify the expected error so an unrelated exception cannot satisfy the test.',
    kind: 'enforce',
    purposes: ['enforcement-integrity'],
  },

  'vitest/valid-expect': {
    configuration: ['error', ...vitestRulesOptions['vitest/valid-expect']],
    explanation:
      "Await async assertions to finish verification; allow a second expect argument for Vitest's assertion message or polling options.",
    kind: 'enforce',
    purposes: ['standardization', 'enforcement-integrity'],
  },

  'vitest/valid-expect-in-promise': {
    configuration: ['error', ...vitestRulesOptions['vitest/valid-expect-in-promise']],
    explanation: 'Assertion-bearing promise chains must finish before the runner marks verification complete.',
    kind: 'enforce',
    purposes: ['enforcement-integrity'],
  },
} satisfies RuleDecisions;
