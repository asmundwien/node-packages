import { packagePolicy } from "@asmundwien/dependency-policy";

import type { AreaScope } from "@asmundwien/dependency-policy";

/**
 * Declares the base policy's private rule groups.
 * @param base - Scope owned by the shared base policy.
 */
function configureBase(base: AreaScope) {
  // [architectural-prevention] Keep base rule groups private to base composition; consumers use the base entry exports.
  base
    .area({ path: "core-conventions", visibility: "private" })
    .area({ path: "core-safety", visibility: "private" })
    .area({ path: "framework-config", visibility: "private" })
    .area({ path: "imports", visibility: "private" })
    .area({ path: "regexp", visibility: "private" })
    .area({ path: "spacing", visibility: "private" })
    .area({ path: "unicorn", visibility: "private" }, (unicorn) => {
      // [architectural-prevention] Keep Unicorn categories private to their aggregator instead of coupling other base groups to individual plugin categories.
      unicorn
        .area({ path: "api", visibility: "private" })
        .area({ path: "architecture", visibility: "private" })
        .area({ path: "collection-api", visibility: "private" })
        .area({ path: "conventions", visibility: "private" })
        .area({ path: "redundancy", visibility: "private" })
        .area({ path: "safety", visibility: "private" })
        .area({ path: "simplification", visibility: "private" })
        .area({ path: "web-safety", visibility: "private" });
    });
}

/**
 * Declares the local policy's private rule groups and Effect entry.
 * @param local - Scope owned by the repository's local ESLint rules.
 */
function configureLocal(local: AreaScope) {
  // [architectural-prevention] Keep local option groups private to local composition and expose Effect separately because the top-level setup selects it independently.
  local
    .area({ path: "syntax", visibility: "private" })
    .area({ path: "type-safety", visibility: "private" })
    .area({ path: "effect", visibility: "public" }, (effect) => {
      // [architectural-prevention] Keep Effect policy options private to Effect composition; visitors and analysis helpers remain implementation files of the Effect owner.
      effect.area({ path: "policy", visibility: "private" });
    });
}

// [architectural-prevention] Keep policy families accessible through their entries while their private rule groups remain owned by the declaring family.
export default packagePolicy().area({ path: "eslint", visibility: "public" }, (eslint) => {
  // [architectural-prevention] Expose shared base policy and option exports without allowing other families to import its rule-group implementation files.
  eslint.area({ path: "base", visibility: "public" }, configureBase);
  // [architectural-prevention] Expose local rule composition and shared entry exports while registry, visitors and analysis helpers retain the local owner's implementation visibility.
  eslint.area({ path: "local", visibility: "public" }, configureLocal);
  // [architectural-prevention] Expose Node runtime policy through its entry while its rule group stays private to Node composition.
  eslint.area({ path: "node", visibility: "public" }, (node) => {
    // [architectural-prevention] Prevent other runtime families from importing Node rule-group internals.
    node.area({ path: "rules", visibility: "private" });
  });
  // [architectural-prevention] Expose React runtime policy through its entry while hook and rule groups stay private to React composition.
  eslint.area({ path: "react", visibility: "public" }, (react) => {
    // [architectural-prevention] Prevent sibling runtime families from depending on React's individual rule groups.
    react.area({ path: "hooks", visibility: "private" }).area({ path: "rules", visibility: "private" });
  });
  // [architectural-prevention] Expose TypeScript policy and option exports through its entry while compiler and convention groups stay private to TypeScript composition.
  eslint.area({ path: "typescript", visibility: "public" }, (typescript) => {
    // [architectural-prevention] Keep TypeScript rule-group entries available only to their declaring policy owner.
    typescript
      .area({ path: "compiler-delegation", visibility: "private" })
      .area({ path: "core-replacement", visibility: "private" })
      .area({ path: "jsdoc", visibility: "private" })
      .area({ path: "type-class-conventions", visibility: "private" })
      .area({ path: "type-conventions", visibility: "private" })
      .area({ path: "type-safety", visibility: "private" });
  });
  // [correctness, architectural-prevention] Share Vitest file patterns and options with base and Effect policies through the Vitest entry instead of importing private group files.
  eslint.area({ path: "vitest", visibility: "public" }, (vitest) => {
    // [architectural-prevention] Keep Vitest rule groups private to Vitest composition.
    vitest
      .area({ path: "rules", visibility: "private" })
      .area({ path: "snapshots", visibility: "private" })
      .area({ path: "typescript-test", visibility: "private" });
  });
});
