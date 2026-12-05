import { ESLintUtils } from '@typescript-eslint/utils';

const { RuleCreator: ruleCreator } = ESLintUtils;

export const createRule = ruleCreator<{ requiresTypeChecking: boolean }>(
  (name) => `https://github.com/asmundwien/node-packages/blob/main/packages/lint/docs/reference.md#local${name}`,
);
