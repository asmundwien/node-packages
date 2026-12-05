import { materializeRules } from '../../configuration/materialize-rules.ts';

import { coreConventionRulesOptions } from './core-convention.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const coreConventionBindingsRules = materializeRules({
  'block-scoped-var': {
    configuration: ['error', ...coreConventionRulesOptions['block-scoped-var']],
    explanation:
      'Keep variable use inside its declaring block so reviewers can follow block boundaries even for function-scoped declarations.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'default-param-last': {
    configuration: ['error', ...coreConventionRulesOptions['default-param-last']],
    explanation: 'Put defaulted parameters last so callers can omit optional inputs without positional placeholders.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'dot-notation': {
    configuration: ['error', ...coreConventionRulesOptions['dot-notation']],
    explanation:
      'Use dot access for identifier keys so reviewers can distinguish fixed property names from computed access.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'init-declarations': {
    configuration: ['error', ...coreConventionRulesOptions['init-declarations']],
    explanation: "Initialize declarations so reviewers see each binding's first value where the binding is introduced.",
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-extra-bind': {
    configuration: ['error', ...coreConventionRulesOptions['no-extra-bind']],
    explanation:
      'Remove bind() calls that add no receiver behavior so reviewers can distinguish necessary binding from redundant wrappers.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-inner-declarations': {
    configuration: ['error', ...coreConventionRulesOptions['no-inner-declarations']],
    explanation:
      'Keep flagged declarations out of nested blocks so generated source does not depend on confusing declaration-placement conventions.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-iterator': {
    configuration: ['error', ...coreConventionRulesOptions['no-iterator']],
    explanation:
      'Use standard iteration protocols instead of legacy __iterator__ properties so generated code follows the supported language API.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-multi-assign': {
    configuration: ['error', ...coreConventionRulesOptions['no-multi-assign']],
    explanation:
      'Separate chained assignments so reviewers can inspect each state update and its assigned value independently.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-restricted-imports': {
    configuration: ['error', ...coreConventionRulesOptions['no-restricted-imports']],
    explanation:
      'Use Vitest for unit and integration tests; reject alternate runner imports and their subpaths so generated tests do not introduce a second discovery and execution convention.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-undef-init': {
    configuration: ['error', ...coreConventionRulesOptions['no-undef-init']],
    explanation: 'Omit redundant undefined initializers so explicit initial values identify meaningful state choices.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-use-before-define': {
    configuration: ['error', ...coreConventionRulesOptions['no-use-before-define']],
    explanation:
      'Define bindings before use so reviewers encounter declarations before references, even where hoisting would permit the reverse order.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-useless-call': {
    configuration: ['error', ...coreConventionRulesOptions['no-useless-call']],
    explanation:
      'Use direct calls when call() or apply() adds no receiver behavior so reviewers do not infer a required invocation adaptation.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-useless-computed-key': {
    configuration: ['error', ...coreConventionRulesOptions['no-useless-computed-key']],
    explanation:
      'Use ordinary property keys when computation is unnecessary so reviewers can distinguish fixed names from dynamic access.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-useless-constructor': {
    configuration: ['error', ...coreConventionRulesOptions['no-useless-constructor']],
    explanation:
      'Omit constructors that add no behavior so reviewers inspect only initialization that differs from the language default.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-useless-rename': {
    configuration: ['error', ...coreConventionRulesOptions['no-useless-rename']],
    explanation:
      'Omit same-name aliases so reviewers can distinguish genuine renaming from redundant import, export, or destructuring syntax.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-var': {
    configuration: ['error', ...coreConventionRulesOptions['no-var']],
    explanation:
      'Use block-scoped let and const so generated declarations follow one scope model rather than mixing in var hoisting.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'object-shorthand': {
    configuration: ['error', ...coreConventionRulesOptions['object-shorthand']],
    explanation:
      'Use object method and property shorthand so equivalent literal members have one selected source form.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'one-var': {
    configuration: ['error', ...coreConventionRulesOptions['one-var']],
    explanation:
      'Declare one binding per declaration so reviewers can inspect each initializer and edit it independently.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'prefer-arrow-callback': {
    configuration: ['error', ...coreConventionRulesOptions['prefer-arrow-callback']],
    explanation:
      'Use arrows for callbacks that do not need their own this so callback receiver behavior follows one explicit lexical convention.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'prefer-destructuring': {
    configuration: ['error', ...coreConventionRulesOptions['prefer-destructuring']],
    explanation:
      'Use destructuring for matched extractions so reviewers see source structure beside the resulting bindings.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'prefer-object-spread': {
    configuration: ['error', ...coreConventionRulesOptions['prefer-object-spread']],
    explanation:
      'Use object spread for fresh-object copies so reviewers distinguish constructing a copy from Object.assign() mutations of an existing target.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'prefer-rest-params': {
    configuration: ['error', ...coreConventionRulesOptions['prefer-rest-params']],
    explanation:
      'Use rest parameters so variable arguments are declared in the signature rather than read through implicit arguments state.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'prefer-spread': {
    configuration: ['error', ...coreConventionRulesOptions['prefer-spread']],
    explanation:
      'Use spread for matched argument forwarding so reviewers see the expanded arguments in ordinary call syntax.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'sort-keys': {
    configuration: ['error', ...coreConventionRulesOptions['sort-keys']],
    explanation: 'Sort object keys so generated objects have a predictable review and search order.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
} satisfies RuleDecisions);
