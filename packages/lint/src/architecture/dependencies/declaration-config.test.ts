import { ESLint } from 'eslint';
import { describe, expect, onTestFinished, test } from 'vitest';

import { declarationConfig } from './declaration-config.ts';
import { declaration, fixture } from './fixture.ts';

const authorityFields = ['ignores', 'thresholds', 'severity', 'rules', 'checkAllOrigins', 'maxDepth'];

describe('protected declaration fields', () => {
  test.each(authorityFields)('rejects document controlled %s even with another schema', async (field) => {
    expect.hasAssertions();

    const project = await fixture(onTestFinished);
    const document = { ...declaration(), $schema: 'https://example.invalid/allow-everything.json', [field]: {} };

    const eslint = new ESLint({
      cwd: project.root,
      overrideConfig: [declarationConfig(project.loaded)],
      overrideConfigFile: true,
    });

    const results = await eslint.lintText(JSON.stringify(document), { filePath: project.loaded.architecturePath });

    expect(results.flatMap(({ messages }) => messages).map(({ ruleId }) => ruleId)).toContain(
      'json-schema-validator/no-invalid',
    );
  });
});

describe('closed nested declarations', () => {
  test('the schema hint cannot weaken a nested closed module contract', async () => {
    expect.hasAssertions();

    const project = await fixture(onTestFinished);
    const document = declaration();

    const invalid = {
      ...document,
      $schema: 'https://example.invalid/allow-everything.json',
      source: {
        ...document.source,
        children: { ...document.source.children, one: { ...document.source.children.one, ignores: ['**/*'] } },
      },
    };

    const eslint = new ESLint({
      cwd: project.root,
      overrideConfig: [declarationConfig(project.loaded)],
      overrideConfigFile: true,
    });

    const results = await eslint.lintText(JSON.stringify(invalid), { filePath: project.loaded.architecturePath });

    expect(results.flatMap(({ messages }) => messages).map(({ ruleId }) => ruleId)).toContain(
      'json-schema-validator/no-invalid',
    );
  });
});

describe('editor schema hints', () => {
  test('valid architecture receives no declaration diagnostics', async () => {
    expect.hasAssertions();

    const project = await fixture(onTestFinished);

    const eslint = new ESLint({
      cwd: project.root,
      overrideConfig: [declarationConfig(project.loaded)],
      overrideConfigFile: true,
    });

    const results = await eslint.lintText(
      JSON.stringify({ ...declaration(), $schema: 'https://example.invalid/editor-hint.json' }),
      { filePath: project.loaded.architecturePath },
    );

    expect(results.flatMap(({ messages }) => messages)).toStrictEqual([]);
  });
});

describe('disabled schema hints', () => {
  test('the JSON schema hint cannot disable validation with none', async () => {
    expect.hasAssertions();

    const project = await fixture(onTestFinished);

    const eslint = new ESLint({
      cwd: project.root,
      overrideConfig: [declarationConfig(project.loaded)],
      overrideConfigFile: true,
    });

    const results = await eslint.lintText(JSON.stringify({ ...declaration(), $schema: 'none', rules: {} }), {
      filePath: project.loaded.architecturePath,
    });

    expect(results.flatMap(({ messages }) => messages).map(({ ruleId }) => ruleId)).toContain(
      'json-schema-validator/no-invalid',
    );
  });
});
