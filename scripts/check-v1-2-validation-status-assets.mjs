import { readFileSync } from 'node:fs';

const manualReporter = readFileSync('scripts/report-v1-2-manual-validation.mjs', 'utf8');
const evidenceReporter = readFileSync('scripts/report-v1-2-validation-evidence.mjs', 'utf8');
const manualWorkflow = readFileSync('.github/workflows/release-v1-2-manual-validation-status.yml', 'utf8');
const evidenceWorkflow = readFileSync('.github/workflows/release-v1-2-validation-evidence-status.yml', 'utf8');
const evidenceTemplate = readFileSync('docs/releases/1.2.0-rc.1-validation-evidence.md', 'utf8');

const checks = [
  ['manual reporter summary', 'Manual Validation Status', manualReporter],
  ['manual reporter blocking items', 'Blocking items', manualReporter],
  ['manual reporter console list', 'for (const item of remaining)', manualReporter],
  ['manual reporter output', 'manual-validation-status.md', manualReporter],
  ['manual workflow dispatch', 'workflow_dispatch', manualWorkflow],
  ['manual workflow command', 'node scripts/report-v1-2-manual-validation.mjs', manualWorkflow],
  ['evidence reporter summary', 'Validation Evidence Status', evidenceReporter],
  ['evidence reporter missing fields', 'Missing fields', evidenceReporter],
  ['evidence reporter pending blocks', 'Pending evidence blocks', evidenceReporter],
  ['evidence reporter output', 'validation-evidence-status.md', evidenceReporter],
  ['evidence workflow dispatch', 'workflow_dispatch', evidenceWorkflow],
  ['evidence workflow command', 'node scripts/report-v1-2-validation-evidence.mjs', evidenceWorkflow],
  ['evidence template local gates', 'Local release gates', evidenceTemplate],
  ['evidence template ui animate', 'UI evidence: /animate', evidenceTemplate],
  ['evidence template ui route outlet', 'UI evidence: /route-outlet', evidenceTemplate]
];

for (const [label, fragment, source] of checks) {
  if (!source.includes(fragment)) throw new Error(`Ariana 1.2 validation status asset check failed: ${label}`);
}

console.log('Ariana 1.2 validation status asset check passed.');
