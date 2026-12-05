# Contributing to @asmundwien/lint

Follow the [repository contributing guide](../../../docs/contributing.md) and [configuration policy](../../../docs/configuration-policy.md).

- Select rules explicitly rather than adopting upstream presets. Remove duplicate enforcement, not checks for distinct requirements.
- Keep unit tests beside their implementations. Use the [RuleTester adapter](../src/eslint/plugins/test/rule-tester.ts) and, for compiler-backed cases, its [Project Service configuration](../src/eslint/plugins/test/typed-rule-tester.ts). Cover accepted cases, diagnostics, and fixes.
- Register rules in the [local registry](../src/eslint/plugins/local/registry.ts) or [Effect registry](../src/eslint/plugins/effect/registry.ts). Update the [reference](./reference.md) when consumer contracts change. Keep algorithms, attribution, and source links in source.
- Preserve the [local-rule license](../src/eslint/plugins/LICENSE) for derived rules and helpers.
- Use upstream `TSESLint.RuleModule` types or the [shared rule creator](../src/eslint/plugins/shared/create-rule.ts). Reuse parser services, the TypeScript checker and upstream AST/type utilities for compiler-backed rules.

## Structured policy decisions

Use [rule decisions](../src/eslint/configuration/materialize-rules.ts) for structured selections and materialize them with `materializeRules`. Keep policy-specific option tuples canonical rather than copying options into metadata. `ConfigDecision<NativeConfig>` attaches the same rationale contract to parser, resolver, settings, scope or assembly values; the owning module reads its `configuration`.

Keep each rationale in its source decision. Do not repeat it in comments or generated documentation. Assertion safety comments, algorithm explanations, attribution, licenses and public JSDoc describe separate obligations and remain beside their code. Follow the [architecture change policy](../../../docs/configuration-policy.md#architecture-changes) when implementation needs outgrow the current structure.

Options live in `src/eslint/configs/<family>/*.options.ts`; policy decisions live in `*.policy.ts`, and each family's `index.ts` owns native configuration assembly. Custom implementations live under `src/eslint/plugins/`. Registries import visitors; visitors use analysis and predicates; predicates do not import analysis. Shared plugin adapters and types have no policy dependencies. The repository's [architecture configuration](../eslint/architecture.ts) enforces these directions and classifies new source files independently of rule adjustments.

## Public rule options

Share option definitions between `setup` and the [public `ruleOptions` export](./reference.md#separation-layers-and-file-specific-overrides). Preserve inferred readonly tuples so consumers can destructure, append selectors and replace fields without assertions. Keep separate entries when policies configure the same rule differently.

Repository configurations must use the public export, not source imports or `setup` array positions.

## Verification

From the repository root, run `pnpm --filter @asmundwien/lint test` for unit tests. Use the same filter with the repository's standard `typecheck`, `lint:check`, or `lint` scripts.
