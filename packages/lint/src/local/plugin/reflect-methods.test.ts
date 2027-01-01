import { RuleTester } from "@typescript-eslint/rule-tester";
import { describe } from "vitest";

import { noReflectApplyRule, noReflectGetRule } from "./reflect-methods.ts";

function applyTests() {
  const error = { messageId: "reflectApply" };

  return {
    invalid: [
      { code: "const value = Reflect.apply(operation, owner, args);", errors: [error] },
      { code: "const value = Reflect['apply'](operation, owner, args);", errors: [error] },
      { code: "type Reflect = {}; Reflect.apply(operation, owner, args);", errors: [error] },
      { code: "interface Reflect {} Reflect.apply(operation, owner, args);", errors: [error] },
      { code: "function invoke<Reflect>() { return Reflect.apply(operation, owner, args); }", errors: [error] },
      { code: "import type { Reflect } from './types'; Reflect.apply(operation, owner, args);", errors: [error] },
      { code: "import { type Reflect } from './types'; Reflect['apply'](operation, owner, args);", errors: [error] },
    ],
    valid: [
      "const value = operation.apply(owner, args);",
      "Reflect.get(owner, key);",
      "const Reflect = { apply() { return 1; } }; Reflect.apply();",
      "function invoke(Reflect: { apply(): number }) { return Reflect.apply(); }",
      "const Reflect = { apply() { return 1; } }; function invoke() { type Reflect = {}; return Reflect.apply(); }",
      "const Reflect = { apply() { return 1; } }; function invoke<Reflect>() { return Reflect.apply(); }",
      "function invoke(Reflect) { interface Reflect {} return Reflect.apply(); }",
    ],
  };
}

function getTests() {
  const error = { messageId: "reflectGet" };

  return {
    invalid: [
      { code: "const value = Reflect.get(owner, key);", errors: [error], name: "static access" },
      { code: "const value = Reflect['get'](owner, key);", errors: [error], name: "computed access" },
      { code: "type Reflect = {}; Reflect.get(owner, key);", errors: [error] },
      { code: "interface Reflect {} Reflect.get(owner, key);", errors: [error] },
      { code: "function read<Reflect>() { return Reflect.get(owner, key); }", errors: [error] },
      { code: "import type { Reflect } from './types'; Reflect.get(owner, key);", errors: [error] },
      { code: "import { type Reflect } from './types'; Reflect['get'](owner, key);", errors: [error] },
    ],
    valid: [
      "const value = owner.property;",
      "const value = owner[key];",
      "Reflect.set(owner, key, value);",
      "const Reflect = { get() { return 1; } }; Reflect.get();",
      "function read(Reflect: { get(): number }) { return Reflect.get(); }",
      "const Reflect = { get() { return 1; } }; function read() { type Reflect = {}; return Reflect.get(); }",
      "const Reflect = { get() { return 1; } }; function read<Reflect>() { return Reflect.get(); }",
      "function read(Reflect) { interface Reflect {} return Reflect.get(); }",
    ],
  };
}

const tester = new RuleTester();

describe("Reflect methods", () => {
  tester.run("no-reflect-apply", noReflectApplyRule, applyTests());
  tester.run("no-reflect-get", noReflectGetRule, getTests());
});
