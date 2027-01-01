import { RuleTester } from "@typescript-eslint/rule-tester";

import { noUnknownTypeAliasesRule } from "./no-unknown-type-aliases.ts";

const tester = new RuleTester({
  languageOptions: {
    parserOptions: {
      projectService: { allowDefaultProject: ["*.ts", "*.tsx", "*.mts", "*.cts"] },
      tsconfigRootDir: import.meta.dirname,
    },
  },
});

const error = { messageId: "unknownAlias" as const };

tester.run("no-unknown-type-aliases", noUnknownTypeAliasesRule, {
  invalid: [
    { code: "type Alias = unknown;", errors: [{ ...error, data: { alias: "Alias" } }] },
    { code: "type Current = unknown;", errors: [error] },
    { code: "type UnknownValue = unknown; type Alias = UnknownValue;", errors: [error, error] },
    { code: "type Payload = string | unknown;", errors: [error] },
    { code: "type Loop<T = Loop> = T; type Payload = Loop;", errors: [error] },
    {
      code: "import type { UnknownValue } from './fixtures/contracts'; type Payload = UnknownValue;",
      errors: [error],
    },
    {
      code: "type Payload = string | unknown; type NestedPayload = number | Payload;",
      errors: [error, error],
    },
    {
      code: "type Identity<T> = T; type Payload = Identity<unknown>;",
      errors: [error],
    },
    {
      code: "type Identity<T> = T; type Wrapped<T> = Identity<T>; type Payload = Wrapped<unknown>;",
      errors: [error],
    },
    {
      code: "function outer() { type Payload = unknown; }",
      errors: [error],
    },
    {
      code: "type Identity<T> = T; type Payload = Identity<Identity<unknown>>;",
      errors: [error],
    },
    {
      code: "type Identity<T = Identity<unknown>> = T; type Payload = Identity;",
      errors: [error],
    },
    {
      code: "type Inner<T, U> = U; type Outer<T> = Inner<string, T>; type Payload = Outer<unknown>;",
      errors: [error],
    },
    {
      code: "type Identity<T> = T; type Select<T, U = Identity<T>> = U; type Payload = Select<unknown>;",
      errors: [error],
    },
    {
      code: "function outer<T>() { { type T = unknown; type Payload = T; } }",
      errors: [error, error],
    },
    {
      code: "type Value = unknown; const Owner = class Value { consume(value: Value) {} }; type Payload = Value;",
      errors: [error, error],
    },
    {
      code: 'interface Contract { value: unknown } type Payload = Contract["value"];',
      errors: [error],
    },
    {
      code: 'type Select<T> = T extends string ? unknown : number; type Payload = Select<"id">;',
      errors: [error],
    },
    {
      code: "type Defaulted<T = unknown> = T; type Payload = Defaulted;",
      errors: [error],
    },
  ],
  valid: [
    "type User = { readonly id: string };",
    "type Alias = string; type UserId = Alias;",
    "type Payload = string | number;",
    "type Box<T> = { readonly value: T }; type Payload = Box<unknown>;",
    "type Value = string; type Hidden = Value; type Box<Value> = Hidden; type Payload = Box<unknown>;",
    "type Value = string; type Select<T, U = Value> = U; type Outer<Value> = Select<boolean>; type Payload = Outer<unknown>;",
    "type Inner<T, U> = U; type Outer<T> = Inner<unknown, T>; type Payload = Outer<string>;",
    "type Identity<T> = T; type Select<T, U = Identity<T>> = U; type Payload = Select<string>;",
    "type Identity<T> = T; type Payload = Identity<Identity<string>>;",
    "type Loop<T> = Loop<T>; type Payload = Loop<unknown>;",
    "type Loop<T> = Loop<T> | T; type Payload = Loop<unknown>;",
    "type Left<T> = Right<T>; type Right<T> = Left<T>; type Payload = Left<unknown>;",
    "type Identity<T = Identity<string>> = T; type Payload = Identity;",
    "type Value = string; function outer<Value>() { type Payload = Value; }",
    "type Payload<T> = T;",
    "type Payload<T extends unknown> = T;",
    "type Payload<T extends Promise<unknown>> = T;",
    "type Payload<T = unknown> = T;",
    "type Payload = unknown & string;",
    "type Payload = unknown & { readonly id: string };",
    "type Payload = unknown & any;",
    "type Payload = unknown | any;",
    "type Payload = unknown & never;",
    "type Payload = MissingType;",
    'import type { MissingType } from "./missing"; type Payload = MissingType;',
  ],
});
