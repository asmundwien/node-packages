import { importRulesOptions } from "./options.ts";

import type { Linter } from "eslint";

export const importRules = {
  // [architectural-prevention] Enumerate reexports so an upstream addition cannot silently expand this module's public contract.
  "import-x/avoid-re-export-all": ["error", ...importRulesOptions["import-x/avoid-re-export-all"]],

  // [standardization] Use top-level import type declarations so reviewers can distinguish runtime dependencies from erased types.
  "import-x/consistent-type-specifier-style": [
    "error",
    ...importRulesOptions["import-x/consistent-type-specifier-style"],
  ],

  // [correctness] Catch default imports whose target has no default export before module loading fails.
  "import-x/default": ["error", ...importRulesOptions["import-x/default"]],

  // [correctness] Catch duplicate or invalid exports before consumers encounter an invalid module contract.
  "import-x/export": ["error", ...importRulesOptions["import-x/export"]],

  // [correctness] Emit extensions on relative imports for ESM resolution; exempt package names because package exports select their files.
  "import-x/extensions": ["error", ...importRulesOptions["import-x/extensions"]],

  // [standardization] Put imports first so reviewers find dependencies before executable module code.
  "import-x/first": ["error", ...importRulesOptions["import-x/first"]],

  // [architectural-prevention] Ten dependencies is a chosen review ceiling for module coupling, not proof of a single responsibility.
  "import-x/max-dependencies": ["error", ...importRulesOptions["import-x/max-dependencies"]],

  // [correctness] Catch imports of nonexistent named exports before module instantiation fails.
  "import-x/named": ["error", ...importRulesOptions["import-x/named"]],

  // [standardization] Separate imports with a blank line so reviewers can distinguish dependencies from module implementation.
  "import-x/newline-after-import": ["error", ...importRulesOptions["import-x/newline-after-import"]],

  // [correctness] Avoid machine-specific absolute imports that fail when consumers install the package elsewhere.
  "import-x/no-absolute-path": ["error", ...importRulesOptions["import-x/no-absolute-path"]],

  // [standardization] Use the selected ESM dependency model rather than introducing AMD loading conventions.
  "import-x/no-amd": ["error", ...importRulesOptions["import-x/no-amd"]],

  // [architectural-prevention] Reject dependency cycles because initialization order and ownership become harder to review across mutually dependent modules.
  "import-x/no-cycle": ["error", ...importRulesOptions["import-x/no-cycle"]],

  // [standardization] Use named source exports so consumers and repository searches use the declared public names.
  "import-x/no-default-export": ["error", ...importRulesOptions["import-x/no-default-export"]],

  // [standardization] Avoid APIs marked deprecated so generated code follows the dependency's currently supported interface.
  "import-x/no-deprecated": ["error", ...importRulesOptions["import-x/no-deprecated"]],

  // [standardization] Merge imports from the same resolved module so reviewers see each dependency in one declaration.
  "import-x/no-duplicates": ["error", ...importRulesOptions["import-x/no-duplicates"]],

  // [standardization] Avoid empty named import blocks that imply binding use while only triggering module evaluation.
  "import-x/no-empty-named-blocks": ["error", ...importRulesOptions["import-x/no-empty-named-blocks"]],

  // [correctness] Include type-only imports in dependency checks because consumer type resolution also requires reproducible package installation.
  "import-x/no-extraneous-dependencies": ["error", ...importRulesOptions["import-x/no-extraneous-dependencies"]],

  // [architectural-prevention] Keep exported bindings non-reassignable so consumers do not depend on hidden changes to module state.
  "import-x/no-mutable-exports": ["error", ...importRulesOptions["import-x/no-mutable-exports"]],

  // [correctness] Catch default bindings confused with named exports so callers do not receive the wrong value.
  "import-x/no-named-as-default": ["error", ...importRulesOptions["import-x/no-named-as-default"]],

  // [correctness] Do not treat named exports as properties of a default export because the module makes no such guarantee.
  "import-x/no-named-as-default-member": ["error", ...importRulesOptions["import-x/no-named-as-default-member"]],

  // [architectural-prevention] Enumerate imported bindings so reviewers can assess dependency usage without tracing namespace access.
  "import-x/no-namespace": ["error", ...importRulesOptions["import-x/no-namespace"]],

  // [architectural-prevention] Use sibling packages through their package contracts rather than coupling consumers to internal paths.
  "import-x/no-relative-packages": ["error", ...importRulesOptions["import-x/no-relative-packages"]],

  // [standardization] Preserve default export names at import sites so searches identify the same dependency consistently.
  "import-x/no-rename-default": ["error", ...importRulesOptions["import-x/no-rename-default"]],

  // [correctness] Reject self-imports that read the module's own partially initialized exports instead of local bindings.
  "import-x/no-self-import": ["error", ...importRulesOptions["import-x/no-self-import"]],

  // [architectural-prevention] Require bound imports so reviewers can trace dependency use instead of accepting unexplained import-time effects.
  "import-x/no-unassigned-import": ["error", ...importRulesOptions["import-x/no-unassigned-import"]],

  // [correctness] Catch unresolved dependencies before consumers encounter module-loading failures.
  "import-x/no-unresolved": ["error", ...importRulesOptions["import-x/no-unresolved"]],

  // [standardization] Remove redundant path segments so searches and reviews see one spelling of a dependency path.
  "import-x/no-useless-path-segments": ["error", ...importRulesOptions["import-x/no-useless-path-segments"]],

  // [standardization] Keep imports independent of webpack loader syntax so generated modules use the selected standard module notation.
  "import-x/no-webpack-loader-syntax": ["error", ...importRulesOptions["import-x/no-webpack-loader-syntax"]],

  // [standardization] Separate dependency origin groups with blank lines and sort names case-insensitively with types first so reviewers can scan and compare imports predictably.
  "import-x/order": ["error", ...importRulesOptions["import-x/order"]],

  // [correctness] Make ESM classification explicit so parsers and runtimes do not interpret a module as a script.
  "import-x/unambiguous": ["error", ...importRulesOptions["import-x/unambiguous"]],
} satisfies Linter.RulesRecord;

export { importRulesOptions } from "./options.ts";
