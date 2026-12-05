import { typeSafetyOptions } from './type-safety.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const typeBoundarySafetyDecisions = {
  '@typescript-eslint/no-explicit-any': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/no-explicit-any']],
    explanation:
      'Require unknown and narrowing instead of explicit any so generated code cannot silently disable checking at a typed contract boundary.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/no-non-null-assertion': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/no-non-null-assertion']],
    explanation:
      'Require nullability checks instead of postfix assertions so generated code does not erase the possibility of a null or undefined dereference.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/no-unsafe-argument': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/no-unsafe-argument']],
    explanation:
      "Reject any-valued arguments that would bypass a callee's parameter checks and admit values its implementation cannot handle.",
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/no-unsafe-assignment': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/no-unsafe-assignment']],
    explanation:
      'Reject any-valued assignments that make a checked variable or property appear to satisfy a contract without validating the incoming value.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/no-unsafe-call': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/no-unsafe-call']],
    explanation:
      "Reject calls through any because neither the target's callability nor its argument contract has been checked.",
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/no-unsafe-declaration-merging': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/no-unsafe-declaration-merging']],
    explanation:
      'Reject interface/class merges that declare members absent from runtime instances and can make compiled property access fail.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/no-unsafe-enum-assignment': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/no-unsafe-enum-assignment']],
    explanation:
      'Reject enum assignments outside the declared enum domain so generated state values cannot silently claim membership in an unrelated contract.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/no-unsafe-enum-comparison': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/no-unsafe-enum-comparison']],
    explanation:
      "Reject comparisons outside an enum's value domain because primitive coincidences can hide an incorrect state comparison.",
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/no-unsafe-function-type': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/no-unsafe-function-type']],
    explanation:
      'Require explicit callable signatures instead of Function so invocation arguments and results remain checked rather than accepting arbitrary calls.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/no-unsafe-member-access': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/no-unsafe-member-access']],
    explanation:
      'Narrow any-valued receivers before property access because optional chaining only handles nullish values, not an unchecked member contract.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/no-unsafe-return': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/no-unsafe-return']],
    explanation:
      "Reject any-valued returns that would let an unchecked result escape under a caller's trusted return type.",
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/no-unsafe-type-assertion': {
    explanation:
      'single narrowing assertions require local/require-safety-comment-for-type-assertion and human review of the stated invariant, but comment presence does not prove validation or type safety.',
    kind: 'omit',
    purposes: ['correctness'],
    reason: 'scope',
  },

  '@typescript-eslint/no-unsafe-unary-minus': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/no-unsafe-unary-minus']],
    explanation:
      'Reject unary minus on unsupported types because implicit numeric coercion can produce NaN or throw instead of the intended negation.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/no-wrapper-object-types': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/no-wrapper-object-types']],
    explanation:
      'Use primitive types instead of boxed object types because wrapper contracts can accept objects with truthiness and equality behavior unlike primitive values.',
    kind: 'enforce',
    purposes: ['correctness'],
  },

  '@typescript-eslint/use-unknown-in-catch-callback-variable': {
    configuration: ['error', ...typeSafetyOptions['@typescript-eslint/use-unknown-in-catch-callback-variable']],
    explanation:
      'Treat Promise rejection callback inputs as unknown because promises can reject arbitrary values; narrowing prevents handlers from assuming Error-shaped properties.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
} satisfies RuleDecisions;
