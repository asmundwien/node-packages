import { defineConfig } from "eslint/config";

import { ruleOptions, setup } from "@asmundwien/lint/eslint";

const [magicNumberOptions] = ruleOptions.typescript["@typescript-eslint/no-magic-numbers"];

const pairSize = 2;

const analysisParameterLimit = 4;
const traversalStatementLimit = 25;
const compactVisitorLineLimit = 75;
const grammarFileLineLimit = 1100;
const grammarFunctionLineLimit = 350;

const config = defineConfig(
  // [layer] Treat compiler fixtures as test input; covers only typed-rule contract fixtures; excludes executable tests and production code.
  { ignores: ['src/eslint/local/test/fixtures/**'], name: 'lint/typed-rule-fixtures' },
  setup({
    runtime: "node",
    tsconfigRootDir: import.meta.dirname,
  }),
  { files: ["**/*.{ts,tsx,mts,cts}"], name: "lint/project-naming",
    // [standardization] Off (compatibility): This package defines external rule and settings dictionaries throughout its source; quote-required property keys retain their spelling while ordinary identifiers keep baseline naming checks.
    rules: { "@typescript-eslint/naming-convention": ["error", ...ruleOptions.typescript["@typescript-eslint/naming-convention"], { format: [], modifiers: ["requiresQuotes"], selector: "objectLiteralProperty" }] } },
  // [layer] Exercise diagnostics and fixes through ESLint; covers native rule-test suites; excludes production code and other test suites.
  {
    files: ["src/eslint/local/rules/*.test.ts", "src/eslint/local/effect/rules/*.test.ts"],
    name: "lint/layers/rule-tests",
    rules: {
      // [standardization] Off (compatibility): RuleTester uses output null for no-fix assertions, and native rule schemas accept null options; production sentinel choices remain separate.
      "unicorn/no-null": "off",
      // [architectural-prevention] Off (compatibility): tester.run registers cases during collection; unrelated top-level setup still requires hooks.
      "vitest/require-hook": ["error", { allowedFunctionCalls: ["tester.run"] }],
    },
  },
  // [layer] Connect native ESLint tests to Vitest; covers test-runner adapters; excludes test cases and production syntax analysis.
  {
    files: ["src/eslint/local/test/*-tester.ts"],
    name: "lint/layers/test-runner-adapters",
    rules: {
      // [architectural-prevention] Off (compatibility): RuleTester.run accepts an anonymous mutable case-collection object that provenance-qualified named-type selectors cannot identify; caller-owned property mutation remains prohibited.
      "@typescript-eslint/prefer-readonly-parameter-types": "off",
    },
  },
  {
    files: ["src/eslint/local/test/typed-rule-tester.ts"],
    name: "lint/local/typed-rule-tester",
    rules: {
      // [architectural-prevention] Off (compatibility): registerTests registers RuleTester cases during describe collection; other setup still requires hooks.
      "vitest/require-hook": ["error", { allowedFunctionCalls: ["registerTests"] }],
    },
  },
  // [layer] Implement source diagnostics; covers syntax and compiler-backed ESLint visitors; excludes tests, shared analysis and settings.
  {
    files: ["src/eslint/local/rules/*.ts", "src/eslint/local/effect/rules/*.ts"],
    ignores: ["**/*.test.ts"],
    name: "lint/layers/native-visitors",
    rules: {
      // [standardization] Off (compatibility): AST visitor methods and properties accept PascalCase kinds and quoted selectors; bindings and other identifiers retain all baseline selectors.
      "@typescript-eslint/naming-convention": ["error", ...ruleOptions.typescript["@typescript-eslint/naming-convention"], { format: ["camelCase", "PascalCase"], selector: ["objectLiteralMethod", "objectLiteralProperty"] }, { format: [], modifiers: ["requiresQuotes"], selector: ["objectLiteralMethod", "objectLiteralProperty"] }],
    },
  },
  // [layer] Analyze parser nodes and compiler types; covers rule implementations, shared analysis and vendored syntax helpers; excludes tests, runner adapters and policy composition.
  {
    files: ["src/eslint/local/rules/*.ts", "src/eslint/local/effect/rules/*.ts", "src/eslint/local/shared/*.ts", "src/eslint/local/effect/shared/*.ts", "src/eslint/local/types.ts", "src/eslint/local/vendor/eslint-stylistic/*-ast.ts", "src/eslint/local/vendor/eslint-stylistic/create-*-rule.ts"],
    ignores: ["**/*.test.ts"],
    name: "lint/layers/native-eslint-compatibility",
    rules: {
      // [architectural-prevention] Off (compatibility): Native analysis accepts parser-owned mutable graphs without a declaration-name allowlist; project-owned inputs in these files also lose deep readonly checks, while no-param-reassign still checks direct parameter-property writes but not mutation through aliases or methods.
      "@typescript-eslint/prefer-readonly-parameter-types": "off",
      // [correctness] Off (compatibility): Native absent-node guards may equate null and undefined; every comparison unrelated to null remains strict.
      "eqeqeq": ["error", "always", { null: "ignore" }],
      // [correctness] Off (compatibility): Native guards may test null together with undefined; eqeqeq still rejects every other coercive comparison.
      "no-eq-null": "off",
      // [standardization] Off (compatibility): ESTree and lexical-scope APIs use null for absent nodes; native analysis preserves the framework's protocol.
      "unicorn/no-null": "off",
    },
  },
  // [layer] Classify inputs before syntax analysis; covers native syntax and option predicates; excludes visitor implementations, tests and policy composition.
  {
    files: ["src/eslint/local/shared/*.ts", "src/eslint/local/effect/shared/*.ts", "src/eslint/local/vendor/eslint-stylistic/*-ast.ts", "src/eslint/local/vendor/eslint-stylistic/create-*-rule.ts"],
    ignores: ["**/*.test.ts"],
    name: "lint/layers/native-boundary-predicates",
    rules: {
      // [architectural-prevention] Off (compatibility): Explicit type predicates classify native child values and schema-validated options; runtime typeof outside annotated guards remains prohibited.
      "local/no-runtime-typeof": ["error", { allowInTypeGuards: true }],
    },
  },
  {
    files: ["src/eslint/local/effect/rules/prefer-effect-match.ts"],
    name: "lint/local/effect/prefer-effect-match",
    rules: {
      // [architectural-prevention] Off (scope): Duplicate suppression and alternate-chain traversal determine one diagnostic; 25 statements keep the recognition algorithm together but also permit that budget for other functions in this file.
      "max-statements": ["error", traversalStatementLimit],
    },
  },
  {
    files: ["src/eslint/local/local-registry.ts"],
    name: "lint/local/registry",
    rules: {
      // [architectural-prevention] Off (scope): The registry maps every rule name to an explicit import; intermediate registries add indirection without separating behavior, so only this composition file permits up to 24 dependencies.
      "import-x/max-dependencies": ["error", { ...ruleOptions.base["import-x/max-dependencies"][0], max: 24 }],
    },
  },
  {
    files: ["src/eslint/local/rules/no-reduce-accumulator-copy.ts"],
    name: "lint/local/no-reduce-accumulator-copy",
    rules: {
      // [architectural-prevention] Off (scope): A 75-line ceiling retains the reducer visitor factory while bounding function size.
      "max-lines-per-function": ["error", compactVisitorLineLimit],
      // [architectural-prevention] Off (scope): Twenty-five statements bound the reviewed accumulator traversal.
      "max-statements": ["error", traversalStatementLimit],
    },
  },
  {
    files: ["src/eslint/local/rules/require-colocated-unit-tests.test.ts"],
    name: "lint/local/require-colocated-unit-tests-tests",
    rules: {
      // [architectural-prevention] Off (compatibility): The reviewed registerCheckoutAncestorTests helper only registers cases, like tester.run; unrelated collection setup still requires hooks.
      "vitest/require-hook": ["error", { allowedFunctionCalls: ["tester.run", "registerCheckoutAncestorTests"] }],
    },
  },
  {
    files: ["src/eslint/local/rules/require-colocated-unit-tests.ts"],
    name: "lint/local/require-colocated-unit-tests",
    rules: {
      // [correctness] Off (compatibility): This synchronous ESLint rule checks sibling source-path metadata during rule creation; other implementations retain asynchronous filesystem requirements.
      "n/no-sync": "off",
    },
  },
  {
    files: ["src/eslint/local/rules/require-safety-comment-for-type-assertion.ts"],
    name: "lint/local/require-safety-comment-for-type-assertion",
    rules: {
      // [architectural-prevention] Off (scope): Four parameters keep assertion syntax and comment boundaries explicit while retaining a reviewed arity ceiling.
      "@typescript-eslint/max-params": ["error", { max: analysisParameterLimit }],
    },
  },
  {
    files: ["src/eslint/local/shared/function-parameters.ts"],
    name: "lint/local/shared/function-parameters",
    rules: {
      // [architectural-prevention] Off (scope): Twenty-five statements bound the reviewed parameter-wrapper traversal.
      "max-statements": ["error", traversalStatementLimit],
    },
  },
  {
    files: ["src/eslint/local/vendor/eslint-stylistic/create-padding-line-rule.ts"],
    name: "lint/vendor/create-padding-line-rule",
    rules: {
      // [architectural-prevention] Off (scope): Four parameters keep matcher syntax and padding state explicit while retaining a reviewed arity ceiling.
      "@typescript-eslint/max-params": ["error", { max: analysisParameterLimit }],
      // [standardization] Off (compatibility): The upstream callback retains its unused _ parameter, AST selectors retain quoted keys and JSON Schema retains $defs and $ref; other baseline naming selectors remain active.
      "@typescript-eslint/naming-convention": ["error", ...ruleOptions.typescript["@typescript-eslint/naming-convention"], { format: ["camelCase", "PascalCase"], selector: ["objectLiteralMethod", "objectLiteralProperty"] }, { format: [], modifiers: ["requiresQuotes"], selector: ["objectLiteralMethod", "objectLiteralProperty"] }, { filter: String.raw`^\$(defs|ref)$`, format: [], selector: "objectLiteralProperty" }, { filter: "^_$", format: [], selector: "parameter" }],
      // [standardization] Off (scope): Two denotes reviewed adjacent token boundaries; every authoritative baseline magic-number option remains active.
      "@typescript-eslint/no-magic-numbers": ["error", { ...magicNumberOptions, ignore: [...magicNumberOptions.ignore, pairSize] }],
      // [standardization] Off (scope): Direct parser-field reads preserve discriminant narrowing beside dependent accesses in this reviewed engine.
      "@typescript-eslint/prefer-destructuring": "off",
      // [standardization] Off (scope): Explicit short-circuit parser guards preserve the upstream grammar's control flow for patch comparison.
      "@typescript-eslint/prefer-optional-chain": "off",
      // [standardization] Off (scope): Named grammar regular expressions remain beside the upstream engine's other lexical patterns for patch comparison.
      "@typescript-eslint/prefer-string-starts-ends-with": "off",
      // [standardization] Off (compatibility): The upstream regex callback retains its unused _ parameter; the authoritative minimum identifier length remains active.
      "id-length": ["error", { ...ruleOptions.base["id-length"][0], exceptions: ["_"] }],
      // [architectural-prevention] Off (scope): An 1100-line ceiling preserves the reviewed upstream grammar table while bounding this vendored module.
      "max-lines": ["error", grammarFileLineLimit],
      // [architectural-prevention] Off (scope): A 350-line ceiling preserves the reviewed matcher and visitor lifecycle while bounding each function.
      "max-lines-per-function": ["error", grammarFunctionLineLimit],
      // [architectural-prevention] Off (scope): Twenty-five statements bound the reviewed padding traversal algorithms.
      "max-statements": ["error", traversalStatementLimit],
      // [standardization] Off (compatibility): Upstream schemas and visitor descriptors group lifecycle fields rather than alphabetizing them for patch comparison.
      "sort-keys": "off",
      // [standardization] Off (scope): Syntax predicates retain upstream grammar-operation names and typed boolean returns for patch comparison.
      "unicorn/consistent-boolean-name": "off",
      // [standardization] Off (compatibility): The engine retains upstream prevNode and nextNode grammar names; other modules retain the naming convention.
      "unicorn/name-replacements": "off",
      // [correctness] Off (covered): The typed replacement function returns only captured whitespace, not an interpolated replacement string.
      "unicorn/no-unsafe-string-replacement": "off",
      // [standardization] Off (scope): Explicit boolean and absent-node ternaries retain the upstream classifier's control flow for patch comparison.
      "unicorn/prefer-logical-operator-over-ternary": "off",
      // [standardization] Off (scope): Array.from materializes the grammar kind iterable once during matcher construction.
      "unicorn/prefer-spread": "off",
    },
  },
  {
    files: ["src/eslint/local/vendor/eslint-stylistic/padding-line-options.d.ts"],
    name: "lint/vendor/padding-line-options",
    rules: {
      // [standardization] Off (scope): The vendored parser contract keeps exported declarations beside their definitions for upstream patch comparison.
      "import-x/group-exports": "off",
    },
  },
  {
    files: ["src/eslint/node/index.ts"],
    name: "lint/node-composition",
    rules: {
      // [standardization] Off (compatibility): Node's required __dirname and __filename global keys retain their exact spelling; every other baseline naming selector remains active.
      "@typescript-eslint/naming-convention": ["error", ...ruleOptions.typescript["@typescript-eslint/naming-convention"], { format: [], modifiers: ["requiresQuotes"], selector: "objectLiteralProperty" }, { filter: "^__(dirname|filename)$", format: [], selector: "objectLiteralProperty" }],
      // [standardization] Off (compatibility): The n binding preserves eslint-plugin-n's required default-export name; the authoritative minimum identifier length remains active for every other identifier.
      "id-length": ["error", { ...ruleOptions.base["id-length"][0], exceptions: ["n"] }],
    },
  },
);

export default config;
