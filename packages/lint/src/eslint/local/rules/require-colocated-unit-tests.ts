/**
 * Require .test files to have a sibling source file with the same basename.
 */
import { statSync } from "node:fs";

import type { TSESLint } from "@typescript-eslint/utils";

const sourceExtensions = ["ts", "tsx", "mts", "cts", "js", "jsx", "mjs", "cjs"];

function isFile(filename: string): boolean {
  return statSync(filename, { throwIfNoEntry: false })?.isFile() === true;
}

export const requireColocatedUnitTestsRule: TSESLint.RuleModule<string> = {
  create(context) {
    const filename = context.filename.replaceAll("\\", "/");
    const match = /^(?<stem>.*)\.(?<suffix>test|spec)\.(?:[cm]?[jt]s|[jt]sx)$/u.exec(filename);

    if (match === null) {
      return {};
    }

    const stem = match.groups?.stem;

    if (
      stem !== undefined &&
      match.groups?.suffix === "test" &&
      sourceExtensions.some((extension) => isFile(`${stem}.${extension}`))
    ) {
      return {};
    }

    return {
      Program(node) {
        context.report({ messageId: "colocate", node });
      },
    };
  },
  meta: {
    messages: {
      colocate: "Place this test beside its source file using the same basename and the .test suffix.",
    },
    schema: [],
    type: "problem",
  },
};
