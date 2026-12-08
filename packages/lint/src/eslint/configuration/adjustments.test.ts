import { ESLint } from 'eslint';
import { describe, expect, test } from 'vitest';

import { parseArchitecture } from '../../architecture/declaration/index.ts';

import { policyAdjustments } from './adjustments.ts';

import type { ProtectedPolicy } from './policy-options.ts';

const module = {
  dependencies: [],
  entrypoints: { main: 'index.ts' },
  intent: 'Own native layer selection.',
  kind: 'module',
  layer: 'core',
  outside: [],
} as const;

const layer = { dependencies: [], intent: 'Own core behavior.', role: 'implementation' } as const;

const cases = [
  { file: 'src/index.ts', source: module },
  { file: 'src/core/index.ts', source: { children: { core: module }, intent: 'Group core ownership.', kind: 'group' } },
] as const;

const policy = {
  adjustments: {
    output: {
      intent: 'Require explicit output ownership in core modules.',
      rules: {
        'no-console': {
          configuration: 'error',
          explanation: 'Core behavior must not write implicit global output.',
          kind: 'enforce',
          purposes: ['architectural-prevention'],
        },
      },
      scope: { kind: 'layers', layers: ['core'] },
    },
  },
} satisfies ProtectedPolicy;

describe('protected native layer selection', () => {
  test.each(cases)('applies the selected layer policy to $file', async ({ file, source }) => {
    const architecture = parseArchitecture({ layers: { core: layer }, source });

    const eslint = new ESLint({
      overrideConfig: [{ files: ['**/*.ts'] }, ...policyAdjustments(policy, architecture)],
      overrideConfigFile: true,
    });

    const results = await eslint.lintText('console.log("implicit output");', { filePath: file });

    expect(results.flatMap(({ messages }) => messages.map(({ ruleId }) => ruleId))).toStrictEqual(['no-console']);
  });
});
