import { typeConventionsOptions } from './type-convention.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const typeSimplificationDecisions = {
  '@typescript-eslint/no-duplicate-type-constituents': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/no-duplicate-type-constituents']],
    explanation:
      'Remove duplicate union and intersection constituents so generated contracts do not repeat alternatives and obscure meaningful type differences.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/no-inferrable-types': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/no-inferrable-types']],
    explanation:
      'Omit annotations inferable from initial literals so generated declarations do not repeat type information that must be maintained twice.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/no-redundant-type-constituents': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/no-redundant-type-constituents']],
    explanation:
      'Remove absorbed or ineffective union and intersection members so reviewers can see the contract the compiler actually enforces.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/no-unnecessary-boolean-literal-compare': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/no-unnecessary-boolean-literal-compare']],
    explanation:
      'Use boolean values directly instead of literal comparisons so generated conditions use one spelling; explicit nullable-boolean distinctions remain meaningful.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/no-unnecessary-qualifier': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/no-unnecessary-qualifier']],
    explanation:
      'Omit namespace qualifiers for declarations already in scope so generated references use one local name rather than redundant qualified spellings.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/no-unnecessary-template-expression': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/no-unnecessary-template-expression']],
    explanation:
      'Remove unnecessary string interpolation in values and template literal types so generated code does not wrap an already string-valued contract.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/no-unnecessary-type-arguments': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/no-unnecessary-type-arguments']],
    explanation:
      'Omit generic arguments equal to declared defaults so generated callers do not duplicate defaults that the API already owns.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/no-unnecessary-type-assertion': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/no-unnecessary-type-assertion']],
    explanation:
      'Remove assertions that leave the inferred type unchanged so necessary unchecked claims are not obscured by redundant assertion syntax.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/no-unnecessary-type-constraint': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/no-unnecessary-type-constraint']],
    explanation:
      'Omit generic constraints that accept every type so generated contracts do not present unrestricted parameters as if they were constrained.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/no-unnecessary-type-conversion': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/no-unnecessary-type-conversion']],
    explanation:
      'Remove conversions that preserve the existing primitive type so generated code does not imply that unchanged values need coercion.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/no-unnecessary-type-parameters': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/no-unnecessary-type-parameters']],
    explanation:
      'Use concrete types when a generic relates no contract positions so generated APIs do not impose type-parameter complexity without a caller-visible relationship.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },

  '@typescript-eslint/no-useless-empty-export': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/no-useless-empty-export']],
    explanation:
      'Omit empty exports when imports or exports already establish module scope so generated files do not repeat an unnecessary module marker.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  '@typescript-eslint/unified-signatures': {
    configuration: ['error', ...typeConventionsOptions['@typescript-eslint/unified-signatures']],
    explanation:
      'Combine equivalent overloads into union or optional-parameter signatures so generated callable contracts do not duplicate signatures reviewers must compare.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
} satisfies RuleDecisions;
