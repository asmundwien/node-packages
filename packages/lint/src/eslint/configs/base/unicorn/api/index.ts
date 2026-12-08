import { unicornApiAsynchronousRules } from './asynchronous.ts';
import { unicornApiControlFlowRules } from './control-flow.ts';
import { unicornApiModulesRules } from './modules.ts';
import { unicornApiValuesRules } from './values.ts';
import { unicornApiWebRules } from './web.ts';

import type { Linter } from 'eslint';

export const unicornApiRules = {
  ...unicornApiWebRules,
  ...unicornApiAsynchronousRules,
  ...unicornApiValuesRules,
  ...unicornApiControlFlowRules,
  ...unicornApiModulesRules,
} satisfies Linter.RulesRecord;
