import { coreSafetyArchitectureRules } from './core-safety-architecture.policy.ts';
import { coreSafetyBindingsRules } from './core-safety-bindings.policy.ts';
import { coreSafetyConditionsRules } from './core-safety-conditions.policy.ts';
import { coreSafetyExecutionRules } from './core-safety-execution.policy.ts';
import { coreSafetyExpressionsRules } from './core-safety-expressions.policy.ts';

import type { Linter } from 'eslint';

export const coreSafetyRules = {
  ...coreSafetyExpressionsRules,
  ...coreSafetyArchitectureRules,
  ...coreSafetyExecutionRules,
  ...coreSafetyConditionsRules,
  ...coreSafetyBindingsRules,
} satisfies Linter.RulesRecord;
