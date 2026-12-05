import { createConfig } from 'eslint-plugin-boundaries/config';

import { materializeRules } from './materialize-rules.ts';

import type { ConfigDecision, RuleDecisions } from './materialize-rules.ts';
import type { Linter } from 'eslint';
import type { DependenciesPolicy, DependenciesRuleOptions } from 'eslint-plugin-boundaries';

type ReadonlyNative<Value> = Value extends object
  ? { readonly [Key in keyof Value]: ReadonlyNative<Value[Key]> }
  : Value;

export type NativePermission = NonNullable<DependenciesPolicy['allow']>;

export interface ArchitectureLayer<Layer extends string> {
  readonly files: string;
  readonly intent: string;
  readonly dependencies: {
    readonly layers: readonly Layer[];
    readonly allow?: readonly ReadonlyNative<NativePermission>[];
  };
}

export interface Architecture<Layer extends string = string> {
  readonly files: string;
  readonly layers: Readonly<Record<Layer, ArchitectureLayer<NoInfer<Layer>>>>;
}

function dependencyPolicies<Layer extends string>(
  layers: readonly (readonly [string, ArchitectureLayer<Layer>])[],
  architecture: Architecture<Layer>,
): ReadonlyNative<DependenciesPolicy>[] {
  return layers.flatMap(([name, layer]) => {
    const policies: ReadonlyNative<DependenciesPolicy>[] = [];

    for (const dependency of layer.dependencies.layers) {
      if (!Object.hasOwn(architecture.layers, dependency)) {
        throw new Error(`Unknown architecture layer "${dependency}" in "${name}".`);
      }
    }

    if (layer.dependencies.layers.length > 0) {
      policies.push({
        allow: { to: { file: { categories: layer.dependencies.layers } } },
        from: { file: { categories: name } },
      });
    }

    if (layer.dependencies.allow !== undefined) {
      for (const permission of layer.dependencies.allow) {
        policies.push({ allow: permission, from: { file: { categories: name } } });
      }
    }

    return policies;
  });
}

function architectureRules(dependencies: ReadonlyNative<DependenciesRuleOptions>): Linter.RulesRecord {
  return materializeRules({
    'boundaries/dependencies': {
      configuration: ['error', dependencies],
      explanation:
        'Deny undeclared dependency directions across local, external and core targets, including internal and unknown-local edges.',
      kind: 'enforce',
      purposes: ['architectural-prevention'],
    },
    'boundaries/no-ignored-dependencies': {
      configuration: 'error',
      explanation: 'Do not let plugin-ignored dependencies bypass architectural classification.',
      kind: 'enforce',
      purposes: ['enforcement-integrity'],
    },
    'boundaries/no-unknown-dependencies': {
      configuration: ['error', { require: 'file' }],
      explanation: 'Require every imported local target to belong to a declared file category.',
      kind: 'enforce',
      purposes: ['architectural-prevention'],
    },
    'boundaries/no-unknown-files': {
      configuration: 'error',
      explanation: 'Check the independent analysis scope so new unclassified sources cannot evade architecture policy.',
      kind: 'enforce',
      purposes: ['enforcement-integrity'],
    },
  } satisfies RuleDecisions);
}

export function architectureConfig<const Layer extends string>({
  architecture,
  tsconfigRootDir,
}: {
  readonly architecture: Architecture<Layer>;
  readonly tsconfigRootDir: string;
}): Linter.Config {
  const layers = Object.entries<ArchitectureLayer<Layer>>(architecture.layers);

  const dependencies = {
    checkAllOrigins: true,
    checkInternals: true,
    checkUnknownLocals: true,
    default: 'disallow',
    policies: dependencyPolicies(layers, architecture),
  } satisfies ReadonlyNative<DependenciesRuleOptions>;

  const { configuration: decision } = {
    configuration: {
      ...createConfig(
        {
          files: [architecture.files],
          name: '@asmundwien/lint/architecture',
          settings: {
            'boundaries/files': layers.map(([category, layer]) => ({ category, pattern: layer.files })),
            'boundaries/files-single-match': false,
            'boundaries/root-path': tsconfigRootDir,
          },
        },
        'boundaries',
      ),
      rules: architectureRules(dependencies),
    },
    explanation:
      'Analyze the independent source scope at the project root. Preserve accumulating categories and native declaration-order permissions rather than treating categories as exclusive or intersecting.',
    purposes: ['architectural-prevention', 'enforcement-integrity'],
  } satisfies ConfigDecision<Linter.Config>;

  return decision;
}
