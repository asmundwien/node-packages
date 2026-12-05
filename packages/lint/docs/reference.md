# Lint policy reference

Consumer contracts for `setup` and local diagnostics. [Install and configure](../README.md#setup); consult the [source configuration](../src/eslint) for selected upstream rules and rationale.

## File applicability and project selection

The shared ESM policy and syntax-only local rules apply to `js`, `jsx`, `mjs`, `cjs`, `ts`, `tsx`, `mts`, and `cts` files. All use ESM parsing, including CommonJS extensions. Node mode adds Node globals and rules to all those files. React mode adds browser globals and React rules only to TypeScript files. Generic mode adds no runtime-specific globals or rules. Effect rules apply to the same source extensions when `effect: true`.

Type-aware checks apply to `ts`, `tsx`, `mts`, and `cts`. Project Service uses each file's nearest `tsconfig.json` and supports project references. Every linted TypeScript file must belong to a discovered project; `tsconfigRootDir` does not replace per-file discovery.

JavaScript and TypeScript import aliases resolve from `tsconfigRootDir/tsconfig.json`, not each file's nearest project. Both import analysis and architecture analysis use `eslint-import-resolver-typescript`, which supports declaration-file fallback. JavaScript retains its runtime entry conditions and extension list; TypeScript adds type-aware entry conditions. See the [resolver configuration](../src/eslint/configuration/import-resolution.ts) for runtime-specific package conditions.

## Compiler checks

Run TypeScript in CI alongside ESLint, with `noCheck: false`, `allowUnreachableCode: false`, `strictNullChecks: true`, and `strictFunctionTypes: true`. The [shared compiler presets](../../tsconfig/README.md) supply these settings.

ESLint's type-aware checks do not replace a compiler check.

Inline ESLint configuration is disabled. `--max-warnings=0` makes attempted inline configuration fail CI.

## Formatting

`setup` applies `eslint-config-prettier` last, after shared policy and project adjustments. Use the [formatting package](../../formatting/README.md) for Prettier configuration and CI commands. Statement padding and import ordering remain lint responsibilities.

ESLint, Prettier, and Vitest configuration entry points matching `**/{eslint,prettier,vitest}.config.{js,mjs,cjs,ts,mts,cts}` may use the default exports their loaders require.

## Separation layers and file-specific overrides

Export `setup(options)` directly from the project's ESLint configuration. Fix code before relaxing policy. Put justified adjustments inside `setup`, following the [configuration policy](../../../docs/configuration-policy.md) for rationale and approval.

`setup` applies global `ignores`, the shared/runtime/test policies, architecture enforcement, shared `adjustments`, exact-file `exceptions`, then Prettier compatibility. Adjustments use declaration order. Exceptions follow adjustments regardless of where their input property appears. Do not append native configurations that bypass this ordering.

### Rule decisions

Each rule-map key identifies one supported rule. Each value carries a nonempty `purposes` tuple and an `explanation`. Purposes and relaxation reasons are defined by the [configuration policy](../../../docs/configuration-policy.md#decision-rationale).

- `kind: 'enforce'` requires an error-level `configuration` and has no relaxation reason.
- `kind: 'relax'` requires a native ESLint `configuration` and a `reason`. Severity may remain `error` when options relax a requirement. Use an explicit `off` configuration to disable a rule.
- Internal `RuleDecisions` also accepts `kind: 'omit'`, with a `reason` and no `configuration`. Materialization emits no rule entry, so omission does not disable an earlier selection. Consumer `RuleAdjustments` excludes this variant and restricts keys to the supported rule IDs derived from `ruleOptions`.

ESLint validates native rule option schemas. TypeScript validates decision variants, required metadata and supported consumer rule names, not the truth of rationale or every upstream option value.

Reuse baseline options through `ruleOptions[policyName][ruleId]` from `@asmundwien/lint/eslint`. These readonly tuples omit severity; optionless rules use `[]`. [Policy keys](../src/eslint/configuration/rule-options.ts) match flat-config names without `@asmundwien/lint/`, except `local/typescript` shares `local`. Preserve unaffected options when replacing a configuration. ESLint does not deep-merge options or naming selectors.

### Shared adjustments and exact-file exceptions

`adjustments` is a record keyed by descriptive name. Each entry has `intent`, `scope`, optional native ESLint `ignores`, and `rules`. Choose one scope:

- `{ kind: 'pattern', files: 'positive/project-relative/pattern' }` selects one pattern.
- `{ kind: 'layers', layers: ['declared-layer'] }` reuses one or more architecture patterns. References must name declared layers.

An adjustment may contain several independently justified rule decisions. A shared violation alone does not establish a shared responsibility. Keep options inline and reuse the public baseline tuples instead of defining project rule bundles.

`exceptions` maps one exact project-relative file path to its rule decisions. Keep paths sorted in source. Paths are literal, including brackets and other glob characters. They are not file patterns, and new files do not inherit their permissions.

```ts
import { setup } from '@asmundwien/lint/eslint';

export default setup({
  runtime: 'node',
  tsconfigRootDir: import.meta.dirname,
  adjustments: {
    'native-rule-tests': {
      intent: 'Express RuleTester no-fix expectations using its required null value.',
      scope: { kind: 'pattern', files: 'src/**/*.test.ts' },
      rules: {
        'unicorn/no-null': {
          kind: 'relax',
          configuration: 'off',
          purposes: ['standardization'],
          reason: 'compatibility',
          explanation:
            'RuleTester requires null for no-fix expectations; production sentinel conventions remain unchanged.',
        },
      },
    },
  },
});
```

### Architecture layers

`architecture.files` is one positive analysis pattern, independent of the named layer patterns. Keeping it broad enough to include new source files lets `boundaries/no-unknown-files` detect unclassified sources.

`architecture.layers` is a record keyed by a plain, glob-free identifier. Each entry has one positive `files` pattern, its responsibility in `intent`, and required `dependencies`. `dependencies.layers` lists allowed local target categories, including the layer itself if same-layer imports are permitted. An empty list grants no local dependencies. Optional `dependencies.allow` contains native [Boundaries dependency permissions](https://www.jsboundaries.dev/docs/rules/dependencies/), including package, core-module and type-only selectors. `NativePermission` derives from the upstream policy type rather than a separate permission language.

```ts
import { setup } from '@asmundwien/lint/eslint';

export default setup({
  runtime: 'node',
  tsconfigRootDir: import.meta.dirname,
  architecture: {
    files: 'src/**/*.ts',
    layers: {
      core: {
        files: 'src/core/**/*.ts',
        intent: 'Compute domain decisions without application or runtime dependencies.',
        dependencies: { layers: ['core'] },
      },
      application: {
        files: 'src/application/**/*.ts',
        intent: 'Compose domain decisions with explicit Node runtime operations.',
        dependencies: {
          layers: ['core', 'application'],
          allow: [{ to: { module: { origin: 'core', source: 'node:fs', internalPath: 'promises' } } }],
        },
      },
    },
  },
});
```

The adapter registers Boundaries, aligns its root with `tsconfigRootDir`, and uses default-deny policies. It checks local, external and core dependencies, unknown local targets, and internal dependencies. Unknown source files, unknown dependency files and plugin-ignored dependencies are errors. Global ESLint ignores skip source linting; they do not exempt imported targets from these checks. Runtime-specific resolver conditions and root tsconfig aliases come from the shared resolver policy.

Categories accumulate when patterns overlap. Layer policies follow declaration order and the last matching effect wins. Their permissions do not intersect automatically. ESLint separately applies every matching adjustment, with later rule values taking precedence. An adjustment's `ignores` changes only that adjustment, not architectural membership. Layer references reuse declared patterns under ESLint matching; they are not queries against runtime Boundaries categories.

Use positive root-relative patterns with ordinary directories, filename suffixes, `*`, `**`, and simple brace alternatives. Do not use negation, re-inclusion, matcher-specific syntax, or glob syntax in layer names. Prefer disjoint responsibility patterns where practical. ESLint uses minimatch; Boundaries uses picomatch-backed matching. The adapter does not prove arbitrary patterns equivalent, disjoint or exhaustive across the filesystem. Align the ESLint configuration directory with `tsconfigRootDir`; alternate `--config` invocations must preserve that root alignment.

Use declaration-level `import type` and `export type` when permissions depend on type-only status. Native dependency classification does not split mixed declarations into independent specifier edges. Runtime-computed imports are outside static dependency analysis. Unresolved nonrelative imports can classify as external, so retain resolver and compiler checks. See [Boundaries classification](https://www.jsboundaries.dev/docs/classification/files/) and [TypeScript support](https://www.jsboundaries.dev/docs/guides/typescript-support/).

### Global exclusions and verification

`ignores` maps descriptive names to `{ files, purposes, reason, explanation }`. Each entry emits a global ESLint ignore, not an ordinary scoped adjustment. Explain the accepted loss of lint coverage, for example when compiler fixtures are input data rather than executable source.

Include the ESLint configuration in a compiler project. ESLint loads TypeScript configuration but does not type-check it. Keep unit tests for policy calculations. Verify assembled enforcement by temporarily introducing a forbidden dependency or code pattern and observing the expected diagnostic, then remove the violation. When changing scopes or overrides, inspect `pnpm exec eslint --flag unstable_native_nodejs_ts_config --print-config path/to/file.ts` for representative included and excluded files and run scoped lint and compiler checks.

## Syntax restrictions

`no-restricted-syntax` enforces these additional conventions:

### Conditional empty-object spreads

Rejects conditional spreads with an empty-object branch. Add optional properties explicitly or select complete objects. Preserve omission semantics; `value: undefined` is not an omitted property.

### Shape in symbol names

Rejects the case-insensitive substring `shape` in symbol names. Noncomputed member access such as `schema.shape` is accepted. Name symbols for their domain role.

## Vitest policy

Applies to `*.test.*`, `*.spec.*`, and source files under `test`, `tests`, or `__tests__`. Runner configs matching `{vitest,vite,jest,playwright,cypress,karma,ava}.config.*`, `vitest.workspace.*`, or `.mocharc.*` receive shared checks but are excluded from Vitest layers.

See the [Vitest configuration](../src/eslint/configs/vitest/index.ts) for selected rules and options.

## General local rules

All general local rules are errors. Unless noted, local rules have no options or automatic fixes. Accepted forms remain subject to other checks.

### local/no-array-filter-map

Rejects adjacent eager `.filter(...).map(...)` and `.map(...).filter(...)` calls on arrays and tuples. Use lazy iterator helpers, one `flatMap`, or a reducer with a fresh owned accumulator. Preserve callback ordering, indexes, and filtering semantics.

### local/no-chained-type-assertions

Rejects assertion chains containing a non-const assertion. Const-only chains are accepted. Preserve the existing contract or validate input rather than asserting through an intermediate type.

### local/no-known-value-widening

Rejects explicit `any`, `unknown`, `object`, or open-dictionary targets that discard a known value contract in annotations, assignments, returns and assertions. Equivalent structural annotations and finite-key records are accepted. Empty objects may initialize dictionary accumulators.

### local/no-module-mocking

Rejects Vitest and Jest module replacement through `mock`, `doMock`, or `unstable_mockModule`. Pass implementations or doubles through explicit dependencies. Method spies through `vi.spyOn` are accepted.

### local/no-object-parameters

Rejects explicit inputs whose resolved type is the broad intrinsic `object` type or a union containing it. Structured contracts and generic parameters constrained by `object` are accepted.

### local/no-reduce-accumulator-copy

Rejects copying growing array or tuple `reduce` and `reduceRight` accumulators with spreads, `Object.assign` into a new object, `Array.from`, or array-copy methods. Copying individual items is allowed. Mutate and return a fresh, locally owned accumulator, or use an iterator pipeline or `flatMap`. Never mutate caller-owned inputs.

### local/no-reflect-apply

Rejects global `Reflect.apply`. Use a typed direct call or typed function `.apply`.

### local/no-reflect-get

Rejects global `Reflect.get`. Use typed property access.

### local/no-runtime-typeof

Rejects runtime `typeof` except equality or inequality comparisons with the string `"undefined"`. Type-level `typeof` is accepted.

`{ allowInTypeGuards: true }`, default `false`, permits runtime `typeof` inside explicitly annotated type predicates, including assertion predicates. Nested functions need their own predicate annotation. Changing this option requires an approved override.

### local/no-unknown-parameters

Rejects explicit inputs whose resolved type is `unknown`, except parameters named `cause` and the subject of an explicit type predicate. Inferred types are not checked.

### local/no-unknown-returns

Rejects explicit return annotations whose recursively awaited result is `unknown`, including Promise-like types. Inferred returns and structured contracts with unknown fields are accepted.

### local/no-unknown-type-aliases

Rejects aliases whose compiler-resolved body is `unknown`. Structured contracts with unknown fields are accepted.

### local/no-unsafe-dictionary-type

Rejects open object dictionaries whose index-signature values are `unknown`, `any`, `object`, or effectively empty contracts. Use concrete owner or schema-derived values. Generic constraints and unresolved generic values are exempt, but unsafe concrete instantiations are checked. Finite-key records, structured values with unknown fields, array/tuple numeric indexes and `Map`/`ReadonlyMap` are accepted.

### local/no-widen-then-assert

Rejects const bindings that erase a known value contract into a broad type and later assert a narrower contract. Preserve precise types through use; parse boundary input once. A safety comment does not waive this rule or the assertion-chain rule.

### local/require-canonical-string-domain

Requires finite string unions and tuple-derived domains to use a module-level UPPER_CASE const object asserted `as const` and a matching PascalCase type derived as `(typeof OBJECT)[keyof typeof OBJECT]`. Members must be explicit, unquoted UPPER_CASE identifier properties with unique, nonempty string literal values. The object and type must have matching export visibility. Optional references to an existing domain, literal key unions in built-in `Pick`, `Omit`, `Record` and indexed access, and ordinary string-valued objects without a domain companion remain accepted. Declaration files are exempt.

### local/require-colocated-unit-tests

Requires a sibling source file with the same basename for `.test.*` and `.spec.*` unit-test files. Paths containing `integration` or `e2e` directories are exempt from the sibling-source requirement.

### local/require-safety-comment-for-type-assertion

Non-const assertions need a nearby preceding `SAFETY: justification` comment on the assertion or its containing statement. Trailing comments do not count. State the checked invariant; the rule checks presence, not truth.

`{ markers: ["INVARIANT", "SAFETY"] }` replaces the default `["SAFETY"]`. Supply a nonempty array of unique, nonempty strings. Markers are trimmed and case-sensitive, and require a colon and non-whitespace justification.

## Opt-in Effect rules

Enabled as errors with `effect: true`.

### Tag branching

Rejects string comparisons and switches on `_tag`. Use `Match.tag`, `Match.tags`, `Match.tagsExhaustive`, or a tagged enum's `$match`; use `Predicate.isTagged` for reusable predicates. In broad Effect catch callbacks, use `Effect.catchTag` or `Effect.catchTags` for tagged errors, and `Effect.catchReason` or `Effect.catchReasons` for tagged reasons.

### local-effect/no-manual-tagged-construction

Rejects object literals with a string-literal `_tag`. Use the owning Schema `.make`, tagged class or error constructor, or `Data.taggedEnum` variant constructor. Pattern objects passed directly to imported Effect `Match.when` or `Match.not` are exempt.

### Service imports

Rejects relative named imports matching `make` followed by an uppercase letter, even when renamed. Only `*.test.*` and `*.spec.*` filenames are exempt, not entire test directories. Runtime consumers import the owning Layer and yield the contextual service; focused tests may import constructors.

### local-effect/prefer-effect-match

Rejects chained ternaries comparing the same written value with literals. Use Effect `Match`. Single branches and arbitrary boolean conditions are accepted.
