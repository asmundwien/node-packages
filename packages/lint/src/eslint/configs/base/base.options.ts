import { coreConventionRulesOptions } from './core-convention.options.ts';
import { coreSafetyRulesOptions } from './core-safety.options.ts';
import { importRulesOptions } from './import.options.ts';
import { regexpRulesOptions } from './regexp.options.ts';
import { spacingRulesOptions } from './spacing.options.ts';
import { unicornRuleOptions } from './unicorn.options.ts';

export const baseRuleOptions = {
  ...coreConventionRulesOptions,
  ...coreSafetyRulesOptions,
  ...importRulesOptions,
  ...regexpRulesOptions,
  ...spacingRulesOptions,
  ...unicornRuleOptions,
} as const;
