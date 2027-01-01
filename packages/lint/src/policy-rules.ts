import { baseRuleOptions } from "./base/index.ts";
import { defaultExportsRulesOptions, eslintConfigRulesOptions } from "./framework-hardening/index.ts";
import { localRulesOptions } from "./local/index.ts";
import { nodeRulesOptions } from "./node/index.ts";
import { reactRuleOptions } from "./react/index.ts";
import { typescriptRuleOptions } from "./typescript/index.ts";
import { vitestRuleOptions } from "./vitest/index.ts";

export const ruleOptions = {
  base: baseRuleOptions,
  "framework-hardening/default-exports": defaultExportsRulesOptions,
  "framework-hardening/eslint-config": eslintConfigRulesOptions,
  local: localRulesOptions,
  node: nodeRulesOptions,
  react: reactRuleOptions,
  typescript: typescriptRuleOptions,
  ...vitestRuleOptions,
} as const;
