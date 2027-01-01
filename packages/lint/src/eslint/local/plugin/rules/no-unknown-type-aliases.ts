/**
 * Ban named aliases that merely conceal TypeScript's unknown top type.
 * Adopted from https://github.com/dmmulroy/anti-slop/blob/13909c9e07590f5a85d93c62712259fe14a883f7/src/rules/no-unknown-type-aliases.ts
 */
import { isTypeUnknownType } from "@typescript-eslint/type-utils";
import { ESLintUtils } from "@typescript-eslint/utils";
import { isIntrinsicErrorType } from "ts-api-utils";

import { createRule } from "../shared/create-rule.ts";

export const noUnknownTypeAliasesRule = createRule({
  create(context) {
    const services = ESLintUtils.getParserServices(context);

    return {
      TSTypeAliasDeclaration(node) {
        const type = services.getTypeAtLocation(node.typeAnnotation);

        if (isIntrinsicErrorType(type) || !isTypeUnknownType(type)) {
          return;
        }

        context.report({
          data: { alias: node.id.name },
          messageId: "unknownAlias",
          node: node.id,
        });
      },
    };
  },
  meta: {
    defaultOptions: [],
    docs: {
      description:
        "Disallow type aliases whose resolved body is unknown; unknown must remain visible at an allowed boundary.",
      requiresTypeChecking: true,
    },
    messages: {
      unknownAlias:
        "Type alias `{{alias}}` hides `unknown`. Keep `unknown` explicit at the parsing boundary or on an allowed `cause` field; otherwise use the parsed owner type.",
    },
    schema: [],
    type: "problem",
  },
  name: "no-unknown-type-aliases",
});
