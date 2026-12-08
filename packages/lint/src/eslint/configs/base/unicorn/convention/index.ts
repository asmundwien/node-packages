import { unicornConventionCollectionsRules } from './collections.ts';
import { unicornConventionFunctionsRules } from './functions.ts';
import { unicornConventionLayoutRules } from './layout.ts';
import { unicornConventionNamesRules } from './names.ts';
import { unicornConventionValuesRules } from './values.ts';

import type { Linter } from 'eslint';

export const unicornConventionRules = {
  ...unicornConventionValuesRules,
  ...unicornConventionNamesRules,
  ...unicornConventionLayoutRules,
  ...unicornConventionFunctionsRules,
  ...unicornConventionCollectionsRules,
} satisfies Linter.RulesRecord;
