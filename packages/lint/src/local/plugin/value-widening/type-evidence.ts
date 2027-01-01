import { isTypeAnyType, isTypeNeverType, isTypeUnknownType } from "@typescript-eslint/type-utils";
import { isIntrinsicErrorType, isIntrinsicNonPrimitiveType, isObjectType, isTypeParameter } from "ts-api-utils";

import { classifyUnsafeDictionary } from "../dictionary-contracts/classify-unsafe-dictionary.ts";

import type ts from "typescript";

const WIDENING_TARGET = {
  ANY: "any",
  OBJECT: "object",
  OPEN_DICTIONARY: "open dictionary",
  UNKNOWN: "unknown",
} as const;

type WideningTarget = (typeof WIDENING_TARGET)[keyof typeof WIDENING_TARGET];

export function classifyWideningTarget(type: ts.Type, checker: ts.TypeChecker): WideningTarget | null {
  if (isIntrinsicErrorType(type) || isTypeParameter(type)) {
    return null;
  }

  if (isTypeAnyType(type)) {
    return WIDENING_TARGET.ANY;
  }

  if (isTypeUnknownType(type)) {
    return WIDENING_TARGET.UNKNOWN;
  }

  if (isIntrinsicNonPrimitiveType(type)) {
    return WIDENING_TARGET.OBJECT;
  }

  return (isObjectType(type) || type.isIntersection()) &&
    !checker.isArrayType(type) &&
    !checker.isTupleType(type) &&
    checker.getIndexInfosOfType(type).length > 0
    ? WIDENING_TARGET.OPEN_DICTIONARY
    : null;
}

function isInformativeType(type: ts.Type, checker: ts.TypeChecker): boolean {
  if (
    isIntrinsicErrorType(type) ||
    isTypeParameter(type) ||
    isTypeAnyType(type) ||
    isTypeUnknownType(type) ||
    isTypeNeverType(type) ||
    isIntrinsicNonPrimitiveType(type)
  ) {
    return false;
  }

  if (type.isUnion()) {
    return type.types.every((member) => isInformativeType(member, checker));
  }

  return classifyUnsafeDictionary(type, checker) === null;
}

export function hasTypeEvidenceLoss(source: ts.Type, target: ts.Type, checker: ts.TypeChecker): boolean {
  return (
    isInformativeType(source, checker) &&
    checker.isTypeAssignableTo(source, target) &&
    (isTypeAnyType(target) ||
      classifyUnsafeDictionary(target, checker) !== null ||
      !checker.isTypeAssignableTo(target, source))
  );
}
