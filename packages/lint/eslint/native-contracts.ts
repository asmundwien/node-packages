import { ruleOptions } from '@asmundwien/lint/eslint/policy';

import type { RuleAdjustments } from '@asmundwien/lint/eslint/policy';

const schemaFactories = {
  'new-cap': {
    configuration: ['error', {
      capIsNewExceptions: [
        'Type.String', 'Type.Union', 'Type.Literal', 'Type.Array', 'Type.Null', 'Type.Object',
        'Type.Record', 'Type.Ref', 'Type.Optional', 'Type.Module', 'schemas.Import',
      ],
    }],
    explanation: 'TypeBox factories use their documented uppercase callable names, not constructors; only these exact approved calls bypass capitalized-call checks.',
    kind: 'relax', purposes: ['standardization'], reason: 'compatibility',
  },
} satisfies RuleAdjustments;

const rootTargetProtocol = {
  'no-restricted-syntax': {
    configuration: ['error', ...ruleOptions.vitest['no-restricted-syntax'], {
      message: 'Null is reserved for the native internalPath root-target protocol in these acceptance tests.',
      selector: 'Literal[raw="null"]:not(Property[key.name="internalPath"] > Literal):not(Property[key.value="internalPath"] > Literal)',
    }],
    explanation: 'Preserve all test syntax obligations and restrict the approved native null value to internalPath object properties.',
    kind: 'enforce', purposes: ['enforcement-integrity', 'standardization'],
  },
  'unicorn/no-null': {
    configuration: 'off',
    explanation: 'The JSON declaration and native Boundaries selectors require internalPath:null for root-only targets; the additional syntax selector still rejects unrelated null sentinels.',
    kind: 'relax', purposes: ['standardization'], reason: 'compatibility',
  },
} satisfies RuleAdjustments;

export const nativeExceptions = {
  'src/architecture/declaration/identities.test.ts': rootTargetProtocol,
  'src/architecture/declaration/index.ts': {
    'local/no-unknown-parameters': {
      configuration: 'off',
      explanation: 'The approved unknown decoder input immediately crosses the authoritative Ajv schema and identity checks before producing a typed declaration; internal helpers and consumers retain domain inputs.',
      kind: 'relax', purposes: ['architectural-prevention'], reason: 'compatibility',
    },
  },
  'src/architecture/declaration/schema-nodes.ts': schemaFactories,
  'src/architecture/declaration/schema.test.ts': rootTargetProtocol,
  'src/architecture/declaration/schema.ts': schemaFactories,
  'src/architecture/dependencies/config.test.ts': rootTargetProtocol,
} as const;
