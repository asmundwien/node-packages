import { unicornApiAsynchronousRules } from './unicorn-api-asynchronous.policy.ts';
import { unicornApiControlFlowRules } from './unicorn-api-control-flow.policy.ts';
import { unicornApiModulesRules } from './unicorn-api-modules.policy.ts';
import { unicornApiValuesRules } from './unicorn-api-values.policy.ts';
import { unicornApiWebRules } from './unicorn-api-web.policy.ts';

import type { Linter } from 'eslint';

export const unicornApiRules = {
  ...unicornApiWebRules,
  ...unicornApiAsynchronousRules,
  ...unicornApiValuesRules,
  ...unicornApiControlFlowRules,
  ...unicornApiModulesRules,
} satisfies Linter.RulesRecord;
