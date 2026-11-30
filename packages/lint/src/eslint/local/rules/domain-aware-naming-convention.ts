import { AST_NODE_TYPES } from "@typescript-eslint/utils";
import { plugin } from 'typescript-eslint';

import { isCanonicalDomainProperty } from '../shared/finite-domains.ts';

import type { ESTree } from '../types.ts';
import type { TSESLint } from '@typescript-eslint/utils';

// SAFETY: typescript-eslint reexports the upstream plugin, including its rule modules, but CompatiblePlugin omits their types.
const typedPlugin = plugin as typeof plugin & { rules: Record<string, TSESLint.RuleModule<string, unknown[]>> };
const namingConventionRule = typedPlugin.rules['naming-convention'];

if (namingConventionRule === undefined) {
  throw new Error('The TypeScript ESLint naming-convention rule is unavailable.');
}

const objectPropertySelector = ':not(ObjectPattern) > Property[computed = false][kind = "init"][value.type != "ArrowFunctionExpression"][value.type != "FunctionExpression"][value.type != "TSEmptyBodyFunctionExpression"]';

export const domainAwareNamingConventionRule: typeof namingConventionRule = {
  ...namingConventionRule,
  create(context) {
    const listeners = namingConventionRule.create(context);
    // SAFETY: This upstream selector visits only Property nodes; RuleListener's selector index otherwise unions incompatible callback signatures.
    const checkProperty = listeners[objectPropertySelector] as ((node: ESTree.Property) => void) | undefined;

    return {
      ...listeners,
      [objectPropertySelector](node: ESTree.Property) {
        if (node.key.type === AST_NODE_TYPES.Identifier && isCanonicalDomainProperty(context.sourceCode, node)) {
          return;
        }

        checkProperty?.(node);
      },
    };
  },
};

const wrappedPlugin = {
  ...plugin,
  rules: { ...typedPlugin.rules, 'naming-convention': domainAwareNamingConventionRule },
};

export const domainAwareTypescriptPlugin: typeof plugin = wrappedPlugin;
