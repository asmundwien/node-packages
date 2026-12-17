import { nodeRulesOptions } from "./options.ts";

import type { Linter } from "eslint";

export const nodeRules = {
  // [correctness] Return after error-first callbacks so execution cannot continue after completion.
  "n/callback-return": ["error", ...nodeRulesOptions["n/callback-return"]],

  // [correctness] Handle conventional err/error/*Error callback parameters so a named failure cannot be discarded silently.
  "n/handle-callback-err": ["error", ...nodeRulesOptions["n/handle-callback-err"]],

  // [correctness] Require valid Node hashbangs so executable scripts and installed bin entries launch with the intended runtime.
  "n/hashbang": ["error", ...nodeRulesOptions["n/hashbang"]],

  // [correctness] Pass Error objects to error-first callbacks so callers can inspect failure details consistently.
  "n/no-callback-literal": ["error", ...nodeRulesOptions["n/no-callback-literal"]],

  // [correctness] Reject deprecated Node APIs before removal breaks runtime behavior; import and type checks cover different declarations.
  "n/no-deprecated-api": ["error", ...nodeRulesOptions["n/no-deprecated-api"]],

  // [correctness] Resolve import.meta paths with path utilities so path separators do not depend on the operating system.
  "n/no-path-concat": ["error", ...nodeRulesOptions["n/no-path-concat"]],

  // [architectural-prevention] Pass environment-derived configuration explicitly so function behavior does not depend on hidden process state.
  "n/no-process-env": ["error", ...nodeRulesOptions["n/no-process-env"]],

  // [architectural-prevention] Use asynchronous Node APIs so one operation does not block unrelated work on the event loop.
  "n/no-sync": ["error", ...nodeRulesOptions["n/no-sync"]],

  // [correctness] Require package executables to survive npm publication so installed bin entries point to shipped files.
  "n/no-unpublished-bin": ["error", ...nodeRulesOptions["n/no-unpublished-bin"]],

  // [correctness] Reject imports excluded by npm publication so a working checkout cannot hide a broken installed package.
  "n/no-unpublished-import": ["error", ...nodeRulesOptions["n/no-unpublished-import"]],

  // [correctness] Restrict ECMAScript built-ins to the Node 26.0.0 minimum so supported installations can execute them.
  "n/no-unsupported-features/es-builtins": ["error", ...nodeRulesOptions["n/no-unsupported-features/es-builtins"]],

  // [correctness] Reject syntax unsupported by the Node minimum; allow native ESM modules because this package requires ESM.
  "n/no-unsupported-features/es-syntax": ["error", ...nodeRulesOptions["n/no-unsupported-features/es-syntax"]],

  // [correctness] Restrict Node-specific built-ins to the Node 26.0.0 minimum so newer development runtimes cannot hide incompatibility.
  "n/no-unsupported-features/node-builtins": ["error", ...nodeRulesOptions["n/no-unsupported-features/node-builtins"]],

  // [standardization] Use Node's global Buffer so access to the same constructor has one spelling.
  "n/prefer-global/buffer": ["error", ...nodeRulesOptions["n/prefer-global/buffer"]],

  // [standardization] Use Node's global console so permitted logging does not introduce an equivalent import spelling.
  "n/prefer-global/console": ["error", ...nodeRulesOptions["n/prefer-global/console"]],

  // [standardization] Use the global Web Crypto object so the same implementation has one access pattern.
  "n/prefer-global/crypto": ["error", ...nodeRulesOptions["n/prefer-global/crypto"]],

  // [standardization] Use Node's global process so process operations have one recognizable access pattern.
  "n/prefer-global/process": ["error", ...nodeRulesOptions["n/prefer-global/process"]],

  // [standardization] Use the global TextDecoder so decoding does not alternate between equivalent bindings.
  "n/prefer-global/text-decoder": ["error", ...nodeRulesOptions["n/prefer-global/text-decoder"]],

  // [standardization] Use the global TextEncoder so encoding does not alternate between equivalent bindings.
  "n/prefer-global/text-encoder": ["error", ...nodeRulesOptions["n/prefer-global/text-encoder"]],

  // [standardization] Use global callback timers so scheduling does not alternate between global and imported spellings.
  "n/prefer-global/timers": ["error", ...nodeRulesOptions["n/prefer-global/timers"]],

  // [standardization] Use the global URL so URL construction does not alternate between equivalent bindings.
  "n/prefer-global/url": ["error", ...nodeRulesOptions["n/prefer-global/url"]],

  // [standardization] Use the global URLSearchParams so query parsing does not alternate between equivalent bindings.
  "n/prefer-global/url-search-params": ["error", ...nodeRulesOptions["n/prefer-global/url-search-params"]],

  // [correctness] Use strict Node assertions so equality checks cannot pass because of type coercion.
  "n/prefer-import/assert-strict": ["error", ...nodeRulesOptions["n/prefer-import/assert-strict"]],

  // [standardization] Use promise-based DNS operations so lookup failures follow the selected async/await control flow.
  "n/prefer-promises/dns": ["error", ...nodeRulesOptions["n/prefer-promises/dns"]],

  // [standardization] Use promise-based filesystem operations so IO failures follow the selected async/await control flow.
  "n/prefer-promises/fs": ["error", ...nodeRulesOptions["n/prefer-promises/fs"]],
} satisfies Linter.RulesRecord;

export { nodeRulesOptions } from "./options.ts";
