/**
Require unit tests to have a sibling source file; integration and E2E roots remain separate.
*/
import { statSync } from 'node:fs';
import path from 'node:path';

import type { TSESLint } from '@typescript-eslint/utils';

const sourceExtensions = ['ts', 'tsx', 'mts', 'cts', 'js', 'jsx', 'mjs', 'cjs'];

function isFile(filename: string): boolean {
  return statSync(filename, { throwIfNoEntry: false })?.isFile() === true;
}

export const requireColocatedUnitTestsRule: TSESLint.RuleModule<string> = {
  create(context) {
    const filename = context.filename.replaceAll('\\', '/');
    const match = /^(?<stem>.*)\.(?:test|spec)\.(?:[cm]?[jt]s|[jt]sx)$/u.exec(filename);

    if (
      match === null ||
      path
        .relative(context.cwd, context.filename)
        .replaceAll('\\', '/')
        .split('/')
        .some((segment) => segment === 'integration' || segment === 'e2e')
    ) {
      return {};
    }

    const stem = match.groups?.stem;

    if (stem === undefined || sourceExtensions.some((extension) => isFile(`${stem}.${extension}`))) {
      return {};
    }

    return {
      Program(node) {
        context.report({ messageId: 'colocate', node });
      },
    };
  },
  meta: {
    messages: {
      colocate:
        'Place this unit test beside its source file using the same basename and the .test suffix. Put integration and E2E tests under integration/ or e2e/.',
    },
    schema: [],
    type: 'problem',
  },
};
