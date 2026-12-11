import { packagePolicy } from "./src/index.ts";

// [architectural-prevention] Declare source ownership without imposing one package export filename.
export default packagePolicy()
  // [architectural-prevention] Share declaration snapshots and validation through one entry used by loading and compilation.
  .area({ path: "declaration", visibility: "public" })
  // [architectural-prevention] Keep native rule generation available only to the source root that coordinates a build.
  .area({ path: "compiler", visibility: "private" })
  // [architectural-prevention] Keep filesystem access and configuration execution inside the private loading area.
  .area({ path: "loader", visibility: "private" });
