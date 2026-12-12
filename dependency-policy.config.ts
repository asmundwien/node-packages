import { projectPolicy } from "@asmundwien/dependency-policy";

export default await projectPolicy({ root: import.meta.dirname })
  .package("packages/dependency-policy")
  .package("packages/lint")
  .package("packages/formatting")
  .build();
