import { coreConventionRules } from './core-convention-rules.ts';
import { coreSafetyRules } from './core-safety-rules.ts';
import { importRules } from './import-rules.ts';
import { regexpRules } from './regexp-rules.ts';
import { spacingRules } from './spacing-rules.ts';
import { unicornRules } from './unicorn-rules.ts';

import type { Linter } from 'eslint';

export const baseRules = {
  ...coreConventionRules,
  ...coreSafetyRules,
  ...importRules,
  ...regexpRules,
  ...spacingRules,
  ...unicornRules,
} satisfies Linter.RulesRecord;
