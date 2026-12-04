import type { Runtime } from '../import-resolution.ts';
import type { Architecture } from './architecture-config.ts';
import type { Rationale, RelaxationReason, RuleAdjustments } from './materialize-rules.ts';

/**
A global exclusion from ESLint, with the accepted loss of checking.
*/
export interface Ignore extends Rationale {
  readonly files: string;
  readonly reason: RelaxationReason;
}

/**
Select an ESLint adjustment directly or reuse named architecture patterns.
*/
export type AdjustmentScope<Layer extends string> =
  | { readonly kind: 'pattern'; readonly files: string; readonly layers?: never }
  | { readonly kind: 'layers'; readonly layers: readonly [Layer, ...Layer[]]; readonly files?: never };

/**
Rule changes shared by a responsibility or an upstream compatibility contract.
*/
export interface Adjustment<Layer extends string = never> {
  readonly intent: string;
  readonly scope: AdjustmentScope<Layer>;
  readonly ignores?: readonly string[];
  readonly rules: RuleAdjustments;
}

/**
Project settings and reviewed policy changes accepted by setup.
*/
export interface SetupOptions<Layer extends string = never> {
  /**
  Select Node.js, React 19 browser, or runtime-neutral ESM policy.
  */
  readonly runtime: Runtime;

  /**
  Absolute directory containing the resolver's tsconfig.json and architecture root.
  */
  readonly tsconfigRootDir: string;

  /**
  Enable Effect service, tagged-value construction and matching conventions. Defaults to false.
  */
  readonly effect?: boolean;

  /**
  Named global ESLint exclusions. These do not exempt imported targets from architecture checks.
  */
  readonly ignores?: Readonly<Record<string, Ignore>>;

  /**
  Independent analysis scope and named positive file categories with dependency permissions.
  */
  readonly architecture?: Architecture<Layer>;

  /**
  Named ESLint adjustments, applied in declaration order.
  */
  readonly adjustments?: Readonly<Record<string, Adjustment<NoInfer<Layer>>>>;

  /**
  Exact project-relative paths and their rule changes, applied after shared adjustments.
  */
  readonly exceptions?: Readonly<Record<string, RuleAdjustments>>;
}
