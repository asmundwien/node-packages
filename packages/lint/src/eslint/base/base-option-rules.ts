import { coreConventionRulesOptions } from './core-convention-option-rules.ts';
import { coreSafetyRulesOptions } from './core-safety-option-rules.ts';
import { importRulesOptions } from './import-option-rules.ts';
import { regexpRulesOptions } from './regexp-option-rules.ts';
import { spacingRulesOptions } from './spacing-option-rules.ts';
import { unicornApiRulesOptions } from './unicorn-api-option-rules.ts';
import { unicornArchitectureRulesOptions } from './unicorn-architecture-option-rules.ts';
import { unicornConventionRulesOptions } from './unicorn-convention-option-rules.ts';
import { unicornRedundancyRulesOptions } from './unicorn-redundancy-option-rules.ts';
import { unicornSafetyRulesOptions } from './unicorn-safety-option-rules.ts';

export const baseRuleOptions = {
  ...coreConventionRulesOptions,
  ...coreSafetyRulesOptions,
  ...importRulesOptions,
  ...regexpRulesOptions,
  ...spacingRulesOptions,
  ...unicornApiRulesOptions,
  ...unicornArchitectureRulesOptions,
  ...unicornConventionRulesOptions,
  ...unicornRedundancyRulesOptions,
  ...unicornSafetyRulesOptions,
} as const;
