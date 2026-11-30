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
        code: 'interface RecordData { id: string } export type { RecordData };',
        errors: [error],
      },
      {
        code: 'type RecordId = string; export { type RecordId };',
        errors: [error],
      },
      {
        code: 'class Reader {} interface RecordData {} export type { Reader, RecordData };',
        errors: [{ ...error, data: { name: 'RecordData' } }],
      },
      {
        code: 'class Reader {} const limit = 10; export { type Reader, limit };',
        errors: [{ ...error, data: { name: 'limit' } }],
      },
      {
        code: 'using resource = acquire(); const limit = 10; export { resource, limit };',
        errors: [{ ...error, data: { name: 'limit' } }],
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
      'class Reader {} export type { Reader };',
      'class Reader {} export { type Reader };',
      'const limit = 10; export type { limit };',
      'const limit = 10; export { type limit };',
      'function readRecord() {} export type { readRecord };',
      'function readRecord() {} export { type readRecord };',
      'enum Status { Ready } export type { Status };',
      'enum Status { Ready } export { type Status };',
      'class Reader {} interface Reader { id: string } export type { Reader };',
      'interface Reader { id: string } class Reader {} export { type Reader };',
      'using resource = acquire(); export { resource };',
      'await using resource = acquire(); export { resource };',
    ],
};

describe('prefer direct named exports', () => {
  tester.run('local/prefer-direct-named-exports', preferDirectNamedExportsRule, cases);
});
