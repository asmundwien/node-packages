import { materializeRules } from '../../configuration/materialize-rules.ts';

import { unicornConventionRulesOptions } from './unicorn-convention.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const unicornConventionLayoutRules = materializeRules({
  'unicorn/comment-content': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/comment-content']],
    explanation:
      'Remove empty or punctuation-only comments so reviewers do not mistake placeholders for an explanation.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/consistent-class-member-order': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/consistent-class-member-order']],
    explanation:
      'Put static members before instance members and private peers before public peers so reviewers find class declarations in a predictable order.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/consistent-export-decorator-position': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/consistent-export-decorator-position']],
    explanation: 'Put decorators above exports so generated decorated declarations follow one selected layout.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/consistent-template-literal-escape': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/consistent-template-literal-escape']],
    explanation:
      'Escape literal interpolation markers consistently so reviewers can distinguish placeholder text from evaluated template expressions.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/consistent-tuple-labels': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/consistent-tuple-labels']],
    explanation:
      'Label tuple elements consistently so reviewers can interpret every positional role without switching between named and unnamed positions.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/empty-brace-spaces': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/empty-brace-spaces']],
    explanation: 'Keep empty braces unspaced so equivalent empty objects and blocks have one selected spelling.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/escape-case': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/escape-case']],
    explanation: 'Use uppercase hexadecimal escape digits so equivalent escaped values have one searchable spelling.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-asterisk-prefix-in-documentation-comments': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/no-asterisk-prefix-in-documentation-comments']],
    explanation:
      'Omit decorative asterisk prefixes and shared comment indentation so generated prose follows one multiline layout.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-console-spaces': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/no-console-spaces']],
    explanation:
      'Let console argument separation supply spacing so diagnostic text does not gain inconsistent leading or trailing spaces.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-leading-empty-lines': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/no-leading-empty-lines']],
    explanation: 'Start files without empty lines so generated source has a consistent opening layout.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-manually-wrapped-comments': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/no-manually-wrapped-comments']],
    explanation:
      'Leave prose comments unwrapped manually so editing text does not require maintaining arbitrary line breaks.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/single-line-block-comment-style': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/single-line-block-comment-style']],
    explanation: 'Expand block comments to multiline form so generated explanations follow one comment layout.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/switch-case-break-position': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/switch-case-break-position']],
    explanation:
      'Put case exit statements in a consistent position so reviewers can scan switch control flow without layout variations.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/template-indent': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/template-indent']],
    explanation:
      'Normalize known dedent, GraphQL, SQL, HTML, and styled templates so embedded source follows a consistent indentation convention.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
} satisfies RuleDecisions);
