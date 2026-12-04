import type { TSESLint } from '@typescript-eslint/utils';

export type SourceCode = TSESLint.SourceCode;

export type Variable = TSESLint.Scope.Variable;

export type Context<Options extends readonly unknown[] = readonly unknown[]> = Readonly<
  Pick<TSESLint.RuleContext<string, Options>, 'cwd' | 'sourceCode' | 'filename' | 'report'>
> & { readonly options: Readonly<Options> };

export type { TSESTree as ESTree } from '@typescript-eslint/utils';
