import { unicornApiRulesOptions } from "./options.ts";

import type { Linter } from "eslint";

export const unicornApiRules = {
  // [standardization] Name event listener options in an object so reviewers need not decode a positional capture boolean.
  "unicorn/prefer-add-event-listener-options": [
    "error",
    ...unicornApiRulesOptions["unicorn/prefer-add-event-listener-options"],
  ],

  // [standardization] Use AggregateError for collected failures so consumers inspect them through the standard errors property.
  "unicorn/prefer-aggregate-error": ["error", ...unicornApiRulesOptions["unicorn/prefer-aggregate-error"]],

  // [standardization] Use await for asynchronous sequencing so reviewers follow one control-flow style rather than mixed promise chains.
  "unicorn/prefer-await": ["error", ...unicornApiRulesOptions["unicorn/prefer-await"]],

  // [standardization] Spell constant BigInt values as literals so their value and numeric kind are visible without a conversion call.
  "unicorn/prefer-bigint-literals": ["error", ...unicornApiRulesOptions["unicorn/prefer-bigint-literals"]],

  // [standardization] Read Blob data through text() or arrayBuffer() so asynchronous reads use promises rather than FileReader event state.
  "unicorn/prefer-blob-reading-methods": ["error", ...unicornApiRulesOptions["unicorn/prefer-blob-reading-methods"]],

  // [standardization] Use blocks for lexical scoping so reviewers do not mistake an artificial function call for required execution behavior.
  "unicorn/prefer-block-statement-over-iife": [
    "error",
    ...unicornApiRulesOptions["unicorn/prefer-block-statement-over-iife"],
  ],

  // [standardization] Return boolean expressions directly so reviewers need not compare redundant true and false branches.
  "unicorn/prefer-boolean-return": ["error", ...unicornApiRulesOptions["unicorn/prefer-boolean-return"]],

  // [standardization] Declare class fields explicitly so reviewers find instance state with its declarations rather than scattered constructor assignments.
  "unicorn/prefer-class-fields": ["error", ...unicornApiRulesOptions["unicorn/prefer-class-fields"]],

  // [standardization] Use classList.toggle() so conditional class membership has one recognizable DOM operation.
  "unicorn/prefer-classlist-toggle": ["error", ...unicornApiRulesOptions["unicorn/prefer-classlist-toggle"]],

  // [standardization] Combine consecutive guards with identical exits so reviewers inspect one exit condition rather than repeated exit branches.
  "unicorn/prefer-combined-guards": ["error", ...unicornApiRulesOptions["unicorn/prefer-combined-guards"]],

  // [standardization] Use Date.now() for epoch milliseconds so timestamp reads do not masquerade as Date object construction.
  "unicorn/prefer-date-now": ["error", ...unicornApiRulesOptions["unicorn/prefer-date-now"]],

  // [standardization] Put parameter defaults in the signature so reviewers see omitted-argument behavior at the function boundary.
  "unicorn/prefer-default-parameters": ["error", ...unicornApiRulesOptions["unicorn/prefer-default-parameters"]],

  // [standardization] Use append() for DOM insertion so generated code follows the selected multi-node-capable API.
  "unicorn/prefer-dom-node-append": ["error", ...unicornApiRulesOptions["unicorn/prefer-dom-node-append"]],

  // [standardization] Use getHTML() and setHTML() for supported HTML operations so generated code follows the selected DOM API rather than property assignment.
  "unicorn/prefer-dom-node-html-methods": ["error", ...unicornApiRulesOptions["unicorn/prefer-dom-node-html-methods"]],

  // [standardization] Use remove() on the target node so removal does not require repeating its parent relationship.
  "unicorn/prefer-dom-node-remove": ["error", ...unicornApiRulesOptions["unicorn/prefer-dom-node-remove"]],

  // [standardization] Use replaceChildren() so reviewers see child replacement as one named DOM operation.
  "unicorn/prefer-dom-node-replace-children": [
    "error",
    ...unicornApiRulesOptions["unicorn/prefer-dom-node-replace-children"],
  ],

  // [standardization] Use else if for recognized mutually exclusive conditions so reviewers see the branch relationship directly.
  "unicorn/prefer-else-if": ["error", ...unicornApiRulesOptions["unicorn/prefer-else-if"]],

  // [standardization] Escape irregular whitespace so reviewers can distinguish intended characters from invisible source formatting.
  "unicorn/prefer-escaped-irregular-whitespace": [
    "error",
    ...unicornApiRulesOptions["unicorn/prefer-escaped-irregular-whitespace"],
  ],

  // [standardization] Use EventTarget as the selected event API so generated event abstractions follow the same registration contract.
  "unicorn/prefer-event-target": ["error", ...unicornApiRulesOptions["unicorn/prefer-event-target"]],

  // [standardization] Use export-from declarations for reexports so reviewers can distinguish forwarded APIs from locally used imports.
  "unicorn/prefer-export-from": ["error", ...unicornApiRulesOptions["unicorn/prefer-export-from"]],

  // [standardization] Flatten nested min() and max() calls so reviewers inspect the compared values in one argument list.
  "unicorn/prefer-flat-math-min-max": ["error", ...unicornApiRulesOptions["unicorn/prefer-flat-math-min-max"]],

  // [standardization] Use global numeric constants so these values have one spelling distinct from Number conversion and checking methods.
  "unicorn/prefer-global-number-constants": [
    "error",
    ...unicornApiRulesOptions["unicorn/prefer-global-number-constants"],
  ],

  // [standardization] Use globalThis so global access uses the same name across browser, worker, and Node environments.
  "unicorn/prefer-global-this": ["error", ...unicornApiRulesOptions["unicorn/prefer-global-this"]],

  // [standardization] Use identifier import and export specifiers where possible so public names use ordinary searchable binding syntax.
  "unicorn/prefer-identifier-import-export-specifiers": [
    "error",
    ...unicornApiRulesOptions["unicorn/prefer-identifier-import-export-specifiers"],
  ],

  // [standardization] Use import.meta.dirname and import.meta.filename so ESM file paths do not require repeated URL conversion boilerplate.
  "unicorn/prefer-import-meta-properties": [
    "error",
    ...unicornApiRulesOptions["unicorn/prefer-import-meta-properties"],
  ],

  // [standardization] Use JSON imports for supported static data dependencies so reviewers find them in the module dependency list.
  "unicorn/prefer-json-import": ["error", ...unicornApiRulesOptions["unicorn/prefer-json-import"]],

  // [standardization] Use KeyboardEvent.key so generated handlers follow the supported keyboard API instead of deprecated numeric codes.
  "unicorn/prefer-keyboard-event-key": ["error", ...unicornApiRulesOptions["unicorn/prefer-keyboard-event-key"]],

  // [standardization] Write printable ASCII literally so reviewers read source text without decoding unnecessary escapes.
  "unicorn/prefer-literal-ascii": ["error", ...unicornApiRulesOptions["unicorn/prefer-literal-ascii"]],

  // [standardization] Use location.assign() so navigation appears as an explicit operation rather than a property write.
  "unicorn/prefer-location-assign": ["error", ...unicornApiRulesOptions["unicorn/prefer-location-assign"]],

  // [standardization] Use logical operators for recognized fallback ternaries so fallback expressions follow one selected syntax.
  "unicorn/prefer-logical-operator-over-ternary": [
    "error",
    ...unicornApiRulesOptions["unicorn/prefer-logical-operator-over-ternary"],
  ],

  // [standardization] Use Math.abs() for absolute values and symmetric bounds so reviewers need not reconstruct the numeric operation.
  "unicorn/prefer-math-abs": ["error", ...unicornApiRulesOptions["unicorn/prefer-math-abs"]],

  // [standardization] Use Math.min() and Math.max() for simple extrema so reviewers see the numeric operation rather than repeated branches.
  "unicorn/prefer-math-min-max": ["error", ...unicornApiRulesOptions["unicorn/prefer-math-min-max"]],

  // [standardization] Use Math.trunc() for truncation so generated numeric code states its operation rather than relying on coercion tricks.
  "unicorn/prefer-math-trunc": ["error", ...unicornApiRulesOptions["unicorn/prefer-math-trunc"]],

  // [standardization] Put a ternary around only the varying expression so reviewers can distinguish shared operations from branch differences.
  "unicorn/prefer-minimal-ternary": ["error", ...unicornApiRulesOptions["unicorn/prefer-minimal-ternary"]],

  // [standardization] Use replaceWith(), before(), prepend(), append(), after(), and replaceChildren() in matched DOM updates so reviewers identify insertion and replacement without legacy parent or position-string arguments.
  "unicorn/prefer-modern-dom-apis": ["error", ...unicornApiRulesOptions["unicorn/prefer-modern-dom-apis"]],

  // [standardization] Use dedicated Math APIs for recognized operations so reviewers do not have to derive their meaning from legacy formulas.
  "unicorn/prefer-modern-math-apis": ["error", ...unicornApiRulesOptions["unicorn/prefer-modern-math-apis"]],

  // [standardization] Use ESM rather than CommonJS globals, require(), export assignments, or redundant strict directives so modules follow one loading model.
  "unicorn/prefer-module": ["error", ...unicornApiRulesOptions["unicorn/prefer-module"]],

  // [standardization] Pass native coercion functions directly for supported callbacks so wrappers do not obscure a plain conversion.
  "unicorn/prefer-native-coercion-functions": [
    "error",
    ...unicornApiRulesOptions["unicorn/prefer-native-coercion-functions"],
  ],

  // [standardization] Prefix Node builtins with node: so reviewers can distinguish platform imports from installed packages.
  "unicorn/prefer-node-protocol": ["error", ...unicornApiRulesOptions["unicorn/prefer-node-protocol"]],

  // [standardization] Use Number() for recognized numeric coercions so conversion intent is distinct from explicit radix parsing.
  "unicorn/prefer-number-coercion": ["error", ...unicornApiRulesOptions["unicorn/prefer-number-coercion"]],

  // [standardization] Use Number static parsing and checking methods so numeric operations have a consistent namespace while constants retain their selected global spelling.
  "unicorn/prefer-number-properties": ["error", ...unicornApiRulesOptions["unicorn/prefer-number-properties"]],

  // [standardization] Omit unused catch bindings so error handling does not declare a value it never inspects.
  "unicorn/prefer-optional-catch-binding": [
    "error",
    ...unicornApiRulesOptions["unicorn/prefer-optional-catch-binding"],
  ],

  // [standardization] Use Promise.resolve() or Promise.reject() for trivial settlement so reviewers do not inspect an unnecessary executor.
  "unicorn/prefer-promise-static-methods": [
    "error",
    ...unicornApiRulesOptions["unicorn/prefer-promise-static-methods"],
  ],

  // [standardization] Use Promise.try() for supported promise-wrapping patterns so generated code follows one API for invoking a potentially throwing operation.
  "unicorn/prefer-promise-try": ["error", ...unicornApiRulesOptions["unicorn/prefer-promise-try"]],

  // [standardization] Use Promise.withResolvers() when resolvers must escape construction so the promise and resolver contract is explicit.
  "unicorn/prefer-promise-with-resolvers": [
    "error",
    ...unicornApiRulesOptions["unicorn/prefer-promise-with-resolvers"],
  ],

  // [standardization] Borrow methods from prototypes so reusable operations do not appear tied to an arbitrary instance.
  "unicorn/prefer-prototype-methods": ["error", ...unicornApiRulesOptions["unicorn/prefer-prototype-methods"]],

  // [standardization] Use querySelector() and querySelectorAll() so generated DOM queries follow one selector-based convention.
  "unicorn/prefer-query-selector": ["error", ...unicornApiRulesOptions["unicorn/prefer-query-selector"]],

  // [standardization] Use queueMicrotask() for the rule's deferred-callback patterns so generated code follows the selected microtask scheduling contract.
  "unicorn/prefer-queue-microtask": ["error", ...unicornApiRulesOptions["unicorn/prefer-queue-microtask"]],

  // [standardization] Use test() for regex boolean questions so reviewers do not have to infer intent from discarded match data.
  "unicorn/prefer-regexp-test": ["error", ...unicornApiRulesOptions["unicorn/prefer-regexp-test"]],

  // [standardization] Use Response.json() so JSON response construction and its content type follow the platform's named operation.
  "unicorn/prefer-response-static-json": ["error", ...unicornApiRulesOptions["unicorn/prefer-response-static-json"]],

  // [standardization] Use shorter standard escapes so equivalent characters have one selected source spelling.
  "unicorn/prefer-short-escape-sequences": [
    "error",
    ...unicornApiRulesOptions["unicorn/prefer-short-escape-sequences"],
  ],

  // [standardization] Put simple conditions first in recognized logical expressions so reviewers scan the least involved checks before complex ones.
  "unicorn/prefer-simple-condition-first": [
    "error",
    ...unicornApiRulesOptions["unicorn/prefer-simple-condition-first"],
  ],

  // [standardization] Simplify recognized equivalent conditions so reviewers inspect the effective predicate rather than redundant logic.
  "unicorn/prefer-simplified-conditions": ["error", ...unicornApiRulesOptions["unicorn/prefer-simplified-conditions"]],

  // [standardization] Combine compatible adjacent collection, class-list, and script-loading calls so related arguments appear in one operation.
  "unicorn/prefer-single-call": ["error", ...unicornApiRulesOptions["unicorn/prefer-single-call"]],

  // [standardization] Use matchAll() for regex match iteration so reviewers do not need to trace an exec() loop's mutable lastIndex state.
  "unicorn/prefer-string-match-all": ["error", ...unicornApiRulesOptions["unicorn/prefer-string-match-all"]],

  // [standardization] Use padStart() and padEnd() so padding direction and target length are explicit instead of reconstructed from manual operations.
  "unicorn/prefer-string-pad-start-end": ["error", ...unicornApiRulesOptions["unicorn/prefer-string-pad-start-end"]],

  // [standardization] Use String.raw for supported backslash-heavy strings so reviewers read intended text without duplicated escaping.
  "unicorn/prefer-string-raw": ["error", ...unicornApiRulesOptions["unicorn/prefer-string-raw"]],

  // [standardization] Use repeat() for repeated whitespace so reviewers see the repetition count rather than a manually constructed string.
  "unicorn/prefer-string-repeat": ["error", ...unicornApiRulesOptions["unicorn/prefer-string-repeat"]],

  // [standardization] Use replaceAll() for supported global replacements so all-occurrence intent is explicit without split/join or regex flags.
  "unicorn/prefer-string-replace-all": ["error", ...unicornApiRulesOptions["unicorn/prefer-string-replace-all"]],

  // [standardization] Use slice() for substring extraction so reviewers need not switch between APIs with different index conventions.
  "unicorn/prefer-string-slice": ["error", ...unicornApiRulesOptions["unicorn/prefer-string-slice"]],

  // [standardization] Use startsWith() and endsWith() so prefix and suffix tests do not require decoding index or slice arithmetic.
  "unicorn/prefer-string-starts-ends-with": [
    "error",
    ...unicornApiRulesOptions["unicorn/prefer-string-starts-ends-with"],
  ],

  // [standardization] Use trimStart() and trimEnd() so generated code follows the selected names rather than legacy left/right aliases.
  "unicorn/prefer-string-trim-start-end": ["error", ...unicornApiRulesOptions["unicorn/prefer-string-trim-start-end"]],

  // [standardization] Use structuredClone() for supported deep-copy patterns so generated code states cloning intent through the platform API.
  "unicorn/prefer-structured-clone": ["error", ...unicornApiRulesOptions["unicorn/prefer-structured-clone"]],

  // [standardization] Use switch for recognized repeated discriminant branches so reviewers see one dispatch value rather than repeated tests.
  "unicorn/prefer-switch": ["error", ...unicornApiRulesOptions["unicorn/prefer-switch"]],

  // [standardization] Use direct Temporal conversions so reviewers see the intended target type without reconstructing an intermediate conversion chain.
  "unicorn/prefer-temporal-conversion": ["error", ...unicornApiRulesOptions["unicorn/prefer-temporal-conversion"]],

  // [standardization] Use ternaries for the rule's simple conditional-value patterns so reviewers see a single value-producing expression.
  "unicorn/prefer-ternary": ["error", ...unicornApiRulesOptions["unicorn/prefer-ternary"]],

  // [standardization] Use toggleAttribute() so conditional attribute presence is expressed as one named DOM operation.
  "unicorn/prefer-toggle-attribute": ["error", ...unicornApiRulesOptions["unicorn/prefer-toggle-attribute"]],

  // [standardization] Throw TypeError for type-check failures so consumers can recognize invalid argument types through the standard error class.
  "unicorn/prefer-type-error": ["error", ...unicornApiRulesOptions["unicorn/prefer-type-error"]],

  // [standardization] Put type literals last in unions so generated type declarations follow one reviewable ordering convention.
  "unicorn/prefer-type-literal-last": ["error", ...unicornApiRulesOptions["unicorn/prefer-type-literal-last"]],

  // [standardization] Use unary minus for sign inversion so reviewers do not mistake it for meaningful multiplication or division.
  "unicorn/prefer-unary-minus": ["error", ...unicornApiRulesOptions["unicorn/prefer-unary-minus"]],

  // [standardization] Use Unicode code-point escapes so escaped characters have a consistent notation without manually paired surrogate escapes.
  "unicorn/prefer-unicode-code-point-escapes": [
    "error",
    ...unicornApiRulesOptions["unicorn/prefer-unicode-code-point-escapes"],
  ],

  // [standardization] Use URL.canParse() for validation so reviewers see a boolean question instead of exception-driven URL construction.
  "unicorn/prefer-url-can-parse": ["error", ...unicornApiRulesOptions["unicorn/prefer-url-can-parse"]],

  // [standardization] Read URL.href when requesting serialized text so reviewers see an explicit string property rather than implicit coercion.
  "unicorn/prefer-url-href": ["error", ...unicornApiRulesOptions["unicorn/prefer-url-href"]],

  // [standardization] Put a recognized loop guard in while so reviewers can find the continuation condition at the loop boundary.
  "unicorn/prefer-while-loop-condition": ["error", ...unicornApiRulesOptions["unicorn/prefer-while-loop-condition"]],
} satisfies Linter.RulesRecord;

export { unicornApiRulesOptions } from "./options.ts";
