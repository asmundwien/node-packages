# Lint policy reference

Consumer contracts for `setup` and local diagnostics. [Install and configure](../README.md#setup); consult the [source configuration](../src/eslint) for selected upstream rules and rationale.

## File applicability and project selection

The shared ESM policy and syntax-only local rules apply to `js`, `jsx`, `mjs`, `cjs`, `ts`, `tsx`, `mts`, and `cts` files. All use ESM parsing, including CommonJS extensions. Node mode adds Node globals and rules to all those files. React mode adds browser globals and React rules only to TypeScript files. Generic mode adds no runtime-specific globals or rules. Effect rules apply to the same source extensions when `effect: true`.

Type-aware checks apply to `ts`, `tsx`, `mts`, and `cts`. This includes the local array-pipeline, reducer-copy, widening, object-parameter, unknown-contract, dictionary and canonical string-domain rules. Project Service uses each file's nearest `tsconfig.json` and supports project references. Every linted TypeScript file must belong to a discovered project; `tsconfigRootDir` does not replace per-file discovery. Type-aware rules require parser services and do not fall back to syntax-only analysis.

TypeScript import aliases resolve from `tsconfigRootDir/tsconfig.json`, not each file's nearest project. JavaScript uses the Node resolver. [Resolver configuration](../src/eslint/import-resolution.ts) defines runtime-specific package conditions, including `browser` for React TypeScript imports.

## Compiler checks

Run TypeScript in CI alongside ESLint, with `noCheck: false`, `allowUnreachableCode: false`, `strictNullChecks: true`, and `strictFunctionTypes: true`. The [shared compiler presets](../../tsconfig/README.md) supply these settings.

Project Service supplies type information, not a full compiler check. The [compiler delegations](../src/eslint/typescript/compiler-delegation-rules.ts) identify checks that require a separate `tsc` run.

Inline ESLint configuration is disabled. `--max-warnings=0` makes attempted inline configuration fail CI.

## TypeScript naming

Object-literal properties accept `camelCase` and `UPPER_CASE`, whether or not they belong to a canonical string domain. These formats also apply to quoted keys; quoting does not exempt a key from naming checks. The [shared naming options](../src/eslint/typescript/type-convention-option-rules.ts) define the baseline selectors for other identifiers.

## Separation layers and file-specific overrides

Keep `setup(options)` as the baseline. Fix code before relaxing policy. Put justified adjustments in the consuming project's `eslint.config.mjs`, following the [configuration policy](../../../docs/configuration-policy.md) for approval and rationale.

### Choose the scope by responsibility

A separation layer groups files with a shared responsibility and contract, selected by a stable directory or filename convention. Settings dictionaries, RuleTester suites and external-parser adapters can each justify a layer. New files intentionally inherit that responsibility's policy, even if only one member exists today.

An implementation exception permits a reviewed pattern in one file, such as synchronous sibling-file inspection or a higher complexity ceiling. A shared directory, rule failure or violation count does not establish a layer. Repeated exceptions need a shared responsibility, not just a reusable options object. If a shared allowance is hard to scope, separate responsibilities rather than weaken policy. Move code only when its responsibility belongs in the destination layer.

### Compose layers and file exceptions explicitly

- Order entries as `setup(options)`, named layers, then one implementation exception per adjusted file, sorted by path. Each exception uses one literal project-relative path in `files`.
- Select files by purpose. For example, `**/*.test.ts` selects all tests, while `src/lint/rules/*.test.ts` selects rule tests. All matching entries compose; later exact-file entries do not isolate files from layers. Use `ignores` to exclude nonmembers.
- Write only adjustments, with explicit rule keys. Reuse [public baseline options](./contributing.md#public-rule-options), which may be destructured. Keep project-specific changes inline in their owning rule entries; do not define reusable options objects or rule bundles in `eslint.config.*`.
- Prefer supported options over disabling rules. ESLint replaces supplied options rather than merging nested objects or selector lists. Preserve unaffected baseline settings and replace an existing naming selector when changing its formats; equal-priority selectors do not override each other.
- Keep project-wide compatibility allowances in the consuming configuration and preserve them in later entries replacing the same rule's options. To exempt quote-required object keys, append `{ format: [], modifiers: ["requiresQuotes"], selector: "objectLiteralProperty" }` to the baseline naming options. Ordinary quoted identifiers remain checked.

### Explain each separation layer

Put one single-line comment immediately before each layer object:

```text
// [layer] <intent>; covers <responsibility>; excludes <nonmembers>.
```

Keep these boundaries consistent with `files` and `ignores`. Each adjusted rule needs its own [rationale comment](../../../docs/configuration-policy.md#decision-rationale), including the accepted pattern and remaining checks for an exception.

This example extends baseline naming for native visitor methods and limits synchronous filesystem access to one implementation:

```js
import { defineConfig } from "eslint/config";

import { ruleOptions, setup } from "@asmundwien/lint/eslint";

export default defineConfig(
  setup({ runtime: "node", tsconfigRootDir: import.meta.dirname }),
  // [layer] Implement syntax-based diagnostics; covers native visitor implementations; excludes tests and policy settings.
  {
    files: ["src/lint/rules/*.ts"],
    ignores: ["**/*.test.ts"],
    name: "project/native-visitors",
    rules: {
      // [standardization] Off (compatibility): ESLint visitor methods use PascalCase AST kinds and quote-required selectors; bindings and ordinary properties retain baseline naming checks.
      "@typescript-eslint/naming-convention": [
        "error",
        ...ruleOptions.typescript["@typescript-eslint/naming-convention"],
        { format: ["camelCase", "PascalCase"], selector: "objectLiteralMethod" },
        { format: [], modifiers: ["requiresQuotes"], selector: "objectLiteralMethod" },
      ],
    },
  },
  {
    files: ["src/lint/rules/require-config-file.ts"],
    name: "project/require-config-file",
    rules: {
      // [correctness] Off (compatibility): ESLint requires synchronous sibling-file metadata during listener creation; other I/O checks remain enabled.
      "n/no-sync": "off",
    },
  },
);
```

When regrouping overrides, compare `pnpm exec eslint --print-config path/to/file.ts` for representative members and excluded files. Check the intended allowance and remaining restrictions, then run the linter and compiler checks.

## Automatic blank-line grouping

The [Stylistic spacing rules](../src/eslint/base/spacing-option-rules.ts) separate module-level statements, declarations, multiline bindings and control-flow groups. Adjacent imports, single-line bindings across declaration kinds and export visibility, and overloads with their implementation may stay grouped.

Standalone comments need separation from preceding code, except at the start of blocks, classes, objects, arrays, interfaces, type literals, enums and modules. Trailing comments do not start a group. Contiguous comments form one group, so a standalone comment following a trailing comment may remain attached without a blank line. Statement-grouping rules still apply.

At most one blank line is allowed between groups, with none at file boundaries. These rules fix whitespace only; their options are exported under `ruleOptions.base`.

## Native syntax restrictions

The base policy configures `no-restricted-syntax` with explicit selectors for these restrictions.

### Conditional empty-object spreads

Rejects conditional spreads with an empty-object branch. Add optional properties explicitly or select complete objects. Preserve omission semantics; `value: undefined` is not an omitted property.

### Shape in symbol names

Rejects the case-insensitive substring `shape` in symbol names. Noncomputed member access such as `schema.shape` is accepted. Name symbols for their domain role.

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

Rejects adjacent eager `.filter(...).map(...)` and `.map(...).filter(...)` calls on arrays and tuples, including statically constant computed method names. Unresolved generic receivers and mixed array/iterator unions are not checked. Use lazy iterator helpers, one `flatMap`, or a reducer with a fresh owned accumulator. Preserve callback ordering, indexes, and filtering semantics.

### local/no-chained-type-assertions

Rejects assertion chains containing a non-const assertion. Const-only chains are accepted. Preserve the existing contract or validate input rather than asserting through an intermediate type.

### local/no-known-value-widening

Rejects explicit `any`, `unknown`, `object`, or open-dictionary targets when the compiler knows a concrete source contract and the target discards information. Checks annotations, assignments, explicit returns and assertions. Equivalent structural annotations and finite-key records are accepted. Empty objects may initialize dictionary accumulators. Calls to type predicates do not erase the caller's type and are outside this rule.

### local/no-module-mocking

Rejects Vitest and Jest module replacement through `mock`, `doMock`, or `unstable_mockModule`. Pass implementations or doubles through explicit dependencies. Method spies through `vi.spyOn` are accepted.

### local/no-object-parameters

Rejects explicit inputs whose resolved type is the broad intrinsic `object` type or a union containing it. Structured contracts and generic parameters constrained by `object` are accepted.

### local/no-reduce-accumulator-copy

Rejects copying growing accumulators in inline array or tuple `reduce` and `reduceRight` callbacks with spreads, built-in `Object.assign` into an object literal, built-in `Array.from`, or `concat`, `slice`, `toSpliced`, `toSorted`, `toReversed` and `with`. Statically constant computed method names are checked. The rule does not follow accumulator use into nested functions. Copying individual items is allowed. Mutate and return a fresh, locally owned accumulator, or use an iterator pipeline or `flatMap`. Never mutate caller-owned inputs.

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

### Native tag-branching restrictions

The Effect policy configures `no-restricted-syntax` to reject string comparisons and switches on `_tag`. Use `Match.tag`, `Match.tags`, `Match.tagsExhaustive`, or a tagged enum's `$match`; use `Predicate.isTagged` for reusable predicates. In broad Effect catch callbacks, use `Effect.catchTag` or `Effect.catchTags` for tagged errors, and `Effect.catchReason` or `Effect.catchReasons` for tagged reasons.

### local-effect/no-manual-tagged-construction

Rejects object literals with a string-literal `_tag`, including statically constant computed keys. Use the owning Schema `.make`, tagged class or error constructor, or `Data.taggedEnum` variant constructor. Pattern objects passed directly to imported Effect `Match.when` or `Match.not` are exempt.

### Native service-constructor import restrictions

Rejects relative named imports matching `make` followed by an uppercase letter, even when renamed. Only `*.test.*` and `*.spec.*` filenames are exempt, not entire test directories. Runtime consumers import the owning Layer and yield the contextual service; focused tests may import constructors.

### local-effect/prefer-effect-match

Rejects chained ternaries comparing the same written value with literals. Use Effect `Match`. Single branches and arbitrary boolean conditions are accepted.

## Local analysis limits

Type-aware local rules use Project Service to resolve bindings, imported definitions and generic types. Unresolved compiler errors are not evidence of intentional `any` or `unknown` contracts; run the compiler checks as well. Syntax-only rules inspect local syntax and bindings. Inference, safety comments, and passing lint do not prove validation or ownership.
