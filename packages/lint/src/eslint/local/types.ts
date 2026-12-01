import type { TSESLint, TSESTree } from '@typescript-eslint/utils';
import type { Rule } from 'eslint';

export type SourceCode = TSESLint.SourceCode;

export type Variable = TSESLint.Scope.Variable;

export type Context<Options extends readonly unknown[] = readonly unknown[]> = Readonly<Pick<TSESLint.RuleContext<string, Options>, 'cwd' | 'sourceCode' | 'filename' | 'report'>> & { readonly options: Readonly<Options> };

type VisitorObject = TSESLint.RuleListener;

export interface CreateRule<Options extends readonly unknown[] = []> {
  meta: Rule.RuleMetaData;
  create: (context: Context<Options>) => VisitorObject;
}

export type Token = TSESTree.Token;

export type Comment = TSESTree.Comment;

export type Location = TSESTree.SourceLocation;



export type { TSESTree as ESTree } from '@typescript-eslint/utils';
