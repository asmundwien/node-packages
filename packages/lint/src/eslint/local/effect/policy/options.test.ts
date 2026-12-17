import { Linter } from "eslint";
import { parser } from "typescript-eslint";
import { describe, expect, test } from "vitest";

import {
  effectRulesOptions,
  effectRunnerTestSuffixRulesOptions,
  effectTestRulesOptions,
  effectTestSuffixRulesOptions,
} from "./options.ts";

const tagCases = [
  'value._tag === "Ready";',
  '"Ready" !== value["_tag"];',
  'switch (value._tag) { case "Ready": handleReady(value); }',
  'switch (value["_tag"]) { default: handle(value); }',
  'Effect.catch((error) => error._tag === "NotFound" ? recover : fail);',
  'Effect.catchAll(function (error) { return error.reason._tag === "Timeout" ? retry : fail; });',
  'Effect.catchIf(predicate, (error) => { switch (error._tag) { case "NotFound": return recover; } });',
  'Effect.catchTag("Wrapper", (error) => error.reason._tag === "Timeout" ? retry : fail);',
  'Effect.catchAll((error) => (() => error._tag === "NotFound")());',
  'Effect.catchAll((error) => (function () { return error.reason._tag === "Timeout"; })());',
  'error._tag === "NotFound";',
  ...["==", "===", "!=", "!=="].flatMap((operator) => {
    return [
      `value._tag ${operator} "Ready";`,
      `"Ready" ${operator} value._tag;`,
      `value["_tag"] ${operator} "Ready";`,
      `"Ready" ${operator} value["_tag"];`,
    ];
  }),
];

const allowedCases = [
  'Predicate.isTagged("Ready")(value);',
  'import { Match } from "effect"; Match.value(value).pipe(Match.tag("Ready", handleReady));',
  'if (value.status === "Ready") handleReady(value);',
  'Effect.catchTag("NotFound", recover);',
  "value._tag === otherTag;",
  "value._tag === 1;",
  'value._tag < "Ready";',
  'value[tag] === "Ready";',
  "value._tag === `Ready`;",
  'class Result { #_tag = "Ready"; check() { return this.#_tag === "Ready"; } }',
  'import { makeExecutionMemo } from "alchemy/Runtime/ExecutionMemo";',
  'import { issueServiceLayer } from "../issue-service.ts"; WorkspaceName.make("name");',
  'import { makeissueService } from "../issue-service.ts";',
  'import { createService as makeIssueService } from "../issue-service.ts";',
  'import * as constructors from "../issue-service.ts";',
  'export { makeIssueService } from "../issue-service.ts";',
  'import makeIssueService from "../issue-service.ts";',
];

const policies = [
  { name: "runtime", options: effectRulesOptions },
  { name: "test helpers", options: effectTestRulesOptions },
  { name: "test suffix", options: effectTestSuffixRulesOptions },
  { name: "runner test suffix", options: effectRunnerTestSuffixRulesOptions },
];

describe.each(policies)("Effect syntax restrictions in $name", ({ options }) => {
  const linter = new Linter();

  const config = {
    languageOptions: { parser },
    rules: { "no-restricted-syntax": ["error", ...options["no-restricted-syntax"]] },
  } satisfies Linter.Config;

  test.each(tagCases)("rejects tag branching: %s", (code) => {
    const messages = linter.verify(code, config);

    expect(messages).toHaveLength(1);
    expect(messages[0]?.ruleId).toBe("no-restricted-syntax");
    expect(messages[0]?.message).toContain("Effect.catchTag/catchTags");
  });

  test.each(allowedCases)("allows %s", (code) => {
    expect(linter.verify(code, config)).toStrictEqual([]);
  });
});
