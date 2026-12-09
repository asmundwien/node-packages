import { RuleTester } from "@typescript-eslint/rule-tester";
import { afterAll, describe, test } from "vitest";

RuleTester.afterAll = afterAll;

RuleTester.describe = (name, registerTests) => {
  describe(name, () => {
    registerTests();
  });
};

RuleTester.it = test;

RuleTester.itOnly = test.only;

export { RuleTester } from "@typescript-eslint/rule-tester";

export { withAccumulatorTypes } from "./reduce-accumulator-input.ts";

export { typedRuleTesterConfig } from "./typed-rule-tester.ts";
