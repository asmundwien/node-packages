import { coreConventionRules } from './core-convention.policy.ts';
import { coreSafetyRules } from './core-safety.policy.ts';
import { importRules } from './import.policy.ts';
import { regexpRules } from './regexp.policy.ts';
import { spacingRules } from './spacing.policy.ts';
import { unicornRules } from './unicorn.policy.ts';

import type { Linter } from 'eslint';

export const baseRules = {
  ...coreConventionRules,
  ...coreSafetyRules,
  ...importRules,
  ...regexpRules,
  ...spacingRules,
  ...unicornRules,
} satisfies Linter.RulesRecord;
