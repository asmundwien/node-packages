import { Linter } from "eslint";
import { parser } from "typescript-eslint";
import { describe, expect, test } from "vitest";

import { vitestRulesOptions } from "../vitest/vitest-option-rules.ts";

import { coreSafetyRulesOptions } from "./core-safety-option-rules.ts";

const cases = [
  { code: "const result = { ...(value !== undefined ? { value } : {}) };", count: 1 },
  { code: "const result = { ...(condition ? {} : { value }) };", count: 1 },
  { code: "const result = { ...(condition ? {} : {}) };", count: 1 },
  { code: "const result = { ...(condition ? { value } : { other }) };", count: 0 },
  { code: "const result = { value };", count: 0 },
  { code: "const result = { ...values };", count: 0 },
  { code: "const result = condition ? { value } : {};", count: 0 },
  { code: "const result = [...(condition ? {} : values)];", count: 0 },
  { code: "call(...(condition ? {} : values));", count: 0 },
  { code: "const result = { ...((condition ? {} : value) satisfies object) };", count: 0 },
  { code: "const result = { ...(condition ? ({ value: {} }) : value) };", count: 0 },
  { code: "const result = { ...(condition ? {} : { ...(other ? {} : value) }) };", count: 2 },
  { code: "const shape = 1;", count: 1 },
  { code: "function shapeOf() {}", count: 1 },
  { code: "type PayloadShape = { id: string };", count: 1 },
  { code: "type Payload = { shape: string };", count: 1 },
  { code: "declare const owner: External; const shape = 'field'; const value = owner[shape];", count: 2 },
  { code: "declare const schema: ExternalSchema; const field = schema.shape.id;", count: 0 },
  { code: "declare const outer: External; const value = outer.inner.shape;", count: 0 },
  { code: "declare const schema: ExternalSchema; schema.shape.id.parse('x');", count: 0 },
  { code: "const owner = { id: 1 }; const value = owner.id;", count: 0 },
  { code: "const SHAPE = 1;", count: 1 },
  { code: "const value = owner?.shape;", count: 0 },
  { code: "const value = owner['shape'];", count: 0 },
  { code: "const value = { shape: 1 };", count: 1 },
  { code: "class Container { #shape = 1; read() { return this.#shape; } }", count: 1 },
  { code: "class Container { #shape = 1; read() { return this[this.#shape]; } }", count: 1 },
  { code: "const view = <Shape shape={value} />;", count: 2 },
  { code: "const view = <library.Shape />;", count: 1 },
];

describe("core safety syntax restrictions", () => {
  describe.each([
    { name: "base", options: coreSafetyRulesOptions["no-restricted-syntax"] },
    { name: "Vitest", options: vitestRulesOptions["no-restricted-syntax"] },
  ])("$name native restrictions", ({ options }) => {
    const linter = new Linter();

    test.each(cases)("$code", ({ code, count }) => {
      expect.hasAssertions();

      const messages = linter.verify(code, {
        languageOptions: { parser, parserOptions: { ecmaFeatures: { jsx: true } } },
        rules: { "no-restricted-syntax": ["error", ...options] },
      });

      expect(messages).toHaveLength(count);

      for (const message of messages) {
        expect(message.ruleId).toBe("no-restricted-syntax");
      }
    });
  });
});
