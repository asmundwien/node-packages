import { packagePolicy } from "@asmundwien/dependency-policy";

import type { ModuleScope } from "@asmundwien/dependency-policy";

const ruleGroup: readonly string[] = ["options.ts"];

/**
 * Declares the base policy's private rule groups.
 * @param base - Scope owned by the shared base policy.
 */
function configureBase(base: ModuleScope) {
  base
    .files("plugins.ts")
    .module(["core-conventions", "core-safety", "framework-config", "imports", "regexp", "spacing"], ruleGroup)
    .module("unicorn", (unicorn) => {
      unicorn.module(
        [
          "api",
          "architecture",
          "collection-api",
          "conventions",
          "redundancy",
          "safety",
          "simplification",
          "web-safety",
        ],
        ruleGroup,
      );
    });
}

/**
 * Declares the local rules and the independently selected Effect entry.
 * @param local - Scope owned by the repository's local ESLint rules.
 */
function configureLocal(local: ModuleScope) {
  local
    .files(
      "LICENSE",
      "local-option-rules.ts",
      "local-registry.ts",
      "types.ts",
      "rules/filename-matches-export.ts",
      "rules/no-array-filter-map.ts",
      "rules/no-chained-type-assertions.ts",
      "rules/no-known-value-widening.ts",
      "rules/no-module-mocking.ts",
      "rules/no-object-parameters.ts",
      "rules/no-reduce-accumulator-copy.ts",
      "rules/no-reflect-apply.ts",
      "rules/no-reflect-get.ts",
      "rules/no-runtime-typeof.ts",
      "rules/no-unknown-parameters.ts",
      "rules/no-unknown-returns.ts",
      "rules/no-unknown-type-aliases.ts",
      "rules/no-unsafe-dictionary-type.ts",
      "rules/no-widen-then-assert.ts",
      "rules/prefer-direct-named-exports.ts",
      "rules/require-canonical-string-domain.ts",
      "rules/require-colocated-unit-tests.ts",
      "rules/require-safety-comment-for-type-assertion.ts",
      "rules/fixtures/contracts.ts",
      "shared/array-method.ts",
      "shared/classify-unsafe-dictionary.ts",
      "shared/create-rule.ts",
      "shared/finite-domains.ts",
      "shared/is-global-reflect-method-call.ts",
      "shared/resolve-variable.ts",
      "shared/string-domain-types.ts",
      "shared/widening-types.ts",
    )
    .module(["syntax", "type-safety"], ruleGroup)
    // The eslint owner selects Effect independently of local composition.
    .publicModule("effect", (effect) => {
      effect
        .files(
          "effect-registry.ts",
          "rules/no-manual-tagged-construction.ts",
          "rules/prefer-effect-match.ts",
          "shared/tagged-values.ts",
        )
        .module("policy", ruleGroup);
    });
}

export default packagePolicy().publicModule("eslint", ["policy-rules.ts", "runtime-config.ts"], (eslint) => {
  // Effect and Vitest policies consume the base entry.
  eslint.publicModule("base", configureBase);
  // Effect rules consume local helper exports through its entry.
  eslint.publicModule("local", configureLocal);
  eslint.module("node", (node) => {
    node.module("rules", ruleGroup);
  });
  eslint.module("react", (react) => {
    react.module(["hooks", "rules"], ruleGroup);
  });
  eslint.module("typescript", ["typescript-option-rules.ts"], (typescript) => {
    typescript.module(
      ["compiler-delegation", "core-replacement", "jsdoc", "type-class-conventions", "type-conventions", "type-safety"],
      ruleGroup,
    );
  });
  // Base and Effect policies consume Vitest file patterns and options.
  eslint.publicModule("vitest", ["policy-option-rules.ts"], (vitest) => {
    vitest.module(["rules", "snapshots", "typescript-test"], ruleGroup);
  });
});
