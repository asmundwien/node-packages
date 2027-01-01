import { restrictedSyntax } from "../../base/index.ts";

export const eslintConfigRulesOptions = {
  "no-restricted-syntax": [
    ...restrictedSyntax,
    {
      message: "Keep ESLint configuration declarative. Do not define functions or classes here.",
      selector:
        ":matches(FunctionDeclaration, FunctionExpression, ArrowFunctionExpression, ClassDeclaration, ClassExpression)",
    },
    {
      message: "Keep ESLint configuration declarative. Only direct defineConfig() and setup() calls are permitted.",
      selector:
        "CallExpression:not([callee.type='Identifier'][callee.name='defineConfig']):not([callee.type='Identifier'][callee.name='setup'])",
    },
    {
      message:
        "Keep ESLint configuration declarative. Declare configuration data without runtime control flow or computation.",
      selector:
        ":matches(NewExpression, TaggedTemplateExpression, TemplateLiteral[expressions.length>0], ImportExpression, IfStatement, SwitchStatement, ForStatement, ForInStatement, ForOfStatement, WhileStatement, DoWhileStatement, TryStatement, ThrowStatement, WithStatement, ConditionalExpression, LogicalExpression, BinaryExpression, AwaitExpression, YieldExpression)",
    },
    {
      message: "Keep ESLint configuration declarative. Do not mutate configuration state.",
      selector:
        ":matches(AssignmentExpression, UpdateExpression, SequenceExpression, VariableDeclaration[kind!='const'])",
    },
    {
      message: "Keep ESLint configuration declarative. Unary operators are permitted only for signed numeric literals.",
      selector: "UnaryExpression:not([operator=/^[+-]$/][argument.type='Literal'][argument.value=type(number)])",
    },
  ],
} as const;
