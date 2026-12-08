import { restrictedSyntax } from "../../base/core-safety-option-rules.ts";
import { vitestRulesOptions } from "../../vitest/vitest-option-rules.ts";

const tagBranching = {
  message:
    "Use Match.tag/Match.tags or Predicate.isTagged instead of branching on _tag. For tagged failures, use Effect.catchTag/catchTags or Effect.catchReason/catchReasons.",
  selector:
    ':matches(BinaryExpression[operator=/^(==|===|!=|!==)$/][right.type="Literal"][right.value=type(string)] > MemberExpression.left, BinaryExpression[operator=/^(==|===|!=|!==)$/][left.type="Literal"][left.value=type(string)] > MemberExpression.right, SwitchStatement > MemberExpression.discriminant):matches([computed=false][property.type="Identifier"][property.name="_tag"], [computed=true][property.type="Literal"][property.value="_tag"])',
};

const serviceConstructorImport = {
  message:
    "Do not import Effect service constructors into runtime code. Import the owning Layer, yield the contextual service, and allow its requirements to propagate to the composition root.",
  selector:
    "ImportDeclaration[source.value=/^\\.\\.?\\//] > ImportSpecifier:matches([imported.name=/^make[A-Z]/], [imported.value=/^make[A-Z]/])",
};

export const effectRulesOptions = {
  "local-effect/no-manual-tagged-construction": [],
  "local-effect/prefer-effect-match": [],
  "no-restricted-syntax": [...restrictedSyntax, tagBranching, serviceConstructorImport],
} as const;

export const effectTestRulesOptions = {
  "no-restricted-syntax": [...vitestRulesOptions["no-restricted-syntax"], tagBranching, serviceConstructorImport],
} as const;

export const effectTestSuffixRulesOptions = {
  "no-restricted-syntax": [...vitestRulesOptions["no-restricted-syntax"], tagBranching],
} as const;

export const effectRunnerTestSuffixRulesOptions = {
  "no-restricted-syntax": [...restrictedSyntax, tagBranching],
} as const;
