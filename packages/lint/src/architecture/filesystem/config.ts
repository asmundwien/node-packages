import { projectStructureParser, projectStructurePlugin } from 'eslint-plugin-project-structure';

import { structureConfig } from './projection.ts';

import type { FilesystemOptions } from './projection.ts';
import type { Linter } from 'eslint';

export function filesystemConfig(options: FilesystemOptions): Linter.Config[] {
  return [
    { ignores: ['!**/node_modules/', '!**/.git/'] },
    {
      files: ['src/**/*.*', 'src/**/!(*.*)'],
      languageOptions: { parser: projectStructureParser },
      name: '@asmundwien/lint/architecture/filesystem',
      plugins: { 'project-structure': projectStructurePlugin },
      rules: { 'project-structure/folder-structure': ['error', structureConfig(options)] },
    },
  ];
}
