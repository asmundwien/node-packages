import { materializeRules } from '../../configuration/materialize-rules.ts';

import { coreConventionRulesOptions } from './core-convention.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const coreConventionNamingRules = materializeRules({
  'accessor-pairs': {
    configuration: ['error', ...coreConventionRulesOptions['accessor-pairs']],
    explanation:
      'Pair setters with getters so generated properties follow the selected readable-and-writable accessor contract rather than write-only interfaces.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  camelcase: {
    configuration: ['error', ...coreConventionRulesOptions.camelcase],
    explanation:
      'Use camelCase identifiers so generated declarations and repository searches follow one naming convention.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'capitalized-comments': {
    configuration: ['error', ...coreConventionRulesOptions['capitalized-comments']],
    explanation: 'Capitalize comment starts so generated prose follows the selected sentence convention.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'func-name-matching': {
    configuration: ['error', ...coreConventionRulesOptions['func-name-matching']],
    explanation:
      'Match function expression names to assigned bindings so stack traces and repository searches identify the same function name.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'func-names': {
    configuration: ['error', ...coreConventionRulesOptions['func-names']],
    explanation:
      'Name remaining function expressions so diagnostic stacks identify the function instead of an anonymous frame.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'grouped-accessor-pairs': {
    configuration: ['error', ...coreConventionRulesOptions['grouped-accessor-pairs']],
    explanation:
      'Keep getter and setter pairs adjacent so reviewers can inspect the complete property interface together.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'id-length': {
    configuration: ['error', ...coreConventionRulesOptions['id-length']],
    explanation:
      'Choose a two-character minimum for checked names to reject opaque single-letter bindings and properties during generated-code review.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'new-cap': {
    configuration: ['error', ...coreConventionRulesOptions['new-cap']],
    explanation:
      'Capitalize constructor names so reviewers can distinguish construction-oriented APIs from ordinary calls by their names.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-inline-comments': {
    configuration: ['error', ...coreConventionRulesOptions['no-inline-comments']],
    explanation:
      'Put comments on separate lines so explanations and statements can be reviewed and edited independently.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-irregular-whitespace': {
    configuration: ['error', ...coreConventionRulesOptions['no-irregular-whitespace']],
    explanation:
      'Reject irregular whitespace so invisible source characters do not obscure token boundaries during review.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-label-var': {
    configuration: ['error', ...coreConventionRulesOptions['no-label-var']],
    explanation:
      'Keep labels distinct from variable names so reviewers can distinguish jump targets from data bindings.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'no-underscore-dangle': {
    configuration: ['error', ...coreConventionRulesOptions['no-underscore-dangle']],
    explanation:
      'Avoid underscore privacy names so generated bindings follow the selected naming convention and real private fields express privacy.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'symbol-description': {
    configuration: ['error', ...coreConventionRulesOptions['symbol-description']],
    explanation:
      'Describe symbols so logs and debugger output identify their intended role rather than displaying anonymous symbols.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicode-bom': {
    configuration: ['error', ...coreConventionRulesOptions['unicode-bom']],
    explanation:
      'Omit byte order marks so generated source follows one encoding convention without an invisible leading character.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
} satisfies RuleDecisions);
