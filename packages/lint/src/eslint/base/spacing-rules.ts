import { spacingRulesOptions } from './spacing-option-rules.ts';

import type { Linter } from 'eslint';

export const spacingRules = {
  // [standardization] Separate standalone comments from preceding code while allowing comments at container starts.
  '@stylistic/lines-around-comment': ['error', ...spacingRulesOptions['@stylistic/lines-around-comment']],

  // [standardization] Keep one blank line between groups and none at file boundaries.
  '@stylistic/no-multiple-empty-lines': ['error', ...spacingRulesOptions['@stylistic/no-multiple-empty-lines']],

  // [standardization] Separate declarations and control flow while retaining import, binding and overload groups.
  '@stylistic/padding-line-between-statements': ['error', ...spacingRulesOptions['@stylistic/padding-line-between-statements']],
} satisfies Linter.RulesRecord;
