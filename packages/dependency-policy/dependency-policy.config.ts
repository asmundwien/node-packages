import { packagePolicy } from "./src/index.ts";

export default packagePolicy()
  .area({ path: "declaration", visibility: "public" })
  .area({ path: "compiler", visibility: "private" })
  .area({ path: "loader", visibility: "private" });
