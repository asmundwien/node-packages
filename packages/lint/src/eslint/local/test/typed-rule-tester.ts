export const typedRuleTesterConfig = {
  languageOptions: {
    parserOptions: {
      projectService: { allowDefaultProject: ["*.ts", "*.tsx", "*.mts", "*.cts"] },
      tsconfigRootDir: import.meta.dirname,
    },
  },
};
