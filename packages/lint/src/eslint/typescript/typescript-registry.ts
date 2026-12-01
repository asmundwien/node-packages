import { plugin } from 'typescript-eslint';

import { domainAwareNamingConventionRule, typedPlugin } from '../local/rules/domain-aware-naming-convention.ts';

const wrappedPlugin = {
  ...plugin,
  rules: { ...typedPlugin.rules, 'naming-convention': domainAwareNamingConventionRule },
};

export const typescriptRegistry: typeof plugin = wrappedPlugin;
