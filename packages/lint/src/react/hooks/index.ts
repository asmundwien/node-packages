import { reactHookRulesOptions } from "./options.ts";

import type { Linter } from "eslint";

export const reactHookRules = {
  // [correctness] Calling components as functions bypasses React's component identity and hook lifecycle management.
  "react-hooks/capitalized-calls": ["error", ...reactHookRulesOptions["react-hooks/capitalized-calls"]],

  // [correctness] Invalid React Compiler options can prevent compilation or apply a different transformation policy than intended.
  "react-hooks/config": ["error", ...reactHookRulesOptions["react-hooks/config"]],

  // [correctness] try/catch around JSX construction cannot catch failures from React's later rendering of the child.
  "react-hooks/error-boundaries": ["error", ...reactHookRulesOptions["react-hooks/error-boundaries"]],

  // [correctness] Missing reactive dependencies leave hooks using captured values after those values have changed.
  "react-hooks/exhaustive-deps": ["error", ...reactHookRulesOptions["react-hooks/exhaustive-deps"]],

  // [correctness] Invalid compiler gating configuration can break the runtime selection of compiled component implementations.
  "react-hooks/gating": ["error", ...reactHookRulesOptions["react-hooks/gating"]],

  // [correctness] Render-time global mutations escape React's commit lifecycle and can survive abandoned or repeated renders.
  "react-hooks/globals": ["error", ...reactHookRulesOptions["react-hooks/globals"]],

  // [correctness] Mutating React-owned immutable inputs bypasses identity-based update detection and can leave output stale.
  "react-hooks/immutability": ["error", ...reactHookRulesOptions["react-hooks/immutability"]],

  // [correctness] Known incompatible library APIs can return stale UI when React Compiler memoizes their results.
  "react-hooks/incompatible-library": ["error", ...reactHookRulesOptions["react-hooks/incompatible-library"]],

  // [architectural-prevention] Fresh object or function effect dependencies repeat effects even when their meaningful inputs have not changed.
  "react-hooks/memoized-effect-dependencies": [
    "error",
    ...reactHookRulesOptions["react-hooks/memoized-effect-dependencies"],
  ],

  // [architectural-prevention] Copying derived values into state through effects adds render passes and a second value that must stay synchronized.
  "react-hooks/no-deriving-state-in-effects": [
    "error",
    ...reactHookRulesOptions["react-hooks/no-deriving-state-in-effects"],
  ],

  // [correctness] Compiler transformations must preserve existing manual memoization dependencies so cached behavior does not change.
  "react-hooks/preserve-manual-memoization": [
    "error",
    ...reactHookRulesOptions["react-hooks/preserve-manual-memoization"],
  ],

  // [correctness] Impure render APIs can return different output for identical inputs when React repeats a render.
  "react-hooks/purity": ["error", ...reactHookRulesOptions["react-hooks/purity"]],

  // [correctness] Mutable ref reads or writes during rendering can make repeated renders disagree before React commits.
  "react-hooks/refs": ["error", ...reactHookRulesOptions["react-hooks/refs"]],

  // [enforcement-integrity] Suppressing React checks hides unresolved hook or compiler obligations from the preventive policy.
  "react-hooks/rule-suppression": ["error", ...reactHookRulesOptions["react-hooks/rule-suppression"]],

  // [correctness] React associates hook state with call order, so conditional or unsupported hook calls can read the wrong state or fail.
  "react-hooks/rules-of-hooks": ["error", ...reactHookRulesOptions["react-hooks/rules-of-hooks"]],

  // [architectural-prevention] Synchronous effect state updates add avoidable render passes when render or event handling can compute the value.
  "react-hooks/set-state-in-effect": ["error", ...reactHookRulesOptions["react-hooks/set-state-in-effect"]],

  // [correctness] Unconditional render-time state updates trigger another render and can loop until React aborts.
  "react-hooks/set-state-in-render": ["error", ...reactHookRulesOptions["react-hooks/set-state-in-render"]],

  // [correctness] Dynamic component identities during rendering can remount children and discard their state.
  "react-hooks/static-components": ["error", ...reactHookRulesOptions["react-hooks/static-components"]],

  // [standardization] Generate syntax supported by React Compiler so components stay within the selected compilation contract.
  "react-hooks/unsupported-syntax": ["error", ...reactHookRulesOptions["react-hooks/unsupported-syntax"]],

  // [correctness] Async or argument-taking useMemo callbacks violate its synchronous computation contract and can produce the wrong cached value.
  "react-hooks/use-memo": ["error", ...reactHookRulesOptions["react-hooks/use-memo"]],

  // [standardization] Reserve useMemo for returned values that callers use rather than generated discarded calculations or effect-like callbacks.
  "react-hooks/void-use-memo": ["error", ...reactHookRulesOptions["react-hooks/void-use-memo"]],
} satisfies Linter.RulesRecord;

export { reactHookRulesOptions } from "./options.ts";
