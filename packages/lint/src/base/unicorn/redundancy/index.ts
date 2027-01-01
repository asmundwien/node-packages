import { unicornRedundancyRulesOptions } from "./options.ts";

import type { Linter } from "eslint";

export const unicornRedundancyRules = {
  // [standardization] Omit redundant Boolean() in array predicates so reviewers see the predicate itself; core separately covers boolean control contexts.
  "unicorn/no-useless-boolean-cast": ["error", ...unicornRedundancyRulesOptions["unicorn/no-useless-boolean-cast"]],

  // [standardization] Remove coercions of values already in the target type so reviewers do not infer an actual representation change.
  "unicorn/no-useless-coercion": ["error", ...unicornRedundancyRulesOptions["unicorn/no-useless-coercion"]],

  // [standardization] Omit ineffective collection arguments and fallbacks so constructor inputs express actual initial contents.
  "unicorn/no-useless-collection-argument": [
    "error",
    ...unicornRedundancyRulesOptions["unicorn/no-useless-collection-argument"],
  ],

  // [standardization] Combine adjacent literal fragments so reviewers read the resulting text directly rather than reconstructing concatenation.
  "unicorn/no-useless-concat": ["error", ...unicornRedundancyRulesOptions["unicorn/no-useless-concat"]],

  // [standardization] Remove redundant continue statements so explicit loop exits identify control flow that changes execution.
  "unicorn/no-useless-continue": ["error", ...unicornRedundancyRulesOptions["unicorn/no-useless-continue"]],

  // [standardization] Delete optional properties directly in matched cases so reviewers do not infer that a redundant existence guard changes behavior.
  "unicorn/no-useless-delete-check": ["error", ...unicornRedundancyRulesOptions["unicorn/no-useless-delete-check"]],

  // [standardization] Omit redundant captureStackTrace() calls so manual stack handling identifies cases that actually need customization.
  "unicorn/no-useless-error-capture-stack-trace": [
    "error",
    ...unicornRedundancyRulesOptions["unicorn/no-useless-error-capture-stack-trace"],
  ],

  // [standardization] Omit object-spread fallbacks that cannot affect the result so reviewers do not infer a required absence-handling branch.
  "unicorn/no-useless-fallback-in-spread": [
    "error",
    ...unicornRedundancyRulesOptions["unicorn/no-useless-fallback-in-spread"],
  ],

  // [standardization] Omit length guards made redundant by the matched array operation so reviewers inspect only conditions that change behavior.
  "unicorn/no-useless-length-check": ["error", ...unicornRedundancyRulesOptions["unicorn/no-useless-length-check"]],

  // [standardization] Remove ineffective boolean operands so reviewers can read the effective logical condition directly.
  "unicorn/no-useless-logical-operand": [
    "error",
    ...unicornRedundancyRulesOptions["unicorn/no-useless-logical-operand"],
  ],

  // [standardization] Return or throw directly in supported async contexts so redundant promise settlement wrappers do not obscure the outcome.
  "unicorn/no-useless-promise-resolve-reject": [
    "error",
    ...unicornRedundancyRulesOptions["unicorn/no-useless-promise-resolve-reject"],
  ],

  // [standardization] Omit spreads that add no behavior so reviewers can distinguish necessary iterable expansion from redundant syntax.
  "unicorn/no-useless-spread": ["error", ...unicornRedundancyRulesOptions["unicorn/no-useless-spread"]],

  // [standardization] Remove switch cases equivalent to the default path so reviewers inspect only branches with distinct behavior.
  "unicorn/no-useless-switch-case": ["error", ...unicornRedundancyRulesOptions["unicorn/no-useless-switch-case"]],

  // [standardization] Remove redundant template expressions so reviewers can read literal text without tracing needless interpolation.
  "unicorn/no-useless-template-literals": [
    "error",
    ...unicornRedundancyRulesOptions["unicorn/no-useless-template-literals"],
  ],

  // [standardization] Omit ineffective explicit undefined values so visible absence handling identifies cases that change the contract.
  "unicorn/no-useless-undefined": ["error", ...unicornRedundancyRulesOptions["unicorn/no-useless-undefined"]],
} satisfies Linter.RulesRecord;

export { unicornRedundancyRulesOptions } from "./options.ts";
