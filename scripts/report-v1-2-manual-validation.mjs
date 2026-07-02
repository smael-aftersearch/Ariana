import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const rootPackage = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const version = process.env.RELEASE_VERSION ?? rootPackage.version;
const strict = process.env.MANUAL_VALIDATION_STRICT === 'true';
const validationPath = join(root, 'docs/releases/1.2.0-rc.1-manual-validation.md');
const outDir = join(root, 'release-manifests');
const reportPath = join(outDir, `ariana-${version}-manual-validation-status.md`);
const validation = readFileSync(validationPath, 'utf8');

mkdirSync(outDir, { recursive: true });

const checkboxMatches = [...validation.matchAll(/- \[( |x|X)\] (.+)/g)].map(match => ({
  done: match[1].toLowerCase() === 'x',
  text: match[2].trim()
}));
const pendingBlocks = [...validation.matchAll(/```txt\npending\n```/g)].length;
const completed = checkboxMatches.filter(item => item.done).length;
const remaining = checkboxMatches.filter(item => !item.done);
const status = remaining.length === 0 && pendingBlocks === 0 ? 'READY' : 'PENDING';

const rows = checkboxMatches.map(item => `| ${item.done ? 'PASS' : 'PENDING'} | ${item.text} |`);

const report = `# Ariana ${version} Manual Validation Status

Source: \`docs/releases/1.2.0-rc.1-manual-validation.md\`

## Summary

| Field | Value |
| --- | ---: |
| Status | ${status} |
| Completed checkboxes | ${completed} |
| Remaining checkboxes | ${remaining.length} |
| Pending result blocks | ${pendingBlocks} |

## Checklist

| Status | Item |
| --- | --- |
${rows.join('\n')}

## Next action

${status === 'READY' ? 'Manual validation is complete. Stable promotion guard can be considered after changing the version to 1.2.0.' : 'Manual validation is not complete. Fill the pending result blocks and complete the remaining checklist items before stable promotion.'}
`;

writeFileSync(reportPath, report);
console.log(`Ariana ${version} manual validation status written to ${reportPath}`);
console.log(`Manual validation status: ${status}`);

if (strict && status !== 'READY') {
  throw new Error('Manual validation strict mode failed: validation is not complete.');
}
