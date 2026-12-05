import { coreConventionBindingsRules } from './core-convention-bindings.policy.ts';
import { coreConventionControlFlowRules } from './core-convention-control-flow.policy.ts';
import { coreConventionLiteralsRules } from './core-convention-literals.policy.ts';
import { coreConventionNamingRules } from './core-convention-naming.policy.ts';

import type { Linter } from 'eslint';

export const coreConventionRules = {
  ...coreConventionNamingRules,
  ...coreConventionBindingsRules,
  ...coreConventionControlFlowRules,
  ...coreConventionLiteralsRules,
} satisfies Linter.RulesRecord;
