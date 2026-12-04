import { createRequire } from 'node:module';
import path from 'node:path';

import { createTypeScriptImportResolver, defaultMainFields } from 'eslint-import-resolver-typescript';

import type { Linter } from 'eslint';

const resolverPolicies = {
  generic: {
    // [correctness] Use runtime-neutral ESM export conditions and bundler entry priorities so shared code resolves without Node-specific or browser-specific condition selection.
    javascript: { conditionNames: ['import', 'default'], mainFields: ['module', 'main'] },
    typescript: { conditionNames: ['types', 'import', 'default'], mainFields: defaultMainFields },
  },
  node: {
    // [correctness] Match Node's ESM conditions and main entry, with declaration fields taking priority for TypeScript.
    javascript: { conditionNames: ['node', 'node-addons', 'module-sync', 'import', 'default'], mainFields: ['main'] },
    typescript: {
      conditionNames: ['types', 'node', 'node-addons', 'module-sync', 'import', 'default'],
      mainFields: ['types', 'typings', 'main'],
    },
  },
  react: {
    // [correctness] Preserve runtime-neutral JavaScript tooling resolution and browser-aware TypeScript resolution with bundler entry priorities.
    javascript: { conditionNames: ['import', 'default'], mainFields: ['module', 'main'] },
    typescript: { conditionNames: ['types', 'browser', 'import', 'default'], mainFields: defaultMainFields },
  },
};

export type Runtime = keyof typeof resolverPolicies;

export function importResolution({
  runtime,
  tsconfigRootDir,
  architecture = false,
}: {
  readonly runtime: Runtime;
  readonly tsconfigRootDir: string;
  readonly architecture?: boolean;
}): Linter.Config[] {
  const project = path.join(tsconfigRootDir, 'tsconfig.json');

  const javascript = {
    ...resolverPolicies[runtime].javascript,
    extensions: ['.mjs', '.cjs', '.js', '.jsx', '.json', '.node'],
    project,
  };

  const typescript = { ...resolverPolicies[runtime].typescript, project };

  const javascriptConfig = {
    files: ['**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}'],
    name: '@asmundwien/lint/import-resolution/javascript',
    settings: {
      // [correctness] Use the runtime entry policy and root aliases through the same resolver package used by architecture analysis.
      'import-x/resolver-next': [createTypeScriptImportResolver(javascript)],
    },
  };

  const typescriptConfig = {
    files: ['**/*.{ts,tsx,mts,cts}'],
    languageOptions: { parserOptions: { tsconfigRootDir } },
    name: '@asmundwien/lint/import-resolution/typescript',
    settings: {
      // [correctness] Resolve aliases from the root tsconfig while applying the runtime's TypeScript entry policy.
      'import-x/resolver-next': [createTypeScriptImportResolver(typescript)],
    },
  };

  if (architecture) {
    const resolver = createRequire(import.meta.url).resolve('eslint-import-resolver-typescript');

    Object.assign(javascriptConfig.settings, { 'import/resolver': { [resolver]: javascript } });
    Object.assign(typescriptConfig.settings, { 'import/resolver': { [resolver]: typescript } });
  }

  return [javascriptConfig, typescriptConfig];
}
