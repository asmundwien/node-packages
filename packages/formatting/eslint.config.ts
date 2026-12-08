import { setupCode } from '@asmundwien/lint/eslint';

export default setupCode({
  runtime: 'node',
  tsconfigRootDir: import.meta.dirname,
});
