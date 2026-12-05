import { compilerDelegationsOptions } from './compiler-delegation.options.ts';
import { coreRuleReplacementsOptions } from './core-replacement.options.ts';
import { typeClassConventionsOptions } from './type-class-convention.options.ts';
import { typeConventionsOptions } from './type-convention.options.ts';
import { typeSafetyOptions } from './type-safety.options.ts';

export const typescriptRuleOptions = {
  ...compilerDelegationsOptions,
  ...coreRuleReplacementsOptions,
  ...typeClassConventionsOptions,
  ...typeConventionsOptions,
  ...typeSafetyOptions,
} as const;
