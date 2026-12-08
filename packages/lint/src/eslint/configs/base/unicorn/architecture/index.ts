import { unicornArchitectureCollectionsRules } from './collections.ts';
import { unicornArchitectureControlFlowRules } from './control-flow.ts';
import { unicornArchitectureLifecycleRules } from './lifecycle.ts';

import type { Linter } from 'eslint';

export const unicornArchitectureRules = {
  ...unicornArchitectureControlFlowRules,
  ...unicornArchitectureCollectionsRules,
  ...unicornArchitectureLifecycleRules,
} satisfies Linter.RulesRecord;
