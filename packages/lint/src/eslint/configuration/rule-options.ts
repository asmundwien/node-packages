import { frameworkConfigRulesOptions } from '../configs/base/assembly/framework-config-options.ts';
import { baseRuleOptions } from '../configs/base/assembly/options.ts';
import {
  effectRulesOptions,
  effectRunnerTestSuffixRulesOptions,
  effectTestRulesOptions,
  effectTestSuffixRulesOptions,
} from '../configs/effect/effect-options.ts';
import { localRulesOptions } from '../configs/local/local-options.ts';
import { nodeRulesOptions } from '../configs/node/node-options.ts';
import { reactHookRulesOptions } from '../configs/react/react-hook-options.ts';
import { reactRulesOptions } from '../configs/react/react-options.ts';
import { typescriptRuleOptions } from '../configs/typescript/assembly/options.ts';
import { vitestRuleOptions } from '../configs/vitest/policy-options.ts';

export const ruleOptions = {
  base: baseRuleOptions,
  'base/framework-config-exports': frameworkConfigRulesOptions,
  local: localRulesOptions,
  'local-effect': effectRulesOptions,
  'local-effect/runner-test-suffix': effectRunnerTestSuffixRulesOptions,
  'local-effect/test': effectTestRulesOptions,
  'local-effect/test-suffix': effectTestSuffixRulesOptions,
  node: nodeRulesOptions,
  react: { ...reactRulesOptions, ...reactHookRulesOptions },
  typescript: typescriptRuleOptions,
  ...vitestRuleOptions,
} as const;
