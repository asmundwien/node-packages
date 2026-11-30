/** Require unit tests to have a sibling source file; integration and E2E roots remain separate. */
import { statSync } from 'node:fs';

import type { CreateRule } from '../types.ts';

const sourceExtensions = ['ts', 'tsx', 'mts', 'cts', 'js', 'jsx', 'mjs', 'cjs'];

function isFile(filename: string): boolean {
  try {
    return statSync(filename).isFile();
  } catch (error) {
    if (error instanceof Error && 'code' in error && (error.code === 'ENOENT' || error.code === 'ENOTDIR')) {
      return false;
    }

    throw error;
  }
}

export const requireColocatedUnitTestsRule: CreateRule = {
  meta: {
    type: 'problem',
    schema: [],
    messages: {
      colocate: 'Place this unit test beside its source file using the same basename and the .test suffix. Put integration and E2E tests under integration/ or e2e/.',
    },
  },
  create(context) {
    const filename = context.filename.replaceAll('\\', '/');
    const match = /^(.*)\.(?:test|spec)\.(?:[cm]?[jt]s|[jt]sx)$/u.exec(filename);

    if (match === null || filename.split('/').some(segment => segment === 'integration' || segment === 'e2e')) {
      return {};
    }

    const stem = match[1];

    if (stem === undefined || sourceExtensions.some(extension => isFile(`${stem}.${extension}`))) {
      return {};
    }

    return {
      Program(node) {
        context.report({ node, messageId: 'colocate' });
      },
    };
  },
};
