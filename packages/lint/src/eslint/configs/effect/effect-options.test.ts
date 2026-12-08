import { Linter } from 'eslint';
import { parser } from 'typescript-eslint';
import { describe, expect, test } from 'vitest';

import { base } from '../base/assembly/index.ts';
import { vitest } from '../vitest/index.ts';

import { effect } from './index.ts';

const configs: Linter.Config[] = [
  {
    files: ['**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}'],
    languageOptions: { parser },
  },
  ...[...base, ...vitest, ...effect].map(({ files, ignores, rules }) => {
    const config: Linter.Config = {
      rules:
        rules?.['no-restricted-syntax'] === undefined
          ? {}
          : {
              'no-restricted-syntax': rules['no-restricted-syntax'],
            },
    };

    if (files !== undefined) {
      config.files = files;
    }

    if (ignores !== undefined) {
      config.ignores = ignores;
    }

    return config;
  }),
];

const linter = new Linter();

const filenames = [
  'src/runtime.ts',
  'src/value.test.ts',
  'src/value.spec.tsx',
  'src/tests/helper.ts',
  'src/tests/vitest.config.ts',
  'src/vitest.config.test.ts',
];

const constructorImport = 'import { makeIssueService } from "../issue-service.ts";';

const tagCases = [
  'value._tag === "Ready";',
  '"Ready" !== value["_tag"];',
  'switch (value._tag) { case "Ready": handleReady(value); }',
  'switch (value["_tag"]) { default: handle(value); }',
  'Effect.catch((error) => error._tag === "NotFound" ? recover : fail);',
  'Effect.catchAll(function (error) { return error.reason._tag === "Timeout" ? retry : fail; });',
  'Effect.catchIf(predicate, (error) => { switch (error._tag) { case "NotFound": return recover; } });',
  'Effect.catchTag("Wrapper", (error) => error.reason._tag === "Timeout" ? retry : fail);',
  'Effect.catchAll((error) => (() => error._tag === "NotFound")());',
  'Effect.catchAll((error) => (function () { return error.reason._tag === "Timeout"; })());',
  'error._tag === "NotFound";',
  ...['==', '===', '!=', '!=='].flatMap((operator) => {
    return [
      `value._tag ${operator} "Ready";`,
      `"Ready" ${operator} value._tag;`,
      `value["_tag"] ${operator} "Ready";`,
      `"Ready" ${operator} value["_tag"];`,
    ];
  }),
];

const allowedCases = [
  'Predicate.isTagged("Ready")(value);',
  'import { Match } from "effect"; Match.value(value).pipe(Match.tag("Ready", handleReady));',
  'if (value.status === "Ready") handleReady(value);',
  'Effect.catchTag("NotFound", recover);',
  'value._tag === otherTag;',
  'value._tag === 1;',
  'value._tag < "Ready";',
  'value[tag] === "Ready";',
  'value._tag === `Ready`;',
  'class Result { #_tag = "Ready"; check() { return this.#_tag === "Ready"; } }',
  'import { makeExecutionMemo } from "alchemy/Runtime/ExecutionMemo";',
  'import { issueServiceLayer } from "../issue-service.ts"; WorkspaceName.make("name");',
  'import { makeissueService } from "../issue-service.ts";',
  'import { createService as makeIssueService } from "../issue-service.ts";',
  'import * as constructors from "../issue-service.ts";',
  'export { makeIssueService } from "../issue-service.ts";',
  'import makeIssueService from "../issue-service.ts";',
];

const constructorCases = [
  ...[
    'src/runtime.ts',
    'src/tests/helper.ts',
    'src/test/helper.ts',
    'src/__tests__/helper.ts',
    'src/value.test-helper.ts',
    'src/value.specification.ts',
    'src/value.test.ts.bak.ts',
  ].map((filename) => ({ code: constructorImport, count: 1, filename })),
  ...['test', 'spec'].flatMap((suffix) => {
    return ['js', 'jsx', 'mjs', 'cjs', 'ts', 'tsx', 'mts', 'cts'].map((extension) => {
      return {
        code: constructorImport,
        count: 0,
        filename: `src/value.${suffix}.${extension}`,
      };
    });
  }),
  ...[
    'import { makeIssueService } from "../../src/eslint/plugins/effect/visitors/issue-service.ts";',
    'import { makeIssueService as createIssueService } from "../issue-service.ts";',
    'import { "makeIssueService" as createIssueService } from "./issue-service.ts";',
    'import type { makeIssueService } from "../issue-service.ts";',
    'import { type makeIssueService } from "../issue-service.ts";',
  ].map((code) => ({ code, count: 1, filename: 'src/runtime.ts' })),
];

describe('native Effect configuration', () => {
  describe.each(filenames)('composition in %s', (filename) => {
    test.each(tagCases)('rejects tag branch %s', (code) => {
      const messages = linter.verify(code, configs, { filename });

      expect(messages).toHaveLength(1);
      expect(messages[0]?.message).toContain('Effect.catchTag/catchTags');
      expect(messages[0]?.ruleId).toBe('no-restricted-syntax');
    });

    test.each(allowedCases)('allows %s', (code) => {
      expect(linter.verify(code, configs, { filename })).toStrictEqual([]);
    });

    test('preserves base syntax restrictions', () => {
      const messages = linter.verify('const result = { ...(condition ? {} : { value }) };', configs, { filename });

      expect(messages).toHaveLength(1);
      expect(messages[0]?.ruleId).toBe('no-restricted-syntax');
    });

    test('preserves scoped Vitest conditional-registration restrictions', () => {
      const messages = linter.verify('if (condition) test("case", callback);', configs, { filename });
      const isVitest = filename !== 'src/runtime.ts' && !filename.includes('vitest.config.');

      expect(messages).toHaveLength(isVitest ? 1 : 0);
    });
  });

  test.each(constructorCases)('checks constructor import in $filename: $code', ({ code, count, filename }) => {
    expect.hasAssertions();

    const messages = linter.verify(code, configs, { filename });

    expect(messages).toHaveLength(count);

    for (const message of messages) {
      expect(message.ruleId).toBe('no-restricted-syntax');
    }
  });
});
