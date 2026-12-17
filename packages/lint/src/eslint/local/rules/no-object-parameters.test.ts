import { RuleTester } from "@typescript-eslint/rule-tester";

import { noObjectParametersRule } from "./no-object-parameters.ts";

const tester = new RuleTester({
  languageOptions: {
    parserOptions: {
      projectService: { allowDefaultProject: ["*.ts", "*.tsx", "*.mts", "*.cts"] },
      tsconfigRootDir: import.meta.dirname,
    },
  },
});

const error = { messageId: "objectParameter" as const };

tester.run("no-object-parameters", noObjectParametersRule, {
  invalid: [
    { code: "function f(value: object) {}", errors: [error] },
    { code: "type Alias = object; function f(value: Alias) {}", errors: [error] },
    { code: "type Alias = (object); function f(value: Alias) {}", errors: [error] },
    { code: "function f(value: string | object | null) {}", errors: [error] },
    { code: "function f(value: object & unknown) {}", errors: [error] },
    {
      code: "import type { BroadObject } from './fixtures/contracts'; function f(value: BroadObject) {}",
      errors: [error],
    },
    {
      code: "type Item = object; type Fallback<Input> = Input extends infer Item ? string : (value: Item) => void;",
      errors: [error],
    },
    {
      code: "function consume(value: object = {}): void {}",
      errors: [{ ...error, data: { parameter: "value" } }],
    },
    {
      code: "function consume({ value }: object = {}): void {}",
      errors: [{ ...error, data: { parameter: "{ value }" } }],
    },
    {
      code: "type Bag = object; function consume({ value }: Bag): void {}",
      errors: [{ ...error, data: { parameter: "{ value }" } }],
    },
    {
      code: "function outer() { type Payload = object; function consume(value: Payload) {} }",
      errors: [error],
    },
    {
      code: "function outer() { function consume(value: Payload) {} type Payload = object; }",
      errors: [error],
    },
    {
      code: "type Identity<T> = T; function consume(value: Identity<object>) {}",
      errors: [error],
    },
    {
      code: "type Identity<T> = T; type Wrapped<T> = Identity<T>; function consume(value: Wrapped<object>) {}",
      errors: [error],
    },
    {
      code: "type Identity<T> = T; function consume(value: Identity<Identity<object>>) {}",
      errors: [error],
    },
    {
      code: "type Inner<T, U> = U; type Outer<T> = Inner<string, T>; function consume(value: Outer<object>) {}",
      errors: [error],
    },
    {
      code: "type Identity<T> = T; type Select<T, U = Identity<T>> = U; function consume(value: Select<object>) {}",
      errors: [error],
    },
    {
      code: "type Select<T> = T extends true ? object : string; function consume(value: Select<true>) {}",
      errors: [error],
    },
    {
      code: 'interface Contract { value: object } function consume(value: Contract["value"]) {}',
      errors: [error],
    },
    {
      code: "function outer<T>() { { type T = object; function consume(value: T) {} } }",
      errors: [error],
    },
    {
      code: "type Value = object; const Owner = class Value { consume(value: Value) {} }; function consume(value: Value) {}",
      errors: [error],
    },
    {
      code: "type Item = object; type Nested<Input> = Input extends (Input extends infer Item ? Item : never) ? (value: Item) => void : never;",
      errors: [error],
    },
    {
      code: "const consume = (value: object) => {}; const owner = { consume(value: object) {} }; class Owner { constructor(private value: object) {} }",
      errors: [error, error, error],
    },
    {
      code: "interface Consumer { (value: object): void; new (value: object): Consumer; consume(value: object): void } type Factory = new (value: object) => Consumer; type Callback = (value: object) => void;",
      errors: [error, error, error, error, error],
    },
  ],
  valid: [
    "type Alias = object;",
    "function f(value) {}",
    "function f(value: MissingType) {}",
    "interface Owner { readonly id: string } function f(value: Owner) {}",
    "function f(value: { readonly id: string }) {}",
    "function f(value: object & { readonly id: string }) {}",
    "function f(value: unknown | object) {}",
    "function f(value: any | object) {}",
    "function f(...values: object[]) {}",
    "function f<Value>(value: Value) {}",
    "function f<Value extends object>(value: Value) {}",
    "function f<Value extends object | string>(value: Value) {}",
    "function f<Value extends Owner, Owner extends { readonly id: string }>(value: Value) {}",
    "type Owner = { readonly id: string }; function f<Value extends Owner>(value: Value) {}",
    "type Alias = object; function consume<Alias>(value: Alias) {}",
    "type Alias = object; type Consumer<Alias> = (value: Alias) => void;",
    "type Alias = object; interface Consumer<Alias> { consume(value: Alias): void }",
    "type Key = object; type Mapped<Input> = { [Key in keyof Input]: (value: Key) => void };",
    "type Item = object; type Unpacked<Input> = Input extends Promise<infer Item> ? (value: Item) => void : never;",
    "type Payload = object; function outer() { type Payload = { readonly id: string }; function consume(value: Payload) {} }",
    "type Identity<T> = T; function consume<Identity>(value: Identity) {}",
    "function one() { type Payload = object; } function two() { function consume(value: Payload) {} }",
    "type Value = string; type Hidden = Value; type Box<Value> = Hidden; function consume(value: Box<object>) {}",
    "type Value = string; type Select<T, U = Value> = U; type Outer<Value> = Select<boolean>; function consume(value: Outer<object>) {}",
    "type Identity<T> = T; function consume(value: Identity<Identity<string>>) {}",
    "type Loop<T> = Loop<T>; function consume(value: Loop<object>) {}",
    "type Left<T> = Right<T>; type Right<T> = Left<T>; function consume(value: Left<object>) {}",
    "function outer<T>() { { type T = object; function consume<T>(value: T) {} } }",
    "type Item = object; type Nested<Input> = Input extends [infer Item, (Input extends infer Other ? Other : never)] ? (value: Item) => void : never;",
    "type Item = object; type Nested<Input> = Input extends (Input extends infer Item ? (value: Item) => void : never) ? string : never;",
  ],
});
