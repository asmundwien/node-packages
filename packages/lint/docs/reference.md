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

## Architecture and policy authority

Export `setup(options)` directly for a governed package. Its ordinary options select runtime, compiler root, optional Effect rules, and a required architecture declaration path. `setupCode` applies only code policy to packages not enrolled in architecture governance. The lint package's [tooling instruction](../tooling.ts) is shared by its ESLint entrypoint and architecture commands.

The declaration describes named layers, source groups, file-only modules, literal named interfaces, module dependencies, and exact external or core targets. Module references are relative to the protected source root. Layer permissions and protected role permissions intersect with module ownership permissions. An allowed owner edge cannot authorize another module's private file or a forbidden layer or role edge. Tests retain these restrictions. External and core targets require an exact source and internal path; `internalPath: null` means the root, not all subpaths.

Read [the authoritative schema](../src/architecture/declaration/schema.ts) for declaration fields and [filesystem policy](../src/architecture/filesystem/index.ts) for effective filename and growth limits. Loading validates against the library's schema, regardless of the document's editor `$schema` hint. Unknown properties and unknown module, layer, or interface references fail. A rationale records responsibility; its presence does not prove cohesion.

`lint:check` runs code rules, declaration diagnostics, and independent Boundaries ownership, layer, and role rules. `architecture:check` runs fresh complete project-structure, ls-lint, and dependency-cruiser checks over the protected source root. Run both. Editor and changed-file lint are not authoritative filesystem checks. The structural parser runs separately and does not replace TypeScript parsing.

```sh
pnpm --filter @asmundwien/lint architecture:check
pnpm --filter @asmundwien/lint architecture:explain -- src/eslint/configuration/setup.ts
```

Explain reports declared ownership, responsibility, interfaces, permitted dependencies, effective limits, and applicable protected adjustments and exceptions. It can explain a not-yet-created file inside a declared module. A path outside declared ownership reports `ownership: "undeclared"` and no owner.

Use declaration-level `import type` and `export type` for type-only permission. Native classification does not split mixed declarations into separate specifier edges. Computed import and require targets are prohibited because static engines cannot resolve them. Graph checks include pre-compilation type dependencies and reject cycles and unresolved or undeclared package dependencies. Alternate ESLint configuration loading must preserve root alignment with `tsconfigRootDir`.

Native checks do not report every unused declared permission. Review dependency rationale and remove grants when their callers disappear.

### Protected policy

The separate `@asmundwien/lint/eslint/policy` interface exports `setupWithPolicy`, canonical `ruleOptions`, and decision types. The lint package's [protected policy](../policy.ts) retains reviewed adjustments, lint-only fixture exclusions, and exact-file exceptions. `setupWithPolicy` applies protected adjustments before independent architecture enforcement, then formatting compatibility. This separation identifies authority; it is not a technical human-approval gate.

Each rule decision has nonempty `purposes` and an `explanation`. `enforce` requires error severity; `relax` requires native configuration and a relaxation reason. Internal `omit` decisions emit no rule setting. Protected adjustments select supported rule IDs derived from the canonical option maps and cannot omit rules. ESLint validates native option schemas. Metadata does not prove approval or truthful rationale.

Shared protected adjustments use literal files, positive file patterns, or declared layer references. Their optional ignores affect only that adjustment. Exact-file exceptions use literal project-relative paths; new files do not inherit them. Lint-only fixture exclusions do not remove fixtures from structural or graph checks. Follow the [configuration policy](../../../docs/configuration-policy.md) for approval and rationale.

When changing governed code or responding to an architectural failure, use the local [working-with-declared-architecture skill](../../../skills/working-with-declared-architecture/SKILL.md). The [configuration policy](../../../docs/configuration-policy.md#architecture-changes) defines authority for this repository.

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
