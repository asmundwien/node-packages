import { baseRuleOptions, frameworkConfigRulesOptions } from './base/index.ts';
import { effectRulesOptions } from './local/effect/index.ts';
import { localRulesOptions } from './local/index.ts';
import { nodeRulesOptions } from './node/index.ts';
import { reactRulesOptions } from './react/index.ts';
import { typescriptRuleOptions } from './typescript/index.ts';
import { vitestRuleOptions } from './vitest/index.ts';

export const ruleOptions = {
  base: baseRuleOptions,
  'base/framework-config-exports': frameworkConfigRulesOptions,
  local: localRulesOptions,
  'local-effect': effectRulesOptions,
  node: nodeRulesOptions,
  react: reactRulesOptions,
  typescript: typescriptRuleOptions,
  ...vitestRuleOptions,
} as const;
