# Lint policy reference

This reference is for consumers configuring `setup` and resolving lint diagnostics. It defines file applicability, compiler requirements, approved overrides, and local-rule contracts. Use the [README setup guide](../README.md#setup) to install and run the policy. Rule rationale, attribution, and detection algorithms remain in the [source configuration](../src/eslint) and rule implementations.

## File applicability and project selection

The shared ESM policy and general local rules apply to `js`, `jsx`, `mjs`, `cjs`, `ts`, `tsx`, `mts`, and `cts` files. All use ESM parsing, including CommonJS extensions. Node mode adds Node globals and rules to all those files. React mode adds browser globals and React rules only to TypeScript files. Generic mode adds no runtime-specific globals or rules. Effect rules apply to the same source extensions when `effect: true`.

Type-aware checks apply to `ts`, `tsx`, `mts`, and `cts`. Project Service selects each file's nearest `tsconfig.json` and supports project references. Every linted TypeScript file must belong to a discovered compiler project. Files outside those projects are not allowed by default. `tsconfigRootDir` sets the parser project root, but does not replace per-file project discovery.

Import resolution is separate. The TypeScript resolver starts from `tsconfigRootDir/tsconfig.json` for aliases, rather than selecting the parser's nearest project for each file. JavaScript uses the Node resolver. Node mode uses Node ESM package conditions and entry fields. React mode adds the `browser` condition for TypeScript imports. Generic mode uses runtime-neutral ESM conditions. The exact condition and field priorities remain in the [resolver configuration](../src/eslint/import-resolution.ts).

## Compiler checks

Use the [shared compiler presets](../../tsconfig/README.md) and run compiler checks in CI alongside ESLint. Project Service supplies type information, not compiler diagnostics. Consumers must keep `noCheck: false`, `allowUnreachableCode: false`, `strictNullChecks: true`, and `strictFunctionTypes: true`. Library declarations and dependency declarations must accurately describe the runtime and exports.

The [compiler delegations](../src/eslint/typescript/compiler-delegations.ts) rely on TypeScript to reject invalid names and exports, binding assignments, duplicate declarations, invalid uses of standard APIs, and unreachable statements. A successful ESLint run is not evidence that these compiler checks passed.

Inline ESLint configuration is disabled. Use the [`lint:check` script](../README.md#setup) in CI; its `--max-warnings=0` option makes attempted inline configuration fail validation.

A safety comment documents an assertion's checked invariant; it does not establish validation or prove type safety. The [assertion rule](#localrequire-safety-comment-for-type-assertion) does not waive [assertion-chain](#localno-chained-type-assertions) or [erased-evidence](#localno-widen-then-assert) diagnostics. The readonly-parameter check skips inferred types, but inference does not establish ownership. Mutate only fresh, locally owned reducer accumulators, not caller-owned inputs.

## File-specific overrides

Keep `setup(options)` as the baseline. Give each file that needs an adjustment at most one override block after it. Files without adjustments inherit the baseline without an override.

- Use one literal, project-relative file path in each block's `files` array. Sort blocks by path. Do not use globs or overlapping file lists for exceptions.
- Put the file's complete set of rule adjustments in that block. Record adjustments only, not unchanged baseline rules.
- Keep every adjusted rule key explicit. Named constants may hold complex option values with shared meaning. Do not hide adjusted checks in rule bundles or object spreads.
- Obtain human approval and document each adjusted rule's rationale under the [configuration policy](../../../docs/configuration-policy.md).

An approved identifier-length exception for Cartesian coordinates belongs only to its geometry module:

```js
import { defineConfig } from "eslint/config";

import { setup } from "@asmundwien/lint/eslint";

export default defineConfig(
	setup({
		runtime: "node",
		tsconfigRootDir: import.meta.dirname,
	}),
	{
		files: ["src/geometry/point.ts"],
		rules: {
			// [standardization] Off (scope): Cartesian coordinates use x and y for axis names in this module; other identifiers retain the two-character minimum.
			"id-length": ["error", { exceptions: ["x", "y"], min: 2 }],
		},
	},
);
```

When regrouping existing overrides, compare ESLint's resolved configuration for every affected file before and after the change. Run `pnpm exec eslint --print-config path/to/file.ts` from the consumer project.

## Vitest policy

Vitest rules apply to `*.test.*`, `*.spec.*`, and source files under `test`, `tests`, or `__tests__` directories, using the source extensions listed above. Applicability is broader than the required naming convention. Recognized `.spec` case files must be renamed to `.test`; matching a test directory does not make `.spec` the accepted suffix.

Runner configuration files matching `{vitest,vite,jest,playwright,cypress,karma,ava}.config.*`, `vitest.workspace.*`, or `.mocharc.*` are excluded from Vitest layers even in test directories. They still receive applicable shared checks. Snapshot size checks also cover `**/__snapshots__/*.snap`.

### Registration and runner APIs

Import runner APIs explicitly, for example `import { describe, expect, test, vi } from "vitest"`. Fixture imports are allowed. Unimported APIs, including access through `globalThis` or `global`, are rejected. Use `test`, not `it`, including inside `describe`; use `vi`, not `vitest`; use `.each`, not `.for`, for case and suite tables.

Keep one top-level `describe` per file and at most three describe levels. Typed tests use the tested function or class symbol as the suite title. Case titles start with lowercase prose; describe titles may retain symbol capitalization. Titles must be nonempty, distinct among siblings, and free of stray whitespace and repeated test-function prefixes.

Register cases and suites unconditionally. Conditional registration, `.skipIf`, `.runIf`, focused cases, skipped or callback-free cases, commented-out tests, and TODO cases are errors. Use parameterized cases or scoped Vitest projects for environment-specific verification. Test bodies and assertions must not depend on conditional execution. Assertion-count guards do not waive this restriction.

Use one hook of each kind per suite, before cases, in `beforeAll`, `beforeEach`, `afterEach`, `afterAll` order. Put lifecycle setup in hooks and hoisted APIs at the top. Separate suites, hooks, and cases with blank lines; keep assertion groups together and separate them from setup and actions. Describe callbacks register cases synchronously. Do not return assertion expressions or add return statements to test bodies.

### Assertions, snapshots, and doubles

Each case needs a recognized assertion API: `expect`, `assert`, `expectTypeOf`, `assertType`, or a dotted `.expect` such as the test context's `expect`. Assertions in callbacks or loops require assertion-count guards; straight-line cases do not require counts by default. Await async assertions, assertion-bearing promise chains, `expect.poll`, and element assertions. `expect` accepts one or two arguments. Use `.resolves` instead of awaiting inside `expect`, without redundant async expectation wrappers.

Use canonical matchers, strict equality and exact boolean expectations, and dedicated comparison, containment, length, primitive, absent-value, and type matchers. Positive throw assertions identify the expected error. Positive call checks name the expected arguments; use call-count matchers and `.toHaveBeenCalledExactlyOnceWith(...)` for combined once-and-arguments checks.

External snapshot assertions always need a hint. External snapshots have a 50-line ceiling; inline snapshots have a 20-line ceiling. Do not interpolate snapshot expectations. Concurrent snapshot tests use their own test-context `expect`. Inline ESLint configuration is disabled in snapshot files too.

Pass doubles through explicit dependencies. [Module mocking](#localno-module-mocking) is forbidden, and `vi.importMock` is also forbidden in test files. Use `vi.spyOn` for method spies, `.mockReturnValue` for constant returns, and `.mockResolvedValue` or `.mockRejectedValue` for promise doubles.

Typed tests require an explicit dependency signature on `vi.fn`, for example `vi.fn<Dependency>()` or `vi.fn<typeof save>()`. Use `vi.mocked` for typed doubles, not assertions to Vitest `Mock` types. Import-loading functions are outside the mock-signature requirement; this does not permit the separately forbidden `vi.importMock`. `vitest/unbound-method` replaces `@typescript-eslint/unbound-method` in typed tests, permits supported non-throw matcher inspection and `vi.mocked`, and still checks static methods. Numeric fixture values are exempt from the core and TypeScript magic-number rules.

The [Vitest configuration](../src/eslint/vitest/index.ts) selects the upstream diagnostic IDs and options.

## Local-rule index

All 18 general rules are enabled as errors. The five Effect rules are errors only with `effect: true`. The headings below use the diagnostic rule IDs; each entry also names its message IDs. Unless an entry says otherwise, it has no options or automatic fix. Accepted forms describe that rule only, not exemptions from other policy checks.

| General diagnostic ID | Contract |
| --- | --- |
| [`local/no-array-filter-map`](#localno-array-filter-map) | Adjacent eager array transformations. |
| [`local/no-chained-type-assertions`](#localno-chained-type-assertions) | Assertion chains. |
| [`local/no-conditional-empty-object-spread`](#localno-conditional-empty-object-spread) | Conditional field omission. |
| [`local/no-known-value-widening`](#localno-known-value-widening) | Known value evidence. |
| [`local/no-module-mocking`](#localno-module-mocking) | Module replacement. |
| [`local/no-object-parameters`](#localno-object-parameters) | Broad object inputs. |
| [`local/no-reduce-accumulator-copy`](#localno-reduce-accumulator-copy) | Growing reducer copies. |
| [`local/no-reflect-apply`](#localno-reflect-apply) | Reflective calls. |
| [`local/no-reflect-get`](#localno-reflect-get) | Reflective property reads. |
| [`local/no-runtime-typeof`](#localno-runtime-typeof) | Runtime type probes. |
| [`local/no-shape-in-symbol-names`](#localno-shape-in-symbol-names) | Symbol names. |
| [`local/no-unknown-parameters`](#localno-unknown-parameters) | Unparsed inputs. |
| [`local/no-unknown-returns`](#localno-unknown-returns) | Unparsed returns. |
| [`local/no-unknown-type-aliases`](#localno-unknown-type-aliases) | Unknown aliases. |
| [`local/no-unsafe-dictionary-type`](#localno-unsafe-dictionary-type) | Dictionary value contracts. |
| [`local/no-widen-then-assert`](#localno-widen-then-assert) | Erased and reasserted evidence. |
| [`local/require-readable-spacing`](#localrequire-readable-spacing) | Statement groups. |
| [`local/require-safety-comment-for-type-assertion`](#localrequire-safety-comment-for-type-assertion) | Assertion justifications. |

| Effect diagnostic ID | Contract |
| --- | --- |
| [`local-effect/no-manual-effect-error-tag`](#local-effectno-manual-effect-error-tag) | Selective error handlers. |
| [`local-effect/no-manual-tag-comparison`](#local-effectno-manual-tag-comparison) | Tagged matching. |
| [`local-effect/no-manual-tagged-construction`](#local-effectno-manual-tagged-construction) | Tagged constructors. |
| [`local-effect/no-service-constructor-imports`](#local-effectno-service-constructor-imports) | Runtime service access. |
| [`local-effect/prefer-effect-match`](#local-effectprefer-effect-match) | Repeated literal branching. |

## General local rules

### local/no-array-filter-map

Message ID `arrayFilterMap`. Rejects adjacent `.filter(...).map(...)` and `.map(...).filter(...)` calls on known arrays, including supported local aliases, annotated array inputs, optional calls, and literal computed method names. Lazy iterator pipelines and custom or unresolved receivers are not rejected. Repeated map-only or filter-only passes and separate calls are outside this rule.

Use `.values().filter(...).map(...).toArray()` where iterator helpers are supported, or a single `flatMap` or reducer with a fresh owned accumulator. Preserve callback ordering, indexes, and filtering semantics when changing the pipeline. There is no automatic fix.

### local/no-chained-type-assertions

Message ID `chained`. Rejects chains of two or more assertions containing any non-const assertion, including mixed const chains and chains through parentheses, `satisfies`, or non-null assertions. A chain containing only const assertions is accepted. One assertion is outside this rule but still needs the required safety justification. Validate input or preserve its existing contract instead of asserting through an intermediate type.

### local/no-conditional-empty-object-spread

Message ID `avoid`. Rejects object spreads of a conditional expression with an empty object branch, such as `{ ...(present ? { value } : {}) }`, in either branch order. Ordinary object spreads and a conditional that selects complete objects are accepted. Build the object in separate statements and add a property only when present. Preserve omission semantics; replacing an omitted property with `value: undefined` is not equivalent.

### local/no-known-value-widening

Message ID `widening`. Rejects recognized known values flowing into explicit `unknown`, `object`, anonymous object, or open dictionary targets through declarations, assignments, class properties, assertions, and return annotations. Nonempty literal property contracts are anonymous targets even if their fields match the value. Supported local aliases and built-in wrappers retain these restrictions. Named object contracts and finite-key `Record` contracts are accepted; anonymous mapped targets are restricted, while named finite-key mapped contracts are accepted.

Also rejects recognized known arguments passed to local type predicates whose subject parameter explicitly includes `unknown`. Actual unknown or broad boundary inputs are outside that known-value restriction. Keep inference, use `satisfies`, or use a named owner contract. An empty object is permitted as an open-dictionary accumulator initializer, but not as a value widened to `unknown` or `object`.

### local/no-module-mocking

Message ID `moduleMock`. Rejects `mock`, `doMock`, and `unstable_mockModule` calls on the Vitest `vi` or `vitest` and Jest `jest` APIs, including globals, supported named import aliases, and literal computed method access. Locally bound unrelated receivers are not treated as runner APIs. Pass a faithful implementation or double through an explicit dependency interface or service layer. `vi.spyOn` is outside this rule; test files also reject `vi.importMock` through the Vitest policy.

### local/no-object-parameters

Message ID `objectParameter`. Rejects explicit `object` parameter contracts, including unions and supported local aliases. This covers implementations and function, method, call, and constructor signatures, including defaulted and destructured parameters. Named owner contracts are accepted. A generic parameter, including one constrained by `object`, is outside this restriction. Parse external inputs at their boundary before calling domain functions.

### local/no-reduce-accumulator-copy

Message ID `accumulatorCopy`. Rejects copying a `reduce` or `reduceRight` accumulator with array or object spread, `Object.assign` into a new object, or `Array.from`. For known array accumulators it also rejects `concat`, `slice`, `toSpliced`, `toSorted`, `toReversed`, and `with`. Supported stable aliases of the accumulator remain subject to the rule.

Copying individual items is allowed. Copies in nested functions, unrelated callbacks, or on unrelated locally bound `Object` or `Array` receivers are outside the rule. Array-specific checks do not treat string or unresolved custom accumulators as arrays. Mutate a fresh, locally owned accumulator and return it, or use an iterator pipeline or `flatMap`. Acceptance does not prove that the accumulator is owned.

### local/no-reflect-apply

Message ID `reflectApply`. Rejects calls to the global `Reflect.apply`, including `Reflect["apply"]`. An unrelated locally bound `Reflect` receiver is exempt. Use a typed direct call, or typed function `.apply` when the receiver and argument contract require it. Other Reflect methods are outside this rule.

### local/no-reflect-get

Message ID `reflectGet`. Rejects calls to the global `Reflect.get`, including `Reflect["get"]`. An unrelated locally bound `Reflect` receiver is exempt. Use typed `owner.property` or `owner[key]` access, or parse an external value before accessing it. Other Reflect methods are outside this rule.

### local/no-runtime-typeof

Message ID `runtimeTypeof`. Rejects runtime `typeof` except equality or inequality comparisons with the literal string `"undefined"`, on either side of `==`, `!=`, `===`, or `!==`. Comparing to the value `undefined` is not this exemption. Type-level `typeof` is outside the rule.

The option `{ allowInTypeGuards: true }` permits runtime `typeof` in a function with an explicit type-predicate return annotation, including an assertion predicate. The default is `false`. The option does not exempt ordinary parsing functions or nested functions without their own predicate annotation. Prefer boundary parsers and domain values; changing this option requires an approved file-specific override.

### local/no-shape-in-symbol-names

Message ID `forbiddenSymbolName`. Rejects the case-insensitive substring `shape` in JavaScript, TypeScript, JSX, and private symbol names, including declared property identifiers and computed access through such identifiers. Noncomputed member property access such as `schema.shape` is exempt. Choose names for the symbol's domain role.

### local/no-unknown-parameters

Message ID `unknownParameter`. Rejects explicit `unknown` parameter annotations and unions containing `unknown`, across implementations and function, method, call, and constructor signatures. Defaulted and destructured parameters remain covered. Only a parameter named `cause` or the subject parameter of an explicit type predicate is exempt, including `asserts value is Type`. Other unknown parameters in the same predicate are still errors. This rule does not resolve aliases or inspect inferred parameter types. Accept named domain inputs and parse boundary values before calling the function.

### local/no-unknown-returns

Message ID `unknownReturn`. Rejects explicit `unknown` returns, unions containing it, supported local aliases, and global `Promise` or `PromiseLike` wrappers around those types. Implementations and declared function, method, call, and constructor signatures are covered. Inferred returns and structured contracts with an unknown field, such as `{ cause: unknown }`, are outside the rule. Imported definitions and unrelated locally defined Promise types are not assumed to be global promises. Return a parsed, named domain value.

### local/no-unknown-type-aliases

Message ID `unknownAlias`. Rejects aliases that resolve to `unknown` or a union containing it, including supported local alias chains and generic substitutions or defaults. A structured contract containing an unknown field is accepted by this rule, as are aliases of specific types. Name a meaningful value contract rather than renaming `unknown`.

### local/no-unsafe-dictionary-type

Message ID `unsafeDictionary`. Rejects `Record`, index-signature, and mapped dictionary contracts whose direct values are `unknown`, `any`, `object`, `{}`, or effectively empty local interfaces or object types. Optional never-valued marker fields do not make an empty contract specific. Unions containing unsafe values, supported local aliases, and built-in wrappers such as `Readonly`, `Partial`, `Required`, `NonNullable`, `Pick`, and `Omit` retain the restriction. Intersections containing `any` are unsafe; an intersection with a concrete owner contract can make `unknown` or `object` specific.

Generic constraints such as `T extends Record<string, unknown>` are exempt. Generic dictionary definitions with an unresolved value parameter are accepted, but unsafe concrete uses are checked. Plain uses of an already diagnosed nongeneric alias do not repeat its diagnostic. `Map`, `ReadonlyMap`, and `WeakMap`, imported definitions, and unrelated locally defined built-in names are outside the dictionary restriction. Concrete owner or schema-derived values, including structured values with unknown fields, are accepted. Parse external payloads before insertion.

### local/no-widen-then-assert

Message ID `widenThenAssert`. Rejects recognized local const flows that widen a known value to `unknown`, `any`, `object`, or a broad-key dictionary of `unknown` or `any`, then assert the widened binding to a recognized narrower contract. This includes supported `Readonly<Record<...>>` and index-signature forms.

Mutable or reassigned bindings, flows across function boundaries, assertions before the widening declaration, genuinely broad input, and targets not recognized as narrower are outside this rule. These limits are not safety guarantees. Keep the precise contract through use; parse boundary input once. A safety comment cannot waive the diagnostic.

### local/require-readable-spacing

Message ID `expectedBlankLine`. Requires blank lines between imports and following statements, around top-level statements and declarations, around functions, classes, interfaces, type aliases, and multiline bindings, before returns and control-flow statements, and after block-like statements.

Adjacent imports, consecutive undocumented single-line bindings, and overload signatures with their implementation may stay grouped. A binding with its own leading comment starts a new group; a trailing comment on the preceding binding does not. Existing extra blank lines are allowed. `--fix` adds required whitespace only. This public rule has no spacing options.

### local/require-safety-comment-for-type-assertion

Message ID `missingSafetyComment`. Every non-const `as` or angle-bracket assertion needs a nearby comment before the assertion or its containing statement. The default marker is `SAFETY`, followed by a colon and a non-whitespace justification. Standalone leading line or block comments and inline comments before the assertion are accepted. A comment after the assertion, or a trailing comment belonging to the previous statement, does not justify it. Const assertions are exempt.

The option `{ markers: ["INVARIANT", "SAFETY"] }` replaces the accepted markers. Supply a nonempty array of unique, nonempty strings; markers are trimmed, case-sensitive, and require the same colon and justification. State the checked invariant immediately before use. The rule checks comment presence, not truth, and supplies no automatic fix.

## Opt-in Effect rules

### local-effect/no-manual-effect-error-tag

Message IDs `tag` and `reason`. Rejects string equality or inequality comparisons and switches on `_tag` directly in callbacks passed to `Effect.catch`, `Effect.catchAll`, or `Effect.catchIf`. Literal computed `_tag` and `reason` property access are covered. Use `Effect.catchTag` or `Effect.catchTags` for tagged errors, and `Effect.catchReason` or `Effect.catchReasons` for tagged reasons.

Nested callbacks and selective handler callbacks are outside this broad-handler rule, but their manual comparisons can still fail `local-effect/no-manual-tag-comparison`. Recognition requires the written `Effect.catch`, `Effect.catchAll`, or `Effect.catchIf` form; renamed or computed APIs are not a broader enforcement guarantee.

### local-effect/no-manual-tag-comparison

Message IDs `manualComparison` and `manualSwitch`. Rejects equality or inequality comparisons between `_tag` and a string literal, in either operand order, and switches on `_tag`. Literal computed access is covered. Comparisons in the recognized broad Effect handlers belong to the preceding rule instead. Other discriminant names are outside this rule.

Use `Match.tag`, `Match.tags`, `Match.tagsExhaustive`, or a tagged enum's `$match` for branching. Use `Predicate.isTagged` for a reusable predicate.

### local-effect/no-manual-tagged-construction

Message ID `manualConstruction`. Rejects object literals containing a string-literal `_tag`, including quoted and literal computed property names. Use the owning Schema tagged `.make`, tagged class or error constructor, or `Data.taggedEnum` variant constructor.

Pattern objects passed directly to `Match.when` or `Match.not` are exempt only when `Match` is a supported value import from `effect`, including a named alias, or a namespace import from `effect/Match`. Unimported, type-only, unrelated, or shadowed receivers do not receive that exemption. Dynamic tag values are outside this rule.

### local-effect/no-service-constructor-imports

Message ID `serviceConstructorImport`. Rejects named imports whose imported name matches `make` followed by an uppercase letter from `./` or `../` paths outside files named `*.test.*` or `*.spec.*` with supported source extensions. Renaming the imported binding does not exempt it. A file in a `tests` directory has no exemption unless its name also matches. The `.spec` exemption does not waive Vitest's `.test` naming policy.

Package imports, default or namespace imports, and names such as `makeissueService` are outside this restriction. Import the owning Layer, yield the contextual service, and let its requirements propagate to the composition root. Focused test files may import the constructor directly.

### local-effect/prefer-effect-match

Message ID `preferMatch`. Rejects chains of at least two conditional branches comparing the same written value with literals using equality or inequality. Literal operands may be on either side and include template literals without interpolation. Nested chains remain covered. A single literal branch, branches over different values, or arbitrary boolean conditions are outside this rule. Use Effect `Match` for repeated literal branching.

## Local analysis limits

Local rules follow syntax and lexical bindings within each file, not runtime behavior or imported type definitions. They resolve supported local aliases but do not prove boundary validation or ownership. A diagnostic-free imported, inferred, mutable, or unsupported form is not proof of safety. Keep type-aware ESLint and compiler checks enabled. Behavioral cases live beside the [general rules](../src/eslint/local/rules/test) and [Effect rules](../src/eslint/local/effect/rules/test); contributor maintenance belongs in [contributing](./contributing.md).
