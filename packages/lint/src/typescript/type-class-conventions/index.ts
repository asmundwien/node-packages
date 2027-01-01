import { typeClassConventionsOptions } from "./options.ts";

import type { Linter } from "eslint";

export const typeClassConventions = {
  // [standardization] Represent literal class constants as readonly fields rather than getters so generated declarations use a predictable constant representation.
  "@typescript-eslint/class-literal-property-style": [
    "error",
    ...typeClassConventionsOptions["@typescript-eslint/class-literal-property-style"],
  ],

  // [architectural-prevention] Require receiver use to expose methods that may belong outside the class; receiver use is an ownership proxy, not proof of cohesion.
  "@typescript-eslint/class-methods-use-this": [
    "error",
    ...typeClassConventionsOptions["@typescript-eslint/class-methods-use-this"],
  ],

  // [architectural-prevention] State member accessibility explicitly so reviewers can inspect the class's intended public contract without assuming implicit public ownership.
  "@typescript-eslint/explicit-member-accessibility": [
    "error",
    ...typeClassConventionsOptions["@typescript-eslint/explicit-member-accessibility"],
  ],

  // [standardization] Group members by the typed role and accessibility order so reviewers can locate generated class contracts and implementations predictably.
  "@typescript-eslint/member-ordering": ["error", ...typeClassConventionsOptions["@typescript-eslint/member-ordering"]],

  // [architectural-prevention] Reject empty and static-only classes that add class coupling without instance state; ordinary objects or functions expose the actual ownership.
  "@typescript-eslint/no-extraneous-class": [
    "error",
    ...typeClassConventionsOptions["@typescript-eslint/no-extraneous-class"],
  ],

  // [standardization] Omit assignments already performed by constructor parameter properties so generated initialization has no duplicate write to maintain.
  "@typescript-eslint/no-unnecessary-parameter-property-assignment": [
    "error",
    ...typeClassConventionsOptions["@typescript-eslint/no-unnecessary-parameter-property-assignment"],
  ],

  // [architectural-prevention] Remove unused private members so generated classes do not retain unconsumed implementation state or methods that increase review work.
  "@typescript-eslint/no-unused-private-class-members": [
    "error",
    ...typeClassConventionsOptions["@typescript-eslint/no-unused-private-class-members"],
  ],

  // [standardization] Omit constructors that add neither behavior nor accessibility so generated class declarations do not repeat the inherited construction contract.
  "@typescript-eslint/no-useless-constructor": [
    "error",
    ...typeClassConventionsOptions["@typescript-eslint/no-useless-constructor"],
  ],

  // [architectural-prevention] Declare fields outside constructor parameters so reviewers can inspect instance state ownership without searching a second declaration location.
  "@typescript-eslint/parameter-properties": [
    "error",
    ...typeClassConventionsOptions["@typescript-eslint/parameter-properties"],
  ],

  // [architectural-prevention] Mark initialization-only private members readonly so later generated code cannot mutate state that the class currently treats as fixed.
  "@typescript-eslint/prefer-readonly": ["error", ...typeClassConventionsOptions["@typescript-eslint/prefer-readonly"]],
} satisfies Linter.RulesRecord;

export { typeClassConventionsOptions } from "./options.ts";
