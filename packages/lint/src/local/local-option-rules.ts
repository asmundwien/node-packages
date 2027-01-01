import { localRulesOptions as syntaxOptions } from "./syntax/index.ts";
import { localRulesOptions as typeSafetyOptions } from "./type-safety/index.ts";

export const localRulesOptions = {
  ...syntaxOptions,
  ...typeSafetyOptions,
} as const;
