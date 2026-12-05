import { filenameMatchesExportRule } from './visitors/filename-matches-export.ts';
import { noArrayFilterMapRule } from './visitors/no-array-filter-map.ts';
import { noChainedTypeAssertionsRule } from './visitors/no-chained-type-assertions.ts';
import { noKnownValueWideningRule } from './visitors/no-known-value-widening.ts';
import { noModuleMockingRule } from './visitors/no-module-mocking.ts';
import { noObjectParametersRule } from './visitors/no-object-parameters.ts';
import { noReduceAccumulatorCopyRule } from './visitors/no-reduce-accumulator-copy.ts';
import { noReflectApplyRule } from './visitors/no-reflect-apply.ts';
import { noReflectGetRule } from './visitors/no-reflect-get.ts';
import { noRuntimeTypeofRule } from './visitors/no-runtime-typeof.ts';
import { noUnknownParametersRule } from './visitors/no-unknown-parameters.ts';
import { noUnknownReturnsRule } from './visitors/no-unknown-returns.ts';
import { noUnknownTypeAliasesRule } from './visitors/no-unknown-type-aliases.ts';
import { noUnsafeDictionaryTypeRule } from './visitors/no-unsafe-dictionary-type.ts';
import { noWidenThenAssertRule } from './visitors/no-widen-then-assert.ts';
import { preferDirectNamedExportsRule } from './visitors/prefer-direct-named-exports.ts';
import { requireCanonicalStringDomainRule } from './visitors/require-canonical-string-domain.ts';
import { requireColocatedUnitTestsRule } from './visitors/require-colocated-unit-tests.ts';
import { requireSafetyCommentForTypeAssertionRule } from './visitors/require-safety-comment-for-type-assertion.ts';

import type { TSESLint } from '@typescript-eslint/utils';

export const localRegistry: TSESLint.FlatConfig.Plugin = {
  meta: { name: '@asmundwien/lint/local' },
  rules: {
    'filename-matches-export': filenameMatchesExportRule,
    'no-array-filter-map': noArrayFilterMapRule,
    'no-chained-type-assertions': noChainedTypeAssertionsRule,
    'no-known-value-widening': noKnownValueWideningRule,
    'no-module-mocking': noModuleMockingRule,
    'no-object-parameters': noObjectParametersRule,
    'no-reduce-accumulator-copy': noReduceAccumulatorCopyRule,
    'no-reflect-apply': noReflectApplyRule,
    'no-reflect-get': noReflectGetRule,
    'no-runtime-typeof': noRuntimeTypeofRule,
    'no-unknown-parameters': noUnknownParametersRule,
    'no-unknown-returns': noUnknownReturnsRule,
    'no-unknown-type-aliases': noUnknownTypeAliasesRule,
    'no-unsafe-dictionary-type': noUnsafeDictionaryTypeRule,
    'no-widen-then-assert': noWidenThenAssertRule,
    'prefer-direct-named-exports': preferDirectNamedExportsRule,
    'require-canonical-string-domain': requireCanonicalStringDomainRule,
    'require-colocated-unit-tests': requireColocatedUnitTestsRule,
    'require-safety-comment-for-type-assertion': requireSafetyCommentForTypeAssertionRule,
  },
};
