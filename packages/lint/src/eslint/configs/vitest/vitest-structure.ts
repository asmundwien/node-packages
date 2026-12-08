import { vitestRulesOptions } from './vitest-options.ts';

import type { RuleDecisions } from '../../materialization/index.ts';

export const vitestStructureDecisions = {
  'no-magic-numbers': {
    configuration: ['off', ...vitestRulesOptions['no-magic-numbers']],
    explanation:
      'Tests keep literal inputs, expected results and boundary values beside assertions rather than naming every numeric fixture.',
    kind: 'relax',
    purposes: ['standardization'],
    reason: 'scope',
  },

  'no-restricted-globals': {
    configuration: ['error', ...vitestRulesOptions['no-restricted-globals']],
    explanation:
      "Require explicit runner API imports, including globalThis and global access, while allowing fixture imports that Vitest's import-only rule would reject.",
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'no-restricted-properties': {
    configuration: ['error', ...vitestRulesOptions['no-restricted-properties']],
    explanation:
      'Reject skipIf and runIf on ordinary and fixture APIs so runtime conditions cannot silently omit registered verification.',
    kind: 'enforce',
    purposes: ['enforcement-integrity'],
  },

  'no-restricted-syntax': {
    configuration: ['error', ...vitestRulesOptions['no-restricted-syntax']],
    explanation:
      'Reject named test and suite registration under branches so generated verification does not disappear with runtime inputs.',
    kind: 'enforce',
    purposes: ['enforcement-integrity'],
  },

  'vitest/consistent-each-for': {
    configuration: ['error', ...vitestRulesOptions['vitest/consistent-each-for']],
    explanation:
      'Use each rather than for for both case and suite tables so generated parameterized declarations share one searchable API.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'vitest/consistent-test-filename': {
    configuration: ['error', ...vitestRulesOptions['vitest/consistent-test-filename']],
    explanation:
      'Recognize both test and spec suffixes across supported source extensions, but require test so generated case files have one suffix.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'vitest/consistent-test-it': {
    configuration: ['error', ...vitestRulesOptions['vitest/consistent-test-it']],
    explanation: 'Use test inside and outside describes so generated case declarations have one searchable spelling.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'vitest/max-nested-describe': {
    configuration: ['error', ...vitestRulesOptions['vitest/max-nested-describe']],
    explanation:
      'Three describe levels are a chosen review ceiling for suite nesting, not proof that a test structure is simple.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },

  'vitest/no-alias-methods': {
    configuration: ['error', ...vitestRulesOptions['vitest/no-alias-methods']],
    explanation:
      'Use canonical matcher names so generated assertions remain searchable without deprecated alias spellings.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'vitest/no-commented-out-tests': {
    configuration: ['error', ...vitestRulesOptions['vitest/no-commented-out-tests']],
    explanation: 'Commented-out cases look like retained coverage but execute no regression check.',
    kind: 'enforce',
    purposes: ['enforcement-integrity'],
  },

  'vitest/no-conditional-in-test': {
    configuration: ['error', ...vitestRulesOptions['vitest/no-conditional-in-test']],
    explanation:
      'Branch-free test bodies keep the exercised scenario visible instead of embedding multiple execution paths in one case.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },

  'vitest/no-conditional-tests': {
    configuration: ['error', ...vitestRulesOptions['vitest/no-conditional-tests']],
    explanation: 'Conditional registration lets the current environment silently remove verification from a run.',
    kind: 'enforce',
    purposes: ['enforcement-integrity'],
  },

  'vitest/no-disabled-tests': {
    configuration: ['error', ...vitestRulesOptions['vitest/no-disabled-tests']],
    explanation: 'Skipped and callback-free cases execute no check despite declaring a test contract.',
    kind: 'enforce',
    purposes: ['enforcement-integrity'],
  },

  'vitest/no-duplicate-hooks': {
    configuration: ['error', ...vitestRulesOptions['vitest/no-duplicate-hooks']],
    explanation:
      'Keep one hook of each kind per suite so generated setup and teardown do not require tracking duplicate lifecycle blocks.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'vitest/no-focused-tests': {
    configuration: ['error', ...vitestRulesOptions['vitest/no-focused-tests']],
    explanation: 'Focused cases can omit the rest of the suite while the selected cases still pass.',
    kind: 'enforce',
    purposes: ['enforcement-integrity'],
  },

  'vitest/no-identical-title': {
    configuration: ['error', ...vitestRulesOptions['vitest/no-identical-title']],
    explanation:
      'Distinct sibling titles let reviewers identify failures and their external snapshots without ambiguous case names.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'vitest/no-test-return-statement': {
    configuration: ['error', ...vitestRulesOptions['vitest/no-test-return-statement']],
    explanation:
      'Finish test bodies after their awaited checks rather than returning assertion expressions or introducing early exits.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'vitest/padding-around-all': {
    configuration: ['error', ...vitestRulesOptions['vitest/padding-around-all']],
    explanation:
      'Separate suite declarations, hooks and cases with blank lines so reviewers can scan generated test structure consistently.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'vitest/prefer-each': {
    configuration: ['error', ...vitestRulesOptions['vitest/prefer-each']],
    explanation:
      'Use runner-managed parameterized cases instead of repeated declarations so each input row has its own reported case.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'vitest/prefer-hooks-in-order': {
    configuration: ['error', ...vitestRulesOptions['vitest/prefer-hooks-in-order']],
    explanation:
      'Write hooks in beforeAll, beforeEach, afterEach and afterAll order so generated suites use one lifecycle layout.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'vitest/prefer-hooks-on-top': {
    configuration: ['error', ...vitestRulesOptions['vitest/prefer-hooks-on-top']],
    explanation: 'Put hooks before cases so reviewers encounter lifecycle setup before the tests that depend on it.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'vitest/prefer-lowercase-title': {
    configuration: ['error', ...vitestRulesOptions['vitest/prefer-lowercase-title']],
    explanation:
      'Start case titles with lowercase prose, but allow describe titles to retain public symbol capitalization.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'vitest/require-hook': {
    configuration: ['error', ...vitestRulesOptions['vitest/require-hook']],
    explanation:
      'Put lifecycle setup in hooks so generated suites make ownership and execution timing visible instead of mutating state during registration.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },

  'vitest/require-top-level-describe': {
    configuration: ['error', ...vitestRulesOptions['vitest/require-top-level-describe']],
    explanation:
      'Keep tests inside at most six top-level subject suites per file so distinct contracts can use native inline callbacks within the function-size limit.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'vitest/valid-describe-callback': {
    configuration: ['error', ...vitestRulesOptions['vitest/valid-describe-callback']],
    explanation:
      'Describe callbacks must register cases synchronously with a supported signature or Vitest can miss cases or reject the suite.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  'vitest/valid-title': {
    configuration: ['error', ...vitestRulesOptions['vitest/valid-title']],
    explanation:
      'Require nonempty titles without stray whitespace or repeated test-function prefixes so generated case names remain readable and searchable.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'vitest/warn-todo': {
    configuration: ['error', ...vitestRulesOptions['vitest/warn-todo']],
    explanation: 'Placeholder cases execute no regression check and cannot stand in for completed verification.',
    kind: 'enforce',
    purposes: ['enforcement-integrity'],
  },
} satisfies RuleDecisions;
