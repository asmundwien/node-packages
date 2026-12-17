import { coreRuleReplacementsOptions } from "./options.ts";

import type { Linter } from "eslint";

export const coreRuleReplacements = {
  // [standardization] Off (covered): @typescript-eslint/naming-convention owns the selected value/type naming policy, including PascalCase components and permitted underscores.
  camelcase: ["off", ...coreRuleReplacementsOptions.camelcase],

  // [architectural-prevention] Off (covered): @typescript-eslint/class-methods-use-this checks receiver ownership without misreading typed class declarations.
  "class-methods-use-this": ["off", ...coreRuleReplacementsOptions["class-methods-use-this"]],

  // [correctness] Off (covered): @typescript-eslint/consistent-return detects inconsistent value paths while recognizing void and Promise<void> contracts.
  "consistent-return": ["off", ...coreRuleReplacementsOptions["consistent-return"]],

  // [correctness] Off (covered): @typescript-eslint/switch-exhaustiveness-check requires union cases and, with requireDefaultForNonUnion, a fallback for other switch domains.
  "default-case": ["off", ...coreRuleReplacementsOptions["default-case"]],

  // [standardization] Off (covered): @typescript-eslint/default-param-last applies the selected positional-call convention to optional TypeScript parameters too.
  "default-param-last": ["off", ...coreRuleReplacementsOptions["default-param-last"]],

  // [standardization] Off (covered): @typescript-eslint/dot-notation selects property syntax with knowledge of typed accessibility and index signatures.
  "dot-notation": ["off", ...coreRuleReplacementsOptions["dot-notation"]],

  // [standardization] Off (covered): @typescript-eslint/consistent-type-imports requires separate type imports, so import-x/consistent-type-specifier-style must not select competing syntax.
  "import-x/consistent-type-specifier-style": [
    "off",
    ...coreRuleReplacementsOptions["import-x/consistent-type-specifier-style"],
  ],

  // [architectural-prevention] Off (covered): @typescript-eslint/init-declarations requires initialized runtime bindings without treating ambient declarations as missing initialization.
  "init-declarations": ["off", ...coreRuleReplacementsOptions["init-declarations"]],

  // [architectural-prevention] Off (covered): @typescript-eslint/max-params applies the callable review ceiling without counting an erased void this parameter.
  "max-params": ["off", ...coreRuleReplacementsOptions["max-params"]],

  // [standardization] Off (covered): @typescript-eslint/no-array-constructor selects array literals while recognizing generic Array<T> construction.
  "no-array-constructor": ["off", ...coreRuleReplacementsOptions["no-array-constructor"]],

  // [correctness] Off (covered): @typescript-eslint/no-dupe-class-members rejects overwriting members while accepting TypeScript overload signatures.
  "no-dupe-class-members": ["off", ...coreRuleReplacementsOptions["no-dupe-class-members"]],

  // [enforcement-integrity] Off (covered): @typescript-eslint/no-empty-function rejects empty implementations while recognizing TypeScript-specific constructor contracts.
  "no-empty-function": ["off", ...coreRuleReplacementsOptions["no-empty-function"]],

  // [correctness] Off (covered): @typescript-eslint/no-implied-eval rejects string execution while distinguishing typed callable timer arguments.
  "no-implied-eval": ["off", ...coreRuleReplacementsOptions["no-implied-eval"]],

  // [correctness] Off (covered): @typescript-eslint/no-invalid-this checks receiver validity while recognizing explicit typed this parameters.
  "no-invalid-this": ["off", ...coreRuleReplacementsOptions["no-invalid-this"]],

  // [standardization] Off (covered): @typescript-eslint/no-magic-numbers applies the selected constant-naming policy to enums and type-level numeric syntax too.
  "no-magic-numbers": ["off", ...coreRuleReplacementsOptions["no-magic-numbers"]],

  // [correctness] Off (covered): @typescript-eslint/no-redeclare rejects conflicting bindings while accepting legal type/value declaration merging.
  "no-redeclare": ["off", ...coreRuleReplacementsOptions["no-redeclare"]],

  // [architectural-prevention] Off (covered): @typescript-eslint/no-shadow checks binding ambiguity without conflating separate type and value namespaces.
  "no-shadow": ["off", ...coreRuleReplacementsOptions["no-shadow"]],

  // [correctness] Off (covered): @typescript-eslint/only-throw-error checks the thrown value's type rather than only rejecting literal throw syntax.
  "no-throw-literal": ["off", ...coreRuleReplacementsOptions["no-throw-literal"]],

  // [correctness] Off (covered): @typescript-eslint/no-unused-expressions detects discarded computations even through TypeScript assertions.
  "no-unused-expressions": ["off", ...coreRuleReplacementsOptions["no-unused-expressions"]],

  // [architectural-prevention] Off (covered): @typescript-eslint/no-unused-private-class-members detects unconsumed implementation members with TypeScript accessibility syntax.
  "no-unused-private-class-members": ["off", ...coreRuleReplacementsOptions["no-unused-private-class-members"]],

  // [architectural-prevention] Off (covered): @typescript-eslint/no-unused-vars counts type references when identifying declarations that add unused dependencies or code.
  "no-unused-vars": ["off", ...coreRuleReplacementsOptions["no-unused-vars"]],

  // [standardization] Off (covered): @typescript-eslint/no-use-before-define applies declaration ordering without treating erased type references as runtime accesses.
  "no-use-before-define": ["off", ...coreRuleReplacementsOptions["no-use-before-define"]],

  // [standardization] Off (covered): @typescript-eslint/no-useless-constructor removes redundant syntax without deleting constructors that define accessibility.
  "no-useless-constructor": ["off", ...coreRuleReplacementsOptions["no-useless-constructor"]],

  // [standardization] Off (covered): @typescript-eslint/prefer-destructuring selects extraction syntax without discarding typed binding annotations.
  "prefer-destructuring": ["off", ...coreRuleReplacementsOptions["prefer-destructuring"]],

  // [correctness] Off (covered): @typescript-eslint/prefer-promise-reject-errors checks rejection reason types so handlers can consume Error diagnostics.
  "prefer-promise-reject-errors": ["off", ...coreRuleReplacementsOptions["prefer-promise-reject-errors"]],

  // [architectural-prevention] Off (covered): @typescript-eslint/require-await checks unnecessary async boundaries while accepting promise-valued return paths.
  "require-await": ["off", ...coreRuleReplacementsOptions["require-await"]],

  // [standardization] Off (covered): @typescript-eslint/member-ordering owns member layout with typed accessibility and overload groups instead of competing Unicorn groups.
  "unicorn/consistent-class-member-order": [
    "off",
    ...coreRuleReplacementsOptions["unicorn/consistent-class-member-order"],
  ],

  // [correctness] Off (covered): @typescript-eslint/await-thenable rejects awaits of non-thenables using inferred types instead of syntax-only guesses.
  "unicorn/no-unnecessary-await": ["off", ...coreRuleReplacementsOptions["unicorn/no-unnecessary-await"]],
} satisfies Linter.RulesRecord;

export { coreRuleReplacementsOptions } from "./options.ts";
