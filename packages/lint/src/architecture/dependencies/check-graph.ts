import path from 'node:path';

import { cruise } from 'dependency-cruiser';
import extractTsConfig from 'dependency-cruiser/config-utl/extract-ts-config';

import type { ICruiseOptions, IFlattenedRuleSet } from 'dependency-cruiser';

const graphRules: IFlattenedRuleSet = {
  forbidden: [
    { from: {}, name: 'architecture/no-cycles', severity: 'error', to: { circular: true } },
    { from: {}, name: 'architecture/no-unresolved', severity: 'error', to: { couldNotResolve: true } },
    {
      from: {},
      name: 'architecture/no-unclassified-dependencies',
      severity: 'error',
      to: { dependencyTypes: ['unknown', 'undetermined', 'npm-no-pkg', 'npm-unknown'] },
    },
  ],
};

const graphOptions = {
  doNotFollow: { path: '(^|/)node_modules/' },
  enhancedResolveOptions: {
    conditionNames: ['types', 'import', 'require', 'node', 'default'],
    exportsFields: ['exports'],
    mainFields: ['main', 'types', 'typings'],
  },
  outputType: 'err-long',
  ruleSet: graphRules,
  tsPreCompilationDeps: true,
  validate: true,
} satisfies ICruiseOptions;

export async function checkGraph({
  tsconfigRootDir,
}: Readonly<{
  tsconfigRootDir: string;
}>): Promise<void> {
  const root = path.resolve(tsconfigRootDir);
  const tsconfig = path.join(root, 'tsconfig.json');

  const result = await cruise(
    [path.join(root, 'src')],
    {
      ...graphOptions,
      baseDir: root,
      tsConfig: { fileName: tsconfig },
    },
    undefined,
    { tsConfig: extractTsConfig(tsconfig) },
  );

  if (result.exitCode !== 0) throw new Error('Dependency-cruiser rejected the source graph.', { cause: result.output });
}
