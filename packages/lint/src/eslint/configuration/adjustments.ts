import { globalIgnores as ignoreFiles } from 'eslint/config';
import { escape } from 'minimatch';

import { materializeRules } from './materialize-rules.ts';

import type { Adjustment, AdjustmentScope, SetupOptions } from './setup-options.ts';
import type { Linter } from 'eslint';

function adjustmentFiles<Layer extends string>(
  scope: AdjustmentScope<Layer>,
  architecture: SetupOptions<Layer>['architecture'],
): string[] {
  if (scope.kind === 'pattern') {
    return [scope.files];
  }

  return scope.layers.map((name) => {
    const layer = architecture?.layers[name];

    if (layer === undefined) {
      throw new TypeError(`Unknown architecture layer in adjustment: ${name}`);
    }

    return layer.files;
  });
}

function adjustmentConfig<Layer extends string>(
  name: string,
  adjustment: Adjustment<Layer>,
  architecture: SetupOptions<Layer>['architecture'],
): Linter.Config {
  const config: Linter.Config = {
    files: adjustmentFiles(adjustment.scope, architecture),
    name: `@asmundwien/lint/adjustments/${name}`,
    rules: materializeRules(adjustment.rules),
  };

  if (adjustment.ignores !== undefined) {
    config.ignores = [...adjustment.ignores];
  }

  return config;
}

export function globalIgnores(ignores: SetupOptions['ignores'] = {}): Linter.Config[] {
  return Object.entries(ignores).map(([name, ignore]) => ignoreFiles([ignore.files], name));
}

export function policyAdjustments<Layer extends string>({
  adjustments = {},
  architecture,
  exceptions = {},
}: Pick<SetupOptions<Layer>, 'adjustments' | 'architecture' | 'exceptions'>): Linter.Config[] {
  return [
    ...Object.entries(adjustments).map(([name, adjustment]) => adjustmentConfig(name, adjustment, architecture)),
    ...Object.entries(exceptions).map(([file, rules]) => {
      return {
        files: [escape(file, { magicalBraces: true })],
        name: `@asmundwien/lint/exceptions/${file}`,
        rules: materializeRules(rules),
      };
    }),
  ];
}
