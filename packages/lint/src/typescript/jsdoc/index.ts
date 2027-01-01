import { jsdocRulesOptions } from "./options.ts";

import type { Linter } from "eslint";

export const jsdocRules = {
  // [standardization] Reject conflicting access tags so documentation declares one visibility contract.
  "jsdoc/check-access": ["error", ...jsdocRulesOptions["jsdoc/check-access"]],

  // [standardization] Align JSDoc asterisks so multiline comments use a consistent layout.
  "jsdoc/check-alignment": ["error", ...jsdocRulesOptions["jsdoc/check-alignment"]],

  // [standardization] Match parameter tags to signatures so readers do not follow obsolete names.
  "jsdoc/check-param-names": ["error", ...jsdocRulesOptions["jsdoc/check-param-names"]],

  // [standardization] Reject duplicate or misordered property paths so documented object contracts remain unambiguous.
  "jsdoc/check-property-names": ["error", ...jsdocRulesOptions["jsdoc/check-property-names"]],

  // [standardization] Use recognized TypeScript-compatible tags so tooling interprets documentation consistently.
  "jsdoc/check-tag-names": ["error", ...jsdocRulesOptions["jsdoc/check-tag-names"]],

  // [standardization] Use consistent type spellings so documentation does not mix incompatible conventions.
  "jsdoc/check-types": ["error", ...jsdocRulesOptions["jsdoc/check-types"]],

  // [standardization] Validate structured tag values so version and license metadata remain usable.
  "jsdoc/check-values": ["error", ...jsdocRulesOptions["jsdoc/check-values"]],

  // [standardization] Keep marker tags empty so prose is not attached to tags that cannot carry it.
  "jsdoc/empty-tags": ["error", ...jsdocRulesOptions["jsdoc/empty-tags"]],

  // [standardization] Escape literal tag delimiters so documentation parsers do not interpret prose as tags.
  "jsdoc/escape-inline-tags": ["error", ...jsdocRulesOptions["jsdoc/escape-inline-tags"]],

  // [standardization] Restrict implements tags to classes so documentation does not imply unsupported contracts.
  "jsdoc/implements-on-classes": ["error", ...jsdocRulesOptions["jsdoc/implements-on-classes"]],

  // [standardization] Use consistent multiline tag layout so documentation remains readable.
  "jsdoc/multiline-blocks": ["error", ...jsdocRulesOptions["jsdoc/multiline-blocks"]],

  // [standardization] Keep default values in executable declarations so documentation cannot define a conflicting default.
  "jsdoc/no-defaults": ["error", ...jsdocRulesOptions["jsdoc/no-defaults"]],

  // [standardization] Reject redundant asterisks so comment delimiters and prefixes remain consistent.
  "jsdoc/no-multi-asterisks": ["error", ...jsdocRulesOptions["jsdoc/no-multi-asterisks"]],

  // [standardization] Keep parameter and return types in TypeScript so JSDoc cannot duplicate those declarations.
  "jsdoc/no-types": ["error", ...jsdocRulesOptions["jsdoc/no-types"]],

  // [standardization] Reject unconstrained JSDoc types so documentation preserves useful type contracts.
  "jsdoc/reject-any-type": ["error", ...jsdocRulesOptions["jsdoc/reject-any-type"]],

  // [standardization] Require specific callable types so documentation retains parameter and return contracts.
  "jsdoc/reject-function-type": ["error", ...jsdocRulesOptions["jsdoc/reject-function-type"]],

  // [standardization] Prefix JSDoc continuation lines with asterisks so documentation uses the conventional block layout.
  "jsdoc/require-asterisk-prefix": ["error", ...jsdocRulesOptions["jsdoc/require-asterisk-prefix"]],

  // [standardization] Off (scope): Allow undocumented declarations while validating the contracts of existing JSDoc comments.
  "jsdoc/require-jsdoc": "off",

  // [standardization] Document generator next-input types so consumers know which values can be supplied.
  "jsdoc/require-next-type": ["error", ...jsdocRulesOptions["jsdoc/require-next-type"]],

  // [standardization] Document parameters so callable inputs are represented in JSDoc.
  "jsdoc/require-param": ["error", ...jsdocRulesOptions["jsdoc/require-param"]],

  // [standardization] Describe documented parameters so names alone do not substitute for input contracts.
  "jsdoc/require-param-description": ["error", ...jsdocRulesOptions["jsdoc/require-param-description"]],

  // [standardization] Name parameter tags so descriptions can be associated with callable inputs.
  "jsdoc/require-param-name": ["error", ...jsdocRulesOptions["jsdoc/require-param-name"]],

  // [standardization] Document properties of JSDoc object types so nested contracts are explicit.
  "jsdoc/require-property": ["error", ...jsdocRulesOptions["jsdoc/require-property"]],

  // [standardization] Describe documented properties so their meaning is not reduced to names.
  "jsdoc/require-property-description": ["error", ...jsdocRulesOptions["jsdoc/require-property-description"]],

  // [standardization] Name property tags so each description identifies an object member.
  "jsdoc/require-property-name": ["error", ...jsdocRulesOptions["jsdoc/require-property-name"]],

  // [standardization] Document returned values so consumers can identify callable outputs.
  "jsdoc/require-returns": ["error", ...jsdocRulesOptions["jsdoc/require-returns"]],

  // [standardization] Reject return tags on functions without return values so documentation matches execution.
  "jsdoc/require-returns-check": ["error", ...jsdocRulesOptions["jsdoc/require-returns-check"]],

  // [standardization] Describe returned values so consumers know their meaning beyond the TypeScript type.
  "jsdoc/require-returns-description": ["error", ...jsdocRulesOptions["jsdoc/require-returns-description"]],

  // [standardization] Type documented exceptions so consumers can identify the stated failure contract.
  "jsdoc/require-throws-type": ["error", ...jsdocRulesOptions["jsdoc/require-throws-type"]],

  // [standardization] Document yielded values so generator consumers can identify iteration outputs.
  "jsdoc/require-yields": ["error", ...jsdocRulesOptions["jsdoc/require-yields"]],

  // [standardization] Reject yield tags without corresponding generator behavior so documentation matches execution.
  "jsdoc/require-yields-check": ["error", ...jsdocRulesOptions["jsdoc/require-yields-check"]],

  // [standardization] Type documented yields so generator documentation states its iteration contract.
  "jsdoc/require-yields-type": ["error", ...jsdocRulesOptions["jsdoc/require-yields-type"]],

  // [standardization] Use consistent spacing between tags so documentation has a predictable layout.
  "jsdoc/tag-lines": ["error", ...jsdocRulesOptions["jsdoc/tag-lines"]],

  // [standardization] Reject misleading empty object types in JSDoc so object contracts do not admit unrelated values.
  "jsdoc/ts-no-empty-object-type": ["error", ...jsdocRulesOptions["jsdoc/ts-no-empty-object-type"]],

  // [standardization] Require parseable JSDoc types so documentation tooling can interpret contracts.
  "jsdoc/valid-types": ["error", ...jsdocRulesOptions["jsdoc/valid-types"]],
} satisfies Linter.RulesRecord;

export { jsdocRulesOptions } from "./options.ts";

export { default as jsdocPlugin } from "eslint-plugin-jsdoc";
