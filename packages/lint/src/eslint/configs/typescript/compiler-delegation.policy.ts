import { materializeRules } from '../../configuration/materialize-rules.ts';

import { compilerDelegationsOptions } from './compiler-delegation.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

// Compiler delegations require a consumer tsc check with noCheck disabled.
// Project Service supplies lint types but does not run compiler diagnostics.

export const compilerDelegations = materializeRules({
  'import-x/named': {
    configuration: ['off', ...compilerDelegationsOptions['import-x/named']],
    explanation:
      'Consumer tsc reports missing named exports with TS2305 for resolved module declarations; accurate dependency declarations are required for type/value export checking. Requires a consumer tsc check with noCheck disabled; Project Service supplies lint types but does not run compiler diagnostics.',
    kind: 'relax',
    purposes: ['correctness'],
    reason: 'covered',
  },

  'no-class-assign': {
    configuration: ['off', ...compilerDelegationsOptions['no-class-assign']],
    explanation:
      'Consumer tsc rejects replacing class declarations with TS2629, preserving the declared constructor binding. Requires a consumer tsc check with noCheck disabled; Project Service supplies lint types but does not run compiler diagnostics.',
    kind: 'relax',
    purposes: ['correctness'],
    reason: 'covered',
  },

  'no-const-assign': {
    configuration: ['off', ...compilerDelegationsOptions['no-const-assign']],
    explanation:
      'Consumer tsc rejects writes to const bindings with TS2588 before immutable-binding assignments reach runtime. Requires a consumer tsc check with noCheck disabled; Project Service supplies lint types but does not run compiler diagnostics.',
    kind: 'relax',
    purposes: ['correctness'],
    reason: 'covered',
  },

  'no-dupe-args': {
    configuration: ['off', ...compilerDelegationsOptions['no-dupe-args']],
    explanation:
      'Consumer tsc reports duplicate parameter identifiers with TS2300 rather than accepting ambiguous argument bindings. Requires a consumer tsc check with noCheck disabled; Project Service supplies lint types but does not run compiler diagnostics.',
    kind: 'relax',
    purposes: ['correctness'],
    reason: 'covered',
  },

  'no-dupe-keys': {
    configuration: ['off', ...compilerDelegationsOptions['no-dupe-keys']],
    explanation:
      'Consumer tsc reports repeated object properties with TS1117 and conflicting accessors with TS1118 or TS1119. Requires a consumer tsc check with noCheck disabled; Project Service supplies lint types but does not run compiler diagnostics.',
    kind: 'relax',
    purposes: ['correctness'],
    reason: 'covered',
  },

  'no-func-assign': {
    configuration: ['off', ...compilerDelegationsOptions['no-func-assign']],
    explanation:
      'Consumer tsc rejects replacing function declarations with TS2630, preserving the declared callable binding. Requires a consumer tsc check with noCheck disabled; Project Service supplies lint types but does not run compiler diagnostics.',
    kind: 'relax',
    purposes: ['correctness'],
    reason: 'covered',
  },

  'no-import-assign': {
    configuration: ['off', ...compilerDelegationsOptions['no-import-assign']],
    explanation:
      'Consumer tsc reports imported-binding writes with TS2632 and namespace-property writes with TS2540 for resolved module declarations. Requires a consumer tsc check with noCheck disabled; Project Service supplies lint types but does not run compiler diagnostics.',
    kind: 'relax',
    purposes: ['correctness'],
    reason: 'covered',
  },

  'no-new-native-nonconstructor': {
    configuration: ['off', ...compilerDelegationsOptions['no-new-native-nonconstructor']],
    explanation:
      "Consumer tsc rejects new Symbol and new BigInt with TS2350 against their standard library declarations; those declarations must be included in the consumer's lib. Requires a consumer tsc check with noCheck disabled; Project Service supplies lint types but does not run compiler diagnostics.",
    kind: 'relax',
    purposes: ['correctness'],
    reason: 'covered',
  },

  'no-obj-calls': {
    configuration: ['off', ...compilerDelegationsOptions['no-obj-calls']],
    explanation:
      'Consumer tsc reports calls to non-callable standard library objects with TS2349; accurate lib declarations are required instead of any-valued globals. Requires a consumer tsc check with noCheck disabled; Project Service supplies lint types but does not run compiler diagnostics.',
    kind: 'relax',
    purposes: ['correctness'],
    reason: 'covered',
  },

  'no-setter-return': {
    configuration: ['off', ...compilerDelegationsOptions['no-setter-return']],
    explanation:
      'Consumer tsc reports value-returning setters with TS2408 because assignments cannot consume a setter return value. Requires a consumer tsc check with noCheck disabled; Project Service supplies lint types but does not run compiler diagnostics.',
    kind: 'relax',
    purposes: ['correctness'],
    reason: 'covered',
  },

  'no-this-before-super': {
    configuration: ['off', ...compilerDelegationsOptions['no-this-before-super']],
    explanation:
      'Consumer tsc reports this access before super with TS17009 and super-property access before initialization with TS17011. Requires a consumer tsc check with noCheck disabled; Project Service supplies lint types but does not run compiler diagnostics.',
    kind: 'relax',
    purposes: ['correctness'],
    reason: 'covered',
  },

  'no-undef': {
    configuration: ['off', ...compilerDelegationsOptions['no-undef']],
    explanation:
      'Consumer tsc reports unresolved type and value names with TS2304; consumer ambient declarations define the accepted globals. Requires a consumer tsc check with noCheck disabled; Project Service supplies lint types but does not run compiler diagnostics.',
    kind: 'relax',
    purposes: ['correctness'],
    reason: 'covered',
  },

  'no-unreachable': {
    configuration: ['off', ...compilerDelegationsOptions['no-unreachable']],
    explanation:
      'Consumer tsc reports unreachable statements with TS7027 only when allowUnreachableCode is false; the default emits editor suggestions, not build errors. Requires a consumer tsc check with noCheck disabled; Project Service supplies lint types but does not run compiler diagnostics.',
    kind: 'relax',
    purposes: ['correctness'],
    reason: 'covered',
  },

  'no-unsafe-negation': {
    configuration: ['off', ...compilerDelegationsOptions['no-unsafe-negation']],
    explanation:
      'Consumer tsc rejects boolean left operands from misplaced ! in instanceof with TS2358 and in in-expressions with TS2322. Requires a consumer tsc check with noCheck disabled; Project Service supplies lint types but does not run compiler diagnostics.',
    kind: 'relax',
    purposes: ['correctness'],
    reason: 'covered',
  },

  'no-with': {
    configuration: ['off', ...compilerDelegationsOptions['no-with']],
    explanation:
      'Consumer tsc rejects unsupported with blocks with TS2410 because their dynamic name lookup defeats static binding checks. Requires a consumer tsc check with noCheck disabled; Project Service supplies lint types but does not run compiler diagnostics.',
    kind: 'relax',
    purposes: ['correctness'],
    reason: 'covered',
  },
} satisfies RuleDecisions);
