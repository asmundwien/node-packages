import { materializeRules } from '../../configuration/materialize-rules.ts';

import {
  effectRulesOptions,
  effectRunnerTestSuffixRulesOptions,
  effectTestRulesOptions,
  effectTestSuffixRulesOptions,
} from './effect.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const effectRules = materializeRules({
  'local-effect/no-manual-tagged-construction': {
    configuration: ['error', ...effectRulesOptions['local-effect/no-manual-tagged-construction']],
    explanation: 'Construct tagged values through their owning constructors rather than writing literal _tag objects.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'local-effect/prefer-effect-match': {
    configuration: ['error', ...effectRulesOptions['local-effect/prefer-effect-match']],
    explanation:
      'Express repeated literal branching through Effect Match rather than chained ternaries over the same value.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-restricted-syntax': {
    configuration: ['error', ...effectRulesOptions['no-restricted-syntax']],
    explanation:
      'Retain baseline syntax conventions, use Effect matching for tag branches, and import owning Layers instead of service constructors in runtime code.',
    kind: 'enforce',
    purposes: ['architectural-prevention', 'standardization'],
  },
} satisfies RuleDecisions);

export const effectRunnerTestSuffixRules = materializeRules({
  'no-restricted-syntax': {
    configuration: ['error', ...effectRunnerTestSuffixRulesOptions['no-restricted-syntax']],
    explanation:
      'Test suffixes may import service constructors. Runner-config suffixes retain baseline syntax and tag matching without Vitest conditional-registration restrictions.',
    kind: 'relax',
    purposes: ['architectural-prevention', 'standardization'],
    reason: 'scope',
  },
} satisfies RuleDecisions);

export const effectTestRules = materializeRules({
  'no-restricted-syntax': {
    configuration: ['error', ...effectTestRulesOptions['no-restricted-syntax']],
    explanation:
      'Test-directory helpers retain baseline, Vitest conditional-registration, tag matching and service-constructor restrictions.',
    kind: 'enforce',
    purposes: ['architectural-prevention', 'standardization'],
  },
} satisfies RuleDecisions);

export const effectTestSuffixRules = materializeRules({
  'no-restricted-syntax': {
    configuration: ['error', ...effectTestSuffixRulesOptions['no-restricted-syntax']],
    explanation:
      'Focused test suffixes may import service constructors while retaining baseline, Vitest conditional-registration and tag matching restrictions.',
    kind: 'relax',
    purposes: ['architectural-prevention', 'standardization'],
    reason: 'scope',
  },
} satisfies RuleDecisions);
