import { reactRulesOptions } from './react.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const reactLifecycleDecisions = {
  '@eslint-react/naming-convention-context-name': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/naming-convention-context-name']],
    explanation:
      'PascalCase names ending in Context distinguish generated context providers from ordinary values in JSX and search.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@eslint-react/no-component-will-mount': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/no-component-will-mount']],
    explanation: 'Pre-mount lifecycle effects can repeat or run for abandoned renders before React commits.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@eslint-react/no-component-will-receive-props': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/no-component-will-receive-props']],
    explanation:
      'Receive-props lifecycle work can repeat before commit and overwrite state based on uncommitted props.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@eslint-react/no-component-will-update': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/no-component-will-update']],
    explanation: 'Pre-update lifecycle effects can run for an update that React never commits.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@eslint-react/no-context-provider': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/no-context-provider']],
    explanation: "Use React 19's context element spelling so generated providers follow the selected framework API.",
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@eslint-react/no-missing-context-display-name': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/no-missing-context-display-name']],
    explanation:
      'Name contexts so DevTools identifies the provider being inspected instead of displaying an anonymous context.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@eslint-react/no-set-state-in-component-did-mount': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/no-set-state-in-component-did-mount']],
    explanation:
      'Synchronous mount state updates add a second render before paint, a preventable rendering-cost pattern.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },

  '@eslint-react/no-set-state-in-component-did-update': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/no-set-state-in-component-did-update']],
    explanation: 'Synchronous state updates after an update can schedule another update indefinitely.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@eslint-react/no-set-state-in-component-will-update': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/no-set-state-in-component-will-update']],
    explanation:
      "Scheduling state updates during the pre-update lifecycle violates React's supported update lifecycle.",
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@eslint-react/no-unsafe-component-will-mount': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/no-unsafe-component-will-mount']],
    explanation:
      'Renaming pre-mount work with UNSAFE_ does not stop effects from running before an abandoned render commits.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@eslint-react/no-unsafe-component-will-receive-props': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/no-unsafe-component-will-receive-props']],
    explanation:
      'UNSAFE_componentWillReceiveProps can run before commit, so deriving state there can use uncommitted props.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@eslint-react/no-unsafe-component-will-update': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/no-unsafe-component-will-update']],
    explanation: 'UNSAFE_componentWillUpdate can perform effects for updates that React abandons before commit.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@eslint-react/no-unstable-context-value': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/no-unstable-context-value']],
    explanation:
      'Fresh context value identities trigger consumer updates even when their underlying data has not changed.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },

  '@eslint-react/no-unstable-default-props': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/no-unstable-default-props']],
    explanation:
      'Fresh object or function defaults invalidate identity-based dependencies and memoization on every omitted-prop render.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },

  '@eslint-react/no-use-context': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/no-use-context']],
    explanation:
      "Use React 19's use API for context reads so generated components follow one selected context convention.",
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@eslint-react/use-state': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/use-state']],
    explanation:
      'Destructured state and matching setter names make updates recognizable; lazy expensive initializers avoid repeating work on renders.',
    kind: 'enforce',
    purposes: ['architectural-prevention', 'standardization'],
  },

  '@eslint-react/web-api-no-leaked-event-listener': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/web-api-no-leaked-event-listener']],
    explanation:
      "Missing listener cleanup retains callbacks and can continue handling events after the component's lifetime.",
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },

  '@eslint-react/web-api-no-leaked-intersection-observer': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/web-api-no-leaked-intersection-observer']],
    explanation:
      "Missing intersection observer cleanup retains observation work and callbacks beyond the component's lifetime.",
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },

  '@eslint-react/web-api-no-leaked-interval': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/web-api-no-leaked-interval']],
    explanation: 'Uncleared intervals retain callbacks and repeat work after the component no longer owns them.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },

  '@eslint-react/web-api-no-leaked-resize-observer': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/web-api-no-leaked-resize-observer']],
    explanation:
      "Missing resize observer cleanup retains observation work and callbacks beyond the component's lifetime.",
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },

  '@eslint-react/web-api-no-leaked-timeout': {
    configuration: ['error', ...reactRulesOptions['@eslint-react/web-api-no-leaked-timeout']],
    explanation: 'Uncleared timeouts retain callbacks that can run after the component that scheduled them unmounts.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
} satisfies RuleDecisions;
