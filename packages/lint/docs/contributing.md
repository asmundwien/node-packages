# Contributing to @asmundwien/lint

Follow the [repository contributing guide](../../../docs/contributing.md) and [configuration policy](./configuration-policy.md).

- Select rules explicitly rather than adopting upstream presets. Remove duplicate enforcement, not checks for distinct requirements.
- Follow the [colocated test contract](./reference.md#localrequire-colocated-unit-tests). Import `RuleTester` directly from `@typescript-eslint/rule-tester`; Vitest globals provide its hooks. Keep Project Service options and helpers in the owning test. Cover accepted cases, diagnostics, and fixes.
- Implement and register rules in the [local plugin](../src/eslint/local/plugin/index.ts). The plugin owns analysis, implementation types and helpers, colocated rule tests, compiler fixtures and attribution. Keep rationale, algorithms and source links in source. Its imports must not depend on configuration.
- Select rules, severity, options and file scopes in the [local configuration](../src/eslint/local/index.ts). Consume the plugin only through its entry. Update the [reference](./reference.md) when consumer contracts change.
- Preserve the [local-rule license](../src/eslint/local/plugin/LICENSE) for derived rules and helpers.
- Use upstream `TSESLint.RuleModule` types or the [shared rule creator](../src/eslint/local/plugin/shared/create-rule.ts). Reuse parser services, the TypeScript checker and upstream AST/type utilities for compiler-backed rules.

## Public rule options

Share option definitions between `setup` and the [public `ruleOptions` export](./reference.md#separation-layers-and-file-specific-overrides). Preserve inferred readonly tuples so consumers can destructure, append selectors and replace fields without assertions. Keep separate entries when policies configure the same rule differently.

Repository configurations must use the public export, not source imports or `setup` array positions.

## Verification

From the repository root, run `pnpm --filter @asmundwien/lint test` for unit tests. Use the same filter with the repository's standard `typecheck`, `lint:check`, or `lint` scripts.
