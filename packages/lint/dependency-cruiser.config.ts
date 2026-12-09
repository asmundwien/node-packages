import { architecture } from "@asmundwien/architecture";

const config = architecture()
  .module("eslint", (eslint) => {
    eslint.module("base", (base) => {
      base
        .privateModule("core-safety")
        .privateModule("core-conventions")
        .privateModule("imports")
        .privateModule("regexp")
        .privateModule("spacing")
        .privateModule("framework-config")
        .privateModule("unicorn", (unicorn) => {
          unicorn
            .privateModule("api")
            .privateModule("architecture")
            .privateModule("collection-api")
            .privateModule("conventions")
            .privateModule("redundancy")
            .privateModule("safety")
            .privateModule("simplification")
            .privateModule("web-safety");
        });
    });
    eslint.module("local", (local) => {
      local
        .privateModule("syntax")
        .privateModule("type-safety")
        .module("test")
        .module("effect", (effect) => {
          effect.privateModule("policy");
        });
    });
    eslint.privateModule("node", (node) => {
      node.privateModule("rules");
    });
    eslint.privateModule("react", (react) => {
      react.privateModule("rules").privateModule("hooks");
    });
    eslint.privateModule("typescript", (typescript) => {
      typescript
        .privateModule("compiler-delegation")
        .privateModule("core-replacement")
        .privateModule("type-class-conventions")
        .privateModule("type-conventions")
        .privateModule("type-safety");
    });
    eslint.module("vitest", (vitest) => {
      vitest.privateModule("rules").privateModule("snapshots").privateModule("typescript-test");
    });
  })
  .build();

export default {
  ...config,
  options: {
    ...config.options,
    // Compiler fixtures are TypeScript test inputs, not executable source modules.
    exclude: "^src/eslint/local/test/fixtures/",
  },
};
