import { randomUUID } from 'node:crypto';
import { mkdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

import { afterAll, beforeAll, describe } from 'vitest';

import { RuleTester } from '../test/rule-tester.ts';

import { requireColocatedUnitTestsRule } from './require-colocated-unit-tests.ts';

import type { CreateRule } from '../types.ts';


const directory = path.join(tmpdir(), `colocated-unit-tests-${randomUUID()}`);
const tester = new RuleTester();
const code = 'test("works", () => {});';

function registerCheckoutAncestorTests(ancestor: string): void {
    const cwd = path.join(directory, ancestor, 'project');
    const projectTester = new RuleTester();

    const projectRule: CreateRule = {
      ...requireColocatedUnitTestsRule,
      create(context) {
        return requireColocatedUnitTestsRule.create({
          cwd,
          filename: context.filename,
          options: context.options,
          report(descriptor) {
            context.report(descriptor);
          },
          sourceCode: context.sourceCode,
        });
      },
    };

    projectTester.run('local/require-colocated-unit-tests', projectRule, {
      invalid: [
        { code, errors: [{ messageId: 'colocate' }], filename: path.join(cwd, 'src', 'missing.test.ts') },
      ],
      valid: [
        { code, filename: path.join(cwd, 'integration', 'workflow.test.ts') },
        { code, filename: path.join(cwd, 'e2e', 'workflow.test.ts') },
      ],
    });
}

describe('colocated unit tests', () => {
  beforeAll(async () => {
    await mkdir(directory);
    await writeFile(path.join(directory, 'invoice.ts'), 'export const invoice = 1;');
    await writeFile(path.join(directory, 'card.tsx'), 'export const card = 1;');
    await mkdir(path.join(directory, 'directory.ts'));
  });

  afterAll(async () => {
    await rm(directory, { force: true, recursive: true });
  });

  tester.run('local/require-colocated-unit-tests', requireColocatedUnitTestsRule, {
    invalid: [
      { code, errors: [{ messageId: 'colocate' }], filename: path.join(directory, 'missing.test.ts') },
      { code, errors: [{ messageId: 'colocate' }], filename: path.join(directory, 'test', 'invoice.test.ts') },
      { code, errors: [{ messageId: 'colocate' }], filename: path.join(directory, 'directory.test.ts') },
    ],
    valid: [
      { code, filename: path.join(directory, 'invoice.test.ts') },
      { code, filename: path.join(directory, 'card.test.ts') },
      { code, filename: path.join(directory, 'integration', 'workflow.test.ts') },
      { code, filename: path.join(directory, 'e2e', 'checkout.test.ts') },
      { code, filename: path.join(directory, 'source.ts') },
    ],
  });

  describe.each(['integration', 'e2e'])('%s checkout ancestor', ancestor => {
    registerCheckoutAncestorTests(ancestor);
  });
});

