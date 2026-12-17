export const VISIBILITY = {
  PRIVATE: "private",
  PUBLIC: "public",
} as const;

export type Visibility = (typeof VISIBILITY)[keyof typeof VISIBILITY];

export const declarationKey = Symbol.for("@asmundwien/dependency-policy/declaration");
