import path from 'node:path';

import { globalIgnores as ignoreFiles } from 'eslint/config';
import { escape } from 'minimatch';

import { materializeRules } from '../materialization/index.ts';

import type { NormalizedArchitecture } from '../../architecture/declaration/index.ts';
import type { Adjustment, AdjustmentScope, ProtectedPolicy } from './policy-options.ts';
import type { Linter } from 'eslint';

function adjustmentFiles(scope: AdjustmentScope, architecture: NormalizedArchitecture): string[] {
  if (scope.kind === 'files') {
    return scope.files.map((file) => escape(file, { magicalBraces: true }));
  }

  if (scope.kind === 'pattern') {
    return [scope.files];
  }

  return scope.layers.flatMap((name) => {
    if (architecture.declaration.layers[name] === undefined) {
      throw new TypeError(`Unknown architecture layer in adjustment: ${name}`);
    }

    return architecture.modules
      .values()
      .filter(({ module }) => module.layer === name)
      .map(({ path: modulePath }) => path.posix.join('src', modulePath, '*'))
      .toArray();
  });
}

function adjustmentConfig(name: string, adjustment: Adjustment, architecture: NormalizedArchitecture): Linter.Config {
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

export function globalIgnores(ignores: ProtectedPolicy['ignores'] = {}): Linter.Config[] {
  return Object.entries(ignores).map(([name, ignore]) => ignoreFiles([ignore.files], name));
}

export function policyAdjustments(
  { adjustments = {}, exceptions = {} }: ProtectedPolicy,
  architecture: NormalizedArchitecture,
): Linter.Config[] {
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
