import { unicornConventionCollectionsRules } from './unicorn-convention-collections.policy.ts';
import { unicornConventionFunctionsRules } from './unicorn-convention-functions.policy.ts';
import { unicornConventionLayoutRules } from './unicorn-convention-layout.policy.ts';
import { unicornConventionNamesRules } from './unicorn-convention-names.policy.ts';
import { unicornConventionValuesRules } from './unicorn-convention-values.policy.ts';

import type { Linter } from 'eslint';

export const unicornConventionRules = {
  ...unicornConventionValuesRules,
  ...unicornConventionNamesRules,
  ...unicornConventionLayoutRules,
  ...unicornConventionFunctionsRules,
  ...unicornConventionCollectionsRules,
} satisfies Linter.RulesRecord;
