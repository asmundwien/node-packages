import { restrictedProperties, restrictedSyntax } from "../../base/index.ts";

export const vitestRulesOptions = {
  "n/no-restricted-import": [
    [
      {
        message: "Keep test inputs in the owning test; do not import filesystem APIs.",
        name: ["fs", "fs/**", "node:fs", "node:fs/**"],
      },
    ],
  ],
  "no-magic-numbers": [],
  "no-restricted-globals": [
    {
      checkGlobalObject: true,
      globalObjects: ["global"],
      globals: [
        "suite",
        "test",
        "describe",
        "it",
        "expectTypeOf",
        "assertType",
        "expect",
        "assert",
        "chai",
        "vitest",
        "vi",
        "beforeAll",
        "afterAll",
        "beforeEach",
        "afterEach",
        "onTestFailed",
        "onTestFinished",
      ],
    },
  ],
  "no-restricted-properties": [
    ...restrictedProperties,
    {
      message: "Register unconditional test cases. Put environment-specific suites in scoped Vitest projects.",
      property: "skipIf",
    },
    {
      message: "Register unconditional test cases. Put environment-specific suites in scoped Vitest projects.",
      property: "runIf",
    },
  ],
  "no-restricted-syntax": [
    ...restrictedSyntax,
    {
      message: "Register tests and suites unconditionally. Use parameterized cases or scoped Vitest projects.",
      selector:
        ":matches(IfStatement, SwitchCase, ConditionalExpression, LogicalExpression) CallExpression:matches([callee.name=/^(test|it|describe|suite)$/], [callee.object.name=/^(test|it|describe|suite)$/])",
    },
  ],
  "vitest/consistent-each-for": [
    {
      describe: "each",
      it: "each",
      suite: "each",
      test: "each",
    },
  ],
  "vitest/consistent-test-filename": [
    {
      allTestPattern: String.raw`.*\.(?:test|spec)\.(?:[jt]sx?|[cm][jt]s)$`,
      pattern: String.raw`.*\.test\.(?:[jt]sx?|[cm][jt]s)$`,
    },
  ],
  "vitest/consistent-test-it": [{ fn: "test", withinDescribe: "test" }],
  "vitest/consistent-vitest-vi": [{ fn: "vi" }],
  "vitest/expect-expect": [
    {
      assertFunctionNames: ["expect", "assert", "expectTypeOf", "assertType", "**.expect"],
    },
  ],
  "vitest/hoisted-apis-on-top": [],
  "vitest/max-nested-describe": [{ max: 3 }],
  "vitest/no-alias-methods": [],
  "vitest/no-commented-out-tests": [],
  "vitest/no-conditional-expect": [{ expectAssertions: false }],
  "vitest/no-conditional-in-test": [],
  "vitest/no-conditional-tests": [],
  "vitest/no-disabled-tests": [],
  "vitest/no-duplicate-hooks": [],
  "vitest/no-focused-tests": [],
  "vitest/no-identical-title": [],
  "vitest/no-interpolation-in-snapshots": [],
  "vitest/no-restricted-vi-methods": [
    {
      importMock:
        "Import the real module and pass test doubles through explicit dependencies instead of loading an automatically mocked module.",
    },
  ],
  "vitest/no-standalone-expect": [],
  "vitest/no-test-return-statement": [],
  "vitest/no-unneeded-async-expect-function": [],
  "vitest/padding-around-all": [],
  "vitest/padding-around-expect-groups": [],
  "vitest/prefer-called-exactly-once-with": [],
  "vitest/prefer-called-times": [],
  "vitest/prefer-called-with": [],
  "vitest/prefer-comparison-matcher": [],
  "vitest/prefer-each": [],
  "vitest/prefer-equality-matcher": [],
  "vitest/prefer-expect-assertions": [
    {
      onlyFunctionsWithExpectInCallback: true,
      onlyFunctionsWithExpectInLoop: true,
    },
  ],
  "vitest/prefer-expect-resolves": [],
  "vitest/prefer-expect-type-of": [],
  "vitest/prefer-hooks-in-order": [],
  "vitest/prefer-hooks-on-top": [],
  "vitest/prefer-lowercase-title": [{ ignore: ["describe"] }],
  "vitest/prefer-mock-promise-shorthand": [],
  "vitest/prefer-mock-return-shorthand": [],
  "vitest/prefer-snapshot-hint": ["always"],
  "vitest/prefer-spy-on": [],
  "vitest/prefer-strict-boolean-matchers": [],
  "vitest/prefer-strict-equal": [],
  "vitest/prefer-to-be": [],
  "vitest/prefer-to-contain": [],
  "vitest/prefer-to-have-been-called-times": [],
  "vitest/prefer-to-have-length": [],
  "vitest/require-awaited-expect-poll": [],
  "vitest/require-hook": [],
  "vitest/require-local-test-context-for-concurrent-snapshots": [],
  "vitest/require-to-throw-message": [],
  "vitest/require-top-level-describe": [{ maxNumberOfTopLevelDescribes: 1 }],
  "vitest/valid-describe-callback": [],
  "vitest/valid-expect": [{ alwaysAwait: true, maxArgs: 2, minArgs: 1 }],
  "vitest/valid-expect-in-promise": [],
  "vitest/valid-title": [],
  "vitest/warn-todo": [],
} as const;
