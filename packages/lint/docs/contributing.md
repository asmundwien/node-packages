# Contributing to @asmundwien/lint

Follow the [repository contributing guide](../../../docs/contributing.md) and [configuration policy](../../../docs/configuration-policy.md).

- Select rules explicitly rather than adopting upstream presets. Remove duplicate enforcement, not checks for distinct requirements.
- Keep implementations and behavioral tests together. Local tests use the [native ESLint RuleTester adapter](../src/eslint/local/test/rule-tester.ts); cover accepted cases, diagnostics, and fixes. [Consumer-policy tests](../src/eslint/test/consumer.test.ts) cover composition, Effect opt-in, type-aware interactions, and repeated parsing.
- Register rules in [`local/index.ts`](../src/eslint/local/index.ts) or [`local/effect/index.ts`](../src/eslint/local/effect/index.ts). Update the [reference](./reference.md) when consumer contracts change. Keep rationale, algorithms, attribution, and source links in source.
- Preserve the [local-rule license](../src/eslint/local/LICENSE) and [spacing-engine license](../src/eslint/local/vendor/eslint-stylistic/LICENSE).

## Verification

From the repository root, run `pnpm --filter @asmundwien/lint test` for rule and consumer-policy tests. Use the same filter with the repository's standard `typecheck`, `lint:check`, or `lint` scripts.
