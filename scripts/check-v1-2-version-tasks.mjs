import { readFileSync } from 'node:fs';

const tasks = readFileSync('docs/releases/1.2.0-version-tasks.md', 'utf8');
const manualValidation = readFileSync('docs/releases/1.2.0-rc.1-manual-validation.md', 'utf8');
const validationEvidence = readFileSync('docs/releases/1.2.0-rc.1-validation-evidence.md', 'utf8');
const stablePlan = readFileSync('docs/releases/1.2.0-stable-promotion-plan.md', 'utf8');
const stableChecklist = readFileSync('docs/releases/1.2.0-stable-checklist.md', 'utf8');
const stableGuard = readFileSync('scripts/check-v1-2-stable-promotion-guard.mjs', 'utf8');
const manualStatus = readFileSync('scripts/report-v1-2-manual-validation.mjs', 'utf8');
const manualStatusWorkflow = readFileSync('.github/workflows/release-v1-2-manual-validation-status.yml', 'utf8');

const checks = [
  ['current rc version', '1.2.0-rc.1', tasks],
  ['release strategy next path', 'npm next', tasks],
  ['manual validation section', 'Manual validation tasks', tasks],
  ['stable promotion section', 'Stable promotion tasks', tasks],
  ['stable rebuild rule', 'Do not convert the RC artifact into stable', tasks],
  ['manual local gates', 'npm run release:gates:v1.2', manualValidation],
  ['manual animate route', '/animate', manualValidation],
  ['manual route outlet route', '/route-outlet', manualValidation],
  ['manual npm next release', 'RELEASE_NEXT', manualValidation],
  ['manual registry verification', 'Ariana 1.2 Verify NPM Release', manualValidation],
  ['validation evidence local gates', 'Local release gates', validationEvidence],
  ['validation evidence candidate workflow', 'Candidate workflow', validationEvidence],
  ['validation evidence ui animate', 'UI evidence: /animate', validationEvidence],
  ['validation evidence ui route outlet', 'UI evidence: /route-outlet', validationEvidence],
  ['validation evidence stable decision', 'Stable promotion decision', validationEvidence],
  ['stable entry criteria', 'Entry criteria', stablePlan],
  ['stable version change', '1.2.0-rc.1` to `1.2.0', stablePlan],
  ['stable latest tag', 'npm `latest`', stablePlan],
  ['stable rebuild rule', 'must be rebuilt and re-verified', stablePlan],
  ['stable rollback rule', 'Rollback rule', stablePlan],
  ['stable checklist entry confirmation', 'Entry confirmation', stableChecklist],
  ['stable checklist local validation', 'Stable local validation', stableChecklist],
  ['stable checklist publish gates', 'Stable publish gates', stableChecklist],
  ['stable checklist stop rule', 'Stop rule', stableChecklist],
  ['stable guard version check', 'expectedStableVersion', stableGuard],
  ['stable guard strict manual validation', 'MANUAL_VALIDATION_STRICT', stableGuard],
  ['stable guard success message', 'stable promotion guard passed', stableGuard],
  ['manual status reporter summary', 'Manual Validation Status', manualStatus],
  ['manual status reporter blocking items', 'Blocking items', manualStatus],
  ['manual status reporter pending sections', 'pendingResultSections', manualStatus],
  ['manual status reporter strict mode', 'MANUAL_VALIDATION_STRICT', manualStatus],
  ['manual status reporter output', 'manual-validation-status.md', manualStatus],
  ['manual status workflow dispatch', 'workflow_dispatch', manualStatusWorkflow],
  ['manual status workflow command', 'node scripts/report-v1-2-manual-validation.mjs', manualStatusWorkflow]
];

for (const [label, fragment, source] of checks) {
  if (!source.includes(fragment)) throw new Error(`Ariana 1.2 version task check failed: ${label}`);
}

console.log('Ariana 1.2 version task check passed.');
