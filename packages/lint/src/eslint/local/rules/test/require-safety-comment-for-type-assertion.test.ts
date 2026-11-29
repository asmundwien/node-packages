import { RuleTester } from "../../test/rule-tester.ts";
import { requireSafetyCommentForTypeAssertionRule } from "../require-safety-comment-for-type-assertion.ts";


const tester = new RuleTester();
const error = { messageId: "missingSafetyComment" };

tester.run("local/require-safety-comment-for-type-assertion (custom markers)", requireSafetyCommentForTypeAssertionRule, {
  invalid: [
    {
          code: "// SAFETY: This marker is not configured.\nconst value = input as User;",
          errors: [error],
          options: [{ markers: ["INVARIANT"] }],
        },
    {
          code: "// INVARIANT:   \nconst value = input as User;",
          errors: [error],
          options: [{ markers: ["INVARIANT"] }],
        },
  ],
  valid: [
    {
      code: "// INVARIANT: The caller parsed this value.\nconst value = input as User;",
      options: [{ markers: ["INVARIANT"] }],
    },
    {
      code: "// SAFETY: The caller parsed this value.\nconst value = input as User;",
      options: [{ markers: ["INVARIANT", "SAFETY"] }],
    },
    {
      code: "// SAFE+: The caller parsed this value.\nconst value = input as User;",
      options: [{ markers: ["SAFE+"] }],
    },
  ],
});

tester.run("local/require-safety-comment-for-type-assertion", requireSafetyCommentForTypeAssertionRule, {
  invalid: [
    { code: "const id = value as UserId;", errors: [error] },
    { code: "const id = <UserId>value;", errors: [error] },
    { code: "const id = value as UserId; // SAFETY: Too late.", errors: [error] },
    { code: "const first = 1; // SAFETY: Validated first.\nconst second = input as Admin;", errors: [error] },
    { code: "const first = 1 // SAFETY: Validated first.\nconst second = input as Admin;", errors: [error] },
    { code: "const first = 1; /* SAFETY: Validated first. */\nconst second = input as Admin;", errors: [error] },
    { code: "const first = 1; /* SAFETY: Validated first.\n */\nconst second = input as Admin;", errors: [error] },
    { code: "const first = 1; /* SAFETY: Validated first. */ const second = input as Admin;", errors: [error] },
    { code: "const first = 1; // SAFETY: Validated first.\nexport const second = input as Admin;", errors: [error] },
    { code: "function parse() { validateFirst(); // SAFETY: Validated first.\nreturn input as Admin; }", errors: [error] },
    { code: "class Example { first = 1; // SAFETY: Validated first.\nsecond = input as Admin; }", errors: [error] },
    {
      code: "// This cast seems fine.\nconst id = value as UserId;",
      errors: [error],
    },
    { code: "// SAFETY:\nconst id = value as UserId;", errors: [error] },
    { code: "// SAFETY:   \nconst id = value as UserId;", errors: [error] },
    { code: "const id = /* SAFETY: */ value as UserId;", errors: [error] },
    { code: "export const id = value as UserId;", errors: [error] },
    {
      code: "// This is not a safety justification.\nexport const id = value as UserId;",
      errors: [error],
    },
  ],
  valid: [
    "const values = [1, 2] as const;",
    "const value = <const>{ id: 'one' };",
    "// SAFETY: The parser established the UserId invariant.\nconst id = value as UserId;",
    "function parse(): UserId {\n// SAFETY: Validation above established the UserId invariant.\nreturn value as UserId;\n}",
    "const id = /* SAFETY: Validation established the invariant. */ value as UserId;",
    "// SAFETY: The parser established the exported UserId invariant.\nexport const id = value as UserId;",
    "/* SAFETY:\n * The parser established the exported UserId invariant.\n */\nexport const id = value as UserId;",
    "const first = 1;\n// SAFETY: Validated second.\nconst second = input as Admin;",
    "const first = 1; // SAFETY: Validated first.\n// SAFETY: Validated second.\nconst second = input as Admin;",
    "const first = 1; const second = /* SAFETY: Validated second. */ input as Admin;",
    "const second = /* SAFETY: Validated second. */ ({}) as Admin;",
  ],
});
