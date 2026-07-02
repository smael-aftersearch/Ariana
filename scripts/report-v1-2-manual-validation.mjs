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

const sections = parseSections(validation);
const checkboxMatches = [...validation.matchAll(/- \[( |x|X)\] (.+)/g)].map(match => ({
  done: match[1].toLowerCase() === 'x',
  text: match[2].trim(),
  section: findSectionForOffset(sections, match.index ?? 0)
}));
const pendingResultSections = sections
  .filter(section => /```txt\npending\n```/.test(section.body))
  .map(section => section.title);
const completed = checkboxMatches.filter(item => item.done).length;
const remaining = checkboxMatches.filter(item => !item.done);
const status = remaining.length === 0 && pendingResultSections.length === 0 ? 'READY' : 'PENDING';

const rows = checkboxMatches.map(item => `| ${item.done ? 'PASS' : 'PENDING'} | ${item.section} | ${item.text} |`);
const pendingRows = remaining.map(item => `| Checkbox | ${item.section} | ${item.text} |`);
const pendingResultRows = pendingResultSections.map(section => `| Result block | ${section} | Replace \`pending\` with the actual result. |`);
const blockerRows = [...pendingRows, ...pendingResultRows];

const report = `# Ariana ${version} Manual Validation Status

Source: \`docs/releases/1.2.0-rc.1-manual-validation.md\`

## Summary

| Field | Value |
| --- | ---: |
| Status | ${status} |
| Completed checkboxes | ${completed} |
| Remaining checkboxes | ${remaining.length} |
| Pending result blocks | ${pendingResultSections.length} |

## Blocking items

| Type | Section | Action |
| --- | --- | --- |
${blockerRows.length === 0 ? '| None | None | No blocking item remains. |' : blockerRows.join('\n')}

## Checklist

| Status | Section | Item |
| --- | --- | --- |
${rows.join('\n')}

## Next action

${status === 'READY' ? 'Manual validation is complete. Stable promotion guard can be considered after changing the version to 1.2.0.' : 'Manual validation is not complete. Fill the pending result blocks and complete the remaining checklist items before stable promotion.'}
`;

writeFileSync(reportPath, report);
console.log(`Ariana ${version} manual validation status written to ${reportPath}`);
console.log(`Manual validation status: ${status}`);
console.log(`Remaining checkboxes: ${remaining.length}`);
for (const item of remaining) console.log(`- [${item.section}] ${item.text}`);
console.log(`Pending result blocks: ${pendingResultSections.length}`);
for (const section of pendingResultSections) console.log(`- [${section}] result block is still pending`);

if (strict && status !== 'READY') {
  throw new Error('Manual validation strict mode failed: validation is not complete.');
}

function parseSections(markdown) {
  const headingMatches = [...markdown.matchAll(/^## (.+)$/gm)];
  return headingMatches.map((match, index) => {
    const start = match.index ?? 0;
    const next = headingMatches[index + 1];
    const end = next?.index ?? markdown.length;
    return {
      title: match[1].trim(),
      start,
      end,
      body: markdown.slice(start, end)
    };
  });
}

function findSectionForOffset(sections, offset) {
  return sections.find(section => offset >= section.start && offset < section.end)?.title ?? 'Document';
}
