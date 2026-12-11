import { setup } from "@asmundwien/lint/eslint";
import { defineConfig } from "eslint/config";

const config = defineConfig(
  // The repository's tsconfig.dependency-policy.json owns type checking for package policy declarations.
  { ignores: ["dependency-policy.config.ts"], name: "dependency-policy/root-owned-policy" },
  setup({ runtime: "node", tsconfigRootDir: import.meta.dirname }),
);

export default config;
