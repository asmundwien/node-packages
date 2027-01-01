import { vitestRulesOptions } from "./options.ts";

import type { Linter } from "eslint";

export const vitestRules = {
  // [architectural-prevention] Keep filesystem access out of tests, including literal dynamic imports and re-exports.
  "n/no-restricted-import": ["error", ...vitestRulesOptions["n/no-restricted-import"]],

  // [standardization] Off (scope): Tests keep literal inputs, expected results and boundary values beside assertions rather than naming every numeric fixture.
  "no-magic-numbers": ["off", ...vitestRulesOptions["no-magic-numbers"]],

  // [standardization] Require explicit runner API imports, including globalThis and global access.
  "no-restricted-globals": ["error", ...vitestRulesOptions["no-restricted-globals"]],

  // [enforcement-integrity] Reject skipIf and runIf on ordinary and fixture APIs so runtime conditions cannot silently omit registered verification.
  "no-restricted-properties": ["error", ...vitestRulesOptions["no-restricted-properties"]],

  // [enforcement-integrity] Reject named test and suite registration under branches so generated verification does not disappear with runtime inputs.
  "no-restricted-syntax": ["error", ...vitestRulesOptions["no-restricted-syntax"]],

  // [standardization] Use each rather than for for both case and suite tables so generated parameterized declarations share one searchable API.
  "vitest/consistent-each-for": ["error", ...vitestRulesOptions["vitest/consistent-each-for"]],

  // [standardization] Recognize both test and spec suffixes across supported source extensions, but require test so generated case files have one suffix.
  "vitest/consistent-test-filename": ["error", ...vitestRulesOptions["vitest/consistent-test-filename"]],

  // [standardization] Use test inside and outside describes so generated case declarations have one searchable spelling.
  "vitest/consistent-test-it": ["error", ...vitestRulesOptions["vitest/consistent-test-it"]],

  // [standardization] Use vi rather than vitest for spies and doubles so generated test utilities have one searchable receiver name.
  "vitest/consistent-vitest-vi": ["error", ...vitestRulesOptions["vitest/consistent-vitest-vi"]],

  // [enforcement-integrity] Require recognizable assertions, accepting value and type assertion APIs plus dotted expect calls for test-context expect, but not arbitrary helper names.
  "vitest/expect-expect": ["error", ...vitestRulesOptions["vitest/expect-expect"]],

  // [standardization] Place hoisted APIs first so source order communicates that their setup executes before ordinary statements.
  "vitest/hoisted-apis-on-top": ["error", ...vitestRulesOptions["vitest/hoisted-apis-on-top"]],

  // [architectural-prevention] Three describe levels are a chosen review ceiling for suite nesting, not proof that a test structure is simple.
  "vitest/max-nested-describe": ["error", ...vitestRulesOptions["vitest/max-nested-describe"]],

  // [standardization] Use canonical matcher names so generated assertions remain searchable without deprecated alias spellings.
  "vitest/no-alias-methods": ["error", ...vitestRulesOptions["vitest/no-alias-methods"]],

  // [enforcement-integrity] Commented-out cases look like retained coverage but execute no regression check.
  "vitest/no-commented-out-tests": ["error", ...vitestRulesOptions["vitest/no-commented-out-tests"]],

  // [enforcement-integrity] Conditional assertions may never execute; assertion-count guards do not waive the requirement to run each declared check.
  "vitest/no-conditional-expect": ["error", ...vitestRulesOptions["vitest/no-conditional-expect"]],

  // [architectural-prevention] Branch-free test bodies keep the exercised scenario visible instead of embedding multiple execution paths in one case.
  "vitest/no-conditional-in-test": ["error", ...vitestRulesOptions["vitest/no-conditional-in-test"]],

  // [enforcement-integrity] Conditional registration lets the current environment silently remove verification from a run.
  "vitest/no-conditional-tests": ["error", ...vitestRulesOptions["vitest/no-conditional-tests"]],

  // [enforcement-integrity] Skipped and callback-free cases execute no check despite declaring a test contract.
  "vitest/no-disabled-tests": ["error", ...vitestRulesOptions["vitest/no-disabled-tests"]],

  // [standardization] Keep one hook of each kind per suite so generated setup and teardown do not require tracking duplicate lifecycle blocks.
  "vitest/no-duplicate-hooks": ["error", ...vitestRulesOptions["vitest/no-duplicate-hooks"]],

  // [enforcement-integrity] Focused cases can omit the rest of the suite while the selected cases still pass.
  "vitest/no-focused-tests": ["error", ...vitestRulesOptions["vitest/no-focused-tests"]],

  // [standardization] Distinct sibling titles let reviewers identify failures and their external snapshots without ambiguous case names.
  "vitest/no-identical-title": ["error", ...vitestRulesOptions["vitest/no-identical-title"]],

  // [enforcement-integrity] Interpolated snapshot expectations can derive the expected output from runtime data instead of checking a fixed contract.
  "vitest/no-interpolation-in-snapshots": ["error", ...vitestRulesOptions["vitest/no-interpolation-in-snapshots"]],

  // [architectural-prevention] Reject automatic mock imports so tests pass doubles through explicit dependencies instead of loading a replaced module.
  "vitest/no-restricted-vi-methods": ["error", ...vitestRulesOptions["vitest/no-restricted-vi-methods"]],

  // [correctness] Assertions in suite-definition code run outside the intended test lifecycle and can fail before a case owns the failure.
  "vitest/no-standalone-expect": ["error", ...vitestRulesOptions["vitest/no-standalone-expect"]],

  // [standardization] Finish test bodies after their awaited checks rather than returning assertion expressions or introducing early exits.
  "vitest/no-test-return-statement": ["error", ...vitestRulesOptions["vitest/no-test-return-statement"]],

  // [standardization] Assert promises directly instead of generating redundant async expectation wrappers that obscure the tested operation.
  "vitest/no-unneeded-async-expect-function": [
    "error",
    ...vitestRulesOptions["vitest/no-unneeded-async-expect-function"],
  ],

  // [standardization] Separate suite declarations, hooks and cases with blank lines so reviewers can scan generated test structure consistently.
  "vitest/padding-around-all": ["error", ...vitestRulesOptions["vitest/padding-around-all"]],

  // [standardization] Keep adjacent assertions together and separate them from setup and actions so the checked contract is easy to locate.
  "vitest/padding-around-expect-groups": ["error", ...vitestRulesOptions["vitest/padding-around-expect-groups"]],

  // [standardization] Express matching once-and-arguments checks with one matcher so the generated assertion names the complete invocation contract.
  "vitest/prefer-called-exactly-once-with": ["error", ...vitestRulesOptions["vitest/prefer-called-exactly-once-with"]],

  // [standardization] Use count matchers for both one and many calls so generated invocation counts have one representation.
  "vitest/prefer-called-times": ["error", ...vitestRulesOptions["vitest/prefer-called-times"]],

  // [enforcement-integrity] Positive call checks must name arguments so an unrelated invocation cannot satisfy the intended interaction contract.
  "vitest/prefer-called-with": ["error", ...vitestRulesOptions["vitest/prefer-called-with"]],

  // [standardization] Use comparison matchers so generated failures report compared operands rather than only a boolean result.
  "vitest/prefer-comparison-matcher": ["error", ...vitestRulesOptions["vitest/prefer-comparison-matcher"]],

  // [standardization] Use runner-managed parameterized cases instead of repeated declarations so each input row has its own reported case.
  "vitest/prefer-each": ["error", ...vitestRulesOptions["vitest/prefer-each"]],

  // [standardization] Use equality matchers so generated failures report both compared values rather than only the comparison result.
  "vitest/prefer-equality-matcher": ["error", ...vitestRulesOptions["vitest/prefer-equality-matcher"]],

  // [enforcement-integrity] Require assertion-count guards for callback and loop assertions that may execute zero times, without imposing counts on every straight-line case.
  "vitest/prefer-expect-assertions": ["error", ...vitestRulesOptions["vitest/prefer-expect-assertions"]],

  // [standardization] Use resolves assertions rather than awaiting inside expect so generated promise checks retain matcher-specific failure context.
  "vitest/prefer-expect-resolves": ["error", ...vitestRulesOptions["vitest/prefer-expect-resolves"]],

  // [standardization] Use type matchers rather than comparing typeof strings so generated failures identify the expected runtime type directly.
  "vitest/prefer-expect-type-of": ["error", ...vitestRulesOptions["vitest/prefer-expect-type-of"]],

  // [standardization] Write hooks in beforeAll, beforeEach, afterEach and afterAll order so generated suites use one lifecycle layout.
  "vitest/prefer-hooks-in-order": ["error", ...vitestRulesOptions["vitest/prefer-hooks-in-order"]],

  // [standardization] Put hooks before cases so reviewers encounter lifecycle setup before the tests that depend on it.
  "vitest/prefer-hooks-on-top": ["error", ...vitestRulesOptions["vitest/prefer-hooks-on-top"]],

  // [standardization] Start case titles with lowercase prose, but allow describe titles to retain public symbol capitalization.
  "vitest/prefer-lowercase-title": ["error", ...vitestRulesOptions["vitest/prefer-lowercase-title"]],

  // [standardization] Use promise-return shorthand for doubles so generated setup states resolution or rejection without manual Promise callbacks.
  "vitest/prefer-mock-promise-shorthand": ["error", ...vitestRulesOptions["vitest/prefer-mock-promise-shorthand"]],

  // [standardization] Use return-value shorthand for constant doubles so generated setup does not hide a fixed value inside an implementation callback.
  "vitest/prefer-mock-return-shorthand": ["error", ...vitestRulesOptions["vitest/prefer-mock-return-shorthand"]],

  // [standardization] Require a hint on every external snapshot assertion so generated snapshot names identify the checked output.
  "vitest/prefer-snapshot-hint": ["error", ...vitestRulesOptions["vitest/prefer-snapshot-hint"]],

  // [standardization] Use vi.spyOn for method spies so generated tests use Vitest's restoration-capable API rather than direct replacement.
  "vitest/prefer-spy-on": ["error", ...vitestRulesOptions["vitest/prefer-spy-on"]],

  // [enforcement-integrity] Exact boolean expectations reject unrelated truthy or falsy values that could otherwise satisfy the test.
  "vitest/prefer-strict-boolean-matchers": ["error", ...vitestRulesOptions["vitest/prefer-strict-boolean-matchers"]],

  // [enforcement-integrity] Strict equality checks retain distinctions in prototypes, sparse arrays and undefined-valued properties that loose structural checks can miss.
  "vitest/prefer-strict-equal": ["error", ...vitestRulesOptions["vitest/prefer-strict-equal"]],

  // [standardization] Use dedicated primitive and absent-value matchers so generated assertions name the specific value contract.
  "vitest/prefer-to-be": ["error", ...vitestRulesOptions["vitest/prefer-to-be"]],

  // [standardization] Use containment matchers so generated failures show the missing item rather than only an includes result.
  "vitest/prefer-to-contain": ["error", ...vitestRulesOptions["vitest/prefer-to-contain"]],

  // [standardization] Check invocation counts through matchers instead of coupling generated assertions to the mock.calls array representation.
  "vitest/prefer-to-have-been-called-times": [
    "error",
    ...vitestRulesOptions["vitest/prefer-to-have-been-called-times"],
  ],

  // [standardization] Use length matchers so generated failures include the collection and its expected size.
  "vitest/prefer-to-have-length": ["error", ...vitestRulesOptions["vitest/prefer-to-have-length"]],

  // [enforcement-integrity] Unawaited polling or element assertions can outlive the test and leave their verification unfinished.
  "vitest/require-awaited-expect-poll": ["error", ...vitestRulesOptions["vitest/require-awaited-expect-poll"]],

  // [architectural-prevention] Put lifecycle setup in hooks so generated suites make ownership and execution timing visible instead of mutating state during registration.
  "vitest/require-hook": ["error", ...vitestRulesOptions["vitest/require-hook"]],

  // [correctness] Concurrent snapshots need the current test's expect so Vitest does not attribute a snapshot to another running case.
  "vitest/require-local-test-context-for-concurrent-snapshots": [
    "error",
    ...vitestRulesOptions["vitest/require-local-test-context-for-concurrent-snapshots"],
  ],

  // [enforcement-integrity] Positive throw assertions must identify the expected error so an unrelated exception cannot satisfy the test.
  "vitest/require-to-throw-message": ["error", ...vitestRulesOptions["vitest/require-to-throw-message"]],

  // [standardization] Use one top-level subject suite per file so generated cases have a predictable location; nested suites group its scenarios.
  "vitest/require-top-level-describe": ["error", ...vitestRulesOptions["vitest/require-top-level-describe"]],

  // [correctness] Describe callbacks must register cases synchronously with a supported signature or Vitest can miss cases or reject the suite.
  "vitest/valid-describe-callback": ["error", ...vitestRulesOptions["vitest/valid-describe-callback"]],

  // [standardization, enforcement-integrity] Await async assertions to finish verification; allow a second expect argument for Vitest's assertion message or polling options.
  "vitest/valid-expect": ["error", ...vitestRulesOptions["vitest/valid-expect"]],

  // [enforcement-integrity] Assertion-bearing promise chains must finish before the runner marks verification complete.
  "vitest/valid-expect-in-promise": ["error", ...vitestRulesOptions["vitest/valid-expect-in-promise"]],

  // [standardization] Require nonempty titles without stray whitespace or repeated test-function prefixes so generated case names remain readable and searchable.
  "vitest/valid-title": ["error", ...vitestRulesOptions["vitest/valid-title"]],

  // [enforcement-integrity] Placeholder cases execute no regression check and cannot stand in for completed verification.
  "vitest/warn-todo": ["error", ...vitestRulesOptions["vitest/warn-todo"]],
} satisfies Linter.RulesRecord;

export { vitestRulesOptions } from "./options.ts";
