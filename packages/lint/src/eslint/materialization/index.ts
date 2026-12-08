import type { Linter } from 'eslint';

export const PURPOSE = {
  ARCHITECTURAL_PREVENTION: 'architectural-prevention',
  CORRECTNESS: 'correctness',
  ENFORCEMENT_INTEGRITY: 'enforcement-integrity',
  STANDARDIZATION: 'standardization',
} as const;

export type Purpose = (typeof PURPOSE)[keyof typeof PURPOSE];

export const RELAXATION_REASON = {
  COMPATIBILITY: 'compatibility',
  COVERED: 'covered',
  SCOPE: 'scope',
} as const;

export type RelaxationReason = (typeof RELAXATION_REASON)[keyof typeof RELAXATION_REASON];

export interface Rationale {
  readonly explanation: string;
  readonly purposes: readonly [Purpose, ...Purpose[]];
}

export type ConfigDecision<NativeConfig> = Rationale & {
  readonly configuration: NativeConfig;
};

export const ERROR_SEVERITY = 2;

type ErrorSeverity = Extract<Linter.RuleSeverity, 'error' | typeof ERROR_SEVERITY>;

export type RuleDecision = Rationale &
  (
    | {
        readonly configuration: ErrorSeverity | readonly [ErrorSeverity, ...unknown[]];
        readonly kind: 'enforce';
        readonly reason?: never;
      }
    | {
        readonly configuration: Readonly<Linter.RuleEntry>;
        readonly kind: 'relax';
        readonly reason: RelaxationReason;
      }
    | {
        readonly configuration?: never;
        readonly kind: 'omit';
        readonly reason: RelaxationReason;
      }
  );

/**
Internal policy decisions also describe omitted upstream rules that are not supported adjustments.
*/
export type RuleDecisions = Readonly<Record<string, RuleDecision>>;

export function materializeRules(decisions: RuleDecisions): Linter.RulesRecord {
  const rules: Linter.RulesRecord = {};

  for (const [ruleId, decision] of Object.entries(decisions)) {
    if (decision.kind === 'omit') {
      continue;
    }

    // SAFETY: ESLint consumes these configuration values, and this adapter never mutates them. Its mutable tuple annotation requires this interop assertion, not option validation.
    rules[ruleId] = decision.configuration as Linter.RuleEntry;
  }

  return rules;
}
