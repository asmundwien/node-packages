import { unicornSafetyAsynchronousRules } from './asynchronous.ts';
import { unicornSafetyCollectionsRules } from './collections.ts';
import { unicornSafetyContractsRules } from './contracts.ts';
import { unicornSafetyValuesRules } from './values.ts';

import type { Linter } from 'eslint';

export const unicornSafetyRules = {
  ...unicornSafetyContractsRules,
  ...unicornSafetyValuesRules,
  ...unicornSafetyCollectionsRules,
  ...unicornSafetyAsynchronousRules,
} satisfies Linter.RulesRecord;
