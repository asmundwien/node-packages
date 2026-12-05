export type BroadObject = object;
export type UnknownValue = unknown;
export interface Owner {
  readonly id: string;
}
export type OpenDictionary<Value> = Record<string, Value>;
export type StringTuple = readonly ['first', 'second'];
export const INVOICE_STATUS = { OPEN: 'open', PAID: 'paid' } as const;
export const STATUSES = ['open', 'paid'] as const;
