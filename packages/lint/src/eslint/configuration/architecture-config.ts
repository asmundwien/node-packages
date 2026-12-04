import { createConfig } from 'eslint-plugin-boundaries/config';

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

  return {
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
    rules: {
      'boundaries/dependencies': ['error', dependencies],
      'boundaries/no-ignored-dependencies': 'error',
      'boundaries/no-unknown-dependencies': ['error', { require: 'file' }],
      'boundaries/no-unknown-files': 'error',
    },
  };
}
