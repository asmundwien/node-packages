import { coreConventionRulesOptions } from "./core-convention-option-rules.ts";
import { coreSafetyRulesOptions } from "./core-safety-option-rules.ts";
import { importRulesOptions } from "./import-option-rules.ts";
import { regexpRulesOptions } from "./regexp-option-rules.ts";
import { spacingRulesOptions } from "./spacing-option-rules.ts";
import { unicornRuleOptions } from "./unicorn-option-rules.ts";

export const baseRuleOptions = {
  ...coreConventionRulesOptions,
  ...coreSafetyRulesOptions,
  ...importRulesOptions,
  ...regexpRulesOptions,
  ...spacingRulesOptions,
  ...unicornRuleOptions,
} as const;
