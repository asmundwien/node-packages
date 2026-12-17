import { unicornWebSafetyRulesOptions } from "./options.ts";

import type { Linter } from "eslint";

export const unicornWebSafetyRules = {
  // [correctness] Catch contradictory CSS and form constraints before queries match nothing or forms accept no intended value.
  "unicorn/no-conflicting-constraints": [
    "error",
    ...unicornWebSafetyRulesOptions["unicorn/no-conflicting-constraints"],
  ],

  // [correctness] Catch known invalid selector API usage before DOM lookup throws or returns unintended results.
  "unicorn/no-incorrect-query-selector": [
    "error",
    ...unicornWebSafetyRulesOptions["unicorn/no-incorrect-query-selector"],
  ],

  // [correctness] Catch CSP directives ignored in meta elements so declared security restrictions do not give a false impression of browser enforcement.
  "unicorn/no-ineffective-csp-directives": [
    "error",
    ...unicornWebSafetyRulesOptions["unicorn/no-ineffective-csp-directives"],
  ],

  // [correctness] Catch HTML boolean attribute values whose presence enables the attribute even when their text appears to mean false.
  "unicorn/no-invalid-boolean-attribute-value": [
    "error",
    ...unicornWebSafetyRulesOptions["unicorn/no-invalid-boolean-attribute-value"],
  ],

  // [correctness] Catch invalid DOM tokens before token-list operations throw instead of updating the element.
  "unicorn/no-invalid-dom-token": ["error", ...unicornWebSafetyRulesOptions["unicorn/no-invalid-dom-token"]],

  // [correctness] Catch invalid fetch and Request options before a request throws or ignores the intended transport behavior.
  "unicorn/no-invalid-fetch-options": ["error", ...unicornWebSafetyRulesOptions["unicorn/no-invalid-fetch-options"]],

  // [correctness] Catch invalid file-input accept filters before browsers ignore the intended file selection constraint.
  "unicorn/no-invalid-file-input-accept": [
    "error",
    ...unicornWebSafetyRulesOptions["unicorn/no-invalid-file-input-accept"],
  ],

  // [correctness] Catch malformed subresource integrity metadata before resource loading fails or an intended integrity check is ineffective.
  "unicorn/no-invalid-integrity": ["error", ...unicornWebSafetyRulesOptions["unicorn/no-invalid-integrity"]],

  // [correctness] Remove listeners using the registered function identity so a newly evaluated expression does not leave the original listener attached.
  "unicorn/no-invalid-remove-event-listener": [
    "error",
    ...unicornWebSafetyRulesOptions["unicorn/no-invalid-remove-event-listener"],
  ],

  // [correctness] Catch invalid Response construction options before response creation throws or violates the HTTP response contract.
  "unicorn/no-invalid-response-options": [
    "error",
    ...unicornWebSafetyRulesOptions["unicorn/no-invalid-response-options"],
  ],

  // [correctness] Catch invalid setProperty() arguments before CSS updates are silently ignored.
  "unicorn/no-invalid-style-set-property": [
    "error",
    ...unicornWebSafetyRulesOptions["unicorn/no-invalid-style-set-property"],
  ],

  // [correctness] Include the protocol colon when comparing URL.protocol so an intended scheme check can actually match.
  "unicorn/no-invalid-url-protocol-comparison": [
    "error",
    ...unicornWebSafetyRulesOptions["unicorn/no-invalid-url-protocol-comparison"],
  ],

  // [correctness] Read currentTarget during synchronous dispatch because the browser clears it after the handler returns.
  "unicorn/no-late-current-target-access": [
    "error",
    ...unicornWebSafetyRulesOptions["unicorn/no-late-current-target-access"],
  ],

  // [correctness] Control event propagation and defaults during dispatch because late calls cannot change a completed dispatch.
  "unicorn/no-late-event-control": ["error", ...unicornWebSafetyRulesOptions["unicorn/no-late-event-control"]],

  // [correctness] Do not call preventDefault() in passive listeners because the browser ignores cancellation there.
  "unicorn/no-prevent-default-in-passive-listener": [
    "error",
    ...unicornWebSafetyRulesOptions["unicorn/no-prevent-default-in-passive-listener"],
  ],

  // [correctness] Keep selector syntax out of DOM name APIs because an element name and a CSS selector have different matching contracts.
  "unicorn/no-selector-as-dom-name": ["error", ...unicornWebSafetyRulesOptions["unicorn/no-selector-as-dom-name"]],

  // [correctness] Avoid unsafe DOM HTML insertion APIs so untrusted content cannot become executable markup through direct insertion.
  "unicorn/no-unsafe-dom-html": ["error", ...unicornWebSafetyRulesOptions["unicorn/no-unsafe-dom-html"]],

  // [correctness] Pass query text rather than full URLs to URLSearchParams because the constructor does not extract a URL's query component.
  "unicorn/no-url-in-search-params": ["error", ...unicornWebSafetyRulesOptions["unicorn/no-url-in-search-params"]],

  // [correctness] Prefer HTTPS URLs so requests do not expose payloads to plaintext transport when a secure endpoint is available.
  "unicorn/prefer-https": ["error", ...unicornWebSafetyRulesOptions["unicorn/prefer-https"]],

  // [correctness] Anchor element queries with :scope so matching does not unexpectedly depend on ancestors outside the queried element.
  "unicorn/prefer-scoped-selector": ["error", ...unicornWebSafetyRulesOptions["unicorn/prefer-scoped-selector"]],

  // [correctness] Use URLSearchParams so query parsing handles encoding and repeated parameters instead of relying on incomplete manual string splitting.
  "unicorn/prefer-url-search-parameters": [
    "error",
    ...unicornWebSafetyRulesOptions["unicorn/prefer-url-search-parameters"],
  ],

  // [correctness] Escape interpolated CSS selector values so data cannot change selector meaning or create invalid selector syntax.
  "unicorn/require-css-escape": ["error", ...unicornWebSafetyRulesOptions["unicorn/require-css-escape"]],

  // [correctness] State postMessage() target origins explicitly so cross-window delivery boundaries are not left implicit.
  "unicorn/require-post-message-target-origin": [
    "error",
    ...unicornWebSafetyRulesOptions["unicorn/require-post-message-target-origin"],
  ],

  // [correctness] Decode fetch chunks in streaming mode so multi-byte characters split across chunks are not corrupted.
  "unicorn/require-text-decoder-streaming": [
    "error",
    ...unicornWebSafetyRulesOptions["unicorn/require-text-decoder-streaming"],
  ],
} satisfies Linter.RulesRecord;

export { unicornWebSafetyRulesOptions } from "./options.ts";
