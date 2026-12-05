import { materializeRules } from '../../configuration/materialize-rules.ts';

import { unicornApiRulesOptions } from './unicorn-api.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const unicornApiWebRules = materializeRules({
  'unicorn/prefer-add-event-listener-options': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-add-event-listener-options']],
    explanation: 'Name event listener options in an object so reviewers need not decode a positional capture boolean.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-blob-reading-methods': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-blob-reading-methods']],
    explanation:
      'Read Blob data through text() or arrayBuffer() so asynchronous reads use promises rather than FileReader event state.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-classlist-toggle': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-classlist-toggle']],
    explanation: 'Use classList.toggle() so conditional class membership has one recognizable DOM operation.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-dom-node-append': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-dom-node-append']],
    explanation: 'Use append() for DOM insertion so generated code follows the selected multi-node-capable API.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-dom-node-html-methods': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-dom-node-html-methods']],
    explanation:
      'Use getHTML() and setHTML() for supported HTML operations so generated code follows the selected DOM API rather than property assignment.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-dom-node-remove': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-dom-node-remove']],
    explanation: 'Use remove() on the target node so removal does not require repeating its parent relationship.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-dom-node-replace-children': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-dom-node-replace-children']],
    explanation: 'Use replaceChildren() so reviewers see child replacement as one named DOM operation.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-event-target': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-event-target']],
    explanation:
      'Use EventTarget as the selected event API so generated event abstractions follow the same registration contract.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-keyboard-event-key': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-keyboard-event-key']],
    explanation:
      'Use KeyboardEvent.key so generated handlers follow the supported keyboard API instead of deprecated numeric codes.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-location-assign': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-location-assign']],
    explanation: 'Use location.assign() so navigation appears as an explicit operation rather than a property write.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-modern-dom-apis': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-modern-dom-apis']],
    explanation:
      'Use replaceWith(), before(), prepend(), append(), after(), and replaceChildren() in matched DOM updates so reviewers identify insertion and replacement without legacy parent or position-string arguments.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-query-selector': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-query-selector']],
    explanation:
      'Use querySelector() and querySelectorAll() so generated DOM queries follow one selector-based convention.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-response-static-json': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-response-static-json']],
    explanation:
      "Use Response.json() so JSON response construction and its content type follow the platform's named operation.",
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-toggle-attribute': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-toggle-attribute']],
    explanation: 'Use toggleAttribute() so conditional attribute presence is expressed as one named DOM operation.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-url-can-parse': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-url-can-parse']],
    explanation:
      'Use URL.canParse() for validation so reviewers see a boolean question instead of exception-driven URL construction.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-url-href': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-url-href']],
    explanation:
      'Read URL.href when requesting serialized text so reviewers see an explicit string property rather than implicit coercion.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
} satisfies RuleDecisions);
