import { z } from "zod";

import { declarationKey, VISIBILITY } from "./domain.ts";

export interface ModuleDeclaration {
  readonly path: string;
  readonly visibility: z.output<typeof visibilitySchema>;
  readonly files: readonly string[];
  readonly modules: readonly ModuleDeclaration[];
}

const visibilitySchema = z.enum(VISIBILITY);

const moduleDeclarationSchema: z.ZodType<ModuleDeclaration> = z
  .object({
    files: z.array(z.string()).readonly(),
    get modules() {
      return z.array(moduleDeclarationSchema).readonly();
    },
    path: z.string(),
    visibility: visibilitySchema,
  })
  .readonly();

const packageDeclarationSchema = z
  .object({
    files: z.array(z.string()).readonly(),
    modules: z.array(moduleDeclarationSchema).readonly(),
  })
  .readonly();

export const declarationModuleSchema = z.object({
  default: z.object({ [declarationKey]: packageDeclarationSchema }),
});

export type PackageDeclaration = z.output<typeof packageDeclarationSchema>;
