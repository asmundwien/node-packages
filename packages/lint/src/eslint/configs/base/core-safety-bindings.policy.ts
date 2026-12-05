import { materializeRules } from '../../configuration/materialize-rules.ts';

import { coreSafetyRulesOptions } from './core-safety.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const coreSafetyBindingsRules = materializeRules({
  'no-class-assign': {
    configuration: ['error', ...coreSafetyRulesOptions['no-class-assign']],
    explanation:
      'Keep class declaration bindings unchanged so later construction does not unexpectedly target a reassigned value.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-const-assign': {
    configuration: ['error', ...coreSafetyRulesOptions['no-const-assign']],
    explanation:
      "Do not reassign const or resource bindings because these updates violate the language's immutable-binding contract.",
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-delete-var': {
    configuration: ['error', ...coreSafetyRulesOptions['no-delete-var']],
    explanation:
      'Do not delete lexical variables because delete cannot remove their bindings and strict mode rejects the operation.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-dupe-args': {
    configuration: ['error', ...coreSafetyRulesOptions['no-dupe-args']],
    explanation:
      'Reject duplicate parameter names because one argument can hide another and strict mode rejects the declaration.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-dupe-class-members': {
    configuration: ['error', ...coreSafetyRulesOptions['no-dupe-class-members']],
    explanation:
      'Catch duplicate class members before a later definition silently replaces an earlier method or accessor.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-dupe-keys': {
    configuration: ['error', ...coreSafetyRulesOptions['no-dupe-keys']],
    explanation: 'Catch duplicate object keys before a later value silently overwrites an earlier configuration entry.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-empty-pattern': {
    configuration: ['error', ...coreSafetyRulesOptions['no-empty-pattern']],
    explanation: 'Catch empty destructuring patterns that bind nothing and can hide an omitted target binding.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-ex-assign': {
    configuration: ['error', ...coreSafetyRulesOptions['no-ex-assign']],
    explanation:
      'Preserve caught exception bindings so subsequent handling does not accidentally lose the original failure.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-func-assign': {
    configuration: ['error', ...coreSafetyRulesOptions['no-func-assign']],
    explanation:
      'Keep function declaration bindings unchanged so later calls do not unexpectedly invoke a replacement value.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-global-assign': {
    configuration: ['error', ...coreSafetyRulesOptions['no-global-assign']],
    explanation:
      'Avoid writes to readonly globals because assignments can fail or undermine the builtin contract the code expects.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-import-assign': {
    configuration: ['error', ...coreSafetyRulesOptions['no-import-assign']],
    explanation: "Do not assign imported bindings because ESM imports are readonly views of another module's exports.",
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-redeclare': {
    configuration: ['error', ...coreSafetyRulesOptions['no-redeclare']],
    explanation:
      "Catch redeclarations that can hide a conflicting binding or overwrite a function-scoped declaration's intended meaning.",
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-self-assign': {
    configuration: ['error', ...coreSafetyRulesOptions['no-self-assign']],
    explanation:
      'Catch self-assignments that leave an intended update unperformed and can hide a mistaken source binding.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-shadow-restricted-names': {
    configuration: ['error', ...coreSafetyRulesOptions['no-shadow-restricted-names']],
    explanation:
      'Preserve restricted builtin names so references such as undefined and NaN cannot resolve to misleading local values.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-unassigned-vars': {
    configuration: ['error', ...coreSafetyRulesOptions['no-unassigned-vars']],
    explanation:
      'Catch reads of never-assigned variables before undefined substitutes for an intended initialized value.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-undef': {
    configuration: ['error', ...coreSafetyRulesOptions['no-undef']],
    explanation:
      'Catch undeclared bindings before execution raises ReferenceError or a misspelled name targets an unintended global.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-useless-assignment': {
    configuration: ['error', ...coreSafetyRulesOptions['no-useless-assignment']],
    explanation:
      'Catch overwritten unread assignments that can hide a lost result or an update written to the wrong binding.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
} satisfies RuleDecisions);
