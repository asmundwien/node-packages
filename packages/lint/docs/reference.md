# Lint policy reference

Consumer contracts for `setup` and local diagnostics. [Install and configure](../README.md#setup); consult the [source configuration](../src/eslint) for selected upstream rules and rationale.

## File applicability and project selection

The shared ESM policy and general local rules apply to `js`, `jsx`, `mjs`, `cjs`, `ts`, `tsx`, `mts`, and `cts` files. All use ESM parsing, including CommonJS extensions. Node mode adds Node globals and rules to all those files. React mode adds browser globals and React rules only to TypeScript files. Generic mode adds no runtime-specific globals or rules. Effect rules apply to the same source extensions when `effect: true`.

Type-aware checks apply to `ts`, `tsx`, `mts`, and `cts`. Project Service uses each file's nearest `tsconfig.json` and supports project references. Every linted TypeScript file must belong to a discovered project; `tsconfigRootDir` does not replace per-file discovery.

TypeScript import aliases resolve from `tsconfigRootDir/tsconfig.json`, not each file's nearest project. JavaScript uses the Node resolver. [Resolver configuration](../src/eslint/import-resolution.ts) defines runtime-specific package conditions, including `browser` for React TypeScript imports.

## Compiler checks

Run TypeScript in CI alongside ESLint, with `noCheck: false`, `allowUnreachableCode: false`, `strictNullChecks: true`, and `strictFunctionTypes: true`. The [shared compiler presets](../../tsconfig/README.md) supply these settings. Project Service supplies types, not [compiler diagnostics](../src/eslint/typescript/compiler-delegations.ts).

Inline ESLint configuration is disabled. `--max-warnings=0` makes attempted inline configuration fail CI.

## File-specific overrides

Keep `setup(options)` as the baseline. Exceptions require human approval and a rationale for each adjusted rule under the [configuration policy](../../../docs/configuration-policy.md).

- Append at most one override per adjusted file, sorted by path. Use one literal project-relative path in `files`, without globs or overlapping lists.
- Include only adjustments, with explicit rule keys. Named constants may hold complex shared option values; rule bundles and object spreads must not hide adjusted checks.
- Prefer supported rule options over disabling a rule. Preserve baseline options when adding an allowance; ESLint replaces supplied rule options rather than merging their nested objects or selector lists.

When regrouping overrides, compare `pnpm exec eslint --print-config path/to/file.ts` before and after for each affected file.

## Vitest policy

Applies to `*.test.*`, `*.spec.*`, and source files under `test`, `tests`, or `__tests__`. Runner configs matching `{vitest,vite,jest,playwright,cypress,karma,ava}.config.*`, `vitest.workspace.*`, or `.mocharc.*` receive shared checks but are excluded from Vitest layers.

The [Vitest configuration](../src/eslint/vitest/index.ts) defines the full policy. Package choices include:

- Require `.test` filenames, explicit runner imports, `test`/`vi`/`.each`, one top-level `describe`, and at most three describe levels. Typed suites use the tested function or class as their title.
- Reject conditional test registration, bodies, and assertions, including `.skipIf` and `.runIf`. Use parameterization or scoped projects. Assertions in callbacks or loops require count guards.
- Require external snapshot hints. Limit external snapshots to 50 lines and inline snapshots to 20; size checks also cover `**/__snapshots__/*.snap`.
- Forbid [module mocking](#localno-module-mocking) and `vi.importMock`. Typed `vi.fn` calls require an explicit signature, such as `vi.fn<typeof save>()`; use `vi.mocked` instead of casts to `Mock`.
- Exempt numeric fixtures from magic-number rules.

## General local rules

All general local rules are errors. Unless noted, local rules have no options or automatic fixes. Accepted forms remain subject to other checks.

### local/no-array-filter-map

Rejects adjacent eager array `.filter(...).map(...)` and `.map(...).filter(...)`. Use lazy iterator helpers, one `flatMap`, or a reducer with a fresh owned accumulator. Preserve callback ordering, indexes, and filtering semantics.

### local/no-chained-type-assertions

Rejects assertion chains containing a non-const assertion. Const-only chains are accepted. Preserve the existing contract or validate input rather than asserting through an intermediate type.

### local/no-conditional-empty-object-spread

Rejects conditional spreads with an empty-object branch. Add optional properties explicitly or select complete objects. Preserve omission semantics; `value: undefined` is not an omitted property.

### local/no-known-value-widening

Rejects known values widened to `unknown`, `object`, anonymous objects, or open dictionaries, including through local predicates accepting `unknown`. Keep inference, use `satisfies`, or use named owner or finite-key `Record` contracts. Empty objects may initialize dictionary accumulators, but may not be widened to `unknown` or `object`.

### local/no-module-mocking

Rejects Vitest and Jest module replacement through `mock`, `doMock`, or `unstable_mockModule`. Pass implementations or doubles through explicit dependencies. Method spies through `vi.spyOn` are accepted.

### local/no-object-parameters

Rejects explicit `object` inputs, including unions and local aliases. Use named owner contracts. Generic parameters constrained by `object` are accepted.

### local/no-reduce-accumulator-copy

Rejects copying growing `reduce` or `reduceRight` accumulators with spreads, `Object.assign` into a new object, `Array.from`, or array-copy methods. Copying individual items is allowed. Mutate and return a fresh, locally owned accumulator, or use an iterator pipeline or `flatMap`. Never mutate caller-owned inputs.

### local/no-reflect-apply

Rejects global `Reflect.apply`. Use a typed direct call or typed function `.apply`.

### local/no-reflect-get

Rejects global `Reflect.get`. Use typed property access.

### local/no-runtime-typeof

Rejects runtime `typeof` except equality or inequality comparisons with the string `"undefined"`. Type-level `typeof` is accepted.

`{ allowInTypeGuards: true }`, default `false`, permits runtime `typeof` inside explicitly annotated type predicates, including assertion predicates. Nested functions need their own predicate annotation. Changing this option requires an approved override.

### local/no-shape-in-symbol-names

Rejects the case-insensitive substring `shape` in symbol names. Noncomputed member access such as `schema.shape` is accepted. Name symbols for their domain role.

### local/no-unknown-parameters

Rejects explicit `unknown` parameters and unions containing it, except parameters named `cause` and the subject of an explicit type predicate. Inferred types are not checked.

### local/no-unknown-returns

Rejects explicit `unknown` returns, including unions, local aliases, and `Promise` or `PromiseLike` wrappers. Inferred returns and structured contracts with unknown fields are accepted.

### local/no-unknown-type-aliases

Rejects aliases resolving to `unknown` or a union containing it. Structured contracts with unknown fields are accepted.

### local/no-unsafe-dictionary-type

Rejects object dictionaries with direct values of `unknown`, `any`, `object`, or effectively empty contracts. Use concrete owner or schema-derived values. Generic constraints and unresolved generic values are exempt, but unsafe concrete uses are checked. Structured values with unknown fields are accepted; `Map`, `ReadonlyMap`, and `WeakMap` are outside this rule.

### local/no-widen-then-assert

Rejects recognized immutable local flows that erase a known type and later assert a narrower contract. Preserve precise types through use; parse boundary input once. A safety comment does not waive this rule or the assertion-chain rule.

### local/require-readable-spacing

Requires blank lines between logical statement groups. Adjacent imports, consecutive undocumented single-line bindings, and overloads with their implementation may stay grouped. A leading comment starts a new binding group. `--fix` adds whitespace only; there are no spacing options.

### local/require-safety-comment-for-type-assertion

Non-const assertions need a nearby preceding `SAFETY: justification` comment on the assertion or its containing statement. Trailing comments do not count. State the checked invariant; the rule checks presence, not truth.

`{ markers: ["INVARIANT", "SAFETY"] }` replaces the default `["SAFETY"]`. Supply a nonempty array of unique, nonempty strings. Markers are trimmed and case-sensitive, and require a colon and non-whitespace justification.

## Opt-in Effect rules

Enabled as errors with `effect: true`.

### local-effect/no-manual-effect-error-tag

Rejects manual tag branching in broad `Effect.catch`, `Effect.catchAll`, and `Effect.catchIf` callbacks. Use `Effect.catchTag` or `Effect.catchTags` for tagged errors, and `Effect.catchReason` or `Effect.catchReasons` for tagged reasons.

### local-effect/no-manual-tag-comparison

Rejects string comparisons and switches on `_tag`. Use `Match.tag`, `Match.tags`, `Match.tagsExhaustive`, or a tagged enum's `$match`; use `Predicate.isTagged` for reusable predicates.

### local-effect/no-manual-tagged-construction

Rejects object literals with a string-literal `_tag`. Use the owning Schema `.make`, tagged class or error constructor, or `Data.taggedEnum` variant constructor. Pattern objects passed directly to imported Effect `Match.when` or `Match.not` are exempt.

### local-effect/no-service-constructor-imports

Rejects relative named imports matching `make` followed by an uppercase letter, even when renamed. Only `*.test.*` and `*.spec.*` filenames are exempt, not entire test directories. Runtime consumers import the owning Layer and yield the contextual service; focused tests may import constructors.

### local-effect/prefer-effect-match

Rejects chained ternaries comparing the same written value with literals. Use Effect `Match`. Single branches and arbitrary boolean conditions are accepted.

## Local analysis limits

Rules inspect file-local syntax and bindings, not runtime behavior or imported definitions. Parse boundary inputs into named domain values. Inference, safety comments, and passing lint do not prove validation or ownership.
