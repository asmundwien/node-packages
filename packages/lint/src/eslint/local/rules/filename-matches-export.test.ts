import { describe } from 'vitest';

import { RuleTester } from '../test/rule-tester.ts';

import { filenameMatchesExportRule } from './filename-matches-export.ts';

const tester = new RuleTester();
const error = { messageId: 'filenameMatchesExport' };

const cases = {
    invalid: [
      {
        code: 'export function readRecord() {}',
        errors: [{ ...error, data: { expected: 'read-record.ts', name: 'readRecord' } }],
        filename: '/src/wrong.ts',
      },
      {
        code: 'export declare function readRecord(): void;',
        errors: [{ ...error, data: { expected: 'read-record.d.ts', name: 'readRecord' } }],
        filename: '/src/wrong.d.ts',
      },
      {
        code: 'export declare function readRecord(): void;',
        errors: [{ ...error, data: { expected: 'read-record.d.mts', name: 'readRecord' } }],
        filename: '/src/wrong.d.mts',
      },
      {
        code: 'export declare function readRecord(): void;',
        errors: [{ ...error, data: { expected: 'read-record.d.cts', name: 'readRecord' } }],
        filename: '/src/wrong.d.cts',
      },
      {
        code: 'export function getURL() {}',
        errors: [{ ...error, data: { expected: 'get-url.ts', name: 'getURL' } }],
        filename: '/src/get-u-r-l.ts',
      },
      {
        code: 'export const RecordCard = () => <div />;',
        errors: [{ ...error, data: { expected: 'record-card.tsx', name: 'RecordCard' } }],
        filename: '/src/wrong.tsx',
      },
      {
        code: 'const readRecord = function () {}; export { readRecord };',
        errors: [error],
        filename: '/src/wrong.ts',
      },
      {
        code: 'function internal() {} export { internal as readRecord };',
        errors: [{ ...error, data: { expected: 'read-record.ts', name: 'readRecord' } }],
        filename: '/src/internal.ts',
      },
      {
        code: 'const internal = () => {}; export { internal as "readRecord" };',
        errors: [{ ...error, data: { expected: 'read-record.ts', name: 'readRecord' } }],
        filename: '/src/internal.ts',
      },
      {
        code: 'export default function readRecord() {}',
        errors: [error],
        filename: '/src/wrong.ts',
      },
      {
        code: 'const readRecord = () => {}; export default readRecord;',
        errors: [error],
        filename: '/src/wrong.ts',
      },
      {
        code: 'const readRecord = () => {}; export { readRecord as default };',
        errors: [error],
        filename: '/src/wrong.ts',
      },
      {
        code: 'export function readRecord() {} export const LIMIT = 10; export type RecordId = string;',
        errors: [error],
        filename: '/src/wrong.ts',
      },
      {
        code: 'export const readRecord = (() => {}) satisfies (() => void);',
        errors: [error],
        filename: '/src/wrong.ts',
      },
      {
        code: 'export const readRecord = (() => {}) as (() => void);',
        errors: [error],
        filename: '/src/wrong.ts',
      },
      {
        code: 'export function readRecord(id: string): void; export function readRecord(id: string) {}',
        errors: [error],
        filename: '/src/wrong.ts',
      },
      {
        code: 'export function Home() { return <div />; }',
        errors: [error],
        filename: '/src/home-page.tsx',
      },
      {
        code: 'export function GET() {}',
        errors: [error],
        filename: '/src/router.ts',
      },
    ],
    valid: [
      { code: 'export function readRecord() {}', filename: '/src/read-record.ts' },
      { code: 'export declare function readRecord(): void;', filename: '/src/read-record.d.ts' },
      { code: 'export declare function readRecord(): void;', filename: '/src/read-record.d.mts' },
      { code: 'export declare function readRecord(): void;', filename: '/src/read-record.d.cts' },
      { code: 'export declare function readRecord(): void;', filename: '/src/index.d.ts' },
      { code: 'export declare function readRecord(): void;', filename: '/src/index.d.mts' },
      { code: 'export declare function readRecord(): void;', filename: '/src/index.d.cts' },
      { code: 'function readRecord() {} export type { readRecord };', filename: '/src/misc.ts' },
      { code: 'function readRecord() {} export { type readRecord };', filename: '/src/misc.ts' },
      { code: 'export const RecordCard = () => <div />;', filename: '/src/record-card.tsx' },
      { code: 'export async function readRecord() {}', filename: '/src/read-record.mts' },
      { code: 'export function readRecord() {}', filename: '/src/read-record.js' },
      { code: 'export function readRecord() {}', filename: 'C:\\src\\read-record.ts' },
      { code: 'export function getURL() {}', filename: '/src/get-url.ts' },
      { code: 'export function XMLHttpRequest() {}', filename: '/src/xml-http-request.ts' },
      { code: 'export function URL() {}', filename: '/src/url.ts' },
      { code: 'function readRecord() {} export { readRecord };', filename: '/src/read-record.ts' },
      { code: 'export { readRecord }; const readRecord = () => {};', filename: '/src/read-record.ts' },
      { code: 'const readRecord = function () {}; export { readRecord };', filename: '/src/read-record.ts' },
      { code: 'function internal() {} export { internal as readRecord };', filename: '/src/read-record.ts' },
      { code: 'function internal() {} export { internal as "readRecord" };', filename: '/src/read-record.ts' },
      { code: 'export default function readRecord() {}', filename: '/src/read-record.ts' },
      { code: 'const readRecord = () => {}; export default readRecord;', filename: '/src/read-record.ts' },
      { code: 'const readRecord = () => {}; export { readRecord as default };', filename: '/src/read-record.ts' },
      { code: 'export function readRecord() {} export type RecordId = string;', filename: '/src/read-record.ts' },
      { code: 'export function readRecord() {} export const LIMIT = 10;', filename: '/src/read-record.ts' },
      { code: 'export function readRecord() {} export function writeRecord() {}', filename: '/src/misc.ts' },
      { code: 'const read = () => {}, write = () => {}; export { read, write };', filename: '/src/misc.ts' },
      { code: 'function read() {} export { read as readRecord, read as loadRecord };', filename: '/src/misc.ts' },
      { code: 'export function readRecord() {} export default function writeRecord() {}', filename: '/src/misc.ts' },
      { code: 'export const RecordCard = "not a component";', filename: '/src/misc.ts' },
      { code: 'export const RecordCard = { render() {} };', filename: '/src/misc.ts' },
      { code: 'function readRecord() {}', filename: '/src/misc.ts' },
      { code: 'export type ReadRecord = () => void;', filename: '/src/misc.ts' },
      { code: 'type ReadRecord = () => void; export type { ReadRecord };', filename: '/src/misc.ts' },
      { code: 'export { readRecord } from "./reader";', filename: '/src/misc.ts' },
      { code: 'import { readRecord } from "./reader"; export { readRecord };', filename: '/src/misc.ts' },
      { code: 'export default () => {};', filename: '/src/misc.ts' },
      { code: 'export default function () {}', filename: '/src/misc.ts' },
      { code: 'export class Reader {}', filename: '/src/misc.ts' },
      { code: 'export function readRecord() {}', filename: '/src/index.ts' },
      { code: 'export function RecordCard() { return <div />; }', filename: '/src/index.tsx' },
      { code: 'export function readRecord() {}', filename: '/src/reader.test.ts' },
      { code: 'export function readRecord() {}', filename: '/src/reader.spec.ts' },
      { code: 'export function RecordCard() { return <div />; }', filename: '/src/reader.stories.tsx' },
      { code: 'export function RecordCard() { return <div />; }', filename: '/src/reader.story.tsx' },
      { code: 'export function createConfig() {}', filename: '/src/vite.config.ts' },
      { code: 'export function createConfig() {}', filename: '/src/config.ts' },
      { code: 'export function readRecord() {}', filename: '/src/__tests__/reader.ts' },
      { code: 'export function readRecord() {}', filename: '/src/tests/reader.ts' },
      { code: 'export function RecordCard() { return <div />; }', filename: '/src/stories/reader.tsx' },
      { code: 'export default function Home() { return <div />; }', filename: '/src/page.tsx' },
      { code: 'export default function RootLayout() { return <div />; }', filename: '/src/layout.tsx' },
      { code: 'export function GET() {}', filename: '/src/route.ts' },
      { code: 'export default function Spinner() { return <div />; }', filename: '/src/loading.tsx' },
      { code: 'export default function ErrorBoundary() { return <div />; }', filename: '/src/error.tsx' },
      { code: 'export default function GlobalError() { return <div />; }', filename: '/src/global-error.tsx' },
      { code: 'export default function MissingRecord() { return <div />; }', filename: '/src/not-found.tsx' },
      { code: 'export default function MissingPage() { return <div />; }', filename: '/src/global-not-found.tsx' },
      { code: 'export default function RootTemplate() { return <div />; }', filename: '/src/template.tsx' },
      { code: 'export default function Fallback() { return <div />; }', filename: '/src/default.tsx' },
      { code: 'export default function ForbiddenPage() { return <div />; }', filename: '/src/forbidden.tsx' },
      { code: 'export default function UnauthorizedPage() { return <div />; }', filename: '/src/unauthorized.tsx' },
      { code: 'export function register() {}', filename: '/src/instrumentation.ts' },
      { code: 'export function onRouterTransitionStart() {}', filename: '/src/instrumentation-client.ts' },
      { code: 'export function requestMiddleware() {}', filename: '/src/middleware.ts' },
      { code: 'export function requestProxy() {}', filename: '/src/proxy.ts' },
    ],
};

describe('filename matches export', () => {
  tester.run('local/filename-matches-export', filenameMatchesExportRule, cases);
});
