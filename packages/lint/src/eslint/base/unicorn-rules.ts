import { unicornApiRules } from './unicorn-api-rules.ts';
import { unicornArchitectureRules } from './unicorn-architecture-rules.ts';
import { unicornConventionRules } from './unicorn-convention-rules.ts';
import { unicornRedundancyRules } from './unicorn-redundancy-rules.ts';
import { unicornSafetyRules } from './unicorn-safety-rules.ts';

import type { Linter } from 'eslint';

export const unicornRules = {
  ...unicornApiRules,
  ...unicornArchitectureRules,
  ...unicornConventionRules,
  ...unicornRedundancyRules,
  ...unicornSafetyRules,
} satisfies Linter.RulesRecord;
