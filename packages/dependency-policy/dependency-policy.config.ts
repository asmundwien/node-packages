import { packagePolicy } from "./src/index.ts";

export default packagePolicy()
  .files("index.ts", "project-policy.ts")
  .publicModule("declaration", [
    "declaration-scope.ts",
    "domain.ts",
    "model.ts",
    "package-policy.ts",
    "paths.ts",
    "schemas.ts",
    "snapshot-declaration.ts",
  ])
  .module("compiler", ["compilation-options.ts", "ownership-rules.ts", "patterns.ts", "source-rules.ts"])
  .module("loader", ["assert-inventory.ts", "load-declaration.ts"]);
