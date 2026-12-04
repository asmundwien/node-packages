import { unicornApiRules } from './unicorn-api-rules.ts';
import { unicornArchitectureRules } from './unicorn-architecture-rules.ts';
import { unicornCollectionApiRules } from './unicorn-collection-api-rules.ts';
import { unicornConventionRules } from './unicorn-convention-rules.ts';
import { unicornRedundancyRules } from './unicorn-redundancy-rules.ts';
import { unicornSafetyRules } from './unicorn-safety-rules.ts';
import { unicornSimplificationRules } from './unicorn-simplification-rules.ts';
import { unicornWebSafetyRules } from './unicorn-web-safety-rules.ts';

import type { Linter } from 'eslint';

export const unicornRules = {
  ...unicornApiRules,
  ...unicornArchitectureRules,
  ...unicornCollectionApiRules,
  ...unicornConventionRules,
  ...unicornRedundancyRules,
  ...unicornSafetyRules,
  ...unicornSimplificationRules,
  ...unicornWebSafetyRules,
} satisfies Linter.RulesRecord;
