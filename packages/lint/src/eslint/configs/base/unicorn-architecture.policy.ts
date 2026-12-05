import { unicornArchitectureCollectionsRules } from './unicorn-architecture-collections.policy.ts';
import { unicornArchitectureControlFlowRules } from './unicorn-architecture-control-flow.policy.ts';
import { unicornArchitectureLifecycleRules } from './unicorn-architecture-lifecycle.policy.ts';

import type { Linter } from 'eslint';

export const unicornArchitectureRules = {
  ...unicornArchitectureControlFlowRules,
  ...unicornArchitectureCollectionsRules,
  ...unicornArchitectureLifecycleRules,
} satisfies Linter.RulesRecord;
