import { coreConventionRules } from '../core-convention/index.ts';
import { coreSafetyRules } from '../core-safety/index.ts';
import { importRules } from '../imports/index.ts';
import { styleRules } from '../style/index.ts';
import { unicornApiRules } from '../unicorn/api/index.ts';
import { unicornArchitectureRules } from '../unicorn/architecture/index.ts';
import { unicornConventionRules } from '../unicorn/convention/index.ts';
import { unicornIdiomsRules } from '../unicorn/idioms/index.ts';
import { unicornSafetyRules } from '../unicorn/safety/index.ts';

import type { Linter } from 'eslint';

export const baseRules = {
  ...coreConventionRules,
  ...coreSafetyRules,
  ...importRules,
  ...styleRules,
  ...unicornApiRules,
  ...unicornArchitectureRules,
  ...unicornConventionRules,
  ...unicornIdiomsRules,
  ...unicornSafetyRules,
} satisfies Linter.RulesRecord;
