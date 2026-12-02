import { effectRulesOptions } from './effect-option-rules.ts';

import type { Linter } from 'eslint';

export const effectRules = {
  // [architectural-prevention] Recover tagged failures through selective Effect error handlers instead of branching inside broad catches.
  'local-effect/no-manual-effect-error-tag': ['error', ...effectRulesOptions['local-effect/no-manual-effect-error-tag']],

  // [standardization] Match tagged variants through Match or Predicate helpers rather than comparing _tag directly.
  'local-effect/no-manual-tag-comparison': ['error', ...effectRulesOptions['local-effect/no-manual-tag-comparison']],

  // [correctness] Construct tagged values through their owning constructors rather than writing literal _tag objects.
  'local-effect/no-manual-tagged-construction': ['error', ...effectRulesOptions['local-effect/no-manual-tagged-construction']],

  // [architectural-prevention] Runtime consumers use owning Layers rather than importing project service constructors; focused tests may import constructors.
  'local-effect/no-service-constructor-imports': ['error', ...effectRulesOptions['local-effect/no-service-constructor-imports']],

  // [standardization] Express repeated literal branching through Effect Match rather than chained ternaries over the same value.
  'local-effect/prefer-effect-match': ['error', ...effectRulesOptions['local-effect/prefer-effect-match']],
} satisfies Linter.RulesRecord;
