import { RuleTester } from "@typescript-eslint/rule-tester";

import { noKnownValueWideningRule } from "./no-known-value-widening.ts";

const tester = new RuleTester({
  languageOptions: {
    parserOptions: {
      projectService: { allowDefaultProject: ["*.ts", "*.tsx", "*.mts", "*.cts"] },
      tsconfigRootDir: import.meta.dirname,
    },
  },
});

const error = { messageId: "widening" as const };

tester.run("no-known-value-widening", noKnownValueWideningRule, {
  invalid: [
    {
      code: "const source = { value: 'known' }; const alias = source; const widened: unknown = alias;",
      errors: [error],
    },
    { code: "const value: unknown = {};", errors: [{ ...error, data: { target: "unknown" } }] },
    { code: "const value: any = { id: 1 };", errors: [{ ...error, data: { target: "any" } }] },
    { code: "const value: object = { id: 1 };", errors: [{ ...error, data: { target: "object" } }] },
    { code: "let value: unknown; value = { id: 1 };", errors: [error] },
    { code: "function create(): unknown { return { id: 1 }; }", errors: [error] },
    { code: "const create = (): unknown => ({ id: 1 });", errors: [error] },
    {
      code: "const values: Record<string, number> = { first: 1 };",
      errors: [{ ...error, data: { target: "open dictionary" } }],
    },
    {
      code: "declare const source: Record<string, string>; const values: Record<string, any> = source;",
      errors: [error],
    },
    { code: "const values: { [key: string]: number } = { first: 1 };", errors: [error] },
    { code: 'const values: Record<number, string> = { 0: "ready" };', errors: [error] },
    {
      code: "const values: Record<string, number> & { readonly first: number } = { first: 1, second: 2 };",
      errors: [error],
    },
    { code: "const values: { [Key in string]: number } = { first: 1 };", errors: [error] },
    { code: "const values = { first: 1 } as Record<string, number>;", errors: [error] },
    { code: "class Store { values: Record<string, number> = { first: 1 }; }", errors: [error] },
    { code: "class Store { accessor values: Record<string, number> = { first: 1 }; }", errors: [error] },
    { code: "type Index<Value> = Record<string, Value>; const values: Index<number> = { first: 1 };", errors: [error] },
    {
      code: "type Index<Value = number> = Readonly<Record<string, Value>>; const values: Index = { first: 1 };",
      errors: [error],
    },
    {
      code: "type Identity<Value> = Value; const values: Identity<Record<string, number>> = { first: 1 };",
      errors: [error],
    },
    { code: "const value: unknown = 1;", errors: [error] },
    { code: "const value: object = [1];", errors: [error] },
    { code: "declare function read(): { id: string }; const value: unknown = read();", errors: [error] },
    { code: "function erase(source: { id: string }) { const value: unknown = source; }", errors: [error] },
    {
      code: "import type { SourceFile } from 'typescript'; declare const source: SourceFile; const value: unknown = source;",
      errors: [error],
    },
    { code: "declare const owner: { value: unknown }; owner.value = 1;", errors: [error] },
  ],
  valid: [
    'function readLabel(): string { return "ready"; }',
    'const readLabel = (): string => "ready";',
    'const label: string = "ready";',
    'type Label = string; const label: Label = "ready";',
    'let label: string; label = "ready";',
    'class Label { value: string = "ready"; }',
    'const label = "ready" as string;',
    `function readLabel(): \`label:\${string}\` { return "label:ready"; }`,
    'const label: "ready" | "waiting" = "ready";',
    "declare const input: unknown; const value: unknown = input;",
    "declare const input: any; const value: unknown = input;",
    "declare const input: never; const value: unknown = input;",
    "declare const input: Missing; const value: unknown = input;",
    "function keep<Value>(input: Value) { const value: unknown = input; }",
    "const values: Record<string, number> = {};",
    "const source = {}; const values: Record<string, number> = source;",
    "class Store { values: Record<string, number> = {}; }",
    "function create(): Record<string, number> { return {}; }",
    "const create = (): Record<string, number> => ({});",
    "const values = {} as Record<string, number>;",
    "const values = { first: 1 } satisfies Record<string, number>;",
    "const values: { first: number } = { first: 1 };",
    "type Owner = { first: number }; const values: Owner = { first: 1 };",
    "interface Owner { first: number } const values: Owner = { first: 1 };",
    'const values: Record<"first" | "second", number> = { first: 1, second: 2 };',
    'type Keys = "first" | "second"; const values: { [Key in Keys]: number } = { first: 1, second: 2 };',
    "declare function read(): Record<string, number>; const values: Record<string, number> = read();",
    'function isString(value: unknown): value is string { return true; } isString("known");',
    "type NonEmpty = string & { readonly nonEmpty: unique symbol }; declare function isNonEmpty(value: unknown): value is NonEmpty; declare const value: string; isNonEmpty(value);",
    "const values = [1, 2] as const;",
    "const values: number[] = [1, 2];",
  ],
});
