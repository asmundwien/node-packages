import path from 'node:path';

import { createConfig } from 'eslint-plugin-boundaries/config';

import { constraintPolicies } from './constraint-policies.ts';
import { declarationConfig } from './declaration-config.ts';
import { ownerPolicies } from './owner-policies.ts';
import { syntaxObligations } from './syntax.ts';

import type { LoadedArchitecture } from '../declaration/index.ts';
import type { Linter } from 'eslint';
import type { DependenciesRuleOptions, Settings } from 'eslint-plugin-boundaries';

type OwnershipOptions = Readonly<{
  architecture: LoadedArchitecture;
  root: string;
}>;

function ownershipSettings({ architecture, root }: OwnershipOptions): Settings {
  return {
    'boundaries/elements': architecture.modules.map(({ path: modulePath }) => {
      return {
        partialMatch: false,
        pattern: path.posix.join('src', modulePath),
        type: path.posix.join('src', modulePath),
      };
    }),
    'boundaries/elements-single-match': true,
    'boundaries/files': architecture.modules.map(({ path: modulePath }) => {
      return {
        category: 'source',
        pattern: path.posix.join('src', modulePath, '*.{ts,tsx}'),
      };
    }),
    'boundaries/root-path': root,
  };
}

const dependencyCoverage = {
  checkAllOrigins: true,
  checkInternals: true,
  checkUnknownLocals: true,
  default: 'disallow',
} as const satisfies Omit<DependenciesRuleOptions, 'policies'>;

function ownershipConfig(options: OwnershipOptions): Linter.Config {
  return createConfig(
    {
      files: ['src/**/*.{ts,tsx}'],
      name: 'architecture/ownership',
      rules: {
        'boundaries/dependencies': ['error', { ...dependencyCoverage, policies: ownerPolicies(options.architecture) }],
        'boundaries/no-ignored-dependencies': 'error',
        'boundaries/no-unknown-dependencies': ['error', { require: 'all' }],
        'boundaries/no-unknown-files': 'error',
      },
      settings: ownershipSettings(options),
    },
    'architecture-owner',
  );
}

function constraintConfigurations(architecture: LoadedArchitecture): Linter.Config[] {
  const constraints = constraintPolicies(architecture);

  return [
    { alias: 'architecture-layer', name: 'architecture/layers', policies: constraints.layer },
    { alias: 'architecture-role', name: 'architecture/protected-roles', policies: constraints.role },
  ].map(({ alias, name, policies }) => {
    return createConfig(
      {
        files: ['src/**/*.{ts,tsx}'],
        name,
        rules: { 'boundaries/dependencies': ['error', { ...dependencyCoverage, policies }] },
      },
      alias,
    );
  });
}

export function architectureConfig({
  architecture,
  tsconfigRootDir,
}: Readonly<{
  architecture: LoadedArchitecture;
  tsconfigRootDir: string;
}>): Linter.Config[] {
  const root = path.resolve(tsconfigRootDir);

  return [
    {
      files: ['src/**/*.{ts,tsx}'],
      linterOptions: { noInlineConfig: true },
      name: 'architecture/typescript-resolution',
      settings: { 'import/resolver': { typescript: { project: path.join(root, 'tsconfig.json') } } },
    },
    ownershipConfig({ architecture, root }),
    ...constraintConfigurations(architecture),
    syntaxObligations,
    declarationConfig(architecture),
  ];
}
