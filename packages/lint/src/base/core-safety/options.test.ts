import { Linter } from "eslint";
import { parser } from "typescript-eslint";
import { describe, expect, test } from "vitest";

import { coreSafetyRulesOptions } from "./options.ts";

const spreadMessage =
  "This conditional spread hides property omission behind an empty object. Build the object in separate statements and add the property only when present.";

const domainIdentifierDiagnostic =
  'Rename this symbol for its domain role; "shape" describes structure rather than ownership.';

const cases = [
  {
    code: "const result = { ...(value !== undefined ? { value } : {}) };",
    diagnostics: [{ column: 18, line: 1, message: spreadMessage }],
  },
  {
    code: "const result = { ...(condition ? {} : { value }) };",
    diagnostics: [{ column: 18, line: 1, message: spreadMessage }],
  },
  {
    code: "const result = { ...(condition ? {} : {}) };",
    diagnostics: [{ column: 18, line: 1, message: spreadMessage }],
  },
  { code: "const result = { ...(condition ? { value } : { other }) };", diagnostics: [] },
  { code: "const result = { value };", diagnostics: [] },
  { code: "const result = { ...values };", diagnostics: [] },
  { code: "const result = condition ? { value } : {};", diagnostics: [] },
  { code: "const result = [...(condition ? {} : values)];", diagnostics: [] },
  { code: "call(...(condition ? {} : values));", diagnostics: [] },
  { code: "const result = { ...((condition ? {} : value) satisfies object) };", diagnostics: [] },
  { code: "const result = { ...(condition ? ({ value: {} }) : value) };", diagnostics: [] },
  {
    code: "const result = { ...(condition ? {} : { ...(other ? {} : value) }) };",
    diagnostics: [
      { column: 18, line: 1, message: spreadMessage },
      { column: 41, line: 1, message: spreadMessage },
    ],
  },
  {
    code: "const shape = 1;",
    diagnostics: [{ column: 7, line: 1, message: domainIdentifierDiagnostic }],
  },
  {
    code: "function shapeOf() {}",
    diagnostics: [{ column: 10, line: 1, message: domainIdentifierDiagnostic }],
  },
  {
    code: "type PayloadShape = { id: string };",
    diagnostics: [{ column: 6, line: 1, message: domainIdentifierDiagnostic }],
  },
  {
    code: "type Payload = { shape: string };",
    diagnostics: [{ column: 18, line: 1, message: domainIdentifierDiagnostic }],
  },
  {
    code: "declare const owner: External; const shape = 'field'; const value = owner[shape];",
    diagnostics: [
      { column: 38, line: 1, message: domainIdentifierDiagnostic },
      { column: 75, line: 1, message: domainIdentifierDiagnostic },
    ],
  },
  { code: "declare const schema: ExternalSchema; const field = schema.shape.id;", diagnostics: [] },
  { code: "declare const outer: External; const value = outer.inner.shape;", diagnostics: [] },
  { code: "declare const schema: ExternalSchema; schema.shape.id.parse('x');", diagnostics: [] },
  { code: "const owner = { id: 1 }; const value = owner.id;", diagnostics: [] },
  {
    code: "const SHAPE = 1;",
    diagnostics: [{ column: 7, line: 1, message: domainIdentifierDiagnostic }],
  },
  { code: "const value = owner?.shape;", diagnostics: [] },
  { code: "const value = owner['shape'];", diagnostics: [] },
  {
    code: "const value = { shape: 1 };",
    diagnostics: [{ column: 17, line: 1, message: domainIdentifierDiagnostic }],
  },
  {
    code: "class Container { #shape = 1; read() { return this.#shape; } }",
    diagnostics: [{ column: 19, line: 1, message: domainIdentifierDiagnostic }],
  },
  {
    code: "class Container { #shape = 1; read() { return this[this.#shape]; } }",
    diagnostics: [{ column: 19, line: 1, message: domainIdentifierDiagnostic }],
  },
  {
    code: "const view = <Shape shape={value} />;",
    diagnostics: [
      { column: 15, line: 1, message: domainIdentifierDiagnostic },
      { column: 21, line: 1, message: domainIdentifierDiagnostic },
    ],
  },
  {
    code: "const view = <library.Shape />;",
    diagnostics: [{ column: 23, line: 1, message: domainIdentifierDiagnostic }],
  },
];

describe("core safety syntax restrictions", () => {
  describe("base native restrictions", () => {
    const options = coreSafetyRulesOptions["no-restricted-syntax"];

    const linter = new Linter();

    test.each(cases)("$code", ({ code, diagnostics }) => {
      const messages = linter.verify(code, {
        languageOptions: { parser, parserOptions: { ecmaFeatures: { jsx: true } } },
        rules: { "no-restricted-syntax": ["error", ...options] },
      });

      expect(messages.map(({ column, line, message, ruleId }) => ({ column, line, message, ruleId }))).toStrictEqual(
        diagnostics.map((diagnostic) => ({ ...diagnostic, ruleId: "no-restricted-syntax" })),
      );
    });
  });
});
