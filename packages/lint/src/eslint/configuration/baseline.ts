import { base } from '../configs/base/assembly/index.ts';
import { effect as effectPolicy } from '../configs/effect/index.ts';
import { local } from '../configs/local/index.ts';
import { node } from '../configs/node/index.ts';
import { react } from '../configs/react/index.ts';
import { typescript } from '../configs/typescript/assembly/index.ts';
import { vitest } from '../configs/vitest/index.ts';

import { importResolution } from './import-resolution.ts';

import type { Runtime } from './import-resolution.ts';
import type { Linter } from 'eslint';

const runtimeConfigs = { generic: [], node, react };

export function baseline({
  architecture,
  effect = false,
  runtime,
  tsconfigRootDir,
}: {
  readonly architecture: boolean;
  readonly effect?: boolean;
  readonly runtime: Runtime;
  readonly tsconfigRootDir: string;
}): Linter.Config[] {
  return [
    ...base,
    ...typescript,
    ...runtimeConfigs[runtime],
    ...importResolution({ architecture, runtime, tsconfigRootDir }),
    ...vitest,
    ...local,
    ...(effect ? effectPolicy : []),
  ];
}
