import { reactRulesOptions } from './react.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const reactDomDecisions = {
  '@eslint-react/dom-no-dangerously-set-innerhtml': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/dom-no-dangerously-set-innerhtml']],
    explanation: "Raw HTML injection bypasses React's escaping and can execute attacker-controlled markup.",
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@eslint-react/dom-no-find-dom-node': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/dom-no-find-dom-node']],
    explanation: 'React 19 removed findDOMNode, so generated DOM access must use supported refs.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@eslint-react/dom-no-flush-sync': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/dom-no-flush-sync']],
    explanation: 'Forced synchronous commits interrupt React scheduling and can add blocking rendering work.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },

  '@eslint-react/dom-no-hydrate': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/dom-no-hydrate']],
    explanation: 'React 19 removed ReactDOM.hydrate, so hydration must use the supported hydrateRoot entry point.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@eslint-react/dom-no-missing-button-type': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/dom-no-missing-button-type']],
    explanation:
      'A button without an explicit type can submit its surrounding form when it was intended only to perform an action.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@eslint-react/dom-no-missing-iframe-sandbox': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/dom-no-missing-iframe-sandbox']],
    explanation:
      'An explicit iframe sandbox restricts embedded content rather than granting unrestricted browser capabilities by default.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@eslint-react/dom-no-render': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/dom-no-render']],
    explanation: 'React 19 removed ReactDOM.render, so mounting must use the supported createRoot entry point.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@eslint-react/dom-no-script-url': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/dom-no-script-url']],
    explanation: 'JavaScript URLs execute code in the page instead of navigating and can introduce script injection.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@eslint-react/dom-no-string-style-prop': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/dom-no-string-style-prop']],
    explanation: 'React requires an object for style props and rejects CSS strings at runtime.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@eslint-react/dom-no-unknown-property': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/dom-no-unknown-property']],
    explanation: 'Unsupported or misspelled DOM props can leave the intended browser behavior or attribute unset.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@eslint-react/dom-no-unsafe-iframe-sandbox': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/dom-no-unsafe-iframe-sandbox']],
    explanation:
      'Unsafe sandbox permission combinations let embedded content remove restrictions intended to isolate it.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@eslint-react/dom-no-unsafe-target-blank': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/dom-no-unsafe-target-blank']],
    explanation:
      'noreferrer prevents linked pages from receiving the referrer or retaining an opener reference to this page.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@eslint-react/dom-no-use-form-state': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/dom-no-use-form-state']],
    explanation:
      "Use React 19's useActionState name so generated form code follows the supported replacement for useFormState.",
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@eslint-react/dom-no-void-elements-with-children': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/dom-no-void-elements-with-children']],
    explanation:
      "Void HTML elements cannot contain children, and passing children violates React's DOM element contract.",
    kind: 'enforce',
    purposes: ['correctness'],
  },
} satisfies RuleDecisions;
