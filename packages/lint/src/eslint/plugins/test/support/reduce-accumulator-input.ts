export function withAccumulatorTypes(code: string): string {
  return `
    export {};
    interface Item { id: string }
    type State = Record<string, unknown>;
    interface Collection {
      concat(item: Item): Collection;
      slice(): Collection;
      with(index: number, item: Item): Collection;
    }
    declare const items: Item[];
    declare const first: Item;
    declare const second: Item;
    declare const customCollection: Collection;
    ${code}
  `;
}
