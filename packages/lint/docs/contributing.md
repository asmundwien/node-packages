# Contributing to @asmundwien/lint

Follow the [repository contributing guide](../../../docs/contributing.md) and [configuration policy](../../../docs/configuration-policy.md).

- Select rules explicitly rather than adopting upstream presets. Remove duplicate enforcement, not checks for distinct requirements.
- Keep unit tests beside their implementations. Use the [RuleTester adapter](../src/eslint/local/test/rule-tester.ts) and, for compiler-backed cases, its [Project Service configuration](../src/eslint/local/test/typed-rule-tester.ts). Cover accepted cases, diagnostics, and fixes.
- Register rules in the [local registry](../src/eslint/local/local-registry.ts) or [Effect registry](../src/eslint/local/effect/effect-registry.ts). Update the [reference](./reference.md) when consumer contracts change. Keep rationale, algorithms, attribution, and source links in source.
- Preserve the [local-rule license](../src/eslint/local/LICENSE) for derived rules and helpers.
- Use upstream `TSESLint.RuleModule` types or the [shared rule creator](../src/eslint/local/shared/create-rule.ts). Compiler-backed rules require parser services and the existing TypeScript checker. Use `@typescript-eslint/type-utils` and `ts-api-utils`; keep policy in rule classifiers rather than rebuilding alias expansion, generic substitution or lexical type environments.

## Public rule options

Export every configured rule's options as a precisely inferred, readonly tuple at `ruleOptions[policyName][ruleId]` from `@asmundwien/lint/eslint`. Omit severity; use an empty tuple for optionless rules.

Use the [public policy keys](../src/eslint/policy-rules.ts) and exact ESLint rule IDs, such as `ruleOptions.typescript["@typescript-eslint/naming-convention"]`. Keys match flat-config names without `@asmundwien/lint/`, except `local/typescript` shares `local`. Keep separate entries when policies configure the same rule differently.

Share authoritative option definitions with `setup`, reconstructing entries from severity and options. Preserve types that let consumers destructure, append selectors and replace fields without assertions. Repository configurations must also use the public export, not source imports or `setup` array positions. Keep [consumer adjustments](./reference.md#separation-layers-and-file-specific-overrides) inline.

## Verification

From the repository root, run `pnpm --filter @asmundwien/lint test` for unit tests. Use the same filter with the repository's standard `typecheck`, `lint:check`, or `lint` scripts.
