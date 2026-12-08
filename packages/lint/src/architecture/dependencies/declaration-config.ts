import path from 'node:path';

import { meta, rules } from 'eslint-plugin-json-schema-validator';
import { parseForESLint } from 'jsonc-eslint-parser';

import { architectureSchema } from '../declaration/index.ts';

import type { LoadedArchitecture } from '../declaration/index.ts';
import type { Linter } from 'eslint';

export function declarationConfig(architecture: LoadedArchitecture): Linter.Config {
  const file = path.relative(architecture.tsconfigRootDir, architecture.architecturePath).split(path.sep).join('/');

  return {
    files: [file],
    languageOptions: { parser: { parseForESLint }, parserOptions: { jsonSyntax: 'JSON' } },
    linterOptions: { noInlineConfig: true },
    name: 'architecture/declaration-schema',
    plugins: { 'json-schema-validator': { meta, rules } },
    rules: {
      'json-schema-validator/no-invalid': [
        'error',
        {
          mergeSchemas: ['options', 'catalog'],
          schemas: [{ fileMatch: [architecture.architecturePath, file], schema: architectureSchema }],
          useSchemastoreCatalog: false,
        },
      ],
    },
  };
}
