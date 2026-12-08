import { loadArchitecture } from '../declaration/index.ts';
import { checkGraph } from '../dependencies/index.ts';
import { checkFilesystem } from '../filesystem/index.ts';

import type { SetupOptions } from '../../eslint/configuration/setup-options.ts';

/**
Run complete fresh filesystem and graph checks. Native failures retain their diagnostics.
*/
export async function checkArchitecture(options: SetupOptions): Promise<void> {
  const architecture = await loadArchitecture(options);
  const filesystem = await checkFilesystem({ architecture, runtime: options.runtime });

  if (!filesystem.ok) {
    const diagnostics = filesystem.structure.flatMap(({ filePath, messages }) =>
      messages.map(({ message }) => `${filePath}: ${message}`),
    );

    throw new Error([...diagnostics, filesystem.counts.stdout, filesystem.counts.stderr].join('\n'));
  }

  await checkGraph({ tsconfigRootDir: options.tsconfigRootDir });
}
