import { unicornSimplificationRulesOptions } from "./options.ts";

import type { Linter } from "eslint";

export const unicornSimplificationRules = {
  // [standardization] Combine equivalent comparisons of the same operands so reviewers inspect one relation instead of redundant logical alternatives.
  "unicorn/no-double-comparison": ["error", ...unicornSimplificationRulesOptions["unicorn/no-double-comparison"]],

  // [standardization] Use direct complementary array predicates so reviewers do not have to invert a negated predicate call mentally.
  "unicorn/no-negated-array-predicate": [
    "error",
    ...unicornSimplificationRulesOptions["unicorn/no-negated-array-predicate"],
  ],

  // [standardization] Use direct comparison operators so reviewers read the tested relation without an outer negation.
  "unicorn/no-negated-comparison": ["error", ...unicornSimplificationRulesOptions["unicorn/no-negated-comparison"]],

  // [standardization] Compare boolean relationships directly so an operand's negation does not obscure the intended equality test.
  "unicorn/no-negation-in-equality-check": [
    "error",
    ...unicornSimplificationRulesOptions["unicorn/no-negation-in-equality-check"],
  ],

  // [standardization] Remove comparisons already implied by an equality guard so reviewers inspect only conditions that affect the outcome.
  "unicorn/no-redundant-comparison": ["error", ...unicornSimplificationRulesOptions["unicorn/no-redundant-comparison"]],

  // [standardization] Compare operands directly rather than subtracting against zero so reviewers read the relation without reconstructing arithmetic.
  "unicorn/no-subtraction-comparison": [
    "error",
    ...unicornSimplificationRulesOptions["unicorn/no-subtraction-comparison"],
  ],

  // [standardization] Omit flat()'s default depth of one so ordinary shallow flattening has one selected spelling.
  "unicorn/no-unnecessary-array-flat-depth": [
    "error",
    ...unicornSimplificationRulesOptions["unicorn/no-unnecessary-array-flat-depth"],
  ],

  // [standardization] Use map() when no flattening is needed so reviewers do not infer a nested-array contract that the callback never produces.
  "unicorn/no-unnecessary-array-flat-map": [
    "error",
    ...unicornSimplificationRulesOptions["unicorn/no-unnecessary-array-flat-map"],
  ],

  // [standardization] Omit redundant splice counts where supported so full-tail deletion has one recognizable expression.
  "unicorn/no-unnecessary-array-splice-count": [
    "error",
    ...unicornSimplificationRulesOptions["unicorn/no-unnecessary-array-splice-count"],
  ],

  // [standardization] Use boolean conditions directly where equivalent so reviewers need not decode redundant true or false comparisons.
  "unicorn/no-unnecessary-boolean-comparison": [
    "error",
    ...unicornSimplificationRulesOptions["unicorn/no-unnecessary-boolean-comparison"],
  ],

  // [standardization] Omit arguments equal to defaults so explicit call arguments identify actual deviations from the API's default contract.
  "unicorn/no-unnecessary-default-arguments": [
    "error",
    ...unicornSimplificationRulesOptions["unicorn/no-unnecessary-default-arguments"],
  ],

  // [standardization] Omit fetch options that repeat defaults so reviewers can distinguish intentional transport choices from redundant configuration.
  "unicorn/no-unnecessary-fetch-options": [
    "error",
    ...unicornSimplificationRulesOptions["unicorn/no-unnecessary-fetch-options"],
  ],

  // [standardization] Omit unnecessary globalThis qualification so explicit global access identifies cases that actually require it.
  "unicorn/no-unnecessary-global-this": [
    "error",
    ...unicornSimplificationRulesOptions["unicorn/no-unnecessary-global-this"],
  ],

  // [standardization] Collapse equivalent nested ternary branches so reviewers do not infer an extra decision that never changes the value.
  "unicorn/no-unnecessary-nested-ternary": [
    "error",
    ...unicornSimplificationRulesOptions["unicorn/no-unnecessary-nested-ternary"],
  ],

  // [standardization] Use supported builtins rather than redundant polyfills so generated code follows the selected runtime API contract.
  "unicorn/no-unnecessary-polyfills": [
    "error",
    ...unicornSimplificationRulesOptions["unicorn/no-unnecessary-polyfills"],
  ],

  // [standardization] Omit redundant slice end arguments so copying through the end has one selected expression.
  "unicorn/no-unnecessary-slice-end": [
    "error",
    ...unicornSimplificationRulesOptions["unicorn/no-unnecessary-slice-end"],
  ],

  // [standardization] Use simpler matched array operations instead of splice() so reviewers can identify the required mutation without interpreting general-purpose arguments.
  "unicorn/no-unnecessary-splice": ["error", ...unicornSimplificationRulesOptions["unicorn/no-unnecessary-splice"]],

  // [standardization] Omit trimming made irrelevant by the matched prefix or suffix test so reviewers inspect only operations that affect the result.
  "unicorn/no-unnecessary-string-trim": [
    "error",
    ...unicornSimplificationRulesOptions["unicorn/no-unnecessary-string-trim"],
  ],

  // [standardization] Remove redundant decimal zeros so equivalent numbers use one searchable spelling.
  "unicorn/no-zero-fractions": ["error", ...unicornSimplificationRulesOptions["unicorn/no-zero-fractions"]],
} satisfies Linter.RulesRecord;

export { unicornSimplificationRulesOptions } from "./options.ts";
