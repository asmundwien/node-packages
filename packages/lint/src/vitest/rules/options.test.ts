import { Linter } from "eslint";
import { parser } from "typescript-eslint";
import { describe, expect, test } from "vitest";

import { vitestRulesOptions } from "./options.ts";

const spreadMessage =
  "This conditional spread hides property omission behind an empty object. Build the object in separate statements and add the property only when present.";

const domainIdentifierDiagnostic =
  'Rename this symbol for its domain role; "shape" describes structure rather than ownership.';

const registrationMessage =
  "Register tests and suites unconditionally. Use parameterized cases or scoped Vitest projects.";

const inheritedCases = [
  { code: "const result = { ...(condition ? {} : { value }) };", messages: [spreadMessage] },
  { code: "const shape = 1;", messages: [domainIdentifierDiagnostic] },
  { code: "const value = schema.shape;", messages: [] },
];

const registrationCases = [
  { code: 'if (condition) test("case", callback);', messages: [registrationMessage] },
  { code: 'switch (value) { case 1: it.only("case", callback); }', messages: [registrationMessage] },
  { code: 'condition ? describe("suite", callback) : fallback();', messages: [registrationMessage] },
  { code: 'condition && suite("suite", callback);', messages: [registrationMessage] },
  {
    code: 'test("case", callback); it.only("case", callback); describe("suite", callback); suite("suite", callback);',
    messages: [],
  },
];

const linter = new Linter();

const config: Linter.Config = {
  languageOptions: { parser },
  rules: { "no-restricted-syntax": ["error", ...vitestRulesOptions["no-restricted-syntax"]] },
};

describe("Vitest native core safety restrictions", () => {
  test.each(inheritedCases)("inherits shared restrictions for $code", ({ code, messages }) => {
    expect(linter.verify(code, config).map(({ message, ruleId }) => ({ message, ruleId }))).toStrictEqual(
      messages.map((message) => ({ message, ruleId: "no-restricted-syntax" })),
    );
  });

  test.each(registrationCases)("checks conditional registration in $code", ({ code, messages }) => {
    expect(linter.verify(code, config).map(({ message, ruleId }) => ({ message, ruleId }))).toStrictEqual(
      messages.map((message) => ({ message, ruleId: "no-restricted-syntax" })),
    );
  });
});
