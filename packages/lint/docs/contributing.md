# Contributing to @asmundwien/lint

Follow the [repository contributing guide](../../../docs/contributing.md) and [configuration policy](../../../docs/configuration-policy.md).

- Select rules explicitly rather than adopting upstream presets. Remove duplicate enforcement, not checks for distinct requirements.
- Keep unit tests beside their implementations. Local rules use the [RuleTester adapter](../src/eslint/local/test/rule-tester.ts) backed by `@typescript-eslint/rule-tester`. Compiler-backed cases also use the [Project Service configuration](../src/eslint/local/test/typed-rule-tester.ts). Syntax-only cases do not enable Project Service. Cover accepted cases, diagnostics, and fixes.
- Register rules in [`local/index.ts`](../src/eslint/local/index.ts) or [`local/effect/index.ts`](../src/eslint/local/effect/index.ts). Update the [reference](./reference.md) when consumer contracts change. Keep rationale, algorithms, attribution, and source links in source.
- Preserve the [local-rule license](../src/eslint/local/LICENSE) for derived local rules and helpers. Spacing uses explicitly configured maintained rules from `@stylistic/eslint-plugin`; its integration cases live beside the [spacing policy](../src/eslint/base/spacing-rules.ts).
- Define local rules with upstream `TSESLint.RuleModule` types or the [shared rule creator](../src/eslint/local/shared/create-rule.ts). Compiler-backed rules require parser services and query the existing TypeScript checker. Use `@typescript-eslint/type-utils` and `ts-api-utils` for supported predicates and symbol checks. Keep policy decisions in rule classifiers; do not implement alias expansion, generic substitution, or parallel lexical type environments.

## Public rule options

Export every baseline rule's configured options through a single `ruleOptions` named export from `@asmundwien/lint/eslint`. Use the lookup format `ruleOptions[policyName][ruleId]`:

- `policyName` is the named flat-config policy without the `@asmundwien/lint/` prefix, such as `typescript`, `vitest` or `vitest/typescript`. Keep policies separate when they configure the same rule differently.
- `ruleId` is the exact ESLint rule identifier, such as `@typescript-eslint/naming-convention`.
- Each value is the ordered options tuple without the severity. Use an empty tuple for a rule with no configured options. Export every configured option object and selector list through this format.
- Preserve inferred tuple and object types so consumers can destructure options, append selectors and replace individual fields without assertions. Treat exported options as readonly inputs.
- Make these exports and `setup` use the same authoritative option definitions. Reconstruct each rule entry from its severity and exported options rather than maintaining parallel copies.
- Consume options through the public package entrypoint in this repository as well. Keep source-file imports and assumptions about `setup`'s internal array layout out of consumer configuration.

For example, the naming selector list belongs at `ruleOptions.typescript["@typescript-eslint/naming-convention"]`. A rule with different base and test options has separate entries under its base and test policy names. Put consumer-specific changes inline in their owning rule entries, as described in the [separation-layer guidance](./reference.md#separation-layers-and-file-specific-overrides).

## Verification

From the repository root, run `pnpm --filter @asmundwien/lint test` for unit tests. Use the same filter with the repository's standard `typecheck`, `lint:check`, or `lint` scripts.
