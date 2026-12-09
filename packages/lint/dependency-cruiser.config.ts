import { architecture } from "@asmundwien/architecture";

const config = architecture()
  .publicModule("eslint", (eslint) => {
    eslint.publicModule("base", (base) => {
      base
        .privateModules("core-safety", "core-conventions", "imports", "regexp", "spacing", "framework-config")
        .privateModule("unicorn", (unicorn) => {
          unicorn.privateModules(
            "api",
            "architecture",
            "collection-api",
            "conventions",
            "redundancy",
            "safety",
            "simplification",
            "web-safety",
          );
        });
    });
    eslint.publicModule("local", (local) => {
      local
        .privateModules("syntax", "type-safety")
        .publicModule("test")
        .publicModule("effect", (effect) => {
          effect.privateModule("policy");
        });
    });
    eslint.privateModule("node", (node) => {
      node.privateModule("rules");
    });
    eslint.privateModule("react", (react) => {
      react.privateModules("rules", "hooks");
    });
    eslint.privateModule("typescript", (typescript) => {
      typescript.privateModules(
        "compiler-delegation",
        "core-replacement",
        "type-class-conventions",
        "type-conventions",
        "type-safety",
      );
    });
    eslint.publicModule("vitest", (vitest) => {
      vitest.privateModules("rules", "snapshots", "typescript-test");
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
