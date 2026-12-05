import { materializeRules } from '../../configuration/materialize-rules.ts';

import { coreSafetyRulesOptions } from './core-safety.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const coreSafetyExecutionRules = materializeRules({
  'constructor-super': {
    configuration: ['error', ...coreSafetyRulesOptions['constructor-super']],
    explanation:
      'Require exactly one super() call per derived-constructor path; retain this check for TypeScript because its compiler accepts duplicate calls that throw at runtime.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-async-promise-executor': {
    configuration: ['error', ...coreSafetyRulesOptions['no-async-promise-executor']],
    explanation:
      'Keep Promise executors synchronous because the constructor ignores a returned async promise and can lose its rejection.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-caller': {
    configuration: ['error', ...coreSafetyRulesOptions['no-caller']],
    explanation:
      'Avoid arguments.caller and arguments.callee because strict-mode execution rejects these legacy introspection operations.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-constructor-return': {
    configuration: ['error', ...coreSafetyRulesOptions['no-constructor-return']],
    explanation:
      'Do not return values from constructors because object returns replace the instance and primitive returns do not behave like ordinary function results.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-eval': {
    configuration: ['error', ...coreSafetyRulesOptions['no-eval']],
    explanation: 'Avoid eval() so data cannot become dynamically executed code with access to the current scope.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-implied-eval': {
    configuration: ['error', ...coreSafetyRulesOptions['no-implied-eval']],
    explanation:
      'Avoid string-based eval-like APIs so timer or execution inputs cannot be interpreted as executable source.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-invalid-this': {
    configuration: ['error', ...coreSafetyRulesOptions['no-invalid-this']],
    explanation:
      'Catch this in invalid receiver contexts before a property operation encounters undefined instead of the intended instance.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-new-func': {
    configuration: ['error', ...coreSafetyRulesOptions['no-new-func']],
    explanation: 'Avoid Function construction so input text cannot become executable code through dynamic compilation.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-new-native-nonconstructor': {
    configuration: ['error', ...coreSafetyRulesOptions['no-new-native-nonconstructor']],
    explanation:
      'Do not construct nonconstructible builtins because new on these functions throws instead of producing an instance.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-new-wrappers': {
    configuration: ['error', ...coreSafetyRulesOptions['no-new-wrappers']],
    explanation:
      'Use primitive values instead of boxed strings, numbers, or booleans because wrapper identity and truthiness differ from their contents.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-obj-calls': {
    configuration: ['error', ...coreSafetyRulesOptions['no-obj-calls']],
    explanation:
      'Do not call noncallable builtin objects because treating namespaces such as Math as functions throws.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-promise-executor-return': {
    configuration: ['error', ...coreSafetyRulesOptions['no-promise-executor-return']],
    explanation:
      'Do not return values from Promise executors because the constructor ignores them instead of resolving with them.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-prototype-builtins': {
    configuration: ['error', ...coreSafetyRulesOptions['no-prototype-builtins']],
    explanation:
      'Do not call borrowed Object.prototype methods directly on inputs because those methods can be absent or shadowed by data.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-script-url': {
    configuration: ['error', ...coreSafetyRulesOptions['no-script-url']],
    explanation: 'Avoid JavaScript URLs because navigation can execute embedded code instead of loading a resource.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-setter-return': {
    configuration: ['error', ...coreSafetyRulesOptions['no-setter-return']],
    explanation: "Do not return values from setters because property assignment ignores the setter's return value.",
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-this-before-super': {
    configuration: ['error', ...coreSafetyRulesOptions['no-this-before-super']],
    explanation:
      'Initialize derived instances with super() before accessing this or super properties so construction does not throw.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-throw-literal': {
    configuration: ['error', ...coreSafetyRulesOptions['no-throw-literal']],
    explanation:
      'Throw Error objects rather than literals so consumers receive stack traces and the standard error contract.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-with': {
    configuration: ['error', ...coreSafetyRulesOptions['no-with']],
    explanation:
      'Avoid with statements because implicit object scope can redirect identifier lookup and assignment at runtime.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'prefer-object-has-own': {
    configuration: ['error', ...coreSafetyRulesOptions['prefer-object-has-own']],
    explanation:
      'Use Object.hasOwn() so own-property checks work even when an object shadows or lacks hasOwnProperty().',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'prefer-promise-reject-errors': {
    configuration: ['error', ...coreSafetyRulesOptions['prefer-promise-reject-errors']],
    explanation:
      'Reject promises with Error objects so consumers receive stack traces and the standard error inspection contract.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'preserve-caught-error': {
    configuration: ['error', ...coreSafetyRulesOptions['preserve-caught-error']],
    explanation:
      'Preserve the caught error as a cause when wrapping it so consumers do not lose the original failure and stack context.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'require-atomic-updates': {
    configuration: ['error', ...coreSafetyRulesOptions['require-atomic-updates']],
    explanation:
      'Catch updates that can use stale values across await or yield so interleaved work does not silently overwrite a newer result.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'require-yield': {
    configuration: ['error', ...coreSafetyRulesOptions['require-yield']],
    explanation:
      'Catch generators with no yield because consumers may otherwise receive no values from an intended sequence.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
} satisfies RuleDecisions);
