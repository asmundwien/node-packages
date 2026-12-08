import type { Linter } from 'eslint';

export const syntaxObligations: Linter.Config = {
  files: ['src/**/*.{ts,tsx}'],
  name: 'architecture/static-import-syntax',
  rules: {
    'no-restricted-syntax': [
      'error',
      {
        message: 'Architecture requires a literal import source so native dependency tools can analyze it.',
        selector:
          'ImportExpression:not([source.type=Literal][source.value=type(string)]):not([source.type=TemplateLiteral][source.expressions.length=0])',
      },
      {
        message: 'Architecture requires a literal require source so native dependency tools can analyze it.',
        selector:
          'CallExpression[callee.name=require]:not([arguments.length=1][arguments.0.type=Literal][arguments.0.value=type(string)]):not([arguments.length=1][arguments.0.type=TemplateLiteral][arguments.0.expressions.length=0])',
      },
    ],
  },
};
