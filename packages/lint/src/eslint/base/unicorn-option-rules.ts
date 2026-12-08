import { unicornApiRulesOptions } from "./unicorn-api-option-rules.ts";
import { unicornArchitectureRulesOptions } from "./unicorn-architecture-option-rules.ts";
import { unicornCollectionApiRulesOptions } from "./unicorn-collection-api-option-rules.ts";
import { unicornConventionRulesOptions } from "./unicorn-convention-option-rules.ts";
import { unicornRedundancyRulesOptions } from "./unicorn-redundancy-option-rules.ts";
import { unicornSafetyRulesOptions } from "./unicorn-safety-option-rules.ts";
import { unicornSimplificationRulesOptions } from "./unicorn-simplification-option-rules.ts";
import { unicornWebSafetyRulesOptions } from "./unicorn-web-safety-option-rules.ts";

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
