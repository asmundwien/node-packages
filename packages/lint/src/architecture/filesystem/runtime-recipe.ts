export { declarationPolicy as filesystemPolicy } from '../declaration/index.ts';

export const RUNTIME = { GENERIC: 'generic', NODE: 'node', REACT: 'react' } as const;

export type Runtime = (typeof RUNTIME)[keyof typeof RUNTIME];

const typescriptRecipe = {
  filename: '{kebab-case}(.test)?.ts',
  suffixes: { '.test.ts': { maximum: 10, minimum: 0 }, '.ts': { maximum: 10, minimum: 1 } },
} as const;

const reactRecipe = {
  filename: '{kebab-case}(.test)?.(ts|tsx)',
  suffixes: {
    '.test.ts': { maximum: 5, minimum: 0 },
    '.test.tsx': { maximum: 5, minimum: 0 },
    '.ts': { maximum: 5, minimum: 0 },
    '.tsx': { maximum: 5, minimum: 0 },
  },
} as const;

export function runtimeRecipe(runtime: Runtime) {
  return runtime === RUNTIME.REACT ? reactRecipe : typescriptRecipe;
}
