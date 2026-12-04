import { isTypeAnyType, isTypeNeverType, isTypeUnknownType } from '@typescript-eslint/type-utils';
import {
  isIntrinsicErrorType,
  isIntrinsicNonPrimitiveType,
  isObjectType,
  isSymbolFlagSet,
  isTypeParameter,
  unionConstituents,
} from 'ts-api-utils';
import { SymbolFlags, TypeFlags } from 'typescript';

import type ts from 'typescript';

const UNSAFE_DICTIONARY_VALUE = {
  ANY: 'any',
  EMPTY_OBJECT: 'empty-object',
  OBJECT: 'object',
  UNION: 'union',
  UNKNOWN: 'unknown',
} as const;

type UnsafeDictionaryValue = (typeof UNSAFE_DICTIONARY_VALUE)[keyof typeof UNSAFE_DICTIONARY_VALUE];

function isEffectivelyEmptyType(type: ts.Type, checker: ts.TypeChecker): boolean {
  if (!isObjectType(type) && !type.isIntersection()) {
    return false;
  }

  if (type.isIntersection() && type.types.some((member) => isTypeParameter(member))) {
    return false;
  }

  if (
    type.getCallSignatures().length > 0 ||
    type.getConstructSignatures().length > 0 ||
    checker.getIndexInfosOfType(type).length > 0
  ) {
    return false;
  }

  return checker.getPropertiesOfType(type).every((property) => {
    return (
      isSymbolFlagSet(property, SymbolFlags.Optional) &&
      isTypeNeverType(checker.getNonNullableType(checker.getTypeOfSymbol(property)))
    );
  });
}

function classifyUnsafeDictionaryValue(type: ts.Type, checker: ts.TypeChecker): UnsafeDictionaryValue | null {
  if (isIntrinsicErrorType(type) || isTypeParameter(type)) {
    return null;
  }

  if (isTypeAnyType(type)) {
    return UNSAFE_DICTIONARY_VALUE.ANY;
  }

  if (isTypeUnknownType(type)) {
    return UNSAFE_DICTIONARY_VALUE.UNKNOWN;
  }

  if (isIntrinsicNonPrimitiveType(type)) {
    return UNSAFE_DICTIONARY_VALUE.OBJECT;
  }

  return type.isUnion()
    ? type.types.some((member) => classifyUnsafeDictionaryValue(member, checker) !== null)
      ? UNSAFE_DICTIONARY_VALUE.UNION
      : null
    : isEffectivelyEmptyType(type, checker)
      ? UNSAFE_DICTIONARY_VALUE.EMPTY_OBJECT
      : null;
}

export function classifyUnsafeDictionary(type: ts.Type, checker: ts.TypeChecker): UnsafeDictionaryValue | null {
  if (isIntrinsicErrorType(type) || isTypeParameter(type)) {
    return null;
  }

  for (const member of unionConstituents(type)) {
    for (const index of checker.getIndexInfosOfType(member)) {
      if (index.keyType.flags === TypeFlags.Number && checker.isArrayLikeType(member)) {
        continue;
      }

      const unsafe = classifyUnsafeDictionaryValue(index.type, checker);

      if (unsafe !== null) {
        return unsafe;
      }
    }
  }

  return null;
}
