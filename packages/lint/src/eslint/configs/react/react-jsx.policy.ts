import { reactRulesOptions } from './react.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const reactJsxDecisions = {
  '@eslint-react/jsx-no-children-prop': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/jsx-no-children-prop']],
    explanation: 'Write children as nested JSX so generated component composition has one searchable representation.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@eslint-react/jsx-no-comment-textnodes': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/jsx-no-comment-textnodes']],
    explanation: 'Comment-like JSX text renders to users unless it uses a JSX comment expression.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@eslint-react/jsx-no-key-after-spread': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/jsx-no-key-after-spread']],
    explanation:
      'Put key before spreads to retain the selected automatic JSX runtime path instead of its createElement fallback.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@eslint-react/jsx-no-leaked-dollar': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/jsx-no-leaked-dollar']],
    explanation: 'A template-style dollar sign beside JSX interpolation becomes unintended visible text.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@eslint-react/jsx-no-leaked-semicolon': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/jsx-no-leaked-semicolon']],
    explanation: 'A statement semicolon copied after a JSX expression becomes unintended visible text.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@eslint-react/jsx-no-namespace': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/jsx-no-namespace']],
    explanation:
      'React does not support JSX namespace syntax, so generated namespaced elements violate the renderer contract.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@eslint-react/jsx-no-useless-fragment': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/jsx-no-useless-fragment']],
    explanation:
      'Omit redundant fragments so generated JSX has no extra grouping unless its expression contract needs it.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
} satisfies RuleDecisions;
