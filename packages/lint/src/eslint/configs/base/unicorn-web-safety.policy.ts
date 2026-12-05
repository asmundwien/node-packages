import { materializeRules } from '../../configuration/materialize-rules.ts';

import { unicornWebSafetyRulesOptions } from './unicorn-web-safety.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const unicornWebSafetyRules = materializeRules({
  'unicorn/no-conflicting-constraints': {
    configuration: ['error', ...unicornWebSafetyRulesOptions['unicorn/no-conflicting-constraints']],
    explanation:
      'Catch contradictory CSS and form constraints before queries match nothing or forms accept no intended value.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-incorrect-query-selector': {
    configuration: ['error', ...unicornWebSafetyRulesOptions['unicorn/no-incorrect-query-selector']],
    explanation: 'Catch known invalid selector API usage before DOM lookup throws or returns unintended results.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-ineffective-csp-directives': {
    configuration: ['error', ...unicornWebSafetyRulesOptions['unicorn/no-ineffective-csp-directives']],
    explanation:
      'Catch CSP directives ignored in meta elements so declared security restrictions do not give a false impression of browser enforcement.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-invalid-boolean-attribute-value': {
    configuration: ['error', ...unicornWebSafetyRulesOptions['unicorn/no-invalid-boolean-attribute-value']],
    explanation:
      'Catch HTML boolean attribute values whose presence enables the attribute even when their text appears to mean false.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-invalid-dom-token': {
    configuration: ['error', ...unicornWebSafetyRulesOptions['unicorn/no-invalid-dom-token']],
    explanation: 'Catch invalid DOM tokens before token-list operations throw instead of updating the element.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-invalid-fetch-options': {
    configuration: ['error', ...unicornWebSafetyRulesOptions['unicorn/no-invalid-fetch-options']],
    explanation:
      'Catch invalid fetch and Request options before a request throws or ignores the intended transport behavior.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-invalid-file-input-accept': {
    configuration: ['error', ...unicornWebSafetyRulesOptions['unicorn/no-invalid-file-input-accept']],
    explanation:
      'Catch invalid file-input accept filters before browsers ignore the intended file selection constraint.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-invalid-integrity': {
    configuration: ['error', ...unicornWebSafetyRulesOptions['unicorn/no-invalid-integrity']],
    explanation:
      'Catch malformed subresource integrity metadata before resource loading fails or an intended integrity check is ineffective.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-invalid-remove-event-listener': {
    configuration: ['error', ...unicornWebSafetyRulesOptions['unicorn/no-invalid-remove-event-listener']],
    explanation:
      'Remove listeners using the registered function identity so a newly evaluated expression does not leave the original listener attached.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-invalid-response-options': {
    configuration: ['error', ...unicornWebSafetyRulesOptions['unicorn/no-invalid-response-options']],
    explanation:
      'Catch invalid Response construction options before response creation throws or violates the HTTP response contract.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-invalid-style-set-property': {
    configuration: ['error', ...unicornWebSafetyRulesOptions['unicorn/no-invalid-style-set-property']],
    explanation: 'Catch invalid setProperty() arguments before CSS updates are silently ignored.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-invalid-url-protocol-comparison': {
    configuration: ['error', ...unicornWebSafetyRulesOptions['unicorn/no-invalid-url-protocol-comparison']],
    explanation:
      'Include the protocol colon when comparing URL.protocol so an intended scheme check can actually match.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-late-current-target-access': {
    configuration: ['error', ...unicornWebSafetyRulesOptions['unicorn/no-late-current-target-access']],
    explanation:
      'Read currentTarget during synchronous dispatch because the browser clears it after the handler returns.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-late-event-control': {
    configuration: ['error', ...unicornWebSafetyRulesOptions['unicorn/no-late-event-control']],
    explanation:
      'Control event propagation and defaults during dispatch because late calls cannot change a completed dispatch.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-prevent-default-in-passive-listener': {
    configuration: ['error', ...unicornWebSafetyRulesOptions['unicorn/no-prevent-default-in-passive-listener']],
    explanation: 'Do not call preventDefault() in passive listeners because the browser ignores cancellation there.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-selector-as-dom-name': {
    configuration: ['error', ...unicornWebSafetyRulesOptions['unicorn/no-selector-as-dom-name']],
    explanation:
      'Keep selector syntax out of DOM name APIs because an element name and a CSS selector have different matching contracts.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-unsafe-dom-html': {
    configuration: ['error', ...unicornWebSafetyRulesOptions['unicorn/no-unsafe-dom-html']],
    explanation:
      'Avoid unsafe DOM HTML insertion APIs so untrusted content cannot become executable markup through direct insertion.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-url-in-search-params': {
    configuration: ['error', ...unicornWebSafetyRulesOptions['unicorn/no-url-in-search-params']],
    explanation:
      "Pass query text rather than full URLs to URLSearchParams because the constructor does not extract a URL's query component.",
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/prefer-https': {
    configuration: ['error', ...unicornWebSafetyRulesOptions['unicorn/prefer-https']],
    explanation:
      'Prefer HTTPS URLs so requests do not expose payloads to plaintext transport when a secure endpoint is available.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/prefer-scoped-selector': {
    configuration: ['error', ...unicornWebSafetyRulesOptions['unicorn/prefer-scoped-selector']],
    explanation:
      'Anchor element queries with :scope so matching does not unexpectedly depend on ancestors outside the queried element.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/prefer-url-search-parameters': {
    configuration: ['error', ...unicornWebSafetyRulesOptions['unicorn/prefer-url-search-parameters']],
    explanation:
      'Use URLSearchParams so query parsing handles encoding and repeated parameters instead of relying on incomplete manual string splitting.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/require-css-escape': {
    configuration: ['error', ...unicornWebSafetyRulesOptions['unicorn/require-css-escape']],
    explanation:
      'Escape interpolated CSS selector values so data cannot change selector meaning or create invalid selector syntax.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/require-post-message-target-origin': {
    configuration: ['error', ...unicornWebSafetyRulesOptions['unicorn/require-post-message-target-origin']],
    explanation:
      'State postMessage() target origins explicitly so cross-window delivery boundaries are not left implicit.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/require-text-decoder-streaming': {
    configuration: ['error', ...unicornWebSafetyRulesOptions['unicorn/require-text-decoder-streaming']],
    explanation:
      'Decode fetch chunks in streaming mode so multi-byte characters split across chunks are not corrupted.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
} satisfies RuleDecisions);
