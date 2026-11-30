import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

import { afterAll } from 'vitest';

import { RuleTester } from '../test/rule-tester.ts';
import { requireColocatedUnitTestsRule } from './require-colocated-unit-tests.ts';

const directory = mkdtempSync(path.join(tmpdir(), 'colocated-unit-tests-'));
writeFileSync(path.join(directory, 'invoice.ts'), 'export const invoice = 1;');
writeFileSync(path.join(directory, 'card.tsx'), 'export const card = 1;');
mkdirSync(path.join(directory, 'directory.ts'));
afterAll(() => rmSync(directory, { recursive: true, force: true }));

const tester = new RuleTester();
const code = 'test("works", () => {});';

tester.run('local/require-colocated-unit-tests', requireColocatedUnitTestsRule, {
  valid: [
    { code, filename: path.join(directory, 'invoice.test.ts') },
    { code, filename: path.join(directory, 'card.test.ts') },
    { code, filename: path.join(directory, 'integration', 'workflow.test.ts') },
    { code, filename: path.join(directory, 'e2e', 'checkout.test.ts') },
    { code, filename: path.join(directory, 'source.ts') },
  ],
  invalid: [
    { code, filename: path.join(directory, 'missing.test.ts'), errors: [{ messageId: 'colocate' }] },
    { code, filename: path.join(directory, 'test', 'invoice.test.ts'), errors: [{ messageId: 'colocate' }] },
    { code, filename: path.join(directory, 'directory.test.ts'), errors: [{ messageId: 'colocate' }] },
  ],
});
