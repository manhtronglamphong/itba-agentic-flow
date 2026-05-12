/** @file Metrics and Key Performance Indicators — @babok BABOK v3 §10.19 */
import { buildTechnique } from '../_helpers.js';

export const MetricsAndKPIs = buildTechnique({
  techniqueId: 'metrics-and-kpis',
  name: 'Metrics and Key Performance Indicators',
  baBookRef: '§10.19',
  primaryBACCMDimension: 'value',
  secondaryBACCMDimensions: ['change'],
  applicableWhen: {
    baccmConditions: ['value.measurableKPIs.length = 0'],
    uncertaintyRange: [1, 3],
    problemTypes: ['kpi-design', 'performance-baseline'],
    analyticalObjectives: ['quantify-value', 'enable-evaluation'],
    notApplicableWhen: ['value.measurableKPIs.length > 0'],
  },
  outputs: ['kpi-framework'],
  timeInvestment: 'Medium',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'Workshop',
  tags: ['kpi', 'value', 'measurement'],
});
