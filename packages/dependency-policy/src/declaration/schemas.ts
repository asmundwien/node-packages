import { z } from "zod";

import { declarationKey, VISIBILITY } from "./domain.ts";

const visibilitySchema = z.enum(VISIBILITY);

export const areaOptionsSchema = z.object({
  path: z.string(),
  visibility: visibilitySchema,
});

const areaDeclarationSchema = z.object({
  get areas(): z.ZodReadonly<z.ZodArray<z.ZodType<AreaDeclaration, AreaDeclaration>>> {
    return z.array(areaDeclarationSchema.readonly()).readonly();
  },
  ...areaOptionsSchema.shape,
});

const packageDeclarationSchema = z
  .object({
    areas: z.array(areaDeclarationSchema.readonly()).readonly(),
  })
  .readonly();

export const declarationModuleSchema = z.object({
  default: z.object({ [declarationKey]: packageDeclarationSchema }),
});

export type AreaOptions = Readonly<z.output<typeof areaOptionsSchema>>;

export interface AreaDeclaration extends AreaOptions {
  readonly areas: readonly AreaDeclaration[];
}

export type PackageDeclaration = z.output<typeof packageDeclarationSchema>;
