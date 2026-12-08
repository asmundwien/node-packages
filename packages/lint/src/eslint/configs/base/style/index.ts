import { regexpRules } from './regexp.ts';
import { spacingRules } from './spacing.ts';

import type { Linter } from 'eslint';

export const styleRules = {
  ...regexpRules,
  ...spacingRules,
} satisfies Linter.RulesRecord;
