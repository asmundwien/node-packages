# Contributing to @asmundwien/lint

Follow the [repository contributing guide](../../../docs/contributing.md) and [configuration policy](../../../docs/configuration-policy.md).

- Select rules explicitly rather than adopting upstream presets. Remove duplicate enforcement, not checks for distinct requirements.
- Keep unit tests beside their implementations. Import [`RuleTester`](https://typescript-eslint.io/packages/rule-tester/) directly from `@typescript-eslint/rule-tester`; the package's Vitest configuration supplies its test hooks through globals. Keep compiler-backed Project Service options and test-only helpers in the owning `.test.ts` file. Cover accepted cases, diagnostics, and fixes.
- Register rules in the [local registry](../src/eslint/local/local-registry.ts) or [Effect registry](../src/eslint/local/effect/effect-registry.ts). Update the [reference](./reference.md) when consumer contracts change. Keep rationale, algorithms, attribution, and source links in source.
- Preserve the [local-rule license](../src/eslint/local/LICENSE) for derived rules and helpers.
- Use upstream `TSESLint.RuleModule` types or the [shared rule creator](../src/eslint/local/shared/create-rule.ts). Reuse parser services, the TypeScript checker and upstream AST/type utilities for compiler-backed rules.

## Public rule options

Share option definitions between `setup` and the [public `ruleOptions` export](./reference.md#separation-layers-and-file-specific-overrides). Preserve inferred readonly tuples so consumers can destructure, append selectors and replace fields without assertions. Keep separate entries when policies configure the same rule differently.

Repository configurations must use the public export, not source imports or `setup` array positions.

## Verification

From the repository root, run `pnpm --filter @asmundwien/lint test` for unit tests. Use the same filter with the repository's standard `typecheck`, `lint:check`, or `lint` scripts.
