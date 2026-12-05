import { materializeRules } from '../../configuration/materialize-rules.ts';

import { unicornArchitectureRulesOptions } from './unicorn-architecture.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const unicornArchitectureLifecycleRules = materializeRules({
  'unicorn/no-async-promise-finally': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/no-async-promise-finally']],
    explanation:
      'Keep finally cleanup synchronous under this policy so completion does not depend on an additional asynchronous cleanup chain.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/no-canvas-to-image': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/no-canvas-to-image']],
    explanation:
      'Draw canvases directly when supported so an intermediate image conversion does not add encoding and allocation work.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/no-document-cookie': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/no-document-cookie']],
    explanation:
      'Avoid direct document.cookie manipulation because synchronous global cookie reads and writes hide parsing and shared-state obligations.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/no-global-object-property-assignment': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/no-global-object-property-assignment']],
    explanation: 'Avoid assigning global object properties so module consumers do not share hidden writable state.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/no-this-outside-of-class': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/no-this-outside-of-class']],
    explanation:
      'Keep this within classes so function behavior does not depend on an implicit external calling receiver.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/no-top-level-assignment-in-function': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/no-top-level-assignment-in-function']],
    explanation:
      'Avoid writing module-level variables inside functions so calls do not hide changes to shared module state.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/no-top-level-side-effects': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/no-top-level-side-effects']],
    explanation:
      'Avoid top-level effects in exported modules so importing a public API does not silently trigger unrelated work or state changes.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/no-transition-all': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/no-transition-all']],
    explanation:
      'Name transitioned CSS properties so future style changes do not silently add expensive or unintended animations.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/prefer-abort-signal-any': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/prefer-abort-signal-any']],
    explanation: 'Use AbortSignal.any() to avoid hand-maintained forwarding listeners and their cleanup obligations.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/prefer-abort-signal-timeout': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/prefer-abort-signal-timeout']],
    explanation:
      'Use AbortSignal.timeout() instead of maintaining a controller and timer lifecycle for deadline cancellation.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/prefer-add-event-listener': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/prefer-add-event-listener']],
    explanation:
      "Use event listener registration rather than on-properties so one consumer does not overwrite another consumer's handler.",
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/prefer-dispose': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/prefer-dispose']],
    explanation:
      'Use using or await using to make resource ownership and disposal scope explicit instead of hand-maintained cleanup paths.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/prefer-dom-node-text-content': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/prefer-dom-node-text-content']],
    explanation:
      'Use textContent instead of layout-aware innerText so plain text access does not require rendered-layout computation.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/prefer-observer-apis': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/prefer-observer-apis']],
    explanation:
      'Use observer APIs for recognized layout tracking so scroll or resize handlers do not repeatedly force layout reads.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/prefer-path2d': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/prefer-path2d']],
    explanation: 'Use Path2D for repeated drawing so a stable path does not need reconstruction on every draw.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/require-passive-events': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/require-passive-events']],
    explanation:
      'Declare high-frequency listeners passive so the browser need not delay scrolling while waiting for possible cancellation.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
} satisfies RuleDecisions);
