# Contributing to @asmundwien/lint

Follow the [repository contributing guide](../../../docs/contributing.md) and [configuration policy](../../../docs/configuration-policy.md).

- Select rules explicitly rather than adopting upstream presets. Remove duplicate enforcement, not checks for distinct requirements.
- Keep unit tests beside their implementations. Use the [RuleTester adapter](../src/eslint/plugins/test/support/rule-tester.ts) and its [Project Service configuration](../src/eslint/plugins/test/support/typed-rule-tester.ts) for compiler-backed cases. Cover accepted cases, diagnostics, and fixes.
- Register rules in the [local registry](../src/eslint/plugins/registry/local.ts) or [Effect registry](../src/eslint/plugins/registry/effect.ts). Update the [reference](./reference.md) when consumer contracts change.
- Preserve the [local-rule license](../plugin-LICENSE) for derived rules and helpers.
- Use upstream `TSESLint.RuleModule` types or the [shared rule creator](../src/eslint/plugins/shared/create-rule.ts). Reuse parser services, the TypeScript checker, and upstream AST/type utilities for compiler-backed rules.

## Structured policy decisions

Use [rule decisions](../src/eslint/materialization/index.ts) for structured selections and native materialization. Keep option tuples and rationale canonical in the owning module. Assertion safety comments, algorithm explanations, attribution, and licenses describe separate obligations and remain beside code.

The [architecture declaration](../architecture.json) identifies owners, layers, interfaces, and dependency rationale. When changing governed code or responding to structural failures, use the local [working-with-declared-architecture skill](../../../skills/working-with-declared-architecture/SKILL.md).

The [protected policy interface](./reference.md#protected-policy) exposes canonical inferred rule options for human-reviewed adjustments. Do not copy option tuples or inspect `setup` array positions.

## Verification

Run the package's `architecture:check` and the affected tests, caller tests, `typecheck`, and `lint:check` through `pnpm --filter @asmundwien/lint`. Keep authoritative structural checks complete and fresh.
