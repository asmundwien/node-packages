import { base } from '../base/index.ts';
import { importResolution } from '../import-resolution.ts';
import { effect as effectPolicy } from '../local/effect/index.ts';
import { local } from '../local/index.ts';
import { node } from '../node/index.ts';
import { react } from '../react/index.ts';
import { typescript } from '../typescript/index.ts';
import { vitest } from '../vitest/index.ts';

import type { Runtime } from '../import-resolution.ts';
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
