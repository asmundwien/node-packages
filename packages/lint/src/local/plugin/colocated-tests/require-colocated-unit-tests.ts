import { realpathSync, statSync } from "node:fs";

import { resolve } from "eslint-plugin-import-x/utils";

import { createColocatedUnitTestsRule } from "./create-colocated-unit-tests-rule.ts";

export const requireColocatedUnitTestsRule = createColocatedUnitTestsRule({
  resolveImport(source, context) {
    const resolved = resolve(source, context);

    return resolved === null || resolved === undefined ? undefined : realpathSync(resolved);
  },
  sourceFile(filename) {
    return statSync(filename, { throwIfNoEntry: false })?.isFile() === true ? realpathSync(filename) : undefined;
  },
});
