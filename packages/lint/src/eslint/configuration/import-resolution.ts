import { createRequire } from 'node:module';
import path from 'node:path';

import { createTypeScriptImportResolver, defaultMainFields } from 'eslint-import-resolver-typescript';

import { RUNTIME } from '../../architecture/filesystem/index.ts';

import type { Runtime } from '../../architecture/filesystem/index.ts';
import type { ConfigDecision } from '../materialization/index.ts';
import type { Linter } from 'eslint';

const resolverPolicies = {
  [RUNTIME.GENERIC]: {
    configuration: {
      javascript: { conditionNames: ['import', 'default'], mainFields: ['module', 'main'] },
      typescript: { conditionNames: ['types', 'import', 'default'], mainFields: defaultMainFields },
    },
    explanation:
      'Use runtime-neutral ESM export conditions and bundler entry priorities so shared code resolves without Node-specific or browser-specific selection.',
    purposes: ['correctness'],
  },
  [RUNTIME.NODE]: {
    configuration: {
      javascript: { conditionNames: ['node', 'node-addons', 'module-sync', 'import', 'default'], mainFields: ['main'] },
      typescript: {
        conditionNames: ['types', 'node', 'node-addons', 'module-sync', 'import', 'default'],
        mainFields: ['types', 'typings', 'main'],
      },
    },
    explanation: "Match Node's ESM conditions and main entry, with declaration fields taking priority for TypeScript.",
    purposes: ['correctness'],
  },
  [RUNTIME.REACT]: {
    configuration: {
      javascript: { conditionNames: ['import', 'default'], mainFields: ['module', 'main'] },
      typescript: { conditionNames: ['types', 'browser', 'import', 'default'], mainFields: defaultMainFields },
    },
    explanation:
      'Preserve runtime-neutral JavaScript tooling resolution and browser-aware TypeScript resolution with bundler entry priorities.',
    purposes: ['correctness'],
  },
} satisfies Readonly<
  Record<
    Runtime,
    ConfigDecision<{
      readonly javascript: Pick<
        NonNullable<Parameters<typeof createTypeScriptImportResolver>[0]>,
        'conditionNames' | 'mainFields'
      >;
      readonly typescript: Pick<
        NonNullable<Parameters<typeof createTypeScriptImportResolver>[0]>,
        'conditionNames' | 'mainFields'
      >;
    }>
  >
>;

export type { Runtime } from '../../architecture/filesystem/index.ts';

function resolutionSettings({
  architecture,
  javascript,
  runtime,
  tsconfigRootDir,
}: {
  readonly architecture: boolean;
  readonly javascript: boolean;
  readonly runtime: Runtime;
  readonly tsconfigRootDir: string;
}) {
  const project = path.join(tsconfigRootDir, 'tsconfig.json');
  const policy = resolverPolicies[runtime].configuration;

  const options = javascript
    ? { ...policy.javascript, extensions: ['.mjs', '.cjs', '.js', '.jsx', '.json', '.node'], project }
    : { ...policy.typescript, project };

  const settings = { 'import-x/resolver-next': [createTypeScriptImportResolver(options)] };

  if (architecture) {
    const resolver = createRequire(import.meta.url).resolve('eslint-import-resolver-typescript');

    const {
      configuration: { settings: nativeResolution },
    } = {
      configuration: { settings: { 'import/resolver': { [resolver]: options } } },
      explanation:
        'Boundaries reads the legacy import/resolver interface. Reuse the same native resolver options so architecture and import-x resolution agree.',
      purposes: ['correctness'],
    } satisfies ConfigDecision<Linter.Config>;

    Object.assign(settings, nativeResolution);
  }

  return settings;
}

export function importResolution({
  runtime,
  tsconfigRootDir,
  architecture = false,
}: {
  readonly runtime: Runtime;
  readonly tsconfigRootDir: string;
  readonly architecture?: boolean;
}): Linter.Config[] {
  const options = { architecture, runtime, tsconfigRootDir };

  const { configuration: javascriptConfig } = {
    configuration: {
      files: ['**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}'],
      name: '@asmundwien/lint/import-resolution/javascript',
      settings: resolutionSettings({ ...options, javascript: true }),
    },
    explanation:
      'Use the runtime entry policy and root tsconfig aliases through the same resolver package as architecture analysis. Its declaration fallback also applies to JavaScript.',
    purposes: ['correctness'],
  } satisfies ConfigDecision<Linter.Config>;

  const { configuration: typescriptConfig } = {
    configuration: {
      files: ['**/*.{ts,tsx,mts,cts}'],
      languageOptions: { parserOptions: { tsconfigRootDir } },
      name: '@asmundwien/lint/import-resolution/typescript',
      settings: resolutionSettings({ ...options, javascript: false }),
    },
    explanation: "Resolve aliases from the root tsconfig while applying the runtime's TypeScript entry policy.",
    purposes: ['correctness'],
  } satisfies ConfigDecision<Linter.Config>;

  return [javascriptConfig, typescriptConfig];
}
