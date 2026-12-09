import { compilerDelegationsOptions } from "./compiler-delegation/index.ts";
import { coreRuleReplacementsOptions } from "./core-replacement/index.ts";
import { typeClassConventionsOptions } from "./type-class-conventions/index.ts";
import { typeConventionsOptions } from "./type-conventions/index.ts";
import { typeSafetyOptions } from "./type-safety/index.ts";

export const typescriptRuleOptions = {
  ...compilerDelegationsOptions,
  ...coreRuleReplacementsOptions,
  ...typeClassConventionsOptions,
  ...typeConventionsOptions,
  ...typeSafetyOptions,
} as const;
