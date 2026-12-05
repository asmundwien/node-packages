import { unicornApiRules } from './unicorn-api.policy.ts';
import { unicornArchitectureRules } from './unicorn-architecture.policy.ts';
import { unicornCollectionApiRules } from './unicorn-collection-api.policy.ts';
import { unicornConventionRules } from './unicorn-convention.policy.ts';
import { unicornRedundancyRules } from './unicorn-redundancy.policy.ts';
import { unicornSafetyRules } from './unicorn-safety.policy.ts';
import { unicornSimplificationRules } from './unicorn-simplification.policy.ts';
import { unicornWebSafetyRules } from './unicorn-web-safety.policy.ts';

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
