import { coreConventionBindingsRules } from './bindings.ts';
import { coreConventionControlFlowRules } from './control-flow.ts';
import { coreConventionLiteralsRules } from './literals.ts';
import { coreConventionNamingRules } from './naming.ts';

import type { Linter } from 'eslint';

export const coreConventionRules = {
  ...coreConventionNamingRules,
  ...coreConventionBindingsRules,
  ...coreConventionControlFlowRules,
  ...coreConventionLiteralsRules,
} satisfies Linter.RulesRecord;
