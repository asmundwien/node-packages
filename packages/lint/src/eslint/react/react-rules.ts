import { reactRulesOptions } from './react-option-rules.ts';

import type { Linter } from 'eslint';

export const reactRules = {
  // [correctness] Raw HTML injection bypasses React's escaping and can execute attacker-controlled markup.
  '@eslint-react/dom-no-dangerously-set-innerhtml': ['error', ...reactRulesOptions['@eslint-react/dom-no-dangerously-set-innerhtml']],

  // [correctness] React 19 removed findDOMNode, so generated DOM access must use supported refs.
  '@eslint-react/dom-no-find-dom-node': ['error', ...reactRulesOptions['@eslint-react/dom-no-find-dom-node']],

  // [architectural-prevention] Forced synchronous commits interrupt React scheduling and can add blocking rendering work.
  '@eslint-react/dom-no-flush-sync': ['error', ...reactRulesOptions['@eslint-react/dom-no-flush-sync']],

  // [correctness] React 19 removed ReactDOM.hydrate, so hydration must use the supported hydrateRoot entry point.
  '@eslint-react/dom-no-hydrate': ['error', ...reactRulesOptions['@eslint-react/dom-no-hydrate']],

  // [correctness] A button without an explicit type can submit its surrounding form when it was intended only to perform an action.
  '@eslint-react/dom-no-missing-button-type': ['error', ...reactRulesOptions['@eslint-react/dom-no-missing-button-type']],

  // [correctness] An explicit iframe sandbox restricts embedded content rather than granting unrestricted browser capabilities by default.
  '@eslint-react/dom-no-missing-iframe-sandbox': ['error', ...reactRulesOptions['@eslint-react/dom-no-missing-iframe-sandbox']],

  // [correctness] React 19 removed ReactDOM.render, so mounting must use the supported createRoot entry point.
  '@eslint-react/dom-no-render': ['error', ...reactRulesOptions['@eslint-react/dom-no-render']],

  // [correctness] JavaScript URLs execute code in the page instead of navigating and can introduce script injection.
  '@eslint-react/dom-no-script-url': ['error', ...reactRulesOptions['@eslint-react/dom-no-script-url']],

  // [correctness] React requires an object for style props and rejects CSS strings at runtime.
  '@eslint-react/dom-no-string-style-prop': ['error', ...reactRulesOptions['@eslint-react/dom-no-string-style-prop']],

  // [correctness] Unsupported or misspelled DOM props can leave the intended browser behavior or attribute unset.
  '@eslint-react/dom-no-unknown-property': ['error', ...reactRulesOptions['@eslint-react/dom-no-unknown-property']],

  // [correctness] Unsafe sandbox permission combinations let embedded content remove restrictions intended to isolate it.
  '@eslint-react/dom-no-unsafe-iframe-sandbox': ['error', ...reactRulesOptions['@eslint-react/dom-no-unsafe-iframe-sandbox']],

  // [correctness] noreferrer prevents linked pages from receiving the referrer or retaining an opener reference to this page.
  '@eslint-react/dom-no-unsafe-target-blank': ['error', ...reactRulesOptions['@eslint-react/dom-no-unsafe-target-blank']],

  // [standardization] Use React 19's useActionState name so generated form code follows the supported replacement for useFormState.
  '@eslint-react/dom-no-use-form-state': ['error', ...reactRulesOptions['@eslint-react/dom-no-use-form-state']],

  // [correctness] Void HTML elements cannot contain children, and passing children violates React's DOM element contract.
  '@eslint-react/dom-no-void-elements-with-children': ['error', ...reactRulesOptions['@eslint-react/dom-no-void-elements-with-children']],

  // [standardization] Write children as nested JSX so generated component composition has one searchable representation.
  '@eslint-react/jsx-no-children-prop': ['error', ...reactRulesOptions['@eslint-react/jsx-no-children-prop']],

  // [correctness] Comment-like JSX text renders to users unless it uses a JSX comment expression.
  '@eslint-react/jsx-no-comment-textnodes': ['error', ...reactRulesOptions['@eslint-react/jsx-no-comment-textnodes']],

  // [standardization] Put key before spreads to retain the selected automatic JSX runtime path instead of its createElement fallback.
  '@eslint-react/jsx-no-key-after-spread': ['error', ...reactRulesOptions['@eslint-react/jsx-no-key-after-spread']],

  // [correctness] A template-style dollar sign beside JSX interpolation becomes unintended visible text.
  '@eslint-react/jsx-no-leaked-dollar': ['error', ...reactRulesOptions['@eslint-react/jsx-no-leaked-dollar']],

  // [correctness] A statement semicolon copied after a JSX expression becomes unintended visible text.
  '@eslint-react/jsx-no-leaked-semicolon': ['error', ...reactRulesOptions['@eslint-react/jsx-no-leaked-semicolon']],

  // [correctness] React does not support JSX namespace syntax, so generated namespaced elements violate the renderer contract.
  '@eslint-react/jsx-no-namespace': ['error', ...reactRulesOptions['@eslint-react/jsx-no-namespace']],

  // [standardization] Omit redundant fragments so generated JSX has no extra grouping unless its expression contract needs it.
  '@eslint-react/jsx-no-useless-fragment': ['error', ...reactRulesOptions['@eslint-react/jsx-no-useless-fragment']],

  // [standardization] PascalCase names ending in Context distinguish generated context providers from ordinary values in JSX and search.
  '@eslint-react/naming-convention-context-name': ['error', ...reactRulesOptions['@eslint-react/naming-convention-context-name']],

  // [standardization] Name useId results id or with an Id suffix so reviewers can recognize generated DOM identifiers.
  '@eslint-react/naming-convention-id-name': ['error', ...reactRulesOptions['@eslint-react/naming-convention-id-name']],

  // [standardization] Name useRef results ref or with a Ref suffix so reviewers can recognize mutable references.
  '@eslint-react/naming-convention-ref-name': ['error', ...reactRulesOptions['@eslint-react/naming-convention-ref-name']],

  // [correctness] Functional state updates must use the pending state rather than a stale this.state snapshot.
  '@eslint-react/no-access-state-in-setstate': ['error', ...reactRulesOptions['@eslint-react/no-access-state-in-setstate']],

  // [correctness] Positional keys can attach a prior item's state to a different item after insertion or reordering.
  '@eslint-react/no-array-index-key': ['error', ...reactRulesOptions['@eslint-react/no-array-index-key']],

  // [standardization] Use explicit child data for counts so generated components do not depend on opaque Children traversal conventions.
  '@eslint-react/no-children-count': ['error', ...reactRulesOptions['@eslint-react/no-children-count']],

  // [standardization] Iterate explicit child data so review can follow the collection without React Children traversal semantics.
  '@eslint-react/no-children-for-each': ['error', ...reactRulesOptions['@eslint-react/no-children-for-each']],

  // [standardization] Transform explicit child data rather than opaque React elements so generated collection code uses one representation.
  '@eslint-react/no-children-map': ['error', ...reactRulesOptions['@eslint-react/no-children-map']],

  // [standardization] Declare single-child props instead of runtime Children.only assertions so component contracts use the chosen props convention.
  '@eslint-react/no-children-only': ['error', ...reactRulesOptions['@eslint-react/no-children-only']],

  // [standardization] Keep child collections as explicit arrays rather than reconstructing them through React's opaque children API.
  '@eslint-react/no-children-to-array': ['error', ...reactRulesOptions['@eslint-react/no-children-to-array']],

  // [standardization] Generate function components and hooks, with error-boundary classes as the supported exception.
  '@eslint-react/no-class-component': ['error', ...reactRulesOptions['@eslint-react/no-class-component']],

  // [architectural-prevention] Explicit props keep ownership of child inputs visible instead of overriding another element's props through cloning.
  '@eslint-react/no-clone-element': ['error', ...reactRulesOptions['@eslint-react/no-clone-element']],

  // [correctness] Pre-mount lifecycle effects can repeat or run for abandoned renders before React commits.
  '@eslint-react/no-component-will-mount': ['error', ...reactRulesOptions['@eslint-react/no-component-will-mount']],

  // [correctness] Receive-props lifecycle work can repeat before commit and overwrite state based on uncommitted props.
  '@eslint-react/no-component-will-receive-props': ['error', ...reactRulesOptions['@eslint-react/no-component-will-receive-props']],

  // [correctness] Pre-update lifecycle effects can run for an update that React never commits.
  '@eslint-react/no-component-will-update': ['error', ...reactRulesOptions['@eslint-react/no-component-will-update']],

  // [standardization] Use React 19's context element spelling so generated providers follow the selected framework API.
  '@eslint-react/no-context-provider': ['error', ...reactRulesOptions['@eslint-react/no-context-provider']],

  // [standardization] Use useRef in function components as the chosen ref API instead of generating createRef calls intended for classes.
  '@eslint-react/no-create-ref': ['error', ...reactRulesOptions['@eslint-react/no-create-ref']],

  // [correctness] Mutating this.state bypasses React's update scheduling and can leave rendered output stale.
  '@eslint-react/no-direct-mutation-state': ['error', ...reactRulesOptions['@eslint-react/no-direct-mutation-state']],

  // [standardization] React 19 accepts ref as a prop, so generated components do not need the older forwardRef wrapper convention.
  '@eslint-react/no-forward-ref': ['error', ...reactRulesOptions['@eslint-react/no-forward-ref']],

  // [correctness] Conditional JSX expressions can render values such as zero instead of omitting the intended child.
  '@eslint-react/no-leaked-conditional-rendering': ['error', ...reactRulesOptions['@eslint-react/no-leaked-conditional-rendering']],

  // [standardization] Name anonymous memoized components so DevTools and failure diagnostics identify the generated component.
  '@eslint-react/no-missing-component-display-name': ['error', ...reactRulesOptions['@eslint-react/no-missing-component-display-name']],

  // [standardization] Name contexts so DevTools identifies the provider being inspected instead of displaying an anonymous context.
  '@eslint-react/no-missing-context-display-name': ['error', ...reactRulesOptions['@eslint-react/no-missing-context-display-name']],

  // [correctness] Missing list keys prevent React from reliably associating child state with the intended item across updates.
  '@eslint-react/no-missing-key': ['error', ...reactRulesOptions['@eslint-react/no-missing-key']],

  // [correctness] Nested component definitions create new component types that can remount children and discard their state.
  '@eslint-react/no-nested-component-definitions': ['error', ...reactRulesOptions['@eslint-react/no-nested-component-definitions']],

  // [correctness] Recreating lazy component declarations during rendering changes component identity and can reset child state.
  '@eslint-react/no-nested-lazy-component-declarations': ['error', ...reactRulesOptions['@eslint-react/no-nested-lazy-component-declarations']],

  // [architectural-prevention] Synchronous mount state updates add a second render before paint, a preventable rendering-cost pattern.
  '@eslint-react/no-set-state-in-component-did-mount': ['error', ...reactRulesOptions['@eslint-react/no-set-state-in-component-did-mount']],

  // [correctness] Synchronous state updates after an update can schedule another update indefinitely.
  '@eslint-react/no-set-state-in-component-did-update': ['error', ...reactRulesOptions['@eslint-react/no-set-state-in-component-did-update']],

  // [correctness] Scheduling state updates during the pre-update lifecycle violates React's supported update lifecycle.
  '@eslint-react/no-set-state-in-component-will-update': ['error', ...reactRulesOptions['@eslint-react/no-set-state-in-component-will-update']],

  // [standardization] Reserve use-prefixed names for hook functions so generated call sites communicate hook restrictions consistently.
  '@eslint-react/no-unnecessary-use-prefix': ['error', ...reactRulesOptions['@eslint-react/no-unnecessary-use-prefix']],

  // [correctness] Renaming pre-mount work with UNSAFE_ does not stop effects from running before an abandoned render commits.
  '@eslint-react/no-unsafe-component-will-mount': ['error', ...reactRulesOptions['@eslint-react/no-unsafe-component-will-mount']],

  // [correctness] UNSAFE_componentWillReceiveProps can run before commit, so deriving state there can use uncommitted props.
  '@eslint-react/no-unsafe-component-will-receive-props': ['error', ...reactRulesOptions['@eslint-react/no-unsafe-component-will-receive-props']],

  // [correctness] UNSAFE_componentWillUpdate can perform effects for updates that React abandons before commit.
  '@eslint-react/no-unsafe-component-will-update': ['error', ...reactRulesOptions['@eslint-react/no-unsafe-component-will-update']],

  // [architectural-prevention] Fresh context value identities trigger consumer updates even when their underlying data has not changed.
  '@eslint-react/no-unstable-context-value': ['error', ...reactRulesOptions['@eslint-react/no-unstable-context-value']],

  // [architectural-prevention] Fresh object or function defaults invalidate identity-based dependencies and memoization on every omitted-prop render.
  '@eslint-react/no-unstable-default-props': ['error', ...reactRulesOptions['@eslint-react/no-unstable-default-props']],

  // [standardization] Remove unused class members so generated error boundaries do not retain misleading implementation code.
  '@eslint-react/no-unused-class-component-members': ['error', ...reactRulesOptions['@eslint-react/no-unused-class-component-members']],

  // [standardization] Use React 19's use API for context reads so generated components follow one selected context convention.
  '@eslint-react/no-use-context': ['error', ...reactRulesOptions['@eslint-react/no-use-context']],

  // [architectural-prevention, standardization] Destructured state and matching setter names make updates recognizable; lazy expensive initializers avoid repeating work on renders.
  '@eslint-react/use-state': ['error', ...reactRulesOptions['@eslint-react/use-state']],

  // [architectural-prevention] Missing listener cleanup retains callbacks and can continue handling events after the component's lifetime.
  '@eslint-react/web-api-no-leaked-event-listener': ['error', ...reactRulesOptions['@eslint-react/web-api-no-leaked-event-listener']],

  // [architectural-prevention] Missing intersection observer cleanup retains observation work and callbacks beyond the component's lifetime.
  '@eslint-react/web-api-no-leaked-intersection-observer': ['error', ...reactRulesOptions['@eslint-react/web-api-no-leaked-intersection-observer']],

  // [architectural-prevention] Uncleared intervals retain callbacks and repeat work after the component no longer owns them.
  '@eslint-react/web-api-no-leaked-interval': ['error', ...reactRulesOptions['@eslint-react/web-api-no-leaked-interval']],

  // [architectural-prevention] Missing resize observer cleanup retains observation work and callbacks beyond the component's lifetime.
  '@eslint-react/web-api-no-leaked-resize-observer': ['error', ...reactRulesOptions['@eslint-react/web-api-no-leaked-resize-observer']],

  // [architectural-prevention] Uncleared timeouts retain callbacks that can run after the component that scheduled them unmounts.
  '@eslint-react/web-api-no-leaked-timeout': ['error', ...reactRulesOptions['@eslint-react/web-api-no-leaked-timeout']],

  // [correctness] Calling components as functions bypasses React's component identity and hook lifecycle management.
  'react-hooks/capitalized-calls': ['error', ...reactRulesOptions['react-hooks/capitalized-calls']],

  // [correctness] Invalid React Compiler options can prevent compilation or apply a different transformation policy than intended.
  'react-hooks/config': ['error', ...reactRulesOptions['react-hooks/config']],

  // [correctness] try/catch around JSX construction cannot catch failures from React's later rendering of the child.
  'react-hooks/error-boundaries': ['error', ...reactRulesOptions['react-hooks/error-boundaries']],

  // [correctness] Missing reactive dependencies leave hooks using captured values after those values have changed.
  'react-hooks/exhaustive-deps': ['error', ...reactRulesOptions['react-hooks/exhaustive-deps']],

  // [correctness] Invalid compiler gating configuration can break the runtime selection of compiled component implementations.
  'react-hooks/gating': ['error', ...reactRulesOptions['react-hooks/gating']],

  // [correctness] Render-time global mutations escape React's commit lifecycle and can survive abandoned or repeated renders.
  'react-hooks/globals': ['error', ...reactRulesOptions['react-hooks/globals']],

  // [correctness] Mutating React-owned immutable inputs bypasses identity-based update detection and can leave output stale.
  'react-hooks/immutability': ['error', ...reactRulesOptions['react-hooks/immutability']],

  // [correctness] Known incompatible library APIs can return stale UI when React Compiler memoizes their results.
  'react-hooks/incompatible-library': ['error', ...reactRulesOptions['react-hooks/incompatible-library']],

  // [architectural-prevention] Fresh object or function effect dependencies repeat effects even when their meaningful inputs have not changed.
  'react-hooks/memoized-effect-dependencies': ['error', ...reactRulesOptions['react-hooks/memoized-effect-dependencies']],

  // [architectural-prevention] Copying derived values into state through effects adds render passes and a second value that must stay synchronized.
  'react-hooks/no-deriving-state-in-effects': ['error', ...reactRulesOptions['react-hooks/no-deriving-state-in-effects']],

  // [correctness] Compiler transformations must preserve existing manual memoization dependencies so cached behavior does not change.
  'react-hooks/preserve-manual-memoization': ['error', ...reactRulesOptions['react-hooks/preserve-manual-memoization']],

  // [correctness] Impure render APIs can return different output for identical inputs when React repeats a render.
  'react-hooks/purity': ['error', ...reactRulesOptions['react-hooks/purity']],

  // [correctness] Mutable ref reads or writes during rendering can make repeated renders disagree before React commits.
  'react-hooks/refs': ['error', ...reactRulesOptions['react-hooks/refs']],

  // [enforcement-integrity] Suppressing React checks hides unresolved hook or compiler obligations from the preventive policy.
  'react-hooks/rule-suppression': ['error', ...reactRulesOptions['react-hooks/rule-suppression']],

  // [correctness] React associates hook state with call order, so conditional or unsupported hook calls can read the wrong state or fail.
  'react-hooks/rules-of-hooks': ['error', ...reactRulesOptions['react-hooks/rules-of-hooks']],

  // [architectural-prevention] Synchronous effect state updates add avoidable render passes when render or event handling can compute the value.
  'react-hooks/set-state-in-effect': ['error', ...reactRulesOptions['react-hooks/set-state-in-effect']],

  // [correctness] Unconditional render-time state updates trigger another render and can loop until React aborts.
  'react-hooks/set-state-in-render': ['error', ...reactRulesOptions['react-hooks/set-state-in-render']],

  // [correctness] Dynamic component identities during rendering can remount children and discard their state.
  'react-hooks/static-components': ['error', ...reactRulesOptions['react-hooks/static-components']],

  // [standardization] Generate syntax supported by React Compiler so components stay within the selected compilation contract.
  'react-hooks/unsupported-syntax': ['error', ...reactRulesOptions['react-hooks/unsupported-syntax']],

  // [correctness] Async or argument-taking useMemo callbacks violate its synchronous computation contract and can produce the wrong cached value.
  'react-hooks/use-memo': ['error', ...reactRulesOptions['react-hooks/use-memo']],

  // [standardization] Reserve useMemo for returned values that callers use rather than generated discarded calculations or effect-like callbacks.
  'react-hooks/void-use-memo': ['error', ...reactRulesOptions['react-hooks/void-use-memo']],
} satisfies Linter.RulesRecord;
