import type { Architecture } from '@asmundwien/lint/eslint';

export const architecture = {
  files: 'src/**/*.ts',
  layers: {
    analysis: {
      dependencies: {
        allow: [{ to: { module: { origin: 'external' } } }],
        layers: ['analysis', 'predicates', 'plugin-shared'],
      },
      files: 'src/eslint/plugins/{local,effect}/analysis/*.ts',
      intent: 'Analyze parser nodes and compiler types without visitors, registries or configuration dependencies.',
    },
    'configuration-assembly': {
      dependencies: {
        allow: [{ to: { module: { origin: 'external' } } }],
        layers: [
          'option-data',
          'policy-decisions',
          'configuration-assembly',
          'plugin-registries',
          'rule-materialization',
        ],
      },
      files: 'src/eslint/configs/**/index.ts',
      intent: 'Compose native parsers, plugins, scopes and selected rule policies.',
    },
    entry: {
      dependencies: { layers: ['orchestration', 'public-options', 'rule-materialization'] },
      files: 'src/eslint/index.ts',
      intent: 'Expose setup, decision contracts and inferred policy options to consumers.',
    },
    fixtures: {
      dependencies: { layers: [] },
      files: 'src/eslint/plugins/test/fixtures/**/*.ts',
      intent: 'Supply compiler input data rather than executable production or test code.',
    },
    'option-data': {
      dependencies: {
        allow: [{ to: { module: { origin: 'external' } } }],
        layers: ['option-data'],
      },
      files: 'src/eslint/configs/**/*.options.ts',
      intent: 'Define canonical native option tuples without selecting policy or loading plugins.',
    },
    orchestration: {
      dependencies: {
        allow: [{ to: { module: { origin: 'external' } } }, { to: { module: { origin: 'core' } } }],
        layers: ['orchestration', 'configuration-assembly', 'rule-materialization'],
      },
      files:
        'src/eslint/configuration/{setup,baseline,adjustments,architecture-config,setup-options,import-resolution}.ts',
      intent: 'Assemble baseline, architecture, adjustments and exact-file exceptions in their defined order.',
    },
    'plugin-registries': {
      dependencies: {
        allow: [{ to: { module: { origin: 'external' } } }],
        layers: ['rule-visitors'],
      },
      files: 'src/eslint/plugins/{local,effect}/registry.ts',
      intent: 'Register explicit custom visitor implementations without selecting policy or analysis behavior.',
    },
    'plugin-shared': {
      dependencies: {
        allow: [{ to: { module: { origin: 'external' } } }],
        layers: [],
      },
      files: 'src/eslint/plugins/shared/*.ts',
      intent: 'Adapt upstream rule creation and share native framework types without analysis or policy dependencies.',
    },
    'policy-decisions': {
      dependencies: {
        allow: [{ to: { module: { origin: 'external' } } }],
        layers: ['option-data', 'policy-decisions', 'rule-materialization'],
      },
      files: 'src/eslint/configs/**/*.policy.ts',
      intent: 'Select rules with rationale from canonical options without loading custom implementations.',
    },
    predicates: {
      dependencies: {
        allow: [{ to: { module: { origin: 'external' } } }],
        layers: ['predicates', 'plugin-shared'],
      },
      files: 'src/eslint/plugins/{local,effect}/predicates/*.ts',
      intent: 'Classify native syntax and resolve lexical references before higher-level analysis.',
    },
    'public-options': {
      dependencies: { layers: ['option-data'] },
      files: 'src/eslint/configuration/rule-options.ts',
      intent: 'Publish inferred canonical options without importing policy decisions or plugin implementations.',
    },
    'rule-materialization': {
      dependencies: {
        allow: [{ to: { module: { origin: 'external' } } }],
        layers: ['public-options'],
      },
      files: 'src/eslint/configuration/materialize-rules.ts',
      intent: 'Define decision contracts and translate decisions into native ESLint rule entries.',
    },
    'rule-test-support': {
      dependencies: {
        allow: [{ to: { module: { origin: 'external' } } }],
        layers: ['rule-test-support'],
      },
      files: 'src/eslint/plugins/test/*.ts',
      intent: 'Adapt native RuleTester and typed case inputs without production consumers.',
    },
    'rule-visitors': {
      dependencies: {
        allow: [{ to: { module: { origin: 'external' } } }, { to: { module: { origin: 'core' } } }],
        layers: ['analysis', 'predicates', 'plugin-shared'],
      },
      files: 'src/eslint/plugins/{local,effect}/visitors/*.ts',
      intent:
        'Implement ESLint diagnostics using native analysis without depending on policy composition or test support.',
    },
    tests: {
      dependencies: {
        allow: [{ to: { module: { origin: 'external' } } }, { to: { module: { origin: 'core' } } }],
        layers: [
          'option-data',
          'rule-materialization',
          'policy-decisions',
          'configuration-assembly',
          'public-options',
          'orchestration',
          'entry',
          'plugin-shared',
          'predicates',
          'analysis',
          'rule-visitors',
          'plugin-registries',
          'rule-test-support',
          'fixtures',
        ],
      },
      files: 'src/eslint/**/*.test.ts',
      intent:
        'Exercise production interfaces with colocated unit tests. This final category grants test imports independently of production categories.',
    },
  },
} as const satisfies Architecture;
