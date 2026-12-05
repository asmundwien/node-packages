import { materializeRules } from '../../configuration/materialize-rules.ts';

import { typeClassConventionsOptions } from './type-class-convention.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const typeClassConventions = materializeRules({
  '@typescript-eslint/class-literal-property-style': {
    configuration: ['error', ...typeClassConventionsOptions['@typescript-eslint/class-literal-property-style']],
    explanation:
      'Represent literal class constants as readonly fields rather than getters so generated declarations use a predictable constant representation.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/class-methods-use-this': {
    configuration: ['error', ...typeClassConventionsOptions['@typescript-eslint/class-methods-use-this']],
    explanation:
      'Require receiver use to expose methods that may belong outside the class; receiver use is an ownership proxy, not proof of cohesion.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },

  '@typescript-eslint/explicit-member-accessibility': {
    configuration: ['error', ...typeClassConventionsOptions['@typescript-eslint/explicit-member-accessibility']],
    explanation:
      "State member accessibility explicitly so reviewers can inspect the class's intended public contract without assuming implicit public ownership.",
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },

  '@typescript-eslint/member-ordering': {
    configuration: ['error', ...typeClassConventionsOptions['@typescript-eslint/member-ordering']],
    explanation:
      'Group members by the typed role and accessibility order so reviewers can locate generated class contracts and implementations predictably.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/no-extraneous-class': {
    configuration: ['error', ...typeClassConventionsOptions['@typescript-eslint/no-extraneous-class']],
    explanation:
      'Reject empty and static-only classes that add class coupling without instance state; ordinary objects or functions expose the actual ownership.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },

  '@typescript-eslint/no-unnecessary-parameter-property-assignment': {
    configuration: [
      'error',
      ...typeClassConventionsOptions['@typescript-eslint/no-unnecessary-parameter-property-assignment'],
    ],
    explanation:
      'Omit assignments already performed by constructor parameter properties so generated initialization has no duplicate write to maintain.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/no-unused-private-class-members': {
    configuration: ['error', ...typeClassConventionsOptions['@typescript-eslint/no-unused-private-class-members']],
    explanation:
      'Remove unused private members so generated classes do not retain unconsumed implementation state or methods that increase review work.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },

  '@typescript-eslint/no-useless-constructor': {
    configuration: ['error', ...typeClassConventionsOptions['@typescript-eslint/no-useless-constructor']],
    explanation:
      'Omit constructors that add neither behavior nor accessibility so generated class declarations do not repeat the inherited construction contract.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/parameter-properties': {
    configuration: ['error', ...typeClassConventionsOptions['@typescript-eslint/parameter-properties']],
    explanation:
      'Declare fields outside constructor parameters so reviewers can inspect instance state ownership without searching a second declaration location.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },

  '@typescript-eslint/prefer-readonly': {
    configuration: ['error', ...typeClassConventionsOptions['@typescript-eslint/prefer-readonly']],
    explanation:
      'Mark initialization-only private members readonly so later generated code cannot mutate state that the class currently treats as fixed.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
} satisfies RuleDecisions);
