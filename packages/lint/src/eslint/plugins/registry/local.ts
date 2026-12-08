import { noChainedTypeAssertionsRule } from '../local/assertions/no-chained-type-assertions.ts';
import { noKnownValueWideningRule } from '../local/assertions/no-known-value-widening.ts';
import { noWidenThenAssertRule } from '../local/assertions/no-widen-then-assert.ts';
import { requireSafetyCommentForTypeAssertionRule } from '../local/assertions/require-safety-comment-for-type-assertion.ts';
import { noArrayFilterMapRule } from '../local/collections/no-array-filter-map.ts';
import { noReduceAccumulatorCopyRule } from '../local/collections/no-reduce-accumulator-copy.ts';
import { noObjectParametersRule } from '../local/contracts/no-object-parameters.ts';
import { noUnknownParametersRule } from '../local/contracts/no-unknown-parameters.ts';
import { noUnknownReturnsRule } from '../local/contracts/no-unknown-returns.ts';
import { noUnknownTypeAliasesRule } from '../local/contracts/no-unknown-type-aliases.ts';
import { noUnsafeDictionaryTypeRule } from '../local/dictionaries/no-unsafe-dictionary-type.ts';
import { requireCanonicalStringDomainRule } from '../local/dictionaries/require-canonical-string-domain.ts';
import { filenameMatchesExportRule } from '../local/exports/filename-matches-export.ts';
import { preferDirectNamedExportsRule } from '../local/exports/prefer-direct-named-exports.ts';
import { requireColocatedUnitTestsRule } from '../local/exports/require-colocated-unit-tests.ts';
import { noReflectApplyRule } from '../local/reflection/no-reflect-apply.ts';
import { noReflectGetRule } from '../local/reflection/no-reflect-get.ts';
import { noModuleMockingRule } from '../local/runtime/no-module-mocking.ts';
import { noRuntimeTypeofRule } from '../local/runtime/no-runtime-typeof.ts';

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
