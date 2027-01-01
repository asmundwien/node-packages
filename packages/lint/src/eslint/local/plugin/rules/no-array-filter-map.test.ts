import { RuleTester } from "@typescript-eslint/rule-tester";

import { noArrayFilterMapRule } from "./no-array-filter-map.ts";

const tester = new RuleTester({
  languageOptions: {
    parserOptions: {
      projectService: { allowDefaultProject: ["*.ts", "*.tsx", "*.mts", "*.cts"] },
      tsconfigRootDir: import.meta.dirname,
    },
  },
});

const error = { messageId: "arrayFilterMap" } as const;

function withTypes(code: string): string {
  return `
    export {};
    interface User { active: boolean; email: string }
    declare const user: User;
    declare function active(user: User): boolean;
    declare function email(user: User): string;
    declare function present(value: string | undefined): boolean;
    declare function normalize(value: string): string;
    declare function verified(user: User): boolean;
    ${code}
  `;
}

tester.run("no-array-filter-map", noArrayFilterMapRule, {
  invalid: [
    { code: withTypes("([] as User[]).filter(active).map(email);"), errors: [error] },
    {
      code: withTypes(
        "([] as User[]).map(user => user.active ? user.email : undefined).filter(email => email !== undefined);",
      ),
      errors: [error],
    },
    { code: withTypes("const users: User[] = []; users.map(email).filter(Boolean);"), errors: [error] },
    {
      code: withTypes("const users: User[] = []; const alias = users; alias.filter(active).map(email);"),
      errors: [error],
    },
    { code: withTypes("function collect(users: User[]) { return users.filter(active).map(email); }"), errors: [error] },
    {
      code: withTypes("function collect(users: readonly User[]) { return users.map(email).filter(present); }"),
      errors: [error],
    },
    {
      code: withTypes("function collect(users: ReadonlyArray<User>) { return users.filter(active).map(email); }"),
      errors: [error],
    },
    {
      code: withTypes("function collect(users: Array<User>) { return users.filter(active).map(email); }"),
      errors: [error],
    },
    { code: withTypes("const users = [user] as const; users['filter'](active)['map'](email);"), errors: [error] },
    { code: withTypes("const users: User[] = []; users[`filter`](active)[`map`](email);"), errors: [error] },
    { code: withTypes("const users: User[] = []; users.filter(active)['m' + 'ap'](email);"), errors: [error] },
    {
      code: withTypes("function collect(users: readonly [User]) { return users.map(email).filter(present); }"),
      errors: [error],
    },
    { code: withTypes("const users: User[] = []; (users.filter(active)!).map(email);"), errors: [error] },
    {
      code: withTypes("function collect(users: User[] | undefined) { return users?.filter(active)?.map(email); }"),
      errors: [error],
    },
    { code: withTypes("const users: User[] = []; users.slice().filter(active).map(email);"), errors: [error] },
    {
      code: withTypes("const users: User[] = []; users.filter(active).map(email).filter(Boolean);"),
      errors: [error, error],
    },
    { code: withTypes("const users: User[] = []; users.with(0, user).filter(active).map(email);"), errors: [error] },
    {
      code: withTypes(
        "const users: User[] = []; const updated = users['with'](0, user); updated.map(email).filter(present);",
      ),
      errors: [error],
    },
    {
      code: withTypes("const users: User[] = []; users.with(0, user).slice().with(1, user).filter(active).map(email);"),
      errors: [error],
    },
    {
      code: withTypes(
        "const Array = {}; function collect(users: Array<User>) { return users.filter(active).map(email); }",
      ),
      errors: [error],
    },
    {
      code: withTypes(
        "function other() { type Array<T> = IteratorObject<T>; } function collect(users: Array<User>) { return users.filter(active).map(email); }",
      ),
      errors: [error],
    },
    {
      code: withTypes(
        "function collect(users: Array<User>) { return users.filter(active).map(email); } function other<Array>() {}",
      ),
      errors: [error],
    },
    {
      code: withTypes(
        "const users: User[] = []; function collect() { type users = {}; return users.filter(active).map(email); }",
      ),
      errors: [error],
    },
    {
      code: withTypes(
        "type Array<T> = IteratorObject<T>; function collect(users: User[]) { return users.filter(active).map(email); }",
      ),
      errors: [error],
    },
    {
      code: withTypes(
        "type ReadonlyArray<T> = IteratorObject<T>; function collect(users: readonly [User]) { return users.map(email).filter(present); }",
      ),
      errors: [error],
    },
    {
      code: withTypes(
        "type Users<T> = readonly T[]; function collect(users: Users<User>) { return users.filter(active).map(email); }",
      ),
      errors: [error],
    },
    {
      code: withTypes(
        "declare function fetchUsers(): User[]; const users = fetchUsers(); users.filter(active).map(email);",
      ),
      errors: [error],
    },
    { code: withTypes("let users: User[] = []; users = [user]; users.filter(active).map(email);"), errors: [error] },
    {
      code: withTypes("declare const state: { users: User[] }; state.users.filter(active).map(email);"),
      errors: [error],
    },
    {
      code: withTypes("declare const users: User[] | readonly [User]; users.filter(active).map(email);"),
      errors: [error],
    },
    {
      code: withTypes("function collect<T>(users: T[]) { return users.filter(Boolean).map(user => user); }"),
      errors: [error],
    },
    {
      code: withTypes(
        "import type { StringTuple } from './fixtures/contracts.ts'; declare const values: StringTuple; values.filter(Boolean).map(value => value.toUpperCase());",
      ),
      errors: [error],
    },
    {
      code: withTypes(
        'function collect(values: number[]) { if ("tag" in values) { return values.filter(Boolean).map(String); } }',
      ),
      errors: [error],
    },
    {
      code: withTypes(
        'function collect(values: readonly [number]) { if ("tag" in values) { return values.map(String).filter(Boolean); } }',
      ),
      errors: [error],
    },
    {
      code: withTypes("declare const values: number[] & { tag: string }; values.filter(Boolean).map(String);"),
      errors: [error],
    },
    {
      code: withTypes(
        'function collect(values: number[] | readonly [number]) { if ("tag" in values) { return values.filter(Boolean).map(String); } }',
      ),
      errors: [error],
    },
  ],
  valid: [
    withTypes("const users: User[] = []; users.values().filter(active).map(email).toArray();"),
    withTypes("const users: User[] = []; users.values().map(email).filter(Boolean).toArray();"),
    withTypes("declare const users: User[]; Iterator.from(users).filter(active).map(email).toArray();"),
    withTypes("function collect(users: IteratorObject<User>) { return users.filter(active).map(email).toArray(); }"),
    withTypes("const users: User[] = []; users.flatMap(user => user.active ? [user.email] : []);"),
    withTypes("const users: User[] = []; users.map(email); users.filter(active);"),
    withTypes("const users: User[] = []; users.map(email).map(normalize);"),
    withTypes("const users: User[] = []; users.filter(active).filter(verified);"),
    withTypes(
      "const custom = { filter(callback: typeof active) { return this; }, map(callback: typeof email) {} }; custom.filter(active).map(email);",
    ),
    withTypes(
      "const custom = { filter(callback: typeof active) { return this; }, map(callback: typeof email) {} }; custom[`filter`](active)[`map`](email);",
    ),
    withTypes("function collect(unknownReceiver: unknown) { return unknownReceiver.filter(active).map(email); }"),
    withTypes("const users: User[] = []; function collect(users: unknown) { return users.filter(active).map(email); }"),
    withTypes("declare const users: User[] | IteratorObject<User>; users.filter(active).map(email);"),
    withTypes(
      'function collect(values: number[] | IteratorObject<number>) { if ("tag" in values) { return values.filter(Boolean).map(String); } }',
    ),
    withTypes("const users: User[] = []; declare const method: 'filter' | 'slice'; users[method](active).map(email);"),
    withTypes(
      "type Array<T> = IteratorObject<T>; function collect(users: Array<User>) { return users.filter(active).map(email).toArray(); }",
    ),
    withTypes(
      "type ReadonlyArray<T> = IteratorObject<T>; function collect(users: ReadonlyArray<User>) { return users.map(email).filter(present).toArray(); }",
    ),
    withTypes(
      "interface ReadonlyArray<T> { filter(callback: (value: T) => boolean): ReadonlyArray<T>; map(callback: (value: T) => string): ReadonlyArray<string>; } function collect(users: ReadonlyArray<User>) { return users.filter(active).map(email); }",
    ),
    withTypes("function collect<Array>(users: Array<User>) { return users.filter(active).map(email); }"),
    withTypes(
      "function collect(users: Array<User>) { return users.filter(active).map(email); } type Array<T> = IteratorObject<T>;",
    ),
    withTypes(
      "function outer() { type ReadonlyArray<T> = IteratorObject<T>; function collect(users: ReadonlyArray<User>) { return users.filter(active).map(email).toArray(); } }",
    ),
    withTypes(
      "const custom = { with(index: number, user: User) { return this; }, filter(callback: typeof active) { return this; }, map(callback: typeof email) {} }; custom.with(0, user).filter(active).map(email);",
    ),
    withTypes("function collect(users: unknown) { return users.with(0, user).filter(active).map(email); }"),
    withTypes(
      "type Array<T> = Array<T>; function collect(users: Array<User>) { return users.filter(active).map(email); }",
    ),
    withTypes("function collect<T extends User[]>(users: T) { return users.filter(active).map(email); }"),
    withTypes(
      "const users: User[] = []; declare const custom: { map(callback: typeof email): string }; (users.filter(active) as unknown as typeof custom).map(email);",
    ),
  ],
});
