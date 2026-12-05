import { materializeRules } from '../../configuration/materialize-rules.ts';

import { unicornConventionRulesOptions } from './unicorn-convention.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const unicornConventionValuesRules = materializeRules({
  'unicorn/better-dom-traversing': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/better-dom-traversing']],
    explanation:
      'Use element-specific traversal when only elements are intended so reviewers do not infer text or comment node handling.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/consistent-conditional-object-spread': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/consistent-conditional-object-spread']],
    explanation:
      'Use logical conditional object spreads so optional properties have one form rather than an empty-object ternary alternative.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/consistent-date-clone': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/consistent-date-clone']],
    explanation:
      'Clone Dates directly through the constructor so reviewers see a copy operation rather than an unnecessary timestamp conversion.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/consistent-json-file-read': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/consistent-json-file-read']],
    explanation:
      'Read JSON as strings before parsing so decoding and parsing are separate visible operations rather than an implicit Buffer conversion.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/consistent-optional-chaining': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/consistent-optional-chaining']],
    explanation:
      'Use one optional chain for same-base access so reviewers do not reconstruct duplicated existence guards.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/dom-node-dataset': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/dom-node-dataset']],
    explanation:
      'Use dataset for data attributes so generated DOM code follows one attribute naming and access convention.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/explicit-length-check': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/explicit-length-check']],
    explanation:
      'Compare length and size explicitly so reviewers can distinguish empty and nonempty collection checks without truthiness inference.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/explicit-timer-delay': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/explicit-timer-delay']],
    explanation: 'State timer delays explicitly so reviewers can see when immediate scheduling is a deliberate choice.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/logical-assignment-operators': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/logical-assignment-operators']],
    explanation:
      'Use logical assignment shorthand for matched updates so conditional self-assignment follows one selected syntax.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-blob-to-file': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/no-blob-to-file']],
    explanation:
      'Keep an existing Blob when file-specific metadata is unused so generated code does not imply a required File contract.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-computed-property-existence-check': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/no-computed-property-existence-check']],
    explanation:
      'Use direct key existence operations for recognized dynamic checks so reviewers do not decode indirect computed-property patterns.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-immediate-mutation': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/no-immediate-mutation']],
    explanation:
      'Construct initial values directly instead of immediately mutating them so reviewers see the complete initial state at declaration.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-null': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/no-null']],
    explanation:
      'Use undefined for internal absence so optional values follow one convention; permit strict external null comparisons for interoperating with external data.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-unreadable-object-destructuring': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/no-unreadable-object-destructuring']],
    explanation:
      'Avoid confusing object destructuring forms so reviewers can identify source keys, bindings, and defaults without reconstructing the pattern.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/operator-assignment': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/operator-assignment']],
    explanation:
      'Use compound assignments, including template string updates, so self-updates have one recognizable form.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/require-module-attributes': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/require-module-attributes']],
    explanation:
      'Remove empty module attributes so import declarations do not imply a loading constraint they never specify.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/require-module-specifiers': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/require-module-specifiers']],
    explanation:
      'Require meaningful module specifier lists so empty braces do not disguise a side-effect-only module operation.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/require-number-to-fixed-digits-argument': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/require-number-to-fixed-digits-argument']],
    explanation:
      'Pass toFixed() digits explicitly so reviewers can see the chosen precision instead of an implicit zero-digit default.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
} satisfies RuleDecisions);
