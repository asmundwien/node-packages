import { defineConfig } from "eslint/config";

import { ruleOptions, setup } from "@asmundwien/lint/eslint";

const [magicNumberOptions] = ruleOptions.typescript["@typescript-eslint/no-magic-numbers"];
const [exhaustiveSwitchOptions] = ruleOptions.typescript["@typescript-eslint/switch-exhaustiveness-check"];

const pairSize = 2;

const classifierComplexityLimit = 30;
const analysisParameterLimit = 4;
const traversalStatementLimit = 25;
const dictionaryStatementLimit = 50;
const visitorLineLimit = 175;
const classifierLineLimit = 100;
const compactVisitorLineLimit = 75;
const knownValueFileLineLimit = 550;
const dictionaryFileLineLimit = 700;
const wideningFileLineLimit = 450;
const aliasFileLineLimit = 350;
const grammarFileLineLimit = 1100;
const grammarFunctionLineLimit = 350;

const config = defineConfig(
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
  // [layer] Implement syntax-based diagnostics; covers native ESLint visitors; excludes tests, shared analysis and settings.
  {
    files: ["src/eslint/local/rules/*.ts", "src/eslint/local/effect/rules/*.ts"],
    ignores: ["**/*.test.ts"],
    name: "lint/layers/native-visitors",
    rules: {
      // [standardization] Off (compatibility): AST visitor methods and properties accept PascalCase kinds and quoted selectors; bindings and other identifiers retain all baseline selectors.
      "@typescript-eslint/naming-convention": ["error", ...ruleOptions.typescript["@typescript-eslint/naming-convention"], { format: ["camelCase", "PascalCase"], selector: ["objectLiteralMethod", "objectLiteralProperty"] }, { format: [], modifiers: ["requiresQuotes"], selector: ["objectLiteralMethod", "objectLiteralProperty"] }],
    },
  },
  // [layer] Analyze native ESLint syntax and lexical bindings; covers rule implementations, shared analysis and vendored syntax helpers; excludes tests, runner adapters and policy composition.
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
    files: ["src/eslint/local/rules/no-known-value-widening.ts"],
    name: "lint/local/no-known-value-widening",
    rules: {
      // [architectural-prevention] Off (scope): Initializer evidence and predicate-argument evidence intentionally differ in their treatment of declared types; keeping both policies beside their listeners permits a larger 550-line review unit.
      "max-lines": ["error", knownValueFileLineLimit],
      // [architectural-prevention] Off (scope): Program initialization and the environment-dependent listener table stay in one factory; the 175-line ceiling counts nested adapters and also applies to ordinary functions in this file.
      "max-lines-per-function": ["error", visitorLineLimit],
      // [architectural-prevention] Off (scope): Evidence walks track stable const bindings and cycles, while predicate arguments also honor declared types and return contracts; 25 statements keep each walk explicit but also allow that budget for other functions here.
      "max-statements": ["error", traversalStatementLimit],
    },
  },
  {
    files: ["src/eslint/local/rules/no-object-parameters.ts"],
    name: "lint/local/no-object-parameters",
    rules: {
      // [architectural-prevention] Off (scope): Program initialization and all parameter-node listeners share one type environment; the 75-line ceiling includes the registration table and nested checker, and also applies to ordinary functions in this file.
      "max-lines-per-function": ["error", compactVisitorLineLimit],
    },
  },
  {
    files: ["src/eslint/local/rules/no-reduce-accumulator-copy.ts"],
    name: "lint/local/no-reduce-accumulator-copy",
    rules: {
      // [architectural-prevention] Off (scope): Four parameters keep reducer syntax and lexical state explicit while retaining a reviewed arity ceiling.
      "@typescript-eslint/max-params": ["error", { max: analysisParameterLimit }],
      // [architectural-prevention] Off (scope): A 75-line ceiling retains the reducer visitor factory while bounding function size.
      "max-lines-per-function": ["error", compactVisitorLineLimit],
      // [architectural-prevention] Off (scope): Twenty-five statements bound the reviewed accumulator traversal.
      "max-statements": ["error", traversalStatementLimit],
    },
  },
  {
    files: ["src/eslint/local/rules/no-unknown-returns.ts"],
    name: "lint/local/no-unknown-returns",
    rules: {
      // [architectural-prevention] Off (scope): Alias-aware return checks and all return-node listeners share one type environment; the 75-line ceiling includes nested checks and registrations, and also applies to ordinary functions in this file.
      "max-lines-per-function": ["error", compactVisitorLineLimit],
    },
  },
  {
    files: ["src/eslint/local/rules/no-widen-then-assert.ts"],
    name: "lint/local/no-widen-then-assert",
    rules: {
      // [architectural-prevention] Off (scope): Four parameters keep parser nodes and widening evidence explicit while retaining a reviewed arity ceiling.
      "@typescript-eslint/max-params": ["error", { max: analysisParameterLimit }],
      // [correctness] Off (compatibility): The reviewed object-type classifier returns false for unsupported AST kinds; other baseline exhaustiveness options remain active.
      "@typescript-eslint/switch-exhaustiveness-check": ["error", { ...exhaustiveSwitchOptions, considerDefaultExhaustiveForUnions: true }],
      // [architectural-prevention] Off (scope): Complexity 30 bounds the reviewed syntax-dispatch algorithm.
      "complexity": ["error", classifierComplexityLimit],
      // [architectural-prevention] Off (scope): A 450-line ceiling retains the widening-analysis lifecycle while bounding module growth.
      "max-lines": ["error", wideningFileLineLimit],
      // [architectural-prevention] Off (scope): A 75-line ceiling retains each widening evidence classifier while bounding function size.
      "max-lines-per-function": ["error", compactVisitorLineLimit],
      // [architectural-prevention] Off (scope): Twenty-five statements bound the reviewed widening traversals.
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
    files: ["src/eslint/local/shared/array-method.ts"],
    name: "lint/local/shared/array-method",
    rules: {
      // [architectural-prevention] Off (scope): Twenty-five statements bound the reviewed array-binding and fresh-accumulator traversal.
      "max-statements": ["error", traversalStatementLimit],
    },
  },
  {
    files: ["src/eslint/local/shared/dictionary-types.ts"],
    name: "lint/local/shared/dictionary-types",
    rules: {
      // [architectural-prevention] Off (scope): Four parameters keep type nodes and alias-resolution state explicit while retaining a reviewed arity ceiling.
      "@typescript-eslint/max-params": ["error", { max: analysisParameterLimit }],
      // [correctness] Off (compatibility): Alias classifiers use hoisted mutually recursive declarations; variable ordering remains checked.
      "@typescript-eslint/no-use-before-define": ["error", { functions: false, typedefs: false }],
      // [architectural-prevention] Off (scope): Complexity 30 bounds the reviewed dictionary and widening syntax dispatch.
      "complexity": ["error", classifierComplexityLimit],
      // [architectural-prevention] Off (scope): A 700-line ceiling keeps the dictionary and widening classifiers together while bounding module growth.
      "max-lines": ["error", dictionaryFileLineLimit],
      // [architectural-prevention] Off (scope): A 100-line ceiling bounds each cohesive alias classifier.
      "max-lines-per-function": ["error", classifierLineLimit],
      // [architectural-prevention] Off (scope): Fifty statements bound alias-resolution state machines whose explicit loop state avoids recursive call-stack growth.
      "max-statements": ["error", dictionaryStatementLimit],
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
    files: ["src/eslint/local/shared/lexical-type-parameters.ts"],
    name: "lint/local/shared/lexical-type-parameters",
    rules: {
      // [architectural-prevention] Off (scope): Twenty-five statements bound lexical type-parameter traversal without merging other analysis responsibilities.
      "max-statements": ["error", traversalStatementLimit],
    },
  },
  {
    files: ["src/eslint/local/shared/type-alias-resolution.ts"],
    name: "lint/local/shared/type-alias-resolution",
    rules: {
      // [architectural-prevention] Off (scope): Four parameters keep alias substitutions and resolution state explicit while retaining a reviewed arity ceiling.
      "@typescript-eslint/max-params": ["error", { max: analysisParameterLimit }],
      // [architectural-prevention] Off (scope): A 350-line ceiling retains lexical bindings and alias environments together while bounding module growth.
      "max-lines": ["error", aliasFileLineLimit],
      // [architectural-prevention] Off (scope): Twenty-five statements bound the reviewed lexical alias-resolution traversal.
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
