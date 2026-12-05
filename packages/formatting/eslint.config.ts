import { setup } from '@asmundwien/lint/eslint';

export default setup({
  runtime: 'node',
  tsconfigRootDir: import.meta.dirname,
});
