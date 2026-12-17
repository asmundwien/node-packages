import { unicornArchitectureRulesOptions } from "./options.ts";

import type { Linter } from "eslint";

export const unicornArchitectureRules = {
  // [architectural-prevention] Move noncapturing functions out of enclosing scopes, including arrows, so their available dependencies and allocation lifetime stay explicit.
  "unicorn/consistent-function-scoping": [
    "error",
    ...unicornArchitectureRulesOptions["unicorn/consistent-function-scoping"],
  ],

  // [architectural-prevention] Guard optional loop sources instead of constructing empty fallback collections solely to perform no iterations.
  "unicorn/iteration-fallback-style": ["error", ...unicornArchitectureRulesOptions["unicorn/iteration-fallback-style"]],

  // [architectural-prevention] Three nested calls is a chosen review ceiling for expression evaluation order, not proof that the expression is simple.
  "unicorn/max-nested-calls": ["error", ...unicornArchitectureRulesOptions["unicorn/max-nested-calls"]],

  // [architectural-prevention] Avoid concat() accumulation in loops because repeated copying can turn linear input processing into quadratic allocation and work.
  "unicorn/no-array-concat-in-loop": ["error", ...unicornArchitectureRulesOptions["unicorn/no-array-concat-in-loop"]],

  // [architectural-prevention] Avoid front-of-array mutation because shifting existing elements can create repeated linear copying during accumulation.
  "unicorn/no-array-front-mutation": ["error", ...unicornArchitectureRulesOptions["unicorn/no-array-front-mutation"]],

  // [architectural-prevention] Use toReversed(), including for standalone calls, so reversing order does not mutate an array that other consumers may share.
  "unicorn/no-array-reverse": ["error", ...unicornArchitectureRulesOptions["unicorn/no-array-reverse"]],

  // [architectural-prevention] Use toSorted(), including for standalone calls, so ordering does not mutate an array that other consumers may share.
  "unicorn/no-array-sort": ["error", ...unicornArchitectureRulesOptions["unicorn/no-array-sort"]],

  // [architectural-prevention] Find extrema directly instead of sorting every element solely to read one endpoint.
  "unicorn/no-array-sort-for-min-max": [
    "error",
    ...unicornArchitectureRulesOptions["unicorn/no-array-sort-for-min-max"],
  ],

  // [architectural-prevention] Keep finally cleanup synchronous under this policy so completion does not depend on an additional asynchronous cleanup chain.
  "unicorn/no-async-promise-finally": ["error", ...unicornArchitectureRulesOptions["unicorn/no-async-promise-finally"]],

  // [architectural-prevention] Avoid break targets hidden inside nested loops or switches so reviewers can identify which iteration ends.
  "unicorn/no-break-in-nested-loop": ["error", ...unicornArchitectureRulesOptions["unicorn/no-break-in-nested-loop"]],

  // [architectural-prevention] Draw canvases directly when supported so an intermediate image conversion does not add encoding and allocation work.
  "unicorn/no-canvas-to-image": ["error", ...unicornArchitectureRulesOptions["unicorn/no-canvas-to-image"]],

  // [architectural-prevention] Declare values after guards that can exit before their use so unnecessary work and available scope stay limited.
  "unicorn/no-declarations-before-early-exit": [
    "error",
    ...unicornArchitectureRulesOptions["unicorn/no-declarations-before-early-exit"],
  ],

  // [architectural-prevention] Avoid direct document.cookie manipulation because synchronous global cookie reads and writes hide parsing and shared-state obligations.
  "unicorn/no-document-cookie": ["error", ...unicornArchitectureRulesOptions["unicorn/no-document-cookie"]],

  // [architectural-prevention] Combine adjacent identical branches so future edits do not leave duplicated behavior inconsistent.
  "unicorn/no-duplicate-if-branches": ["error", ...unicornArchitectureRulesOptions["unicorn/no-duplicate-if-branches"]],

  // [architectural-prevention] Avoid map() or filter() immediately before iteration so a loop does not require an extra traversal and temporary array.
  "unicorn/no-duplicate-loops": ["error", ...unicornArchitectureRulesOptions["unicorn/no-duplicate-loops"]],

  // [enforcement-integrity] Reject empty source files so an unimplemented module is not mistaken for completed generated work.
  "unicorn/no-empty-file": ["error", ...unicornArchitectureRulesOptions["unicorn/no-empty-file"]],

  // [architectural-prevention] Avoid assigning global object properties so module consumers do not share hidden writable state.
  "unicorn/no-global-object-property-assignment": [
    "error",
    ...unicornArchitectureRulesOptions["unicorn/no-global-object-property-assignment"],
  ],

  // [architectural-prevention] Combine nested if-only branches to reduce control-flow nesting; core no-lonely-if separately normalizes else-if branches.
  "unicorn/no-lonely-if": ["error", ...unicornArchitectureRulesOptions["unicorn/no-lonely-if"]],

  // [architectural-prevention] Avoid nested ternaries so reviewers can follow each decision without decoding stacked value branches.
  "unicorn/no-nested-ternary": ["error", ...unicornArchitectureRulesOptions["unicorn/no-nested-ternary"]],

  // [architectural-prevention] Move repeated call wrappers to the function boundary so callers do not duplicate a shared adaptation obligation.
  "unicorn/no-repeated-call-wrappers": [
    "error",
    ...unicornArchitectureRulesOptions["unicorn/no-repeated-call-wrappers"],
  ],

  // [architectural-prevention] Use module-level functions for static-only behavior so a class does not add a needless ownership and inheritance boundary.
  "unicorn/no-static-only-class": ["error", ...unicornArchitectureRulesOptions["unicorn/no-static-only-class"]],

  // [architectural-prevention] Keep this within classes so function behavior does not depend on an implicit external calling receiver.
  "unicorn/no-this-outside-of-class": ["error", ...unicornArchitectureRulesOptions["unicorn/no-this-outside-of-class"]],

  // [architectural-prevention] Avoid writing module-level variables inside functions so calls do not hide changes to shared module state.
  "unicorn/no-top-level-assignment-in-function": [
    "error",
    ...unicornArchitectureRulesOptions["unicorn/no-top-level-assignment-in-function"],
  ],

  // [architectural-prevention] Avoid top-level effects in exported modules so importing a public API does not silently trigger unrelated work or state changes.
  "unicorn/no-top-level-side-effects": [
    "error",
    ...unicornArchitectureRulesOptions["unicorn/no-top-level-side-effects"],
  ],

  // [architectural-prevention] Name transitioned CSS properties so future style changes do not silently add expensive or unintended animations.
  "unicorn/no-transition-all": ["error", ...unicornArchitectureRulesOptions["unicorn/no-transition-all"]],

  // [architectural-prevention] Remove parameters with the same value at every known call so functions do not imply variation or coupling their callers never need.
  "unicorn/no-unnecessary-parameters": [
    "error",
    ...unicornArchitectureRulesOptions["unicorn/no-unnecessary-parameters"],
  ],

  // [architectural-prevention] Keep loop-source expressions bounded so reviewers can distinguish iterable construction from per-item processing.
  "unicorn/no-unreadable-for-of-expression": [
    "error",
    ...unicornArchitectureRulesOptions["unicorn/no-unreadable-for-of-expression"],
  ],

  // [architectural-prevention] Remove known unused properties so object contracts do not retain state or dependencies no consumer reads.
  "unicorn/no-unused-properties": ["error", ...unicornArchitectureRulesOptions["unicorn/no-unused-properties"]],

  // [architectural-prevention] Remove else after unconditional exits so remaining code has less nesting; this also covers core no-else-return patterns.
  "unicorn/no-useless-else": ["error", ...unicornArchitectureRulesOptions["unicorn/no-useless-else"]],

  // [architectural-prevention] Remove redundant iterator toArray() conversions so immediate consumers do not force avoidable materialization.
  "unicorn/no-useless-iterator-to-array": [
    "error",
    ...unicornArchitectureRulesOptions["unicorn/no-useless-iterator-to-array"],
  ],

  // [architectural-prevention] Remove overrides that only delegate unchanged behavior so inheritance contracts do not acquire needless maintenance points.
  "unicorn/no-useless-override": ["error", ...unicornArchitectureRulesOptions["unicorn/no-useless-override"]],

  // [architectural-prevention] Use loops for recognized simple recursion so repeated work does not consume an unbounded call stack.
  "unicorn/no-useless-recursion": ["error", ...unicornArchitectureRulesOptions["unicorn/no-useless-recursion"]],

  // [architectural-prevention] Avoid reconstructing Set results already returned as Sets so generated code does not allocate redundant collections.
  "unicorn/no-useless-set-construction": [
    "error",
    ...unicornArchitectureRulesOptions["unicorn/no-useless-set-construction"],
  ],

  // [architectural-prevention] Use AbortSignal.any() to avoid hand-maintained forwarding listeners and their cleanup obligations.
  "unicorn/prefer-abort-signal-any": ["error", ...unicornArchitectureRulesOptions["unicorn/prefer-abort-signal-any"]],

  // [architectural-prevention] Use AbortSignal.timeout() instead of maintaining a controller and timer lifecycle for deadline cancellation.
  "unicorn/prefer-abort-signal-timeout": [
    "error",
    ...unicornArchitectureRulesOptions["unicorn/prefer-abort-signal-timeout"],
  ],

  // [architectural-prevention] Use event listener registration rather than on-properties so one consumer does not overwrite another consumer's handler.
  "unicorn/prefer-add-event-listener": [
    "error",
    ...unicornArchitectureRulesOptions["unicorn/prefer-add-event-listener"],
  ],

  // [architectural-prevention] Use find() or findLast() when only one match is needed to avoid allocating all matches and scanning beyond it.
  "unicorn/prefer-array-find": ["error", ...unicornArchitectureRulesOptions["unicorn/prefer-array-find"]],

  // [architectural-prevention] Use flatMap() for combined mapping and flattening to avoid an intermediate mapped array.
  "unicorn/prefer-array-flat-map": ["error", ...unicornArchitectureRulesOptions["unicorn/prefer-array-flat-map"]],

  // [architectural-prevention] Map through Array.from() during construction instead of allocating an intermediate array for a subsequent map().
  "unicorn/prefer-array-from-map": ["error", ...unicornArchitectureRulesOptions["unicorn/prefer-array-from-map"]],

  // [architectural-prevention] Use last-oriented lookup methods instead of reversing an array solely to search from its end.
  "unicorn/prefer-array-last-methods": [
    "error",
    ...unicornArchitectureRulesOptions["unicorn/prefer-array-last-methods"],
  ],

  // [architectural-prevention] Use early continue statements to reduce nesting around the remaining loop body.
  "unicorn/prefer-continue": ["error", ...unicornArchitectureRulesOptions["unicorn/prefer-continue"]],

  // [architectural-prevention] Use using or await using to make resource ownership and disposal scope explicit instead of hand-maintained cleanup paths.
  "unicorn/prefer-dispose": ["error", ...unicornArchitectureRulesOptions["unicorn/prefer-dispose"]],

  // [architectural-prevention] Use textContent instead of layout-aware innerText so plain text access does not require rendered-layout computation.
  "unicorn/prefer-dom-node-text-content": [
    "error",
    ...unicornArchitectureRulesOptions["unicorn/prefer-dom-node-text-content"],
  ],

  // [architectural-prevention] Use early returns to reduce nesting around the remaining function body.
  "unicorn/prefer-early-return": ["error", ...unicornArchitectureRulesOptions["unicorn/prefer-early-return"]],

  // [architectural-prevention] Move code shared by every branch outside the branches so future edits do not leave duplicated behavior inconsistent.
  "unicorn/prefer-hoisting-branch-code": [
    "error",
    ...unicornArchitectureRulesOptions["unicorn/prefer-hoisting-branch-code"],
  ],

  // [architectural-prevention] Use iterator helpers instead of materializing temporary arrays solely to transform an iterator.
  "unicorn/prefer-iterator-helpers": ["error", ...unicornArchitectureRulesOptions["unicorn/prefer-iterator-helpers"]],

  // [architectural-prevention] Materialize iterator chains at the end so intermediate transformations do not allocate avoidable arrays.
  "unicorn/prefer-iterator-to-array-at-end": [
    "error",
    ...unicornArchitectureRulesOptions["unicorn/prefer-iterator-to-array-at-end"],
  ],

  // [architectural-prevention] Use observer APIs for recognized layout tracking so scroll or resize handlers do not repeatedly force layout reads.
  "unicorn/prefer-observer-apis": ["error", ...unicornArchitectureRulesOptions["unicorn/prefer-observer-apis"]],

  // [architectural-prevention] Use Path2D for repeated drawing so a stable path does not need reconstruction on every draw.
  "unicorn/prefer-path2d": ["error", ...unicornArchitectureRulesOptions["unicorn/prefer-path2d"]],

  // [architectural-prevention] Use private fields so class ownership is language-enforced rather than implied by a public underscore name.
  "unicorn/prefer-private-class-fields": [
    "error",
    ...unicornArchitectureRulesOptions["unicorn/prefer-private-class-fields"],
  ],

  // [architectural-prevention] Use Set.has() for recognized repeated membership queries to avoid repeated linear array scans.
  "unicorn/prefer-set-has": ["error", ...unicornArchitectureRulesOptions["unicorn/prefer-set-has"]],

  // [architectural-prevention] Read Set.size directly instead of materializing an array solely to count its elements.
  "unicorn/prefer-set-size": ["error", ...unicornArchitectureRulesOptions["unicorn/prefer-set-size"]],

  // [architectural-prevention] Combine compatible some() or every() predicates so one membership question does not require repeated array traversals.
  "unicorn/prefer-single-array-predicate": [
    "error",
    ...unicornArchitectureRulesOptions["unicorn/prefer-single-array-predicate"],
  ],

  // [architectural-prevention] Combine compatible single-character replacements so the string is not repeatedly scanned and reallocated.
  "unicorn/prefer-single-replace": ["error", ...unicornArchitectureRulesOptions["unicorn/prefer-single-replace"]],

  // [architectural-prevention] Keep bindings in their smallest applicable scope so fewer statements can depend on or alter local state.
  "unicorn/prefer-smaller-scope": ["error", ...unicornArchitectureRulesOptions["unicorn/prefer-smaller-scope"]],

  // [architectural-prevention] Limit split() when only a prefix is consumed so processing need not allocate every remaining segment.
  "unicorn/prefer-split-limit": ["error", ...unicornArchitectureRulesOptions["unicorn/prefer-split-limit"]],

  // [architectural-prevention] Declare high-frequency listeners passive so the browser need not delay scrolling while waiting for possible cancellation.
  "unicorn/require-passive-events": ["error", ...unicornArchitectureRulesOptions["unicorn/require-passive-events"]],
} satisfies Linter.RulesRecord;

export { unicornArchitectureRulesOptions } from "./options.ts";
