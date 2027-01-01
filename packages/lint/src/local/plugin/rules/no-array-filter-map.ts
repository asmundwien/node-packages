/**
 * Reject eager array filter/map pipelines; lazy iterator helpers remain allowed.
 * Adopted from https://github.com/dmmulroy/anti-slop/blob/13909c9e07590f5a85d93c62712259fe14a883f7/src/rules/no-array-filter-map.ts
 */
import { AST_NODE_TYPES, ESLintUtils } from "@typescript-eslint/utils";

import { arrayMethodTarget, isKnownArrayExpression, unwrapArrayExpression } from "../shared/array-method.ts";
import { createRule } from "../shared/create-rule.ts";

export const noArrayFilterMapRule = createRule({
  create(context) {
    const services = ESLintUtils.getParserServices(context);
    const checker = services.program.getTypeChecker();

    return {
      CallExpression(node) {
        const outer = arrayMethodTarget(node.callee);

        if (outer === null || (outer.name !== "map" && outer.name !== "filter")) {
          return;
        }

        const innerCall = unwrapArrayExpression(outer.object);

        if (innerCall.type !== AST_NODE_TYPES.CallExpression) {
          return;
        }

        const inner = arrayMethodTarget(innerCall.callee);

        if (
          inner?.name !== (outer.name === "map" ? "filter" : "map") ||
          !isKnownArrayExpression(services, checker, inner.object) ||
          !isKnownArrayExpression(services, checker, outer.object)
        ) {
          return;
        }

        context.report({ data: { first: inner.name, second: outer.name }, messageId: "arrayFilterMap", node });
      },
    };
  },
  meta: {
    defaultOptions: [],
    docs: {
      description:
        "Disallow adjacent array filter/map passes in favor of lazy iterator helpers or a single transformation.",
      requiresTypeChecking: true,
    },
    messages: {
      arrayFilterMap:
        "Avoid consecutive array `{{first}}` and `{{second}}` passes. Prefer `.values().{{first}}(...).{{second}}(...).toArray()` where iterator helpers are supported, or a single `flatMap`/mutating reducer. Preserve callback ordering, indexes, and filtering semantics.",
    },
    schema: [],
    type: "suggestion",
  },
  name: "no-array-filter-map",
});
