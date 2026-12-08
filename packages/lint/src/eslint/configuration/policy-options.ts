import type { Rationale, RelaxationReason, RuleDecision } from '../materialization/index.ts';
import type { ruleOptions } from './rule-options.ts';

type PolicyRuleOptions = typeof ruleOptions;

export type SupportedRuleId = {
  [Policy in keyof PolicyRuleOptions]: keyof PolicyRuleOptions[Policy];
}[keyof PolicyRuleOptions];

/**
Reviewed adjustments select only canonical supported rules and cannot omit rules.
*/
export type RuleAdjustments = Readonly<Partial<Record<SupportedRuleId, Exclude<RuleDecision, { kind: 'omit' }>>>>;

export interface Ignore extends Rationale {
  readonly files: string;
  readonly reason: RelaxationReason;
}

export type AdjustmentScope =
  | { readonly kind: 'files'; readonly files: readonly string[] }
  | { readonly kind: 'pattern'; readonly files: string }
  | { readonly kind: 'layers'; readonly layers: readonly [string, ...string[]] };

export interface Adjustment {
  readonly intent: string;
  readonly scope: AdjustmentScope;
  readonly ignores?: readonly string[];
  readonly rules: RuleAdjustments;
}

/**
Human-reviewed policy authority, separate from ordinary architecture choices.
*/
export interface ProtectedPolicy {
  readonly ignores?: Readonly<Record<string, Ignore>>;
  readonly adjustments?: Readonly<Record<string, Adjustment>>;
  readonly exceptions?: Readonly<Record<string, RuleAdjustments>>;
}
