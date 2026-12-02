import plugin from '@stylistic/eslint-plugin';
import { ESLint } from 'eslint';
import { parser } from 'typescript-eslint';
import { describe, expect, test } from 'vitest';

import { spacingRules } from './spacing-rules.ts';

const invalidCases = [
  ['const a = 1;\n/** B docs. */\nconst b = 2;', 'const a = 1;\n\n/** B docs. */\nconst b = 2;'],
  ['const a = 1;\n// b\nconst b = 2;', 'const a = 1;\n\n// b\nconst b = 2;'],
  ['const a = 1;\nconst b = {\n};\nconst c = 3;', 'const a = 1;\n\nconst b = {\n};\n\nconst c = 3;'],
  ['const a = 1;\nfoo(a);', 'const a = 1;\n\nfoo(a);'],
  ['export const a = 1;\n/** B docs. */\nexport type B = number;', 'export const a = 1;\n\n/** B docs. */\nexport type B = number;'],
  ['const a = 1; foo(a);', 'const a = 1;\n\n foo(a);'],
  ["import { a } from 'a';\nconst b = a;", "import { a } from 'a';\n\nconst b = a;"],
  ['function f() {\nconst a = 1;\nreturn a;\n}', 'function f() {\nconst a = 1;\n\nreturn a;\n}'],
  ['function f() {\nconst a = 1;\nif (a) go();\n}', 'function f() {\nconst a = 1;\n\nif (a) go();\n}'],
  ['function f() {\nif (ok) { go(); }\nstop();\n}', 'function f() {\nif (ok) { go(); }\n\nstop();\n}'],
  ["const f = Effect.gen(function* () {\nconst a = yield* A;\nconst b = yield* B;\nconst dispatch = Effect.fn('dispatch')(function* () {\nyield* a;\n});\nreturn dispatch;\n});", "const f = Effect.gen(function* () {\nconst a = yield* A;\nconst b = yield* B;\n\nconst dispatch = Effect.fn('dispatch')(function* () {\nyield* a;\n});\n\nreturn dispatch;\n});"],
  ['export interface A {}\nexport class B {}', 'export interface A {}\n\nexport class B {}'],
  ['const a = 1\n;[1].forEach(f)', 'const a = 1\n\n;[1].forEach(f)'],
  ['function f() {\nfoo();\nwhile (ok) go();\n}', 'function f() {\nfoo();\n\nwhile (ok) go();\n}'],
  ['const a = 1;\n\n\nconst b = 2;', 'const a = 1;\n\nconst b = 2;'],
  ['function f() {\nfoo();\n// next step\nbar();\n}', 'function f() {\nfoo();\n\n// next step\nbar();\n}'],
  ['const a = {\nfirst: 1,\n/* second field */\nsecond: 2,\n};', 'const a = {\nfirst: 1,\n\n/* second field */\nsecond: 2,\n};'],
  ['\nconst a = 1;\n\n', 'const a = 1;\n'],
  ['function f() {\nfoo();\n// istanbul ignore next\nbar();\n}', 'function f() {\nfoo();\n\n// istanbul ignore next\nbar();\n}'],
] as const;

const validCases = [
  'const a = 1; // trailing\n// leading\nconst b = 2;',
  "import { a } from 'a';\nimport { b } from 'b';\n\nexport const c = a + b;",
  'function f() {\nconst a = 1;\nconst b = 2;\n\nreturn a + b;\n}',
  'function f() { return 1; }',
  'function f(a: string): string;\nfunction f(a: number): number;\nfunction f(a: string | number) { return a; }',
  'export function f(a: string): string;\nexport function f(a: number): number;\nexport function f(a: string | number) { return a; }',
  'const f = Effect.gen(function* () {\nconst a = yield* A;\nconst b = yield* B;\n\nreturn a + b;\n});',
  'export type A = string;\n\n/** B documentation. */\nexport type B = number;',
  'function f() { if (ok) { go(); } else { stop(); } }',
  'function f() {\n// return docs\nreturn 1;\n}',
  'switch (x) { case 1: case 2: go(); break; default: stop(); }',
  'const a = 1;\nconst b = 2;',
  'export const a = 1;\nexport const b = 2;',
  'const a = 1;\nlet b = 2;\nvar c = 3;',
  'function f() {\nconst a = 1;\nusing b = open();\n\nreturn a;\n}',
  'const a = 1;\nconst b = 2;\n\nconst c = 3;',
  'const a = 1; // trailing\nconst b = 2;',
  '/** Heads a group. */\nconst a = 1;\nconst b = 2;',
  "import { a } from 'a';\n\nconst b = a;\nexport const c = b;",
  'export const a = 1;\nlet b = 2;\nexport var c = 3;',
  'const a = {\n// first field\nvalue: 1,\n};',
  'const a = [\n// first item\n1,\n];',
  'class A {\n// first member\nvalue = 1;\n}',
  'interface A {\n// first member\nvalue: number;\n}',
  'type A = {\n// first member\nvalue: number;\n};',
  'enum A {\n// first member\nValue,\n}',
  'namespace A {\n// first declaration\nexport const value = 1;\n}',
] as const;

describe('explicit spacing policy', () => {
  test.each(invalidCases)('fixes %s', async (code, output) => {
    const eslint = new ESLint({
      fix: true,
      overrideConfig: [{
        files: ['**/*.ts'],
        languageOptions: { parser },
        plugins: { '@stylistic': plugin },
        rules: spacingRules,
      }],
      overrideConfigFile: true,
    });

    const [result] = await eslint.lintText(code, { filePath: 'spacing.ts' });

    expect(result?.output).toBe(output);
    expect(result?.messages).toStrictEqual([]);

    const [repeated] = await eslint.lintText(output, { filePath: 'spacing.ts' });

    expect(repeated?.output).toBeUndefined();
    expect(repeated?.messages).toStrictEqual([]);
  });

  test.each(validCases)('accepts %s', async (code) => {
    const eslint = new ESLint({
      overrideConfig: [{
        files: ['**/*.ts'],
        languageOptions: { parser },
        plugins: { '@stylistic': plugin },
        rules: spacingRules,
      }],
      overrideConfigFile: true,
    });

    const [result] = await eslint.lintText(code, { filePath: 'spacing.ts' });

    expect(result?.messages).toStrictEqual([]);
  });
});
