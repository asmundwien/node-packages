import { unicornApiRulesOptions } from './unicorn-api.options.ts';
import { unicornArchitectureRulesOptions } from './unicorn-architecture.options.ts';
import { unicornCollectionApiRulesOptions } from './unicorn-collection-api.options.ts';
import { unicornConventionRulesOptions } from './unicorn-convention.options.ts';
import { unicornRedundancyRulesOptions } from './unicorn-redundancy.options.ts';
import { unicornSafetyRulesOptions } from './unicorn-safety.options.ts';
import { unicornSimplificationRulesOptions } from './unicorn-simplification.options.ts';
import { unicornWebSafetyRulesOptions } from './unicorn-web-safety.options.ts';

export const unicornRuleOptions = {
  ...unicornApiRulesOptions,
  ...unicornArchitectureRulesOptions,
  ...unicornCollectionApiRulesOptions,
  ...unicornConventionRulesOptions,
  ...unicornRedundancyRulesOptions,
  ...unicornSafetyRulesOptions,
  ...unicornSimplificationRulesOptions,
  ...unicornWebSafetyRulesOptions,
} as const;
