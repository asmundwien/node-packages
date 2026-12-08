import { coreConventionRulesOptions } from '../core-convention/options.ts';
import { coreSafetyRulesOptions } from '../core-safety/options.ts';
import { importRulesOptions } from '../imports/options.ts';
import { regexpRulesOptions } from '../style/regexp-options.ts';
import { spacingRulesOptions } from '../style/spacing-options.ts';
import { unicornApiRulesOptions } from '../unicorn/api/options.ts';
import { unicornArchitectureRulesOptions } from '../unicorn/architecture/options.ts';
import { unicornConventionRulesOptions } from '../unicorn/convention/options.ts';
import { unicornIdiomsRulesOptions } from '../unicorn/idioms/options.ts';
import { unicornSafetyRulesOptions } from '../unicorn/safety/options.ts';

export const baseRuleOptions = {
  ...coreConventionRulesOptions,
  ...coreSafetyRulesOptions,
  ...importRulesOptions,
  ...regexpRulesOptions,
  ...spacingRulesOptions,
  ...unicornApiRulesOptions,
  ...unicornArchitectureRulesOptions,
  ...unicornConventionRulesOptions,
  ...unicornIdiomsRulesOptions,
  ...unicornSafetyRulesOptions,
} as const;
