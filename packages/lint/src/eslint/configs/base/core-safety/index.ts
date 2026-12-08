import { coreSafetyArchitectureRules } from './architecture.ts';
import { coreSafetyBindingsRules } from './bindings.ts';
import { coreSafetyConditionsRules } from './conditions.ts';
import { coreSafetyExecutionRules } from './execution.ts';
import { coreSafetyExpressionsRules } from './expressions.ts';

import type { Linter } from 'eslint';

export const coreSafetyRules = {
  ...coreSafetyExpressionsRules,
  ...coreSafetyArchitectureRules,
  ...coreSafetyExecutionRules,
  ...coreSafetyConditionsRules,
  ...coreSafetyBindingsRules,
} satisfies Linter.RulesRecord;
