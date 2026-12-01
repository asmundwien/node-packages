import { AST_NODE_TYPES } from "@typescript-eslint/utils";
import { defineConfig } from "eslint/config";

import { ruleOptions, setup } from "@asmundwien/lint/eslint";

const [magicNumberOptions] = ruleOptions.typescript["@typescript-eslint/no-magic-numbers"];
const [readonlyParameterOptions] = ruleOptions.typescript["@typescript-eslint/prefer-readonly-parameter-types"];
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

const configFileLineLimit = 2000;

const config = defineConfig(
  setup({
    runtime: "node",
    tsconfigRootDir: import.meta.dirname,
  }),
  // [layer] Declarative rule settings; excludes registries, plugin assembly and implementations; because external rule identifiers require quoted dictionary keys.
  {
    files: ["src/eslint/**/*-rules.ts"],
    ignores: ["**/*.test.ts"],
    name: "lint/layers/rule-settings",
    rules: {
      // [standardization] Off (compatibility): Rule and option dictionaries retain quote-required external keys; every other baseline naming selector remains active.
      "@typescript-eslint/naming-convention": ["error", ...ruleOptions.typescript["@typescript-eslint/naming-convention"], { format: [], modifiers: ["requiresQuotes"], selector: "objectLiteralProperty" }],
    },
  },
  // [layer] Plugin rule registries; excludes rule settings, composition and implementations; because plugin registration uses external kebab-case rule identifiers.
  {
    files: ["src/eslint/**/*-registry.ts"],
    ignores: ["**/*.test.ts"],
    name: "lint/layers/rule-registries",
    rules: {
      // [standardization] Off (compatibility): Registered rule names retain their required quoted spelling; bindings and ordinary properties retain baseline naming checks.
      "@typescript-eslint/naming-convention": ["error", ...ruleOptions.typescript["@typescript-eslint/naming-convention"], { format: [], modifiers: ["requiresQuotes"], selector: "objectLiteralProperty" }],
    },
  },
  // [layer] ESLint policy and plugin composition; excludes dictionaries and implementation modules; because index modules compose external plugin namespaces and resolver settings.
  {
    files: ["src/eslint/**/index.ts"],
    name: "lint/layers/policy-composition",
    rules: {
      // [standardization] Off (compatibility): Composition retains quote-required namespace and settings keys without relaxing other naming selectors.
      "@typescript-eslint/naming-convention": ["error", ...ruleOptions.typescript["@typescript-eslint/naming-convention"], { format: [], modifiers: ["requiresQuotes"], selector: "objectLiteralProperty" }],
    },
  },
  // [layer] Colocated unit tests; excludes production modules and test-runner adapters; because test files import the exact development-only Vitest runner.
  {
    files: ["src/**/*.test.ts"],
    name: "lint/layers/unit-tests",
    rules: {
      // [correctness] Off (compatibility): Only the vitest package is an accepted unpublished import; unrelated development dependencies remain checked.
      "n/no-unpublished-import": ["error", { allowModules: ["vitest"] }],
    },
  },
  // [layer] Native ESLint rule tests; excludes production code and non-RuleTester suites; because RuleTester registers cases during collection and uses native null fixtures.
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
  // [layer] Native test-runner adapters; excludes test cases and production syntax analysis; because adapters bridge mutable anonymous RuleTester signatures to Vitest collection.
  {
    files: ["src/eslint/local/test/*-tester.ts"],
    name: "lint/layers/test-runner-adapters",
    rules: {
      // [architectural-prevention] Off (compatibility): RuleTester.run accepts an anonymous mutable case-collection object that provenance-qualified named-type selectors cannot identify; caller-owned property mutation remains prohibited.
      "@typescript-eslint/prefer-readonly-parameter-types": "off",
      // [correctness] Off (compatibility): The collection bridge imports only the exact development-only vitest module; other unpublished imports remain checked.
      "n/no-unpublished-import": ["error", { allowModules: ["vitest"] }],
    },
  },
  // [layer] Native ESLint visitors; excludes tests, shared analysis and settings; because parser visitor dispatch requires PascalCase node kinds and quoted selectors.
  {
    files: ["src/eslint/local/rules/*.ts", "src/eslint/local/effect/rules/*.ts"],
    ignores: ["**/*.test.ts"],
    name: "lint/layers/native-visitors",
    rules: {
      // [standardization] Off (compatibility): AST visitor methods and properties accept PascalCase kinds and quoted selectors; bindings and other identifiers retain all baseline selectors.
      "@typescript-eslint/naming-convention": ["error", ...ruleOptions.typescript["@typescript-eslint/naming-convention"], { format: ["camelCase", "PascalCase"], selector: ["objectLiteralMethod", "objectLiteralProperty"] }, { format: [], modifiers: ["requiresQuotes"], selector: ["objectLiteralMethod", "objectLiteralProperty"] }],
    },
  },
  // [layer] Native AST and lexical-scope adapters; excludes tests, runner adapters and policy composition; because syntax analysis reads parser-owned graphs and preserves native absence protocols.
  {
    files: ["src/eslint/local/rules/*.ts", "src/eslint/local/effect/rules/*.ts", "src/eslint/local/shared/*.ts", "src/eslint/local/effect/shared/*.ts", "src/eslint/local/types.ts", "src/eslint/local/vendor/eslint-stylistic/*-ast.ts", "src/eslint/local/vendor/eslint-stylistic/create-*-rule.ts"],
    ignores: ["**/*.test.ts"],
    name: "lint/layers/native-ast-adapters",
    rules: {
      // [architectural-prevention] Off (compatibility): Package-qualified parser declarations and the file-qualified Context facade retain native graph inputs whose mapped SourceCode fields obscure provenance. File-qualified readonly lexical graphs contain parser-owned nodes, and LocalNames contains only booleans; generic collections and unrelated project payloads retain deep readonly checks.
      "@typescript-eslint/prefer-readonly-parameter-types": ["error", {
        ...readonlyParameterOptions,
        allow: [
          {
            from: "package",
            name: [
              ...Object.values(AST_NODE_TYPES),
              "AccessorPropertyComputedName", "AccessorPropertyNonComputedName",
              "ArrowFunctionExpressionWithBlockBody", "ArrowFunctionExpressionWithExpressionBody",
              "BaseNode", "BigIntLiteral", "BlockComment", "BooleanLiteral", "BooleanToken",
              "Comment", "Expression", "FunctionLike", "Node", "ObjectLiteralElement", "Parameter", "PropertyName", "Token", "TypeElement", "TypeNode",
              "ClassDeclarationWithName", "ClassDeclarationWithOptionalName", "ConstDeclaration",
              "ExportNamedDeclarationWithoutSourceWithMultiple", "ExportNamedDeclarationWithoutSourceWithSingle", "ExportNamedDeclarationWithSource",
              "ExportSpecifierWithIdentifierLocal", "ExportSpecifierWithStringOrLiteralLocal",
              "FunctionDeclarationWithName", "FunctionDeclarationWithOptionalName",
              "IdentifierToken", "JSXIdentifierToken", "JSXTextToken", "KeywordToken",
              "LetOrVarDeclaredDeclaration", "LetOrVarNonDeclaredDeclaration", "LineComment",
              "MemberExpressionComputedName", "MemberExpressionNonComputedName",
              "MethodDefinitionComputedName", "MethodDefinitionConstructor", "MethodDefinitionNonComputedName",
              "NullLiteral", "NullToken", "NumberLiteral", "NumericToken",
              "ObjectExpressionAccessorComputedName", "ObjectExpressionAccessorNonComputedName",
              "ObjectExpressionMethodComputedName", "ObjectExpressionMethodNonComputedName",
              "ObjectExpressionPropertyComputedName", "ObjectExpressionPropertyNonComputedName", "ObjectExpressionPropertyShorthand",
              "ObjectPatternPropertyComputedName", "ObjectPatternPropertyNonComputedName", "ObjectPatternPropertyShorthand",
              "Position", "PrivateIdentifierToken", "PrivateInExpression",
              "PropertyDefinitionComputedName", "PropertyDefinitionNonComputedName", "PunctuatorToken",
              "RegExpLiteral", "RegularExpressionToken", "SourceLocation", "StringLiteral", "StringToken", "SymmetricBinaryExpression", "TemplateToken",
              "TSAbstractAccessorPropertyComputedName", "TSAbstractAccessorPropertyNonComputedName",
              "TSAbstractMethodDefinitionComputedName", "TSAbstractMethodDefinitionConstructor", "TSAbstractMethodDefinitionNonComputedName",
              "TSAbstractPropertyDefinitionComputedName", "TSAbstractPropertyDefinitionNonComputedName",
              "TSDeclareFunctionNoDeclare", "TSDeclareFunctionWithDeclare",
              "TSImportEqualsNamespaceDeclaration", "TSImportEqualsRequireDeclaration",
              "TSMethodSignatureComputedName", "TSMethodSignatureNonComputedName",
              "TSModuleDeclarationGlobal", "TSModuleDeclarationModuleWithIdentifierId", "TSModuleDeclarationModuleWithStringIdDeclared", "TSModuleDeclarationModuleWithStringIdNotDeclared", "TSModuleDeclarationNamespace",
              "TSPropertySignatureComputedName", "TSPropertySignatureNonComputedName",
              "TSTypePredicateNoAsserts", "TSTypePredicateWithAsserts",
              "UnaryExpressionBitwiseNot", "UnaryExpressionDelete", "UnaryExpressionMinus", "UnaryExpressionNot", "UnaryExpressionPlus", "UnaryExpressionSpecific", "UnaryExpressionTypeof", "UnaryExpressionVoid",
              "UsingInForOfDeclaration", "UsingInForOfDeclarator", "UsingInNormalContextDeclaration", "UsingInNormalContextDeclarator",
              "VariableDeclaratorDefiniteAssignment", "VariableDeclaratorMaybeInit", "VariableDeclaratorNoInit",
              "YieldNoStarExpression", "YieldStarExpression",
            ],
            package: "@typescript-eslint/types",
          },
          { from: "package", name: ["SourceCode", "RuleContext", "RuleListener", "Program"], package: "@typescript-eslint/utils" },
          { from: "package", name: ["Variable", "ESLintScopeVariable", "Reference", "Scope"], package: "@typescript-eslint/scope-manager" },
          { from: "package", name: ["SourceCode", "RuleContext", "RuleModule", "RuleListener", "LanguageOptions", "Config", "LooseRuleDefinition"], package: "eslint" },
          { from: "package", name: ["Node", "BaseNode", "Program"], package: "estree" },
          { from: "file", name: "Context", path: "src/eslint/local/types.ts" },
          { from: "file", name: ["TypeAliasEnvironment", "Substitutions", "ResolutionPath"], path: "src/eslint/local/shared/type-alias-resolution.ts" },
          { from: "file", name: ["TypeAliasEnvironment", "ResolutionPath"], path: "src/eslint/local/shared/dictionary-types.ts" },
          { from: "file", name: "LocalNames", path: "src/eslint/local/rules/prefer-direct-named-exports.ts" },
        ],
      }],
      // [correctness] Off (compatibility): Native absent-node guards may equate null and undefined; every comparison unrelated to null remains strict.
      "eqeqeq": ["error", "always", { null: "ignore" }],
      // [correctness] Off (compatibility): Native guards may test null together with undefined; eqeqeq still rejects every other coercive comparison.
      "no-eq-null": "off",
      // [standardization] Off (compatibility): ESTree and lexical-scope APIs use null for absent nodes; these adapters preserve the framework's protocol.
      "unicorn/no-null": "off",
    },
  },
  // [layer] Native syntax and option predicates; excludes visitor implementations, tests and policy composition; because boundary helpers classify parser values through explicitly annotated type guards.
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
    files: ["eslint.config.mjs"],
    name: "lint/eslint-config",
    rules: {
      // [architectural-prevention] Off (scope): A 2000-line ceiling keeps explicit implementation exceptions together while bounding configuration growth.
      "max-lines": ["error", configFileLineLimit],
    },
  },
  {
    files: ["src/eslint/import-resolution.ts"],
    name: "lint/import-resolution",
    rules: {
      // [standardization] Off (compatibility): Resolver settings require quote-only import-x keys; every other baseline naming selector remains active.
      "@typescript-eslint/naming-convention": ["error", ...ruleOptions.typescript["@typescript-eslint/naming-convention"], { format: [], modifiers: ["requiresQuotes"], selector: "objectLiteralProperty" }],
    },
  },
  {
    files: ["src/eslint/local/effect/rules/prefer-effect-match.ts"],
    name: "lint/local/effect/prefer-effect-match",
    rules: {
      // [architectural-prevention] Off (scope): Twenty-five statements keep the reviewed conditional traversal together while bounding function responsibilities.
      "max-statements": ["error", traversalStatementLimit],
    },
  },
  {
    files: ["src/eslint/local/local-registry.ts"],
    name: "lint/local/registry",
    rules: {
      // [architectural-prevention] Off (scope): Twenty-four dependencies bound the reviewed registry's explicit rule imports without splitting its registration contract.
      "import-x/max-dependencies": ["error", { ...ruleOptions.base["import-x/max-dependencies"][0], max: 24 }],
    },
  },
  {
    files: ["src/eslint/local/rules/filename-matches-export.ts"],
    name: "lint/local/filename-matches-export",
    rules: {
      // [architectural-prevention] Off (scope): Private collectors pass fresh per-file export maps and a locally constructed mutable filename descriptor; this local ownership exception does not exempt other project-owned input contracts.
      "@typescript-eslint/prefer-readonly-parameter-types": "off",
    },
  },
  {
    files: ["src/eslint/local/rules/no-known-value-widening.ts"],
    name: "lint/local/no-known-value-widening",
    rules: {
      // [architectural-prevention] Off (scope): Four parameters keep parser nodes and lexical analysis state explicit while retaining a reviewed arity ceiling.
      "@typescript-eslint/max-params": ["error", { max: analysisParameterLimit }],
      // [architectural-prevention] Off (scope): A 550-line ceiling retains the related evidence classifiers and shared state while bounding module growth.
      "max-lines": ["error", knownValueFileLineLimit],
      // [architectural-prevention] Off (scope): A 175-line ceiling keeps the evidence visitors in one factory while bounding function size.
      "max-lines-per-function": ["error", visitorLineLimit],
      // [architectural-prevention] Off (scope): Twenty-five statements bound the reviewed evidence traversal algorithms.
      "max-statements": ["error", traversalStatementLimit],
    },
  },
  {
    files: ["src/eslint/local/rules/no-object-parameters.ts"],
    name: "lint/local/no-object-parameters",
    rules: {
      // [architectural-prevention] Off (scope): A 75-line ceiling retains the complete parameter visitor factory while bounding function size.
      "max-lines-per-function": ["error", compactVisitorLineLimit],
    },
  },
  {
    files: ["src/eslint/local/rules/no-reduce-accumulator-copy.ts"],
    name: "lint/local/no-reduce-accumulator-copy",
    rules: {
      // [architectural-prevention] Off (scope): Four parameters keep reducer syntax and lexical state explicit while retaining a reviewed arity ceiling.
      "@typescript-eslint/max-params": ["error", { max: analysisParameterLimit }],
      // [standardization] Off (scope): Two denotes reducer arity in this reviewed algorithm; every authoritative baseline magic-number option remains active.
      "@typescript-eslint/no-magic-numbers": ["error", { ...magicNumberOptions, ignore: [...magicNumberOptions.ignore, pairSize] }],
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
      // [architectural-prevention] Off (scope): A 75-line ceiling retains the complete return-type visitor factory while bounding function size.
      "max-lines-per-function": ["error", compactVisitorLineLimit],
    },
  },
  {
    files: ["src/eslint/local/rules/no-widen-then-assert.ts"],
    name: "lint/local/no-widen-then-assert",
    rules: {
      // [architectural-prevention] Off (scope): Four parameters keep parser nodes and widening evidence explicit while retaining a reviewed arity ceiling.
      "@typescript-eslint/max-params": ["error", { max: analysisParameterLimit }],
      // [standardization] Off (scope): Two denotes reviewed adjacent syntax boundaries; every authoritative baseline magic-number option remains active.
      "@typescript-eslint/no-magic-numbers": ["error", { ...magicNumberOptions, ignore: [...magicNumberOptions.ignore, pairSize] }],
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
    files: ["src/eslint/local/rules/require-canonical-string-domain.ts"],
    name: "lint/local/require-canonical-string-domain",
    rules: {
      // [architectural-prevention] Off (scope): DomainAnalysis owns fresh per-program maps and sets that private validation helpers populate; this reviewed local-state lifecycle is separate from native parser inputs.
      "@typescript-eslint/prefer-readonly-parameter-types": "off",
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
      // [architectural-prevention] Off (compatibility): The reviewed upstream engine passes mutable generated selector options, anonymous node-kind arrays and locally owned token-pair tuples that named provenance selectors cannot identify; other modules retain readonly input checks.
      "@typescript-eslint/prefer-readonly-parameter-types": "off",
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
      // [standardization] Off (compatibility): Node's exact __dirname and __filename global keys supplement the quoted settings-key allowance; other baseline naming selectors remain active.
      "@typescript-eslint/naming-convention": ["error", ...ruleOptions.typescript["@typescript-eslint/naming-convention"], { format: [], modifiers: ["requiresQuotes"], selector: "objectLiteralProperty" }, { filter: "^__(dirname|filename)$", format: [], selector: "objectLiteralProperty" }],
      // [standardization] Off (compatibility): The n binding preserves eslint-plugin-n's required default-export name; the authoritative minimum identifier length remains active for every other identifier.
      "id-length": ["error", { ...ruleOptions.base["id-length"][0], exceptions: ["n"] }],
    },
  },
);

export default config;
