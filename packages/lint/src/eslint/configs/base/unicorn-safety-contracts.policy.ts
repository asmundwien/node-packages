import { materializeRules } from '../../configuration/materialize-rules.ts';

import { unicornSafetyRulesOptions } from './unicorn-safety.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const unicornSafetyContractsRules = materializeRules({
  'unicorn/class-reference-in-static-methods': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/class-reference-in-static-methods']],
    explanation:
      'Use this in matched static methods so inherited calls refer to the receiving subclass rather than a hard-coded base class.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/consistent-assert': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/consistent-assert']],
    explanation: 'Use strict Node assertions so coercion cannot make tests accept values with the wrong type.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/custom-error-definition': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/custom-error-definition']],
    explanation:
      'Define Error subclass names and constructors correctly so consumers receive the intended error identity and diagnostic stack information.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/error-message': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/error-message']],
    explanation:
      'Supply built-in error messages so consumers receive an explanation of the failed operation rather than an anonymous failure.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/isolated-functions': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/isolated-functions']],
    explanation:
      'Keep isolated functions independent of unavailable outer bindings so transferred execution does not fail when its original lexical environment is absent.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/new-for-builtins': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/new-for-builtins']],
    explanation:
      'Match new usage to builtin call contracts so constructor-only APIs work and nonconstructible functions do not throw.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-accessor-recursion': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-accessor-recursion']],
    explanation:
      'Avoid accessing an accessor through itself because recursive getter or setter calls can overflow the stack.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-exports-in-scripts': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-exports-in-scripts']],
    explanation: 'Catch exports in script contexts before the runtime rejects module-only syntax.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-incomplete-accessor-override': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-incomplete-accessor-override']],
    explanation:
      'Preserve both sides of inherited accessor contracts so overriding one side does not silently remove reading or writing behavior.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-instanceof-builtins': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-instanceof-builtins']],
    explanation:
      'Avoid realm-dependent instanceof checks on builtins so valid values from another realm are not misclassified.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-invalid-argument-count': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-invalid-argument-count']],
    explanation: 'Catch known invalid builtin argument counts before calls throw or omit required behavior.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-invalid-property-descriptor': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-invalid-property-descriptor']],
    explanation:
      'Catch incompatible property descriptors before object definition throws or installs a different property contract.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-invalid-well-known-symbol-methods': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-invalid-well-known-symbol-methods']],
    explanation:
      'Honor well-known symbol method contracts so language operations do not receive invalid protocol results.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-misrefactored-assignment': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-misrefactored-assignment']],
    explanation:
      'Catch duplicated targets after compound-assignment refactors before updates apply the original value twice.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-missing-local-resource': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-missing-local-resource']],
    explanation: 'Catch references to missing local resources before consumers encounter broken asset or file loads.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-nonstandard-builtin-properties': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-nonstandard-builtin-properties']],
    explanation:
      'Avoid nonstandard builtin properties so generated code does not rely on runtime extensions absent from consumer environments.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-object-as-default-parameter': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-object-as-default-parameter']],
    explanation:
      'Default individual properties instead of using a nonempty object parameter default because passing a partial object bypasses whole-object defaults.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-optional-chaining-on-undeclared-variable': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-optional-chaining-on-undeclared-variable']],
    explanation:
      'Declare optional-chain roots because optional chaining does not prevent ReferenceError for an undeclared variable.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-shorthand-property-overrides': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-shorthand-property-overrides']],
    explanation:
      'Catch shorthand properties that overwrite related longhand values before the earlier configuration is silently lost.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-uncalled-method': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-uncalled-method']],
    explanation:
      'Catch method references where an invocation is expected before an uncalled function substitutes for its intended result.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-unsafe-property-key': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-unsafe-property-key']],
    explanation:
      'Catch unsafe property-key values before coercion selects an unintended key or triggers unsafe object access.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-unused-builtin-method-return': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-unused-builtin-method-return']],
    explanation:
      'Consume results from non-mutating builtin operations so discarding a result does not silently discard the intended update.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-useless-compound-assignment': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-useless-compound-assignment']],
    explanation:
      'Catch no-op compound assignments that can hide a mistaken operand or leave an intended update unperformed.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/prefer-error-is-error': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/prefer-error-is-error']],
    explanation:
      "Use Error.isError() so error recognition does not depend on the value sharing the caller's realm or constructor identity.",
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/switch-case-braces': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/switch-case-braces']],
    explanation: 'Wrap switch case bodies in braces so lexical bindings cannot leak into neighboring case clauses.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
} satisfies RuleDecisions);
