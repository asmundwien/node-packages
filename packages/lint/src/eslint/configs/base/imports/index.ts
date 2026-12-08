import { importDependenciesRules } from './dependencies.ts';
import { importModuleContractRules } from './module-contract.ts';

import type { Linter } from 'eslint';

export const importRules = {
  ...importModuleContractRules,
  ...importDependenciesRules,
} satisfies Linter.RulesRecord;
