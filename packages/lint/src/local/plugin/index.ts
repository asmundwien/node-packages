import { noArrayFilterMapRule } from "./array-iteration/no-array-filter-map.ts";
import { noReduceAccumulatorCopyRule } from "./array-iteration/no-reduce-accumulator-copy.ts";
import { requireCanonicalStringDomainRule } from "./canonical-string-domain/require-canonical-string-domain.ts";
import { requireColocatedUnitTestsRule } from "./colocated-tests/require-colocated-unit-tests.ts";
import { noUnsafeDictionaryTypeRule } from "./dictionary-contracts/no-unsafe-dictionary-type.ts";
import { filenameMatchesExportRule } from "./filename-matches-export.ts";
import { noChainedTypeAssertionsRule } from "./no-chained-type-assertions.ts";
import { noModuleMockingRule } from "./no-module-mocking.ts";
import { noObjectParametersRule } from "./no-object-parameters.ts";
import { noRuntimeTypeofRule } from "./no-runtime-typeof.ts";
import { noUnknownParametersRule } from "./no-unknown-parameters.ts";
import { noUnknownReturnsRule } from "./no-unknown-returns.ts";
import { noUnknownTypeAliasesRule } from "./no-unknown-type-aliases.ts";
import { preferDirectNamedExportsRule } from "./prefer-direct-named-exports.ts";
import { noReflectApplyRule, noReflectGetRule } from "./reflect-methods.ts";
import { requireSafetyCommentForTypeAssertionRule } from "./require-safety-comment-for-type-assertion.ts";
import { noKnownValueWideningRule } from "./value-widening/no-known-value-widening.ts";
import { noWidenThenAssertRule } from "./value-widening/no-widen-then-assert.ts";

import type { TSESLint } from "@typescript-eslint/utils";
import type { ESLint } from "eslint";

const plugin: TSESLint.FlatConfig.Plugin = {
  meta: { name: "@asmundwien/lint/local" },
  rules: {
    "filename-matches-export": filenameMatchesExportRule,
    "no-array-filter-map": noArrayFilterMapRule,
    "no-chained-type-assertions": noChainedTypeAssertionsRule,
    "no-known-value-widening": noKnownValueWideningRule,
    "no-module-mocking": noModuleMockingRule,
    "no-object-parameters": noObjectParametersRule,
    "no-reduce-accumulator-copy": noReduceAccumulatorCopyRule,
    "no-reflect-apply": noReflectApplyRule,
    "no-reflect-get": noReflectGetRule,
    "no-runtime-typeof": noRuntimeTypeofRule,
    "no-unknown-parameters": noUnknownParametersRule,
    "no-unknown-returns": noUnknownReturnsRule,
    "no-unknown-type-aliases": noUnknownTypeAliasesRule,
    "no-unsafe-dictionary-type": noUnsafeDictionaryTypeRule,
    "no-widen-then-assert": noWidenThenAssertRule,
    "prefer-direct-named-exports": preferDirectNamedExportsRule,
    "require-canonical-string-domain": requireCanonicalStringDomainRule,
    "require-colocated-unit-tests": requireColocatedUnitTestsRule,
    "require-safety-comment-for-type-assertion": requireSafetyCommentForTypeAssertionRule,
  },
};

// SAFETY: Native rule cases verify this JavaScript plugin; the two libraries expose different language-neutral plugin declarations.
export const localPlugin = plugin as ESLint.Plugin;
