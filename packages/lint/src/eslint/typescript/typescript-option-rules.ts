import { compilerDelegationsOptions } from "./compiler-delegation-option-rules.ts";
import { coreRuleReplacementsOptions } from "./core-replacement-option-rules.ts";
import { typeClassConventionsOptions } from "./type-class-convention-option-rules.ts";
import { typeConventionsOptions } from "./type-convention-option-rules.ts";
import { typeSafetyOptions } from "./type-safety-option-rules.ts";

export const typescriptRuleOptions = {
  ...compilerDelegationsOptions,
  ...coreRuleReplacementsOptions,
  ...typeClassConventionsOptions,
  ...typeConventionsOptions,
  ...typeSafetyOptions,
} as const;
