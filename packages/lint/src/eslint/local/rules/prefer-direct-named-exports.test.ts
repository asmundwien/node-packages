import { describe } from 'vitest';

import { RuleTester } from '../test/rule-tester.ts';

import { preferDirectNamedExportsRule } from './prefer-direct-named-exports.ts';

const tester = new RuleTester();
const error = { messageId: 'preferDirectNamedExport' };

const cases = {
    invalid: [
      {
        code: 'function readRecord() {} export { readRecord };',
        errors: [error],
      },
      {
        code: 'export { readRecord }; function readRecord() {}',
        errors: [error],
      },
      {
        code: 'const readRecord = () => {}; export { readRecord };',
        errors: [error],
      },
      {
        code: 'type RecordId = string; export type { RecordId };',
        errors: [error],
      },
      {
        code: 'interface RecordData { id: string } export { type RecordData };',
        errors: [error],
      },
      {
        code: 'class Reader {} export { Reader };',
        errors: [error],
      },
      {
        code: 'enum Status { Ready } export { Status };',
        errors: [error],
      },
      {
        code: 'const { limit } = settings; export { limit };',
        errors: [error],
      },
      {
        code: 'const [first] = records; export { first };',
        errors: [error],
      },
      {
        code: 'const limit = 10, offset = 0; export { limit, offset };',
        errors: [error, error],
      },
      {
        code: 'function readRecord() {} export { readRecord, readRecord as read };',
        errors: [error],
      },
      {
        code: 'type RecordId = string; export type { RecordId, RecordId as PublicId };',
        errors: [error],
      },
      {
        code: 'function readRecord() {} export { readRecord as "readRecord" };',
        errors: [error],
      },
    ],
    valid: [
      'export function readRecord() {}',
      'export const limit = 10;',
      'export class Reader {}',
      'export type RecordId = string;',
      'export interface RecordData { id: string }',
      'export { readRecord } from "./reader";',
      'export { readRecord as read } from "./reader";',
      'export type { RecordId } from "./reader";',
      'export * from "./reader";',
      'import { readRecord } from "./reader"; export { readRecord };',
      'import type { RecordId } from "./reader"; export type { RecordId };',
      'import Reader = require("./reader"); export { Reader };',
      'function readRecord() {} export { readRecord as read };',
      'type InternalId = string; export type { InternalId as RecordId };',
      'function Reader() {} export default Reader;',
      'export default function Reader() {}',
      'export default function Reader() {} export { Reader };',
      'const readRecord = () => {}; export { readRecord as default };',
      'function readRecord() {} export { readRecord as "read-record" };',
    ],
};

describe('prefer direct named exports', () => {
  tester.run('local/prefer-direct-named-exports', preferDirectNamedExportsRule, cases);
});
