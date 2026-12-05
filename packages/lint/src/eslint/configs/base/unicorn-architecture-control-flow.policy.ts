import { materializeRules } from '../../configuration/materialize-rules.ts';

import { unicornArchitectureRulesOptions } from './unicorn-architecture.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const unicornArchitectureControlFlowRules = materializeRules({
  'unicorn/consistent-function-scoping': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/consistent-function-scoping']],
    explanation:
      'Move noncapturing functions out of enclosing scopes, including arrows, so their available dependencies and allocation lifetime stay explicit.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/max-nested-calls': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/max-nested-calls']],
    explanation:
      'Three nested calls is a chosen review ceiling for expression evaluation order, not proof that the expression is simple.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/no-break-in-nested-loop': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/no-break-in-nested-loop']],
    explanation:
      'Avoid break targets hidden inside nested loops or switches so reviewers can identify which iteration ends.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/no-declarations-before-early-exit': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/no-declarations-before-early-exit']],
    explanation:
      'Declare values after guards that can exit before their use so unnecessary work and available scope stay limited.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/no-duplicate-if-branches': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/no-duplicate-if-branches']],
    explanation: 'Combine adjacent identical branches so future edits do not leave duplicated behavior inconsistent.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/no-empty-file': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/no-empty-file']],
    explanation: 'Reject empty source files so an unimplemented module is not mistaken for completed generated work.',
    kind: 'enforce',
    purposes: ['enforcement-integrity'],
  },
  'unicorn/no-lonely-if': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/no-lonely-if']],
    explanation:
      'Combine nested if-only branches to reduce control-flow nesting; core no-lonely-if separately normalizes else-if branches.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/no-nested-ternary': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/no-nested-ternary']],
    explanation:
      'Avoid nested ternaries so reviewers can follow each decision without decoding stacked value branches.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/no-repeated-call-wrappers': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/no-repeated-call-wrappers']],
    explanation:
      'Move repeated call wrappers to the function boundary so callers do not duplicate a shared adaptation obligation.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/no-static-only-class': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/no-static-only-class']],
    explanation:
      'Use module-level functions for static-only behavior so a class does not add a needless ownership and inheritance boundary.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/no-unnecessary-parameters': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/no-unnecessary-parameters']],
    explanation:
      'Remove parameters with the same value at every known call so functions do not imply variation or coupling their callers never need.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/no-unused-properties': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/no-unused-properties']],
    explanation:
      'Remove known unused properties so object contracts do not retain state or dependencies no consumer reads.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/no-useless-else': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/no-useless-else']],
    explanation:
      'Remove else after unconditional exits so remaining code has less nesting; this also covers core no-else-return patterns.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/no-useless-override': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/no-useless-override']],
    explanation:
      'Remove overrides that only delegate unchanged behavior so inheritance contracts do not acquire needless maintenance points.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/no-useless-recursion': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/no-useless-recursion']],
    explanation: 'Use loops for recognized simple recursion so repeated work does not consume an unbounded call stack.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/prefer-continue': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/prefer-continue']],
    explanation: 'Use early continue statements to reduce nesting around the remaining loop body.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/prefer-early-return': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/prefer-early-return']],
    explanation: 'Use early returns to reduce nesting around the remaining function body.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/prefer-hoisting-branch-code': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/prefer-hoisting-branch-code']],
    explanation:
      'Move code shared by every branch outside the branches so future edits do not leave duplicated behavior inconsistent.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/prefer-private-class-fields': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/prefer-private-class-fields']],
    explanation:
      'Use private fields so class ownership is language-enforced rather than implied by a public underscore name.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/prefer-single-replace': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/prefer-single-replace']],
    explanation:
      'Combine compatible single-character replacements so the string is not repeatedly scanned and reallocated.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/prefer-smaller-scope': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/prefer-smaller-scope']],
    explanation:
      'Keep bindings in their smallest applicable scope so fewer statements can depend on or alter local state.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/prefer-split-limit': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/prefer-split-limit']],
    explanation:
      'Limit split() when only a prefix is consumed so processing need not allocate every remaining segment.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
} satisfies RuleDecisions);
