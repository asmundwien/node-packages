import { unicornCollectionApiRules } from './collection-api.ts';
import { unicornRedundancyRules } from './redundancy.ts';
import { unicornSimplificationRules } from './simplification.ts';
import { unicornWebSafetyRules } from './web-safety.ts';

import type { Linter } from 'eslint';

export const unicornIdiomsRules = {
  ...unicornCollectionApiRules,
  ...unicornRedundancyRules,
  ...unicornSimplificationRules,
  ...unicornWebSafetyRules,
} satisfies Linter.RulesRecord;
