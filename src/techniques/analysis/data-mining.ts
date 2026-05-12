/**
 * @file Data Mining — @babok BABOK v3 §10.14 (Data Mining)
 *
 * NOTE: This technique was MISSING in the legacy registry. Created from scratch
 * per the Phase 0 gap analysis.
 */
import { buildTechnique } from '../_helpers.js';

export const DataMining = buildTechnique({
  techniqueId: 'data-mining',
  name: 'Data Mining',
  baBookRef: '§10.14',
  primaryBACCMDimension: 'need',
  secondaryBACCMDimensions: ['value', 'context'],
  applicableWhen: {
    baccmConditions: ['need.rootNeed = null', 'value.measurableKPIs.length > 0'],
    uncertaintyRange: [2, 4],
    problemTypes: ['pattern-discovery', 'data-driven-insight', 'segmentation'],
    analyticalObjectives: ['extract-patterns', 'evidence-from-data', 'hypothesis-generation'],
    notApplicableWhen: ['No historical data available'],
  },
  outputs: ['analysis-report', 'pattern-set', 'segmentation-output'],
  timeInvestment: 'High',
  stakeholderCollaborationRequired: false,
  preferredFacilitationMode: 'Calculation',
  tags: ['analytics', 'ml', 'data-science'],
});
