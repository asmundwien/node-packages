import { materializeRules } from '../../configuration/materialize-rules.ts';

import { coreSafetyRulesOptions } from './core-safety.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const coreSafetyArchitectureRules = materializeRules({
  'class-methods-use-this': {
    configuration: ['error', ...coreSafetyRulesOptions['class-methods-use-this']],
    explanation:
      'Keep instance methods dependent on instance state so class ownership does not hide otherwise standalone behavior.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  complexity: {
    configuration: ['error', ...coreSafetyRulesOptions.complexity],
    explanation:
      'Cyclomatic complexity 20 is a chosen review ceiling for branching, not evidence that a function below it has a sound design.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  curly: {
    configuration: ['error', ...coreSafetyRulesOptions.curly],
    explanation:
      'Use braces for control statements so a later added statement cannot appear guarded while executing outside the branch.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'default-case': {
    configuration: ['error', ...coreSafetyRulesOptions['default-case']],
    explanation:
      "Require a switch default or the rule's explicit omission marker so reviewers must consider inputs not covered by listed cases.",
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'max-classes-per-file': {
    configuration: ['error', ...coreSafetyRulesOptions['max-classes-per-file']],
    explanation:
      'One class per file is a chosen review ceiling that separates class ownership boundaries, not proof of cohesive responsibilities.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'max-depth': {
    configuration: ['error', ...coreSafetyRulesOptions['max-depth']],
    explanation:
      'Four nested blocks is a chosen review ceiling for tracing control flow, not a threshold that proves simple design.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'max-lines': {
    configuration: ['error', ...coreSafetyRulesOptions['max-lines']],
    explanation:
      'A 300-line file ceiling counts comments and blanks to bound the complete review unit rather than only executable statements.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'max-lines-per-function': {
    configuration: ['error', ...coreSafetyRulesOptions['max-lines-per-function']],
    explanation:
      'A 50-line function ceiling counts comments and blanks to bound the complete review unit rather than treating short code as proof of limited responsibility.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'max-nested-callbacks': {
    configuration: ['error', ...coreSafetyRulesOptions['max-nested-callbacks']],
    explanation:
      'Ten nested callbacks is a chosen review ceiling for tracing enclosing scopes and control flow, not a safe-depth guarantee.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'max-params': {
    configuration: ['error', ...coreSafetyRulesOptions['max-params']],
    explanation:
      'Three parameters is a chosen review ceiling for caller coupling through positional inputs, not proof of a cohesive interface.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'max-statements': {
    configuration: ['error', ...coreSafetyRulesOptions['max-statements']],
    explanation:
      'Ten statements is a chosen function review ceiling to prompt inspection of combined responsibilities, not proof that smaller functions have one purpose.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'no-extend-native': {
    configuration: ['error', ...coreSafetyRulesOptions['no-extend-native']],
    explanation:
      'Avoid extending native prototypes so one module cannot silently alter builtin behavior for unrelated consumers.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'no-implicit-globals': {
    configuration: ['error', ...coreSafetyRulesOptions['no-implicit-globals']],
    explanation:
      'Avoid implicit globals in script contexts so separately loaded code does not acquire hidden shared bindings.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'no-new': {
    configuration: ['error', ...coreSafetyRulesOptions['no-new']],
    explanation:
      'Retain constructed instances instead of invoking constructors solely for effects so object ownership and lifetime remain visible.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'no-param-reassign': {
    configuration: ['error', ...coreSafetyRulesOptions['no-param-reassign']],
    explanation:
      'Check parameter properties as well as rebinding so functions cannot hide caller-owned input mutation behind a stable parameter name.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'no-restricted-properties': {
    configuration: ['error', ...coreSafetyRulesOptions['no-restricted-properties']],
    explanation:
      'Reject statically named splice access regardless of ownership so caller-owned arrays remain unchanged; this also restricts non-array methods with that name.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'no-restricted-syntax': {
    configuration: ['error', ...coreSafetyRulesOptions['no-restricted-syntax']],
    explanation:
      'Keep property omission explicit rather than hidden in empty-object conditional spreads; name symbols for domain roles because "shape" describes structure, not responsibility.',
    kind: 'enforce',
    purposes: ['architectural-prevention', 'standardization'],
  },
  'no-shadow': {
    configuration: ['error', ...coreSafetyRulesOptions['no-shadow']],
    explanation:
      'Avoid shadowed bindings so reviewers can identify which state a reference reads without reconstructing nested name resolution.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'no-unused-private-class-members': {
    configuration: ['error', ...coreSafetyRulesOptions['no-unused-private-class-members']],
    explanation:
      'Remove unused private members so class state and behavior do not retain dependencies with no internal consumer.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'no-unused-vars': {
    configuration: ['error', ...coreSafetyRulesOptions['no-unused-vars']],
    explanation:
      'Reject unused bindings and caught errors so dead dependencies and unexamined failure paths remain visible to reviewers.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'prefer-const': {
    configuration: ['error', ...coreSafetyRulesOptions['prefer-const']],
    explanation:
      'Use const for unreassigned bindings so reviewers can distinguish stable references from mutable local state.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
} satisfies RuleDecisions);
