/**
 * @file Technique builder helpers
 *
 * Reduces boilerplate when defining the 50 BABOK techniques. Each technique
 * file uses these to build its BABOKTechnique constant.
 */

import type {
  BACCMDimensionKey,
  BACCMFrame,
} from '../core/baccm-ontology.js';
import type {
  BABOKTechnique,
  TechniqueApplicability,
} from '../core/babok-technique-contract.js';

// ============================================================
// SCORING HELPERS
// ============================================================

/**
 * Produce a 0–100 applicability score by counting how many of the
 * technique's baccmConditions evaluate true against a frame, plus
 * bonuses for dimension fit.
 */
export function scoreByConditionMatch(
  primaryDim: BACCMDimensionKey,
  conditions: readonly string[]
): (frame: BACCMFrame) => number {
  return (frame: BACCMFrame): number => {
    let score = 50; // baseline
    // bonus when primary dimension is Unknown or Ambiguous (high need)
    const dim = frame[primaryDim];
    if (dim.clarity === 'Unknown') score += 30;
    else if (dim.clarity === 'Ambiguous') score += 20;
    else if (dim.clarity === 'Partial') score += 10;
    // penalty when primary dimension is already Clear
    if (dim.clarity === 'Clear') score -= 30;
    // bonus per matched condition (cheap text-match for unknown predicates)
    const matched = conditions.filter((c) => c.includes('= null') || c.includes('false')).length;
    score += Math.min(20, matched * 5);
    return Math.max(0, Math.min(100, score));
  };
}

/**
 * Default justification generator. Subclasses may override.
 */
export function defaultJustification(
  techniqueName: string,
  primaryDim: BACCMDimensionKey
): (frame: BACCMFrame) => string {
  return (frame: BACCMFrame): string => {
    const dim = frame[primaryDim];
    return (
      `Selected ${techniqueName} because ${primaryDim} clarity is ${dim.clarity}; ` +
      `this technique primarily clarifies the ${primaryDim} dimension.`
    );
  };
}

// ============================================================
// BUILDER
// ============================================================

export interface TechniqueBuilderInput {
  techniqueId: string;
  name: string;
  baBookRef: string;
  primaryBACCMDimension: BACCMDimensionKey;
  secondaryBACCMDimensions: readonly BACCMDimensionKey[];
  applicableWhen: TechniqueApplicability;
  outputs: readonly string[];
  timeInvestment: BABOKTechnique['timeInvestment'];
  stakeholderCollaborationRequired: boolean;
  preferredFacilitationMode: BABOKTechnique['preferredFacilitationMode'];
  /** Optional: override generateJustification. */
  customJustification?: (frame: BACCMFrame) => string;
  /** Optional: override applicabilityScore. */
  customScore?: (frame: BACCMFrame) => number;
  tags?: readonly string[];
}

export function buildTechnique(input: TechniqueBuilderInput): BABOKTechnique {
  const score =
    input.customScore ??
    scoreByConditionMatch(
      input.primaryBACCMDimension,
      input.applicableWhen.baccmConditions
    );
  const justification =
    input.customJustification ??
    defaultJustification(input.name, input.primaryBACCMDimension);

  const base = {
    techniqueId: input.techniqueId,
    name: input.name,
    baBookRef: input.baBookRef,
    primaryBACCMDimension: input.primaryBACCMDimension,
    secondaryBACCMDimensions: input.secondaryBACCMDimensions,
    applicableWhen: input.applicableWhen,
    outputs: input.outputs,
    timeInvestment: input.timeInvestment,
    stakeholderCollaborationRequired: input.stakeholderCollaborationRequired,
    preferredFacilitationMode: input.preferredFacilitationMode,
    generateJustification: justification,
    applicabilityScore: score,
  };
  return input.tags ? { ...base, tags: input.tags } : base;
}
