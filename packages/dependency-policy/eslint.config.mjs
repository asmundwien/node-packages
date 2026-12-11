import { setup } from "@asmundwien/lint/eslint";
import { defineConfig } from "eslint/config";

// [standardization] Apply the shared strict Node policy with this package's compiler project for type-aware analysis.
const config = defineConfig(
  // [architectural-prevention] Exclude root-owned policy declarations from package-source linting; tsconfig.dependency-policy.json checks their types.
  { ignores: ["dependency-policy.config.ts"], name: "dependency-policy/root-owned-policy" },
  setup({ runtime: "node", tsconfigRootDir: import.meta.dirname }),
);

export default config;
