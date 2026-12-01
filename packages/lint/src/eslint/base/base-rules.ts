import { coreConventionRules } from './core-convention-rules.ts';
import { coreSafetyRules } from './core-safety-rules.ts';
import { importRules } from './import-rules.ts';
import { regexpRules } from './regexp-rules.ts';
import { unicornRules } from './unicorn-rules.ts';

import type { Linter } from 'eslint';

export const baseRules: Linter.RulesRecord = {
  ...coreConventionRules,
  ...coreSafetyRules,
  ...importRules,
  ...regexpRules,
  ...unicornRules,
};
