# Lint policy reference

Consumer contracts for `setup` and local diagnostics. [Install and configure](../README.md#setup); consult the [source configuration](../src/eslint) for selected upstream rules and rationale.

## File applicability and project selection

The shared ESM policy and syntax-only local rules apply to `js`, `jsx`, `mjs`, `cjs`, `ts`, `tsx`, `mts`, and `cts` files. All use ESM parsing, including CommonJS extensions. Node mode adds Node globals and rules to all those files. React mode adds browser globals and React rules only to TypeScript files. Generic mode adds no runtime-specific globals or rules. Effect rules apply to the same source extensions when `effect: true`.

Type-aware checks apply to `ts`, `tsx`, `mts`, and `cts`. Project Service uses each file's nearest `tsconfig.json` and supports project references. Every linted TypeScript file must belong to a discovered project; `tsconfigRootDir` does not replace per-file discovery.

TypeScript import aliases resolve from `tsconfigRootDir/tsconfig.json`, not each file's nearest project. See [resolver configuration](../src/eslint/runtime-config.ts) for runtime-specific package conditions.

## Compiler checks

Run TypeScript in CI alongside ESLint, with `noCheck: false`, `allowUnreachableCode: false`, `strictNullChecks: true`, and `strictFunctionTypes: true`. The [shared compiler presets](../../tsconfig/README.md) supply these settings.

ESLint's type-aware checks do not replace a compiler check.

Inline ESLint configuration is disabled. `--max-warnings=0` makes attempted inline configuration fail CI.

## Formatting

`setup` applies `eslint-config-prettier` after the shared rules. Use the [formatting package](../../formatting/README.md) for Prettier configuration and CI commands. Statement padding and import ordering remain lint responsibilities.

ESLint, Prettier, and Vitest configuration entry points matching `**/{eslint,prettier,vitest}.config.{js,mjs,cjs,ts,mts,cts}` may use the default exports their loaders require.

## Separation layers and file-specific overrides

Keep `setup(options)` as the baseline. Fix code before relaxing policy. Put justified adjustments in the consuming project's `eslint.config.mjs`, following the [configuration policy](./configuration-policy.md) for approval and rationale.

- Order entries as `setup(options)`, responsibility-based layers, then one implementation exception per adjusted file, sorted by path. Each exception uses one literal project-relative path in `files`.
- Layers select a shared responsibility by stable directory or filename conventions. A shared violation alone does not justify a layer. Matching entries compose; use `ignores` to exclude nonmembers.
- Write only adjustments, with explicit rule keys and project-specific options inline. Do not define reusable options objects or rule bundles in `eslint.config.*`.
- Prefer supported options over disabling rules. ESLint replaces options rather than merging them; preserve unaffected baseline settings and replace existing naming selectors rather than adding equal-priority duplicates.

Reuse baseline options through `ruleOptions[policyName][ruleId]` from `@asmundwien/lint/eslint`. These readonly tuples omit severity; optionless rules use `[]`. [Policy keys](../src/eslint/policy-rules.ts) match flat-config names without `@asmundwien/lint/`, except `local/typescript` shares `local`.

Immediately precede each layer with `// [layer] <intent>; covers <responsibility>; excludes <nonmembers>.` Keep the comment consistent with `files` and `ignores`. Each adjusted rule needs its own [rationale comment](./configuration-policy.md#decision-rationale).

When regrouping overrides, compare `pnpm exec eslint --print-config path/to/file.ts` for representative members and excluded files, then run the linter and compiler checks.

## Syntax restrictions

`no-restricted-syntax` enforces these additional conventions:

### Conditional empty-object spreads

Rejects conditional spreads with an empty-object branch. Add optional properties explicitly or select complete objects. Preserve omission semantics; `value: undefined` is not an omitted property.

### Shape in symbol names

Rejects the case-insensitive substring `shape` in symbol names. Noncomputed member access such as `schema.shape` is accepted. Name symbols for their domain role.

## Vitest policy

Applies to `*.test.*` files. Runner configs matching `{vitest,vite,jest,playwright,cypress,karma,ava}.config.*`, `vitest.workspace.*`, or `.mocharc.*` receive shared checks but are excluded from Vitest layers.

See the [Vitest configuration](../src/eslint/vitest/index.ts) for selected rules and options.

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

Requires same-directory, same-basename `*.test.*` companions. Source and test extensions may differ, such as `card.test.ts` and `card.tsx`. Rejects `.spec.*`, repeated test suffixes, and `test`, `tests`, or `__tests__` directories. Keep helpers in the owning test.

Tests may import workspace production code only through their companion. Aliases, workspace packages, and alternate import forms do not bypass this restriction. Test composed behavior through its owning entry. Imports and re-exports of tests are forbidden, as are computed dynamic imports in tests.

Vitest imports and global test registration are restricted to colocated tests. Vitest configuration files may import the framework.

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

Rejects relative named imports matching `make` followed by an uppercase letter, even when renamed. Only `*.test.*` filenames are exempt. Runtime consumers import the owning Layer and yield the contextual service; focused tests may import constructors.

### local-effect/prefer-effect-match

Rejects chained ternaries comparing the same written value with literals. Use Effect `Match`. Single branches and arbitrary boolean conditions are accepted.
