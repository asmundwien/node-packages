import { materializeRules } from '../../configuration/materialize-rules.ts';

import { unicornApiRulesOptions } from './unicorn-api.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const unicornApiControlFlowRules = materializeRules({
  'unicorn/prefer-block-statement-over-iife': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-block-statement-over-iife']],
    explanation:
      'Use blocks for lexical scoping so reviewers do not mistake an artificial function call for required execution behavior.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-boolean-return': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-boolean-return']],
    explanation: 'Return boolean expressions directly so reviewers need not compare redundant true and false branches.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-class-fields': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-class-fields']],
    explanation:
      'Declare class fields explicitly so reviewers find instance state with its declarations rather than scattered constructor assignments.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-combined-guards': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-combined-guards']],
    explanation:
      'Combine consecutive guards with identical exits so reviewers inspect one exit condition rather than repeated exit branches.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-default-parameters': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-default-parameters']],
    explanation:
      'Put parameter defaults in the signature so reviewers see omitted-argument behavior at the function boundary.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-else-if': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-else-if']],
    explanation:
      'Use else if for recognized mutually exclusive conditions so reviewers see the branch relationship directly.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-logical-operator-over-ternary': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-logical-operator-over-ternary']],
    explanation:
      'Use logical operators for recognized fallback ternaries so fallback expressions follow one selected syntax.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-minimal-ternary': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-minimal-ternary']],
    explanation:
      'Put a ternary around only the varying expression so reviewers can distinguish shared operations from branch differences.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-prototype-methods': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-prototype-methods']],
    explanation: 'Borrow methods from prototypes so reusable operations do not appear tied to an arbitrary instance.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-simple-condition-first': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-simple-condition-first']],
    explanation:
      'Put simple conditions first in recognized logical expressions so reviewers scan the least involved checks before complex ones.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-simplified-conditions': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-simplified-conditions']],
    explanation:
      'Simplify recognized equivalent conditions so reviewers inspect the effective predicate rather than redundant logic.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-single-call': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-single-call']],
    explanation:
      'Combine compatible adjacent collection, class-list, and script-loading calls so related arguments appear in one operation.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-structured-clone': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-structured-clone']],
    explanation:
      'Use structuredClone() for supported deep-copy patterns so generated code states cloning intent through the platform API.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-switch': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-switch']],
    explanation:
      'Use switch for recognized repeated discriminant branches so reviewers see one dispatch value rather than repeated tests.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-temporal-conversion': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-temporal-conversion']],
    explanation:
      'Use direct Temporal conversions so reviewers see the intended target type without reconstructing an intermediate conversion chain.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-ternary': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-ternary']],
    explanation:
      "Use ternaries for the rule's simple conditional-value patterns so reviewers see a single value-producing expression.",
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-while-loop-condition': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-while-loop-condition']],
    explanation:
      'Put a recognized loop guard in while so reviewers can find the continuation condition at the loop boundary.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
} satisfies RuleDecisions);
