import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const rootPackage = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const version = process.env.RELEASE_VERSION ?? rootPackage.version;
const evidencePath = join(root, 'docs/releases/1.2.0-rc.1-validation-evidence.md');
const outDir = join(root, 'release-manifests');
const reportPath = join(outDir, `ariana-${version}-validation-evidence-status.md`);
const evidence = readFileSync(evidencePath, 'utf8');

mkdirSync(outDir, { recursive: true });

const sections = parseSections(evidence);
const missingFields = [];
const pendingSections = [];

for (const section of sections) {
  const txtBlocks = [...section.body.matchAll(/```txt\n([\s\S]*?)\n```/g)].map(match => match[1]);
  for (const block of txtBlocks) {
    if (block.trim() === 'pending') pendingSections.push(section.title);
    for (const line of block.split('\n')) {
      const match = /^([a-zA-Z_ ]+):\s*$/.exec(line.trim());
      if (match) missingFields.push({ section: section.title, field: match[1].trim() });
    }
  }
}

const status = missingFields.length === 0 && pendingSections.length === 0 ? 'READY' : 'PENDING';
const missingRows = missingFields.map(item => `| Missing field | ${item.section} | ${item.field} |`);
const pendingRows = pendingSections.map(section => `| Pending block | ${section} | Replace pending with evidence. |`);
const blockerRows = [...missingRows, ...pendingRows];

const report = `# Ariana ${version} Validation Evidence Status

Source: \`docs/releases/1.2.0-rc.1-validation-evidence.md\`

## Summary

| Field | Value |
| --- | ---: |
| Status | ${status} |
| Missing fields | ${missingFields.length} |
| Pending evidence blocks | ${pendingSections.length} |

## Blocking items

| Type | Section | Action |
| --- | --- | --- |
${blockerRows.length === 0 ? '| None | None | Evidence is complete. |' : blockerRows.join('\n')}
`;

writeFileSync(reportPath, report);
console.log(`Ariana ${version} validation evidence status written to ${reportPath}`);
console.log(`Validation evidence status: ${status}`);
console.log(`Missing fields: ${missingFields.length}`);
for (const item of missingFields) console.log(`- [${item.section}] ${item.field}`);
console.log(`Pending evidence blocks: ${pendingSections.length}`);
for (const section of pendingSections) console.log(`- [${section}] evidence block is still pending`);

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
