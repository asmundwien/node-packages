import { RuleTester } from "@typescript-eslint/rule-tester";

import { noWidenThenAssertRule } from "./no-widen-then-assert.ts";

const tester = new RuleTester({
  languageOptions: {
    parserOptions: {
      projectService: { allowDefaultProject: ["*.ts", "*.tsx", "*.mts", "*.cts"] },
      tsconfigRootDir: import.meta.dirname,
    },
  },
});

const error = { messageId: "widenThenAssert" as const };

tester.run("no-widen-then-assert", noWidenThenAssertRule, {
  invalid: [
    {
      code: "type Known<Value> = Value; declare const source: Known<string>; const widened: unknown = source; const parsed = widened as string;",
      errors: [{ ...error, data: { name: "widened" } }],
    },
    {
      code: "function parse(source: string) { const widened: unknown = source; return widened as string; }",
      errors: [error],
    },
    { code: 'const widened: unknown = "first", parsed = widened as string;', errors: [error] },
    {
      code: 'const source = { id: "first" }; const widened: unknown = source; const parsed = widened as { readonly id: string };',
      errors: [error],
    },
    {
      code: 'const widened: object = { id: "first" }; const parsed = widened as { readonly id: string };',
      errors: [error],
    },
    {
      code: "type Model = { readonly id: string }; declare const source: Model; const widened: object = source; const parsed = widened as Model;",
      errors: [error],
    },
    {
      code: 'const widened: Record<string, unknown> = { id: "first" }; const parsed = widened as Record<string, string>;',
      errors: [error],
    },
    {
      code: 'const widened: Readonly<Record<PropertyKey, any>> = { id: "first" }; const parsed = widened as Readonly<Record<string, string>>;',
      errors: [error],
    },
    {
      code: 'const widened: { [key: string]: unknown } = { id: "first" }; const parsed = widened as { readonly id: string };',
      errors: [error],
    },
    {
      code: 'const widened: Record<number, unknown> = { 0: "ready" }; const parsed = widened as { readonly 0: string };',
      errors: [error],
    },
    {
      code: 'const widened: Record<string, unknown> & { readonly id: string } = { id: "first", name: "ready" }; const parsed = widened as { readonly id: string; readonly name: string };',
      errors: [error],
    },
    {
      code: 'const widened: unknown = { id: "first" }; function parse() { return widened as { id: string }; }',
      errors: [error],
    },
    {
      code: 'let source = "mutable"; const widened: unknown = source; const parsed = widened as string;',
      errors: [error],
    },
    { code: 'const widened = { id: "first" } as unknown; const parsed = widened as { id: string };', errors: [error] },
    { code: 'const widened: any = { id: "first" }; const parsed = widened as { id: string };', errors: [error] },
    {
      code: "declare function read(): { id: string }; const widened: unknown = read(); const parsed = widened as { id: string };",
      errors: [error],
    },
    {
      code: "import type { SourceFile } from 'typescript'; declare const source: SourceFile; const widened: unknown = source; const parsed = widened as SourceFile;",
      errors: [error],
    },
  ],
  valid: [
    'const label: string = "ready"; const ready = label as "ready";',
    'type Label = string; const label: Label = "ready"; const ready = label as "ready";',
    'const label = "ready" as string; const ready = label as "ready";',
    `const label: \`label:\${string}\` = "label:ready"; const ready = label as "label:ready";`,
    "declare const input: unknown; const parsed = input as { id: string };",
    "declare const input: unknown; const widened: unknown = input; const parsed = widened as string;",
    "declare const input: any; const widened: unknown = input; const parsed = widened as string;",
    "declare const input: object; const widened: unknown = input; const parsed = widened as { id: string };",
    "declare const input: Record<string, unknown>; const widened: unknown = input; const parsed = widened as { id: string };",
    'const source = { id: "first" }; const widened: unknown = source;',
    'const widened: unknown = "outer"; function parse(widened: unknown) { return widened as string; }',
    'const widened: object = { id: "first" }; const parsed = widened as string;',
    'const widened: Record<string, unknown> = { id: "first" }; const parsed = widened as Record<string, unknown>;',
    'const widened: unknown = { id: "first" }; const parsed = widened as any;',
    'let widened: unknown = { id: "first" }; widened = readInput(); const parsed = widened as { id: string };',
    "type Invalid = Invalid; declare const source: Invalid; const widened: unknown = source; const parsed = widened as string;",
    "function parse<Value>(source: Value) { const widened: unknown = source; return widened as string; }",
  ],
});
