import { describe } from "vitest";

import { RuleTester } from "../test/rule-tester.ts";

import { requireCanonicalStringDomainRule } from "./require-canonical-string-domain.ts";

const tester = new RuleTester();
const pair = "type InvoiceStatus = (typeof INVOICE_STATUS)[keyof typeof INVOICE_STATUS];";

const cases = {
	invalid: [
		{ code: "type InvoiceStatus = 'open' | 'paid';", errors: [{ messageId: "literalUnion" }] },
		{ code: "type InvoiceStatus = 'open' | '';", errors: [{ messageId: "literalUnion" }] },
		{ code: "type InvoiceStatus = ('open' | 'paid') | 'void';", errors: [{ messageId: "literalUnion" }] },
		{ code: "type Model = { status: 'open' | 'paid' };", errors: [{ messageId: "literalUnion" }] },
		{ code: "function pay(status: 'open' | 'paid'): void {}", errors: [{ messageId: "literalUnion" }] },
		{ code: "const status: 'open' | 'paid' = 'open';", errors: [{ messageId: "literalUnion" }] },
		{ code: "type Optional = ('open' | 'paid') | undefined;", errors: [{ messageId: "literalUnion" }] },
		{ code: "type Optional = 'open' | 'paid' | undefined;", errors: [{ messageId: "literalUnion" }] },
		{
			code: "const STATUSES = ['open', 'paid'] as const; type Status = (typeof STATUSES)[number];",
			errors: [{ messageId: "tupleUnion" }],
		},
		{
			code: "const STATUSES = ['open', 'paid'] as const; const COPY = STATUSES; type Status = (typeof COPY)[number];",
			errors: [{ messageId: "tupleUnion" }],
		},
		{
			code: "const STATUSES = ['open', 'paid'] as const; const COPY = STATUSES satisfies readonly string[]; type Status = (typeof COPY)[number];",
			errors: [{ messageId: "tupleUnion" }],
		},
		{
			code: "const STATUSES: readonly ['open', 'paid'] = ['open', 'paid']; type Status = (typeof STATUSES)[number];",
			errors: [{ messageId: "tupleUnion" }],
		},
		{ code: "type Status = ['open', 'paid'][number];", errors: [{ messageId: "tupleUnion" }] },
		{ code: "type Status = (readonly ['open', 'paid'])[number];", errors: [{ messageId: "tupleUnion" }] },
		{
			code: "type Values = readonly ['open', 'paid']; type Status = Values[number];",
			errors: [{ messageId: "tupleUnion" }],
		},
		{
			code: "type Values = readonly [first: 'open', second: 'paid']; type Status = Values[number];",
			errors: [{ messageId: "tupleUnion" }],
		},
		{
			code: "type Pair<T> = readonly [T, T]; type Status = Pair<'open'>[number];",
			errors: [{ messageId: "tupleUnion" }],
		},
		{
			code: "type Pair<T> = readonly [first: T, second: T]; type Status = Pair<'open'>[number];",
			errors: [{ messageId: "tupleUnion" }],
		},
		{
			code: `const statusObject = { OPEN: "open" } as const; const INVOICE_STATUS = statusObject satisfies Record<string, string>; ${pair}`,
			errors: [{ messageId: "constObject" }],
		},
		{
			code: `const INVOICE_STATUS = { OPEN: "open" }; ${pair}`,
			errors: [{ messageId: "constObject" }],
		},
		{
			code: `let INVOICE_STATUS = { OPEN: "open" } as const; ${pair}`,
			errors: [{ messageId: "moduleConst" }],
		},
		{
			code: `function local() { const INVOICE_STATUS = { OPEN: "open" } as const; ${pair} }`,
			errors: [{ messageId: "moduleConst" }, { messageId: "companionType" }],
		},
		{
			code: `import { INVOICE_STATUS } from './domain.ts'; function local() { const INVOICE_STATUS = { OPEN: "open" } as const; ${pair} }`,
			errors: [{ messageId: "moduleConst" }, { messageId: "companionType" }],
		},
		{
			code: `const statusObject = { OPEN: "open" } as const; const INVOICE_STATUS = statusObject; ${pair}`,
			errors: [{ messageId: "constObject" }],
		},
		{
			code: `const INVOICE_STATUS = ({ OPEN: "open" } as const) as Record<string, string>; ${pair}`,
			errors: [{ messageId: "constObject" }],
		},
		{
			code: `const INVOICE_STATUS = {} as const; ${pair}`,
			errors: [{ messageId: "emptyDomain" }],
		},
		{
			code: `const INVOICE_STATUS = { open: "open" } as const; ${pair}`,
			errors: [{ messageId: "domainMember" }],
		},
		{
			code: `const INVOICE_STATUS = { "OPEN": "open" } as const; ${pair}`,
			errors: [{ messageId: "domainMember" }],
		},
		{
			code: `const INVOICE_STATUS = { ["OPEN"]: "open" } as const; ${pair}`,
			errors: [{ messageId: "domainMember" }],
		},
		{
			code: `const INVOICE_STATUS = { OPEN: "" } as const; ${pair}`,
			errors: [{ messageId: "domainMember" }],
		},
		{
			code: `const INVOICE_STATUS = { OPEN: "open", OTHER: "open" } as const; ${pair}`,
			errors: [{ messageId: "duplicateValue" }],
		},
		{
			code: `const INVOICE_STATUS = { ...other, OPEN: "open" } as const; ${pair}`,
			errors: [{ messageId: "domainMember" }],
		},
		{
			code: `const INVOICE_STATUS = { OPEN() { return "open"; }, PAID: "paid" } as const; ${pair}`,
			errors: [{ messageId: "domainMember" }],
		},
		{
			code: `const INVOICE_STATUS = { get OPEN() { return "open"; }, PAID: "paid" } as const; ${pair}`,
			errors: [{ messageId: "domainMember" }],
		},
		{
			code: `const OPEN = "open"; const INVOICE_STATUS = { OPEN, PAID: "paid" } as const; ${pair}`,
			errors: [{ messageId: "domainMember" }],
		},
		{
			code: `const INVOICE_STATUS = { OPEN: { code: "open" }, PAID: "paid" } as const; ${pair}`,
			errors: [{ messageId: "domainMember" }],
		},
		{
			code: `const INVOICE_STATUS = { OPEN: "op" + "en" } as const; ${pair}`,
			errors: [{ messageId: "domainMember" }],
		},
		{
			code: `const INVOICE_STATUS = { OPEN: 1, PAID: "paid" } as const; ${pair}`,
			errors: [{ messageId: "domainMember" }],
		},
		{
			code: `const INVOICE_STATUS = { OPEN: "open" } as const; type Status = (typeof INVOICE_STATUS)[keyof typeof INVOICE_STATUS];`,
			errors: [{ messageId: "domainName" }],
		},
		{
			code: `const invoiceStatus = { OPEN: "open" } as const; type InvoiceStatus = (typeof invoiceStatus)[keyof typeof invoiceStatus];`,
			errors: [{ messageId: "domainName" }],
		},
		{
			code: `const INVOICE_STATUS = { OPEN: "open" } as const; type invoiceStatus = (typeof INVOICE_STATUS)[keyof typeof INVOICE_STATUS];`,
			errors: [{ messageId: "domainName" }],
		},
		{
			code: `const INVOICE_STATUS = { OPEN: "open" } as const; const OTHER = { PAID: "paid" } as const; type InvoiceStatus = (typeof INVOICE_STATUS)[keyof typeof OTHER];`,
			errors: [{ messageId: "companionType" }, { messageId: "mismatchedObject" }],
		},
		{
			code: `import { OTHER } from './domain.ts'; const INVOICE_STATUS = { OPEN: "open" } as const; type InvoiceStatus = (typeof INVOICE_STATUS)[keyof typeof OTHER];`,
			errors: [{ messageId: "companionType" }, { messageId: "mismatchedObject" }],
		},
		{
			code: `const INVOICE_STATUS = { OPEN: "open" } as const; const status: (typeof INVOICE_STATUS)[keyof typeof INVOICE_STATUS] = "open";`,
			errors: [{ messageId: "companionType" }],
		},
		{
			code: `const INVOICE_STATUS = { OPEN: "open" } as const; type InvoiceStatus = string;`,
			errors: [{ messageId: "companionType" }],
		},
		{
			code: `const INVOICE_STATUS = { OPEN: "open", PAID: "paid" } as const; type InvoiceStatus = "open" | "paid";`,
			errors: [{ messageId: "companionType" }, { messageId: "literalUnion" }],
		},
		{
			code: `export const INVOICE_STATUS = { OPEN: "open" } as const; ${pair}`,
			errors: [{ messageId: "exportVisibility" }],
		},
		{
			code: `const INVOICE_STATUS = { OPEN: "open" } as const; export ${pair}`,
			errors: [{ messageId: "exportVisibility" }],
		},
		{
			code: `const INVOICE_STATUS = { OPEN: "open" } as const; ${pair} export { INVOICE_STATUS };`,
			errors: [{ messageId: "exportVisibility" }],
		},
		{
			code: `const INVOICE_STATUS = { OPEN: "open" } as const; ${pair} export type { InvoiceStatus };`,
			errors: [{ messageId: "exportVisibility" }],
		},
		{
			code: `const INVOICE_STATUS = { OPEN: "open" } as const; ${pair} export type { INVOICE_STATUS, InvoiceStatus };`,
			errors: [{ messageId: "exportVisibility" }],
		},
		{
			code: "type Pick<T, Keys> = Keys; type Status = Pick<{}, 'open' | 'paid'>;",
			errors: [{ messageId: "literalUnion" }],
		},
		{
			code: "type Status = Record<string, 'open' | 'paid'>;",
			errors: [{ messageId: "literalUnion" }],
		},
		{
			code: "type Status = Readonly<'open' | 'paid'>;",
			errors: [{ messageId: "literalUnion" }],
		},
		{
			code: "type Statuses = readonly ['open' | 'paid']; type Status = Statuses[number];",
			errors: [{ messageId: "literalUnion" }, { messageId: "tupleUnion" }],
		},
	],
	valid: [
		`const INVOICE_STATUS = { OPEN: "open", PAID: "paid" } as const; ${pair}`,
		`export const INVOICE_STATUS = { OPEN: "open", PAID: "paid" } as const; export ${pair}`,
		`const INVOICE_STATUS = { OPEN: "open" } as const; ${pair} export { INVOICE_STATUS }; export type { InvoiceStatus };`,
		`const INVOICE_STATUS = { OPEN: "open" } as const; ${pair} export { INVOICE_STATUS, type InvoiceStatus };`,
		`const INVOICE_STATUS = { OPEN: "open" } as const; ${pair} export { INVOICE_STATUS as STATUS }; export type { InvoiceStatus as Status };`,
		`const INVOICE_STATUS = { OPEN: "open" } as const; ${pair} export default INVOICE_STATUS; export type { InvoiceStatus };`,
		`${pair} const INVOICE_STATUS = { OPEN: "open" } as const;`,
		`const INVOICE_STATUS = { OPEN: "open" } as const satisfies Record<string, string>; ${pair}`,
		"const URL_STATUS = { READY: 'ready' } as const; type URLStatus = (typeof URL_STATUS)[keyof typeof URL_STATUS];",
		`const INVOICE_STATUS = { OPEN: "open" } as const; ${pair} const current: (typeof INVOICE_STATUS)[keyof typeof INVOICE_STATUS] = INVOICE_STATUS.OPEN;`,
		"const MESSAGES = { HELLO: 'hello', GOODBYE: 'goodbye' } as const;",
		"const messages = { HELLO: 'hello', GOODBYE: 'goodbye' } as const;",
		"const messages = { greeting: 'hello', farewell: 'goodbye' };",
		"type Config = { title: string }; const CONFIG = { title: 'hello' } satisfies Config;",
		"type Config = { title: string }; const CONFIG = { title: 'hello' } as const satisfies Config;",
		"const MESSAGES = { HELLO: 'hello', ALIAS: 'hello', EMPTY: '' } as const;",
		"const DATA = ['open', 'paid'] as const;",
		"const data = ['open', 'paid']; type Data = (typeof data)[number];",
		"const DATA = [1, 2] as const; type Data = (typeof DATA)[number];",
		"const DATA = ['open', 2] as const; type Data = (typeof DATA)[number];",
		"type Row = readonly [string, string]; type Cell = Row[number];",
		"type Values<T> = readonly T[]; type Status = Values<'open'>[number];",
		"type Pair<T> = readonly [T, T]; type Status = Pair<string>[number];",
		"const STATUSES = ['open', 'paid'] as const; const COPY = STATUSES as readonly string[]; type Status = (typeof COPY)[number];",
		"const STATUSES = ['open', 'paid'] as const; const COPY = <readonly string[]>STATUSES; type Status = (typeof COPY)[number];",
		"const STATUSES = ['open', 'paid'] as const; const COPY = (STATUSES as readonly string[]) satisfies readonly string[]; type Status = (typeof COPY)[number];",
		"const SOURCE = { OPEN: 'open' } as const; const REGISTRY = SOURCE as Record<string, string>; type Registry = typeof REGISTRY[keyof typeof REGISTRY];",
		"const SOURCE = { OPEN: 'open' } as const; const REGISTRY = <Record<string, string>>SOURCE; type Registry = typeof REGISTRY[keyof typeof REGISTRY];",
		"type Event = { kind: 'created'; id: string } | { kind: 'deleted'; id: string };",
		"type Marker = 'created'; const event: { kind: 'created' } = { kind: 'created' };",
		"type OptionalStatus = 'open' | undefined; type Mixed = 'open' | 1;",
		"type OptionalStatus = 'open' | undefined | undefined;",
		"const current = 'open'; if (current === 'open') { consume('open'); }",
		"enum Status { Open = 'open', Paid = 'paid' } type Value = (typeof Status)[keyof typeof Status];",
		"import { INVOICE_STATUS as IMPORTED_STATUS } from './domain.ts'; type InvoiceStatus = (typeof IMPORTED_STATUS)[keyof typeof IMPORTED_STATUS];",
		"import * as domain from './domain.ts'; type InvoiceStatus = (typeof domain.INVOICE_STATUS)[keyof typeof domain.INVOICE_STATUS];",
		"import { STATUSES as IMPORTED_STATUSES } from './domain.ts'; type Status = (typeof IMPORTED_STATUSES)[number];",
		"const DATA = { OPEN: 'open' } as const; function local() { type Data = string; }",
		{ code: "export type Status = 'open' | 'paid';", filename: "domain.d.ts" },
		{ code: "export type Status = 'open' | 'paid';", filename: "domain.d.mts" },
		{ code: "export type Status = (readonly ['open', 'paid'])[number];", filename: "domain.d.cts" },
		"type Row = { first: string; second: string }; type Selection = Pick<Row, 'first' | 'second'>;",
		"type Row = { first: string; second: string }; type Selection = Omit<Row, 'first' | 'second'>;",
		"type Columns = Record<'first' | 'second', string>;",
		"type Row = { first: string; second: string }; type Cell = Row['first' | 'second'];",
		"const HANDLERS = { OPEN() {}, CLOSE() {} }; type Handler = typeof HANDLERS[keyof typeof HANDLERS];",
		"const handlers = { open: () => true, close: () => false }; type Handler = typeof handlers[keyof typeof handlers];",
		"const nodeTypes = { function: { test: isFunction }, expression: { test: isExpression } }; type NodeType = typeof nodeTypes[keyof typeof nodeTypes];",
		"const NODE_TYPES = { FUNCTION: { test: isFunction }, EXPRESSION: { test: isExpression } } as const; type NodeTypes = typeof NODE_TYPES[keyof typeof NODE_TYPES];",
		"const CODES = { OPEN: 1, CLOSED: 2 } as const; type Codes = typeof CODES[keyof typeof CODES];",
		"const NODES = { OPEN: AST_NODE_TYPES.Identifier, CLOSED: AST_NODE_TYPES.Literal } as const; type Nodes = typeof NODES[keyof typeof NODES];",
		`const INVOICE_STATUS = createStatuses(); ${pair}`,
		"const REGISTRY = {}; type Registry = typeof REGISTRY[keyof typeof REGISTRY];",
		"const HANDLERS = { open: () => true }; const REGISTRY = HANDLERS; type Registry = typeof REGISTRY[keyof typeof REGISTRY];",
		"const nodeTypes = { statement: { test: isStatement } }; const REGISTRY = nodeTypes; type Registry = typeof REGISTRY[keyof typeof REGISTRY];",
		"import { registry } from './registry.ts'; const REGISTRY = registry; type Registry = typeof REGISTRY[keyof typeof REGISTRY];",
		"const REGISTRY = createRegistry(); type Registry = typeof REGISTRY[keyof typeof REGISTRY];",
	],
};

describe("canonical string domains", () => {
	tester.run("local/require-canonical-string-domain", requireCanonicalStringDomainRule, cases);
});
