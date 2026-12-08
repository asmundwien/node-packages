import { withAccumulatorTypes as withTypes } from '../../test/support/reduce-accumulator-input.ts';
import { RuleTester, typedRuleTesterConfig } from '../../test/support/typed-rule-tester.ts';

import { noReduceAccumulatorCopyRule } from './no-reduce-accumulator-copy.ts';

const tester = new RuleTester(typedRuleTesterConfig);
const error = { messageId: 'accumulatorCopy' } as const;

tester.run('no-reduce-accumulator-copy', noReduceAccumulatorCopyRule, {
  invalid: [
    { code: withTypes('items.reduce<Item[]>((acc, item) => [...acc, item], []);'), errors: [error] },
    { code: withTypes('items.reduce<State>((acc, item) => ({ ...acc, [item.id]: item }), {});'), errors: [error] },
    { code: withTypes('items.reduceRight<Item[]>((acc, item) => [...acc, item], []);'), errors: [error] },
    {
      code: withTypes('items.reduce<Item[]>((acc, item) => { const alias = acc; return [...alias, item]; }, []);'),
      errors: [error],
    },
    {
      code: withTypes(
        'items.reduce<State>((acc, item) => { const alias = acc; const second = alias; return { ...second, ...item }; }, {});',
      ),
      errors: [error],
    },
    {
      code: withTypes('items.reduce<State>((acc = {}, item) => ({ ...(acc as State), ...item }), {});'),
      errors: [error],
    },
    {
      code: withTypes(
        'items.reduce<Item[]>((acc, item) => { const next = [...acc]; next.push(item); return next; }, []);',
      ),
      errors: [error],
    },
    {
      code: withTypes('items.reduce<State>((acc, item) => Object.assign({}, acc, { [item.id]: item }), {});'),
      errors: [error],
    },
    { code: withTypes('items.reduceRight<State>((acc, item) => Object.assign({}, acc, item), {});'), errors: [error] },
    {
      code: withTypes('items.reduce<State>((acc, item, index, array) => Object.assign({}, acc, item), {});'),
      errors: [error],
    },
    { code: withTypes('items.reduce<State>(acc => Object.assign({}, acc), {});'), errors: [error] },
    {
      code: withTypes('items.reduce<State>(function (acc, item) { return Object.assign({}, item, acc); }, {});'),
      errors: [error],
    },
    {
      code: withTypes("items['reduce']<State>(((acc, item) => Object['assign']({}, acc, item)), {});"),
      errors: [error],
    },
    { code: withTypes('items[`reduce`]<Item[]>((acc, item) => [...acc, item], []);'), errors: [error] },
    { code: withTypes('items.reduce<State>((acc = {}, item) => Object.assign({}, acc, item), {});'), errors: [error] },
    {
      code: withTypes(
        'items.reduce<State>((acc, item) => { const alias = acc; return Object.assign({}, alias, item); }, {});',
      ),
      errors: [error],
    },
    {
      code: withTypes('items.reduce<State>((acc, item) => Object.assign({}, acc as State, item), {});'),
      errors: [error],
    },
    {
      code: withTypes(
        'items.reduce<State>((acc, item) => { const next = Object.assign({}, acc); next[item.id] = item; return next; }, {});',
      ),
      errors: [error],
    },
    { code: withTypes('items.reduce<Item[]>((acc, item) => acc.concat([item]), []);'), errors: [error] },
    {
      code: withTypes("items.reduceRight<Item[]>((acc, item, index) => acc['concat']([item]), [] as Item[]);"),
      errors: [error],
    },
    { code: withTypes('items.reduce<Item[]>((acc, item) => acc[`concat`](item), []);'), errors: [error] },
    { code: withTypes("items.reduce<Item[]>((acc, item) => acc['con' + 'cat'](item), []);"), errors: [error] },
    {
      code: withTypes(
        'items.reduce<Item[]>((acc, item) => { const next = acc.slice(); next.push(item); return next; }, []);',
      ),
      errors: [error],
    },
    {
      code: withTypes('items.reduce<Item[]>((acc, item) => { const alias = acc; return alias.concat(item); }, []);'),
      errors: [error],
    },
    {
      code: withTypes('const initial: Item[] = []; items.reduce((acc, item) => acc.concat(item), initial);'),
      errors: [error],
    },
    {
      code: withTypes(
        'items.reduce<Item[]>((acc, item) => { const next = Array.from(acc); next.push(item); return next; }, []);',
      ),
      errors: [error],
    },
    {
      code: withTypes('items.reduce<Item[]>((acc, item) => acc.toSpliced(acc.length, 0, item), []);'),
      errors: [error],
    },
    { code: withTypes('items.reduce<Item[]>((acc, item) => acc.toSorted(), []);'), errors: [error] },
    { code: withTypes('items.reduce<Item[]>((acc, item) => acc.toReversed(), []);'), errors: [error] },
    { code: withTypes('items.reduce<Item[]>((acc, item) => acc.with(0, item), []);'), errors: [error] },
    {
      code: withTypes('items.reduce<Item[]>((acc, item) => acc.concat(item), ([] as Item[]).with(0, first));'),
      errors: [error],
    },
    {
      code: withTypes(
        "const initial: Item[] = []; const updated = initial['with'](0, first); items.reduceRight((acc, item) => acc.slice(), updated);",
      ),
      errors: [error],
    },
    {
      code: withTypes(
        'function collect(initial: ReadonlyArray<Item>) { return items.reduce<ReadonlyArray<Item>>((acc, item) => acc.concat(item), initial.with(0, first)); }',
      ),
      errors: [error],
    },
    {
      code: withTypes(
        'const initial: Item[] = []; items.reduce((acc, item) => acc.concat(item), initial.with(0, first).slice().with(1, second));',
      ),
      errors: [error],
    },
    {
      code: withTypes(
        'const initial: Item[] = []; function collect() { type initial = {}; return items.reduce((acc, item) => acc.concat(item), initial); }',
      ),
      errors: [error],
    },
    {
      code: withTypes(
        'type Bag = readonly Item[]; function collect(initial: Bag) { return items.reduce<Bag>((acc, item) => acc.concat(item), initial); }',
      ),
      errors: [error],
    },
    {
      code: withTypes(
        'declare function makeInitial(): Item[]; items.reduce((acc, item) => acc.concat(item), makeInitial());',
      ),
      errors: [error],
    },
    {
      code: withTypes('declare const chunks: Item[][]; chunks.reduce((acc, chunk) => acc.concat(chunk));'),
      errors: [error],
    },
    {
      code: withTypes(
        'function collect(values: readonly Item[]) { return values.reduce<Item[]>((acc, item) => [...acc, item], []); }',
      ),
      errors: [error],
    },
    {
      code: withTypes(
        'function collect(values: readonly [Item, Item]) { return values.reduce<Item[]>((acc, item) => acc.concat(item), []); }',
      ),
      errors: [error],
    },
    {
      code: withTypes(
        'function collect(values: Item[][] | readonly [Item[]]) { return values.reduce((acc, item) => acc.slice(), []); }',
      ),
      errors: [error],
    },
    {
      code: withTypes(
        'function collect(values: Item[] | undefined) { return values?.reduce<Item[]>((acc, item) => acc.concat(item), []); }',
      ),
      errors: [error],
    },
    {
      code: withTypes(
        "import type { StringTuple } from './fixtures/contracts.ts'; declare const values: StringTuple; values.reduce<readonly string[]>((acc, item) => acc.concat(item), []);",
      ),
      errors: [error],
    },
    {
      code: withTypes('const Objects = Object; items.reduce<State>((acc, item) => Objects.assign({}, acc, item), {});'),
      errors: [error],
    },
    {
      code: withTypes('items.reduce<State>((acc, item) => globalThis.Object.assign({}, acc, item), {});'),
      errors: [error],
    },
    {
      code: withTypes('const Arrays = Array; items.reduce<Item[]>((acc, item) => Arrays.from(acc), []);'),
      errors: [error],
    },
    {
      code: withTypes(
        'function collect(values: number[]) { if ("tag" in values) { return values.reduce<number[]>((acc, item) => [...acc, item], []); } }',
      ),
      errors: [error],
    },
    {
      code: withTypes(
        'function collect(values: readonly [number]) { if ("tag" in values) { return values.reduce<number[]>((acc, item) => acc.concat(item), []); } }',
      ),
      errors: [error],
    },
    {
      code: withTypes(
        'declare const values: number[] & { tag: string }; values.reduce<number[]>((acc, item) => [...acc, item], []);',
      ),
      errors: [error],
    },
    {
      code: withTypes(
        'function collect(values: number[] | readonly [number]) { if ("tag" in values) { return values.reduce<number[]>((acc, item) => [...acc, item], []); } }',
      ),
      errors: [error],
    },
    {
      code: withTypes(
        'items.reduce<Item[]>((acc, item) => { if ("tag" in acc) { return acc.concat(item); } return acc; }, []);',
      ),
      errors: [error],
    },
  ],
  valid: [
    withTypes('items.reduce<Item[]>((acc, item) => { acc.push(item); return acc; }, []);'),
    withTypes('items.reduce<State>((acc, item) => Object.assign(acc, item), {});'),
    withTypes('items.reduce<State>((acc, item) => Object.assign(acc, acc, item), {});'),
    withTypes('items.reduce<State>((acc, item) => { acc[item.id] = { ...item }; return acc; }, {});'),
    withTypes('items.reduce<Item[]>((acc, item) => { acc.push(Object.assign({}, item)); return acc; }, []);'),
    withTypes(
      'declare const groups: Item[][]; groups.reduce<Item[][]>((acc, item) => { acc.push(item.slice()); return acc; }, []);',
    ),
    withTypes("items.reduce<string>((acc, item) => acc.concat(item.id), '');"),
    withTypes('items.reduce<Collection>((acc, item) => acc.concat(item), customCollection);'),
    withTypes("declare const method: 'concat' | 'slice'; items.reduce<Item[]>((acc, item) => acc[method](item), []);"),
    withTypes('function copy(acc: State) { return Object.assign({}, acc); }'),
    withTypes('items.map(acc => Object.assign({}, acc));'),
    withTypes(
      'items.reduce<State>((acc, item) => { function copy(acc: State) { return Object.assign({}, acc); } return acc; }, {});',
    ),
    withTypes(
      'items.reduce<State>((acc, item) => { const snapshot = () => Object.assign({}, acc); return acc; }, {});',
    ),
    withTypes('items.reduce<State>((acc, item) => { { const acc = {}; Object.assign({}, acc); } return acc; }, {});'),
    withTypes(
      'const Object = { assign(target: State, source: State) { return target; } }; items.reduce<State>((acc, item) => Object.assign({}, acc), {});',
    ),
    withTypes(
      'function run(Object: { assign(target: State, source: State): State }) { return items.reduce<State>((acc, item) => Object.assign({}, acc), {}); }',
    ),
    withTypes(
      'const Array = { from(value: Item[]) { return value; } }; items.reduce<Item[]>((acc, item) => Array.from(acc), []);',
    ),
    withTypes(
      'items.reduce<State>((acc, item) => { let alias = acc; alias = item; return Object.assign({}, alias); }, {});',
    ),
    withTypes(
      'declare const groups: Item[][]; groups.reduce<Item[]>((acc, item) => { acc.push(...item); return acc; }, []);',
    ),
    withTypes(
      'declare const groups: Item[][]; groups.reduce<Item[][]>((acc, item) => { acc.push([...item]); return acc; }, []);',
    ),
    withTypes('items.reduce<State>((acc, item) => { { const acc = {}; const copy = { ...acc }; } return acc; }, {});'),
    withTypes('items.reduce<State>((acc, item) => { function copy() { return { ...acc }; } return acc; }, {});'),
    withTypes('items.reduce<Item[]>((acc, item) => { const snapshot = () => [...acc]; return acc; }, []);'),
    withTypes(
      'items.reduce<State>((acc, item) => { const snapshot = function () { return { ...acc }; }; return acc; }, {});',
    ),
    withTypes('items.reduce<State>((acc, item) => { let alias = acc; alias = item; return { ...alias }; }, {});'),
    withTypes('function copy(acc: Item[]) { return [...acc]; }'),
    withTypes('items.map(acc => ({ ...acc }));'),
    withTypes(
      'const initial = customCollection.with(0, first); items.reduce((acc, item) => acc.concat(item), initial);',
    ),
    withTypes(
      'function collect(initial: Collection) { return items.reduce((acc, item) => acc.concat(item), initial.with(0, first)); }',
    ),
    withTypes(
      'type Array<T> = Collection; function collect(initial: Array<Item>) { return items.reduce((acc, item) => acc.concat(item), initial); }',
    ),
    withTypes(
      'type ReadonlyArray<T> = Collection; function collect(initial: ReadonlyArray<Item>) { return items.reduce((acc, item) => acc.slice(), initial); }',
    ),
    withTypes(
      'declare const custom: { reduce(callback: (acc: Item[], item: Item) => Item[], initial: Item[]): Item[] }; custom.reduce((acc, item) => [...acc, item], []);',
    ),
    withTypes(
      'function collect(values: unknown) { return values.reduce((acc: Item[], item: Item) => [...acc, item], []); }',
    ),
    withTypes(
      'function collect(values: number[] | IteratorObject<number>) { if ("tag" in values) { return values.reduce((acc: number[], item: number) => [...acc, item], []); } }',
    ),
    withTypes(
      'function collect<T extends Item[]>(values: T) { return values.reduce<Item[]>((acc, item) => [...acc, item], []); }',
    ),
    withTypes(
      'type Broken = Broken; function collect(values: Broken) { return values.reduce((acc: Item[], item: Item) => [...acc, item], []); }',
    ),
    withTypes(
      'items.reduce<Item[]>((acc, item) => { const first = second; const second = first; return [...first, item]; }, []);',
    ),
  ],
});
