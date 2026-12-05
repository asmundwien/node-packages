import { materializeRules } from '../../configuration/materialize-rules.ts';

import { coreSafetyRulesOptions } from './core-safety.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const coreSafetyExpressionsRules = materializeRules({
  'array-callback-return': {
    configuration: ['error', ...coreSafetyRulesOptions['array-callback-return']],
    explanation:
      'Return values from array transformation callbacks so missing returns do not silently produce undefined elements.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'consistent-return': {
    configuration: ['error', ...coreSafetyRulesOptions['consistent-return']],
    explanation:
      'Keep return paths consistent so callers do not unexpectedly receive undefined from a function that otherwise returns a value.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'getter-return': {
    configuration: ['error', ...coreSafetyRulesOptions['getter-return']],
    explanation: 'Return values on reachable getter paths so property reads do not unexpectedly yield undefined.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-debugger': {
    configuration: ['error', ...coreSafetyRulesOptions['no-debugger']],
    explanation:
      'Remove debugger statements so consumer execution cannot unexpectedly pause when debugging tools are attached.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-empty': {
    configuration: ['error', ...coreSafetyRulesOptions['no-empty']],
    explanation:
      'Reject empty blocks so omitted handling is not mistaken for completed generated behavior; the rule permits comments to state intentional emptiness.',
    kind: 'enforce',
    purposes: ['enforcement-integrity'],
  },
  'no-empty-function': {
    configuration: ['error', ...coreSafetyRulesOptions['no-empty-function']],
    explanation:
      'Reject empty functions so placeholder implementations cannot pass as completed behavior without an explicit explanation permitted by the rule.',
    kind: 'enforce',
    purposes: ['enforcement-integrity'],
  },
  'no-loss-of-precision': {
    configuration: ['error', ...coreSafetyRulesOptions['no-loss-of-precision']],
    explanation:
      'Catch numeric literals outside exact representability before the runtime silently rounds the intended value.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-octal-escape': {
    configuration: ['error', ...coreSafetyRulesOptions['no-octal-escape']],
    explanation:
      'Avoid legacy octal string escapes because strict-mode source rejects them rather than producing the intended character.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-sparse-arrays': {
    configuration: ['error', ...coreSafetyRulesOptions['no-sparse-arrays']],
    explanation:
      'Avoid array holes because iteration methods can skip them instead of visiting an explicit undefined element.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-template-curly-in-string': {
    configuration: ['error', ...coreSafetyRulesOptions['no-template-curly-in-string']],
    explanation:
      'Catch interpolation markers in ordinary strings before consumers receive placeholder text instead of the intended value.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-unexpected-multiline': {
    configuration: ['error', ...coreSafetyRulesOptions['no-unexpected-multiline']],
    explanation:
      'Catch newline-sensitive expressions before automatic semicolon insertion changes the intended call or access.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-unused-expressions': {
    configuration: ['error', ...coreSafetyRulesOptions['no-unused-expressions']],
    explanation:
      'Catch discarded expressions that perform no useful work and can hide a missing call or mistaken assignment.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-warning-comments': {
    configuration: ['error', ...coreSafetyRulesOptions['no-warning-comments']],
    explanation:
      'Reject leading TODO, FIXME, and XXX reminders so unfinished generated work cannot be presented as complete through a passing lint run.',
    kind: 'enforce',
    purposes: ['enforcement-integrity'],
  },
  radix: {
    configuration: ['error', ...coreSafetyRulesOptions.radix],
    explanation:
      'State parseInt() radix explicitly so input prefixes do not silently select an unintended numeric interpretation.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
} satisfies RuleDecisions);
