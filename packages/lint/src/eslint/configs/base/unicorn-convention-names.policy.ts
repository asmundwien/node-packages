import { materializeRules } from '../../configuration/materialize-rules.ts';

import { unicornConventionRulesOptions } from './unicorn-convention.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const unicornConventionNamesRules = materializeRules({
  'unicorn/catch-error-name': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/catch-error-name']],
    explanation:
      'Name caught exceptions error so reviewers recognize error-handling bindings consistently across generated modules.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/consistent-boolean-name': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/consistent-boolean-name']],
    explanation:
      'Use boolean prefixes on checked variables, parameters, and functions so predicate names identify boolean intent without imposing this naming check on methods or fields.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/consistent-compound-words': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/consistent-compound-words']],
    explanation:
      'Spell compound words consistently so repository searches find equivalent concepts under the same name.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/filename-case': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/filename-case']],
    explanation:
      'Select kebab-case filenames and checked directory names so generated source paths follow one predictable naming convention.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/import-style': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/import-style']],
    explanation:
      'Use default chalk and node:path imports and named node:util imports so generated bindings follow the selected per-module import conventions.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/name-replacements': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/name-replacements']],
    explanation:
      'Expand flagged ambiguous abbreviations in names and paths so reviewers and searches use the same explicit vocabulary.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-keyword-prefix': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/no-keyword-prefix']],
    explanation:
      'Avoid keyword-like new and class prefixes in flagged identifiers so names do not resemble language syntax during review.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-named-default': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/no-named-default']],
    explanation:
      'Use ordinary default import and export syntax so the default slot is not disguised as a named public binding.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/number-literal-case': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/number-literal-case']],
    explanation:
      'Use consistent numeric prefixes and uppercase hexadecimal digits so literal spelling does not vary across generated files.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/numeric-separators-style': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/numeric-separators-style']],
    explanation:
      'Group decimal digits by three, binary and octal digits by four, and hexadecimal digits by two so reviewers can compare long literals consistently.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/relative-url-style': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/relative-url-style']],
    explanation:
      'Omit redundant ./ URL prefixes while retaining meaningful parent and root-relative paths so equivalent URLs have one selected spelling.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/text-encoding-identifier-case': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/text-encoding-identifier-case']],
    explanation:
      'Use lowercase encoding names without optional dashes so equivalent encodings have one searchable spelling.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
} satisfies RuleDecisions);
