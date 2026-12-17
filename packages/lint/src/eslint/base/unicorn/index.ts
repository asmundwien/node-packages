import { unicornApiRules, unicornApiRulesOptions } from "./api/index.ts";
import { unicornArchitectureRules, unicornArchitectureRulesOptions } from "./architecture/index.ts";
import { unicornCollectionApiRules, unicornCollectionApiRulesOptions } from "./collection-api/index.ts";
import { unicornConventionRules, unicornConventionRulesOptions } from "./conventions/index.ts";
import { unicornRedundancyRules, unicornRedundancyRulesOptions } from "./redundancy/index.ts";
import { unicornSafetyRules, unicornSafetyRulesOptions } from "./safety/index.ts";
import { unicornSimplificationRules, unicornSimplificationRulesOptions } from "./simplification/index.ts";
import { unicornWebSafetyRules, unicornWebSafetyRulesOptions } from "./web-safety/index.ts";

import type { Linter } from "eslint";

export const unicornRules = {
  ...unicornApiRules,
  ...unicornArchitectureRules,
  ...unicornCollectionApiRules,
  ...unicornConventionRules,
  ...unicornRedundancyRules,
  ...unicornSafetyRules,
  ...unicornSimplificationRules,
  ...unicornWebSafetyRules,
} satisfies Linter.RulesRecord;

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
