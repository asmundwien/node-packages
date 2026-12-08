import { parseArgs } from 'node:util';

import { checkArchitecture } from './check-architecture.ts';
import { explainArchitecture } from './explain-architecture.ts';

import type { ProtectedPolicy } from '../../eslint/configuration/policy-options.ts';
import type { SetupOptions } from '../../eslint/configuration/setup-options.ts';

const nodeArgumentOffset = 2;
const commandArgumentCount = 2;

/**
Execute a check or explanation using explicitly supplied project and protected policy authority.
*/
export async function runArchitecture({
  options,
  policy = {},
  arguments_: readonlyArguments = process.argv.slice(nodeArgumentOffset),
}: {
  readonly options: SetupOptions;
  readonly policy?: ProtectedPolicy;
  readonly arguments_?: readonly string[];
}): Promise<void> {
  const { positionals } = parseArgs({ allowPositionals: true, args: [...readonlyArguments] });
  const [command, file] = positionals;

  if (command === 'check' && file === undefined) {
    await checkArchitecture(options);
    process.stdout.write('Architecture checks passed.\n');
  } else if (command === 'explain' && file !== undefined && positionals.length === commandArgumentCount) {
    const explanation = await explainArchitecture({ file, options, policy });

    process.stdout.write(`${JSON.stringify(explanation, undefined, '  ')}\n`);
  } else {
    throw new TypeError('Usage: architecture check | architecture explain <path>');
  }
}
