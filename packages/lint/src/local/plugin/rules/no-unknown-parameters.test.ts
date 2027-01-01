import { RuleTester } from "@typescript-eslint/rule-tester";

import { noUnknownParametersRule } from "./no-unknown-parameters.ts";

const tester = new RuleTester({
  languageOptions: {
    parserOptions: {
      projectService: { allowDefaultProject: ["*.ts", "*.tsx", "*.mts", "*.cts"] },
      tsconfigRootDir: import.meta.dirname,
    },
  },
});

const error = { messageId: "unknownParameter" as const };

tester.run("no-unknown-parameters", noUnknownParametersRule, {
  invalid: [
    { code: "function parse(value: unknown): void {}", errors: [error] },
    { code: "function parse(value: string | unknown): void {}", errors: [error] },
    { code: "function parse(value: string | (number | unknown)): void {}", errors: [error] },
    { code: "type Input = unknown; function parse(value: Input): void {}", errors: [error] },
    {
      code: "import type { UnknownValue } from './fixtures/contracts'; function parse(value: UnknownValue): void {}",
      errors: [error],
    },
    {
      code: "type Identity<T> = T; function parse(value: Identity<unknown>): void {}",
      errors: [error],
    },
    {
      code: "type Defaulted<T = unknown> = T; function parse(value: Defaulted): void {}",
      errors: [error],
    },
    {
      code: 'interface Contract { value: unknown } function parse(value: Contract["value"]): void {}',
      errors: [error],
    },
    {
      code: 'type Select<T> = T extends string ? unknown : number; function parse(value: Select<"id">): void {}',
      errors: [error],
    },
    {
      code: "function isString(value: unknown, context: unknown): value is string { return true; }",
      errors: [{ ...error, data: { parameter: "context" } }],
    },
    {
      code: "function isString(context: unknown, value: unknown): value is string { return true; }",
      errors: [{ ...error, data: { parameter: "context" } }],
    },
    {
      code: "function isString(this: unknown, value: unknown): value is string { return true; }",
      errors: [{ ...error, data: { parameter: "this" } }],
    },
    {
      code: 'function isString(value: unknown) { return typeof value === "string"; }',
      errors: [error],
    },
    {
      code: "export function parse({ value }: unknown = {}): void {}",
      errors: [{ ...error, data: { parameter: "{ value }" } }],
    },
    {
      code: "function parse({ cause }: unknown): void {}",
      errors: [{ ...error, data: { parameter: "{ cause }" } }],
    },
    {
      code: "function parse(value: unknown = null): void {}",
      errors: [{ ...error, data: { parameter: "value" } }],
    },
    {
      code: "const parse = (value: unknown) => {}; const owner = { parse(value: unknown) {} }; class Owner { constructor(private value: unknown) {} }",
      errors: [error, error, error],
    },
    {
      code: "interface Consumer { (value: unknown): void; new (value: unknown): Consumer; parse(value: unknown): void } type Factory = new (value: unknown) => Consumer; type Callback = (value: unknown) => void;",
      errors: [error, error, error, error, error],
    },
  ],
  valid: [
    "function enrich(cause: unknown): void {}",
    "function enrich(cause: Error | unknown): void {}",
    "function enrich(cause: unknown = null): void {}",
    "class Owner { constructor(private cause: unknown) {} }",
    "import type { UnknownValue } from './fixtures/contracts'; function enrich(cause: UnknownValue): void {}",
    "function isString(value: unknown): value is string { return true; }",
    "const isString = (value: unknown): value is string => true;",
    "function assertString(value: unknown): asserts value is string {}",
    "function assertDefined(value: unknown): asserts value {}",
    "type Guard = (value: unknown) => value is string;",
    "declare function isString(value: unknown): value is string;",
    "type Guards = { isString(value: unknown): value is string };",
    "function isString(this: { id: string }, value: unknown): value is string { return true; }",
    "type Input = unknown; function isString(value: Input): value is string { return true; }",
    "import type { UnknownValue } from './fixtures/contracts'; declare function isString(value: UnknownValue): value is string;",
    "function parse(value: string | number): void {}",
    "function parse(value) {}",
    "function parse<T>(value: T): void {}",
    "function parse<T extends unknown>(value: T): void {}",
    "function parse<T extends Promise<unknown>>(value: T): void {}",
    "function parse(value: unknown & string): void {}",
    "function parse(value: unknown & { id: string }): void {}",
    "function parse(value: unknown | any): void {}",
    "function parse(value: unknown & never): void {}",
    "function parse(value: { value: unknown }): void {}",
    "function parse(value: Promise<unknown>): void {}",
    "function parse(...values: unknown[]): void {}",
    "function parse(value: MissingType): void {}",
    'import type { MissingType } from "./missing"; function parse(value: MissingType): void {}',
    "type Loop<T> = Loop<T> | T; function parse(value: Loop<unknown>): void {}",
  ],
});
