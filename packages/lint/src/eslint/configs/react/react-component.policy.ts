import { reactRulesOptions } from './react.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const reactComponentDecisions = {
  '@eslint-react/naming-convention-id-name': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/naming-convention-id-name']],
    explanation: 'Name useId results id or with an Id suffix so reviewers can recognize generated DOM identifiers.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@eslint-react/naming-convention-ref-name': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/naming-convention-ref-name']],
    explanation: 'Name useRef results ref or with a Ref suffix so reviewers can recognize mutable references.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@eslint-react/no-access-state-in-setstate': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/no-access-state-in-setstate']],
    explanation: 'Functional state updates must use the pending state rather than a stale this.state snapshot.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@eslint-react/no-array-index-key': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/no-array-index-key']],
    explanation: "Positional keys can attach a prior item's state to a different item after insertion or reordering.",
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@eslint-react/no-children-count': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/no-children-count']],
    explanation:
      'Use explicit child data for counts so generated components do not depend on opaque Children traversal conventions.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@eslint-react/no-children-for-each': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/no-children-for-each']],
    explanation:
      'Iterate explicit child data so review can follow the collection without React Children traversal semantics.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@eslint-react/no-children-map': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/no-children-map']],
    explanation:
      'Transform explicit child data rather than opaque React elements so generated collection code uses one representation.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@eslint-react/no-children-only': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/no-children-only']],
    explanation:
      'Declare single-child props instead of runtime Children.only assertions so component contracts use the chosen props convention.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@eslint-react/no-children-to-array': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/no-children-to-array']],
    explanation:
      "Keep child collections as explicit arrays rather than reconstructing them through React's opaque children API.",
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@eslint-react/no-class-component': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/no-class-component']],
    explanation: 'Generate function components and hooks, with error-boundary classes as the supported exception.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@eslint-react/no-clone-element': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/no-clone-element']],
    explanation:
      "Explicit props keep ownership of child inputs visible instead of overriding another element's props through cloning.",
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },

  '@eslint-react/no-create-ref': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/no-create-ref']],
    explanation:
      'Use useRef in function components as the chosen ref API instead of generating createRef calls intended for classes.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@eslint-react/no-direct-mutation-state': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/no-direct-mutation-state']],
    explanation: "Mutating this.state bypasses React's update scheduling and can leave rendered output stale.",
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@eslint-react/no-forward-ref': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/no-forward-ref']],
    explanation:
      'React 19 accepts ref as a prop, so generated components do not need the older forwardRef wrapper convention.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@eslint-react/no-leaked-conditional-rendering': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/no-leaked-conditional-rendering']],
    explanation: 'Conditional JSX expressions can render values such as zero instead of omitting the intended child.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@eslint-react/no-missing-component-display-name': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/no-missing-component-display-name']],
    explanation:
      'Name anonymous memoized components so DevTools and failure diagnostics identify the generated component.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@eslint-react/no-missing-key': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/no-missing-key']],
    explanation:
      'Missing list keys prevent React from reliably associating child state with the intended item across updates.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@eslint-react/no-nested-component-definitions': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/no-nested-component-definitions']],
    explanation:
      'Nested component definitions create new component types that can remount children and discard their state.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@eslint-react/no-nested-lazy-component-declarations': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/no-nested-lazy-component-declarations']],
    explanation:
      'Recreating lazy component declarations during rendering changes component identity and can reset child state.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@eslint-react/no-unnecessary-use-prefix': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/no-unnecessary-use-prefix']],
    explanation:
      'Reserve use-prefixed names for hook functions so generated call sites communicate hook restrictions consistently.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@eslint-react/no-unused-class-component-members': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/no-unused-class-component-members']],
    explanation:
      'Remove unused class members so generated error boundaries do not retain misleading implementation code.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
} satisfies RuleDecisions;
