import { RuleTester } from "@typescript-eslint/rule-tester";

import { noUnknownReturnsRule } from "./no-unknown-returns.ts";

const tester = new RuleTester({
  languageOptions: {
    parserOptions: {
      projectService: { allowDefaultProject: ["*.ts", "*.tsx", "*.mts", "*.cts"] },
      tsconfigRootDir: import.meta.dirname,
    },
  },
});

const error = { messageId: "unknownReturn" as const };

tester.run("no-unknown-returns", noUnknownReturnsRule, {
  invalid: [
    { code: "function load(): unknown { return null; }", errors: [error] },
    { code: "const load = (): unknown => null;", errors: [error] },
    { code: "const load = function (): unknown { return null; };", errors: [error] },
    { code: "type Loader = () => unknown;", errors: [error] },
    { code: "interface Loader { load(): unknown }", errors: [error] },
    { code: "declare function load(): unknown;", errors: [error] },
    { code: "declare function load(): string | unknown;", errors: [error] },
    { code: "declare function load(): Promise<unknown>;", errors: [error] },
    { code: "declare function load(): PromiseLike<unknown>;", errors: [error] },
    { code: "declare function load(): Promise<PromiseLike<unknown>>;", errors: [error] },
    { code: "declare function load(): string | Promise<unknown>;", errors: [error] },
    { code: "type UnknownValue = unknown; declare function load(): UnknownValue;", errors: [error] },
    { code: "type Loop<T = Loop> = T; declare function load(): Loop;", errors: [error] },
    {
      code: "import type { UnknownValue } from './fixtures/contracts'; declare function load(): Promise<UnknownValue>;",
      errors: [error],
    },
    {
      code: "type Deferred = { then: <Result>(onfulfilled: (value: unknown) => Result) => PromiseLike<Result> }; declare function load(): Deferred;",
      errors: [error],
    },
    {
      code: "interface Deferred extends PromiseLike<unknown> {} declare function load(): Deferred;",
      errors: [error],
    },
    {
      code: "type Item = unknown; type Fallback<Input> = Input extends infer Item ? string : () => Item;",
      errors: [error],
    },
    {
      code: "function outer() { type Result = unknown; function load(): Result { return null; } }",
      errors: [error],
    },
    {
      code: "type Identity<T> = T; declare function load(): Identity<unknown>;",
      errors: [error],
    },
    {
      code: "type Identity<T> = T; type Wrapped<T> = Promise<Identity<T>>; declare function load(): Wrapped<unknown>;",
      errors: [error],
    },
    {
      code: "type Value = unknown; type Hidden = Value; type Box<Value> = Hidden; declare function load(): Box<string>;",
      errors: [error],
    },
    {
      code: "type Inner<T, U> = U; type Outer<T> = Inner<string, T>; declare function load(): Outer<unknown>;",
      errors: [error],
    },
    {
      code: "type Identity<T> = T; type Select<T, U = Identity<T>> = U; declare function load(): Select<unknown>;",
      errors: [error],
    },
    {
      code: "type Identity<T> = T; declare function load(): Identity<Identity<unknown>>;",
      errors: [error],
    },
    {
      code: "type Identity<T = Identity<unknown>> = T; declare function load(): Identity;",
      errors: [error],
    },
    {
      code: "export {}; type Promise<T> = T; declare function load(): Promise<unknown>;",
      errors: [error],
    },
    {
      code: "function outer<T>() { { type T = unknown; function load(): T { return null; } } }",
      errors: [error],
    },
    {
      code: "type Value = unknown; const Owner = class Value { load(): Value { return this; } }; declare function load(): Value;",
      errors: [error],
    },
    {
      code: "const Owner = class Promise { load(): Promise<unknown> { return this; } }; declare function load(): Promise<unknown>;",
      errors: [error],
    },
    {
      code: "type Item = unknown; type Nested<Input> = Input extends (Input extends infer Item ? Item : never) ? () => Item : never;",
      errors: [error],
    },
    {
      code: 'interface Contract { value: unknown } declare function load(): Contract["value"];',
      errors: [error],
    },
    {
      code: 'type Select<T> = T extends string ? unknown : number; declare function load(): Select<"id">;',
      errors: [error],
    },
    {
      code: "interface Factory { (): unknown; new (): unknown } type Constructor = new () => unknown;",
      errors: [error, error, error],
    },
  ],
  valid: [
    "type ImportedValue = unknown;",
    "declare function parse(): MissingType;",
    "interface User { id: string } declare function parse(): User;",
    "const input: unknown = null; function infer() { return input; }",
    "const input: Promise<unknown> = Promise.resolve(null); function infer() { return input; }",
    "declare function generic<Value>(): Value;",
    "declare function generic<Value extends unknown>(): Value;",
    "declare function generic<Value extends PromiseLike<unknown>>(): Value;",
    "type Value = unknown; declare function generic<Value>(): Value;",
    "type Key = unknown; type Mapped<Input> = { [Key in keyof Input]: () => Key };",
    "type Item = unknown; type Unpacked<Input> = Input extends Promise<infer Item> ? () => Item : never;",
    "function cause(): { cause: unknown } { return { cause: null }; }",
    "type Result = { value: unknown }; declare function load(): Result;",
    "interface User { id: string } declare function load(): Promise<User>;",
    "interface User { id: string } type Identity<T> = T; declare function load(): Identity<User>;",
    'interface User { id: string } type Value = unknown; function outer() { type Value = User; function load(): Value { return { id: "id" }; } }',
    "type Value = string; type Hidden = Value; type Box<Value> = Hidden; declare function load(): Box<unknown>;",
    "type Value = string; type Select<T, U = Value> = U; type Outer<Value> = Select<boolean>; declare function load(): Outer<unknown>;",
    "type Inner<T, U> = U; type Outer<T> = Inner<unknown, T>; declare function load(): Outer<string>;",
    "type Identity<T> = T; type Select<T, U = Identity<T>> = U; declare function load(): Select<string>;",
    "type Identity<T> = T; declare function load(): Identity<Identity<string>>;",
    "type Loop<T> = Loop<T>; declare function load(): Loop<unknown>;",
    "type Loop<T> = Loop<T> | T; declare function load(): Loop<unknown>;",
    "type Left<T> = Right<T>; type Right<T> = Left<T>; declare function load(): Left<unknown>;",
    "type Identity<T = Identity<string>> = T; declare function load(): Identity;",
    "export {}; interface Promise<T> { value: T } declare function load(): Promise<unknown>;",
    "export {}; interface PromiseLike<T> { value: T } declare function load(): PromiseLike<unknown>;",
    'import type { Promise } from "./missing"; declare function load(): Promise<unknown>;',
    'import type { PromiseLike } from "./missing"; declare function load(): PromiseLike<unknown>;',
    "function outer<T>() { { type T = unknown; function load<T>(value: T): T { return value; } } }",
    "type Item = unknown; type Nested<Input> = Input extends [infer Item, (Input extends infer Other ? Other : never)] ? () => Item : never;",
    "type Item = unknown; type Nested<Input> = Input extends (Input extends infer Item ? () => Item : never) ? string : never;",
    "declare function load(): unknown & string;",
    "declare function load(): unknown & { id: string };",
    "declare function load(): Promise<unknown & { id: string }>;",
    "declare function load(): unknown | any;",
    "declare function load(): unknown & never;",
    "declare function load(): Promise<MissingType>;",
  ],
});
