# Lint policy reference

Consumer contracts for `setup` and local diagnostics. [Install and configure](../README.md#setup); consult the [source configuration](../src/eslint) for selected upstream rules and rationale.

## File applicability and project selection

The shared ESM policy and syntax-only local rules apply to `js`, `jsx`, `mjs`, `cjs`, `ts`, `tsx`, `mts`, and `cts` files. All use ESM parsing, including CommonJS extensions. Node mode adds Node globals and rules to all those files. React mode adds browser globals and React rules only to TypeScript files. Generic mode adds no runtime-specific globals or rules. Effect rules apply to the same source extensions when `effect: true`.

Type-aware checks apply to `ts`, `tsx`, `mts`, and `cts`. This includes the local array-pipeline, reducer-copy, widening, object-parameter, unknown-contract, dictionary and canonical string-domain rules. Project Service uses each file's nearest `tsconfig.json` and supports project references. Every linted TypeScript file must belong to a discovered project; `tsconfigRootDir` does not replace per-file discovery. Type-aware rules require parser services and do not fall back to syntax-only analysis.

TypeScript import aliases resolve from `tsconfigRootDir/tsconfig.json`, not each file's nearest project. JavaScript uses the Node resolver. [Resolver configuration](../src/eslint/import-resolution.ts) defines runtime-specific package conditions, including `browser` for React TypeScript imports.

## Compiler checks

Run TypeScript in CI alongside ESLint, with `noCheck: false`, `allowUnreachableCode: false`, `strictNullChecks: true`, and `strictFunctionTypes: true`. The [shared compiler presets](../../tsconfig/README.md) supply these settings.

Project Service gives ESLint rules access to TypeScript's type information. It does not make an ESLint run perform a full TypeScript compiler check. For example, this package delegates errors for assignments to `const` bindings to `tsc` instead of an ESLint rule. The [compiler delegations](../src/eslint/typescript/compiler-delegation-rules.ts) identify checks that depend on the separate compiler run.

Inline ESLint configuration is disabled. `--max-warnings=0` makes attempted inline configuration fail CI.

## TypeScript naming

Object-literal properties accept `camelCase` and `UPPER_CASE`, whether or not they belong to a canonical string domain. These formats also apply to quoted keys; quoting does not exempt a key from naming checks. The [shared naming options](../src/eslint/typescript/type-convention-option-rules.ts) define the baseline selectors for other identifiers.

## Separation layers and file-specific overrides

Keep `setup(options)` as the baseline. Fix code that violates the intended contract before relaxing a rule. Define project-specific adjustments in the consuming project's `eslint.config.mjs`, with a concrete reason, accepted pattern and scope for each adjustment.

### Choose the scope by responsibility

A separation layer groups files with a shared purpose and contract, selected by a stable directory or filename convention. Define that responsibility and convention, then structure files to match. New files intentionally inherit the layer's policy because of their purpose. An explicit file exception instead permits a reviewed pattern in one implementation; new files do not inherit it.

Use the questions below when deciding whether to keep an exception local or standardize a separation layer. The number of violations does not decide the scope. When shared adjustments are difficult to scope, treat that as an architectural problem. Separate the responsibilities and define their layers rather than hiding the problem by loosening the linter.

| Thought or question | Decision | Reason and action |
| --- | --- | --- |
| "Would every future file with this responsibility need the same allowance?" | Separation layer | Define the responsibility and a stable file pattern. Give new members the same policy intentionally. |
| "These declarative settings use lower-kebab-case or plugin/rule-id keys required by a tool." | Separation layer | Standardize a settings-file convention such as `src/lint/settings/*-rules.ts`. Allow the external dictionary-key convention while retaining other naming checks. |
| "These RuleTester suites must register cases during collection." | Separation layer | Select rule tests with a pattern such as `src/lint/rules/*.test.ts`. Allow the registration call while retaining hooks for unrelated setup. |
| "These adapters must accept mutable types owned by an external parser." | Separation layer | Keep adapters identifiable and use provenance-qualified type allowances. Retain checks on project-owned inputs and caller-owned mutation. |
| "Does this allowance depend on the exact algorithm we reviewed?" | Explicit file exception | Name the implementation file and explain its accepted pattern. Another algorithm needs its own review. |
| "Only this synchronous ESLint rule must inspect sibling source paths." | Explicit file exception | Scope synchronous filesystem access to that file rather than all rule implementations or tests. |
| "This classifier needs a larger complexity budget after design review." | Explicit file exception | Keep a finite reviewed ceiling on that implementation. A shared folder does not justify a shared complexity increase. |
| "We have copied the same override into several files." | Investigate the architecture | Determine whether the repetition reflects a stable role or repeated implementation problems. A shared role can justify a layer; unrelated reasons remain separate. |
| "There is only one file with this responsibility today." | Decide by the contract | A known recurring responsibility can justify a layer before a second file exists. A unique implementation detail remains a file exception. |
| "These files happen to share a directory or fail the same rule." | Investigate the architecture | Neither proves a shared responsibility. Consider rewriting code, moving misplaced files or keeping justified individual exceptions. Define a layer only when the files genuinely share a role. |
| "Could we rename or move this file so the error disappears?" | Check the structure first | Move code only when its responsibility belongs in the destination layer. A permissive filename is not a reason to relocate unrelated code. |
| "Could we extract a reusable options object instead?" | Not allowed in `eslint.config.*` | Reuse public baseline option exports, not locally defined shared exception objects. Resolve repeated project-specific adjustments through separation layers. |

### Select layers by file purpose

Choose a file pattern that identifies a responsibility. For example, `**/*.test.ts` selects tests wherever they are located, while `src/lint/rules/*.test.ts` selects only the consuming project's ESLint rule tests. A convention such as `src/lint/settings/*-rules.ts` identifies files containing rule-setting dictionaries.

### Compose layers and file exceptions explicitly

- Place named separation-layer configurations after the baseline and before individual implementation exceptions.
- Append at most one implementation exception per adjusted file, sorted by path. Use one literal project-relative path in `files` for each exception.
- Include only adjustments, with explicit rule keys. Reuse authoritative exported baseline options rather than maintaining a second baseline. Follow the [public rule-option format](./contributing.md#public-rule-options) for option tuples. Do not define reusable options objects or rule bundles in `eslint.config.*`; keep each project-specific adjustment inline in its owning rule entry. Destructuring imported baseline options is permitted.
- Prefer supported rule options over disabling a rule. Preserve baseline options when adding an allowance; ESLint replaces supplied rule options rather than merging their nested objects or selector lists. Retain the other intended naming selectors. Replace an existing selector when changing its formats; appending a selector with equal priority does not override it.
- A project-wide compatibility adjustment belongs in the project's `eslint.config.mjs`, not in the published baseline. Keep its allowance in later entries that replace the same rule's options. For quote-required object-literal keys, append `{ format: [], modifiers: ["requiresQuotes"], selector: "objectLiteralProperty" }` to the baseline naming options; ordinary quoted identifiers remain checked.
- Record the required pattern, affected scope and remaining checks immediately beside each adjustment. Keep finite ceilings for implementation size, complexity and arity.

All matching configurations compose. A later exact-file entry adds to earlier layers; it does not isolate the file from them. Use `ignores` on a layer entry when its glob would otherwise include files with a different responsibility.

### Explain each separation layer

Put one single-line comment immediately before each separation-layer configuration object. Use this format:

```text
// [layer] <intent>; covers <responsibility>; excludes <nonmembers>.
```

The intent states what this file group contributes to the project. The responsibility and exclusions identify what belongs in the group and what belongs elsewhere. Keep these boundaries consistent with `files` and `ignores`.

Each adjusted rule keeps a separate rationale comment. State the outcome or convention it protects and the concrete risk or constraint behind the decision. For an exception, explain the conflicting contract, accepted pattern and checks that remain. The layer comment describes the group's role; the rule comments explain its individual policy decisions.

Readers should be able to understand these decisions without first encountering a lint failure. If the layer's role or a rule's justification is hard to explain, revisit the responsibilities or rule choice. Treat that as architectural feedback in the consuming project and in this library's own configuration.

This example extends the public naming options for native visitor methods, permits RuleTester registration in rule tests and keeps synchronous filesystem access specific to one implementation.

```js
import { defineConfig } from "eslint/config";

import { ruleOptions, setup } from "@asmundwien/lint/eslint";

export default defineConfig(
  setup({
    runtime: "node",
    tsconfigRootDir: import.meta.dirname,
  }),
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
  // [layer] Exercise diagnostics and fixes through ESLint; covers RuleTester suites; excludes production code and other test suites.
  {
    files: ["src/lint/rules/*.test.ts"],
    name: "project/rule-tests",
    rules: {
      // [architectural-prevention] Off (compatibility): RuleTester registers cases before hooks run; allow tester.run without permitting unrelated setup during collection.
      "vitest/require-hook": ["error", { allowedFunctionCalls: ["tester.run"] }],
    },
  },
  {
    files: ["src/lint/rules/require-config-file.ts"],
    name: "project/require-config-file",
    rules: {
      // [correctness] Off (compatibility): ESLint creates this rule synchronously; sibling-file metadata must be available before it returns its listener.
      "n/no-sync": "off",
    },
  },
);
```

When regrouping overrides, compare `pnpm exec eslint --print-config path/to/file.ts` for representative layer members and excluded files. Check both the intended allowance and the restrictions that must remain. Run the linter and compiler checks after changing its configuration.

## Automatic blank-line grouping

The base policy explicitly enables `@stylistic/padding-line-between-statements`, `@stylistic/lines-around-comment` and `@stylistic/no-multiple-empty-lines`. Blank lines separate module-level statements, declarations, multiline bindings and control-flow groups. Adjacent imports, single-line bindings of mixed declaration kinds and export visibility, and overloads with their implementation may stay grouped. Standalone line and block comments require separation from preceding code, including inside containers. Comments at the start of blocks, classes, objects, arrays, interfaces, type literals, enums and modules need no preceding blank line. Trailing comments do not start a group. At most one blank line is allowed between groups, with none at file boundaries. `--fix` changes whitespace only. The configured options are available through `ruleOptions.base` under each rule's identifier.

The upstream comment rule treats contiguous comments as a group. A standalone comment immediately following a trailing comment may remain attached to that group without an intervening blank line. The statement-grouping rules still apply to the surrounding statements.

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

Rejects adjacent eager `.filter(...).map(...)` and `.map(...).filter(...)` calls on compiler-resolved arrays and tuples. Method-name checks accept statically constant computed keys. Aliases, imported types and typed function results participate. Use lazy iterator helpers, one `flatMap`, or a reducer with a fresh owned accumulator. Preserve callback ordering, indexes, and filtering semantics.

### local/no-chained-type-assertions

Rejects assertion chains containing a non-const assertion. Const-only chains are accepted. Preserve the existing contract or validate input rather than asserting through an intermediate type.

### local/no-known-value-widening

Rejects explicit `any`, `unknown`, `object`, or open-dictionary targets when the compiler knows a concrete source contract and the target discards information. Checks annotations, assignments, explicit returns and assertions. Equivalent structural annotations and finite-key records are accepted. Empty objects may initialize dictionary accumulators. Calls to type predicates do not erase the caller's type and are outside this rule.

### local/no-module-mocking

Rejects Vitest and Jest module replacement through `mock`, `doMock`, or `unstable_mockModule`. Pass implementations or doubles through explicit dependencies. Method spies through `vi.spyOn` are accepted.

### local/no-object-parameters

Rejects explicit inputs whose resolved type is the broad intrinsic `object` type or a union containing it. Structured contracts and generic parameters constrained by `object` are accepted.

### local/no-reduce-accumulator-copy

Rejects copying growing accumulators in compiler-resolved array or tuple `reduce` and `reduceRight` callbacks with spreads, built-in `Object.assign`, built-in `Array.from`, or array-copy methods. Reducer and array-copy method-name checks accept statically constant computed keys. Copying individual items is allowed. Mutate and return a fresh, locally owned accumulator, or use an iterator pipeline or `flatMap`. Never mutate caller-owned inputs.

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

Rejects explicit return annotations whose resolved or recursively awaited result is `unknown`, including imported aliases and compiler-recognized Promise-like types. Inferred returns and structured contracts with unknown fields are accepted.

### local/no-unknown-type-aliases

Rejects aliases whose compiler-resolved body is `unknown`. Structured contracts with unknown fields are accepted.

### local/no-unsafe-dictionary-type

Rejects open object dictionaries whose resolved index-signature values are `unknown`, `any`, `object`, or effectively empty contracts. Use concrete owner or schema-derived values. Generic constraints and unresolved generic values are exempt, but unsafe concrete instantiations are checked. Finite-key records and structured values with unknown fields are accepted. A local unsafe alias is reported at its declaration rather than at each plain reference; imported unsafe contracts are checked at their uses.

### local/no-widen-then-assert

Rejects const bindings that erase a compiler-known value contract into a broad type and later supply a narrower contract with an assertion. Aliases and imported types participate. Preserve precise types through use; parse boundary input once. A safety comment does not waive this rule or the assertion-chain rule.

### local/require-canonical-string-domain

Requires finite string domains to use a module-level UPPER_CASE const object asserted `as const` and a matching PascalCase type derived as `(typeof OBJECT)[keyof typeof OBJECT]`. Members have unique nonempty string literal values, and the object and type have matching export visibility. The compiler identifies string-literal unions, tuple-derived domains and binding identity, including imported and instantiated types. Optional references to an existing domain remain allowed.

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

Type-aware local rules use the TypeScript program supplied by Project Service. TypeScript resolves lexical bindings, imported definitions, generic applications and normalized types. Rule policy selects which written constructs to check and where to report. Unresolved compiler error types are not evidence of intentional `any` or `unknown` contracts; run the compiler checks as well. Syntax-only rules inspect local syntax and bindings. Inference, safety comments, and passing lint do not prove validation or ownership.
