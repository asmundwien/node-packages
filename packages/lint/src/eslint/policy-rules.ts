import { baseRuleOptions, frameworkConfigRulesOptions } from "./base/index.ts";
import {
  effectRulesOptions,
  effectRunnerTestSuffixRulesOptions,
  effectTestRulesOptions,
  effectTestSuffixRulesOptions,
} from "./local/effect/index.ts";
import { localRulesOptions } from "./local/index.ts";
import { nodeRulesOptions } from "./node/index.ts";
import { reactRuleOptions } from "./react/index.ts";
import { typescriptRuleOptions } from "./typescript/index.ts";
import { vitestRuleOptions } from "./vitest/index.ts";

export const ruleOptions = {
  base: baseRuleOptions,
  "base/framework-config-exports": frameworkConfigRulesOptions,
  local: localRulesOptions,
  "local-effect": effectRulesOptions,
  "local-effect/runner-test-suffix": effectRunnerTestSuffixRulesOptions,
  "local-effect/test": effectTestRulesOptions,
  "local-effect/test-suffix": effectTestSuffixRulesOptions,
  node: nodeRulesOptions,
  react: reactRuleOptions,
  typescript: typescriptRuleOptions,
  ...vitestRuleOptions,
} as const;
