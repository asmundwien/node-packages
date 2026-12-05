import { materializeRules } from '../../configuration/materialize-rules.ts';

import { unicornConventionRulesOptions } from './unicorn-convention.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const unicornConventionFunctionsRules = materializeRules({
  'unicorn/consistent-arrow-return-style': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/consistent-arrow-return-style']],
    explanation:
      'Use consistent multiline arrow return forms so reviewers can distinguish final values from earlier exits without syntax variation.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/consistent-function-style': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/consistent-function-style']],
    explanation:
      'Use declarations for named functions and exports, arrows for callbacks, and object methods for properties so each role has one recognizable function form.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-await-expression-member': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/no-await-expression-member']],
    explanation:
      'Separate awaited values from member access so reviewers can distinguish promise settlement from subsequent property evaluation.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-error-property-assignment': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/no-error-property-assignment']],
    explanation:
      'Initialize supported built-in error metadata through construction so reviewers inspect the error contract at its creation site.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-negated-condition': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/no-negated-condition']],
    explanation:
      "Prefer positive branch conditions in the rule's matched patterns so reviewers need not invert the condition to understand the first branch.",
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-single-promise-in-promise-methods': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/no-single-promise-in-promise-methods']],
    explanation:
      'Avoid single-element Promise combinators so reviewers do not infer multi-operation coordination where only one promise exists.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-this-assignment': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/no-this-assignment']],
    explanation:
      'Use lexical receiver access rather than aliasing this so reviewers do not track multiple names for the same receiver.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-undeclared-class-members': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/no-undeclared-class-members']],
    explanation:
      'Declare class members explicitly so reviewers can inventory instance state without tracing assignments throughout methods.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-unreadable-iife': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/no-unreadable-iife']],
    explanation: 'Use readable IIFE forms so reviewers can distinguish immediate invocation from a function value.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-unreadable-new-expression': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/no-unreadable-new-expression']],
    explanation:
      'Separate confusing constructor expressions so reviewers can identify the constructor and the instance operation.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/require-proxy-trap-boolean-return': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/require-proxy-trap-boolean-return']],
    explanation:
      'Return booleans from boolean Proxy traps so reviewers see the trap contract without relying on truthiness conversion.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/throw-new-error': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/throw-new-error']],
    explanation:
      'Use new for error construction so thrown error objects follow the same visible construction convention as other instances.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
} satisfies RuleDecisions);
