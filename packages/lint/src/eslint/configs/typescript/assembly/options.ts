import { compilerDelegationsOptions } from '../compiler/compiler-delegation-options.ts';
import { coreRuleReplacementsOptions } from '../compiler/core-replacement-options.ts';
import { typeClassConventionsOptions } from '../convention/class-convention-options.ts';
import { typeConventionsOptions } from '../convention/convention-options.ts';
import { typeSafetyOptions } from '../safety/safety-options.ts';

export const typescriptRuleOptions = {
  ...compilerDelegationsOptions,
  ...coreRuleReplacementsOptions,
  ...typeClassConventionsOptions,
  ...typeConventionsOptions,
  ...typeSafetyOptions,
} as const;
