import { unicornSafetyAsynchronousRules } from './unicorn-safety-asynchronous.policy.ts';
import { unicornSafetyCollectionsRules } from './unicorn-safety-collections.policy.ts';
import { unicornSafetyContractsRules } from './unicorn-safety-contracts.policy.ts';
import { unicornSafetyValuesRules } from './unicorn-safety-values.policy.ts';

import type { Linter } from 'eslint';

export const unicornSafetyRules = {
  ...unicornSafetyContractsRules,
  ...unicornSafetyValuesRules,
  ...unicornSafetyCollectionsRules,
  ...unicornSafetyAsynchronousRules,
} satisfies Linter.RulesRecord;
