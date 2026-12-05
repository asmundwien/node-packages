import { materializeRules } from '../../configuration/materialize-rules.ts';

import { importRulesOptions } from './import.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const importModuleContractRules = materializeRules({
  'import-x/avoid-re-export-all': {
    configuration: ['error', ...importRulesOptions['import-x/avoid-re-export-all']],
    explanation: "Enumerate reexports so an upstream addition cannot silently expand this module's public contract.",
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'import-x/consistent-type-specifier-style': {
    configuration: ['error', ...importRulesOptions['import-x/consistent-type-specifier-style']],
    explanation:
      'Use top-level import type declarations so reviewers can distinguish runtime dependencies from erased types.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'import-x/default': {
    configuration: ['error', ...importRulesOptions['import-x/default']],
    explanation: 'Catch default imports whose target has no default export before module loading fails.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'import-x/export': {
    configuration: ['error', ...importRulesOptions['import-x/export']],
    explanation: 'Catch duplicate or invalid exports before consumers encounter an invalid module contract.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'import-x/extensions': {
    configuration: ['error', ...importRulesOptions['import-x/extensions']],
    explanation:
      'Emit extensions on relative imports for ESM resolution; exempt package names because package exports select their files.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'import-x/first': {
    configuration: ['error', ...importRulesOptions['import-x/first']],
    explanation: 'Put imports first so reviewers find dependencies before executable module code.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'import-x/named': {
    configuration: ['error', ...importRulesOptions['import-x/named']],
    explanation: 'Catch imports of nonexistent named exports before module instantiation fails.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'import-x/newline-after-import': {
    configuration: ['error', ...importRulesOptions['import-x/newline-after-import']],
    explanation:
      'Separate imports with a blank line so reviewers can distinguish dependencies from module implementation.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'import-x/no-amd': {
    configuration: ['error', ...importRulesOptions['import-x/no-amd']],
    explanation: 'Use the selected ESM dependency model rather than introducing AMD loading conventions.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'import-x/no-default-export': {
    configuration: ['error', ...importRulesOptions['import-x/no-default-export']],
    explanation: 'Use named source exports so consumers and repository searches use the declared public names.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'import-x/no-deprecated': {
    configuration: ['error', ...importRulesOptions['import-x/no-deprecated']],
    explanation:
      "Avoid APIs marked deprecated so generated code follows the dependency's currently supported interface.",
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'import-x/no-duplicates': {
    configuration: ['error', ...importRulesOptions['import-x/no-duplicates']],
    explanation: 'Merge imports from the same resolved module so reviewers see each dependency in one declaration.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'import-x/no-empty-named-blocks': {
    configuration: ['error', ...importRulesOptions['import-x/no-empty-named-blocks']],
    explanation: 'Avoid empty named import blocks that imply binding use while only triggering module evaluation.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'import-x/no-mutable-exports': {
    configuration: ['error', ...importRulesOptions['import-x/no-mutable-exports']],
    explanation:
      'Keep exported bindings non-reassignable so consumers do not depend on hidden changes to module state.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'import-x/no-named-as-default': {
    configuration: ['error', ...importRulesOptions['import-x/no-named-as-default']],
    explanation: 'Catch default bindings confused with named exports so callers do not receive the wrong value.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'import-x/no-named-as-default-member': {
    configuration: ['error', ...importRulesOptions['import-x/no-named-as-default-member']],
    explanation:
      'Do not treat named exports as properties of a default export because the module makes no such guarantee.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'import-x/no-namespace': {
    configuration: ['error', ...importRulesOptions['import-x/no-namespace']],
    explanation:
      'Enumerate imported bindings so reviewers can assess dependency usage without tracing namespace access.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'import-x/no-rename-default': {
    configuration: ['error', ...importRulesOptions['import-x/no-rename-default']],
    explanation: 'Preserve default export names at import sites so searches identify the same dependency consistently.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'import-x/no-useless-path-segments': {
    configuration: ['error', ...importRulesOptions['import-x/no-useless-path-segments']],
    explanation: 'Remove redundant path segments so searches and reviews see one spelling of a dependency path.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'import-x/no-webpack-loader-syntax': {
    configuration: ['error', ...importRulesOptions['import-x/no-webpack-loader-syntax']],
    explanation:
      'Keep imports independent of webpack loader syntax so generated modules use the selected standard module notation.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'import-x/order': {
    configuration: ['error', ...importRulesOptions['import-x/order']],
    explanation:
      'Separate dependency origin groups with blank lines and sort names case-insensitively with types first so reviewers can scan and compare imports predictably.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'import-x/unambiguous': {
    configuration: ['error', ...importRulesOptions['import-x/unambiguous']],
    explanation: 'Make ESM classification explicit so parsers and runtimes do not interpret a module as a script.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
} satisfies RuleDecisions);
