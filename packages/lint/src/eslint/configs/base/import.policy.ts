import { importDependenciesRules } from './import-dependencies.policy.ts';
import { importModuleContractRules } from './import-module-contract.policy.ts';

import type { Linter } from 'eslint';

export const importRules = {
  ...importModuleContractRules,
  ...importDependenciesRules,
} satisfies Linter.RulesRecord;
