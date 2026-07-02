import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const rootPackage = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const version = process.env.RELEASE_VERSION ?? rootPackage.version;
const outDir = join(root, 'release-manifests');
const dashboardPath = join(outDir, `ariana-${version}-validation-dashboard.md`);

const manualValidation = readFileSync(join(root, 'docs/releases/1.2.0-rc.1-manual-validation.md'), 'utf8');
const validationEvidence = readFileSync(join(root, 'docs/releases/1.2.0-rc.1-validation-evidence.md'), 'utf8');

mkdirSync(outDir, { recursive: true });

const manual = analyzeManualValidation(manualValidation);
const evidence = analyzeValidationEvidence(validationEvidence);
const overallStatus = manual.status === 'READY' && evidence.status === 'READY' ? 'READY' : 'PENDING';

const dashboard = `# Ariana ${version} Validation Dashboard

## Summary

| Area | Status | Open items |
| --- | --- | ---: |
| Manual validation | ${manual.status} | ${manual.items.length} |
| Validation evidence | ${evidence.status} | ${evidence.items.length} |
| Overall | ${overallStatus} | ${manual.items.length + evidence.items.length} |

## Manual validation open items

| Type | Section | Item |
| --- | --- | --- |
${manual.items.length === 0 ? '| None | None | Complete |' : manual.items.map(toRow).join('\n')}

## Validation evidence open items

| Type | Section | Item |
| --- | --- | --- |
${evidence.items.length === 0 ? '| None | None | Complete |' : evidence.items.map(toRow).join('\n')}
`;

writeFileSync(dashboardPath, dashboard);
console.log(`Ariana ${version} validation dashboard written to ${dashboardPath}`);
console.log(`Validation dashboard status: ${overallStatus}`);
console.log(`Manual validation open items: ${manual.items.length}`);
console.log(`Validation evidence open items: ${evidence.items.length}`);

function analyzeManualValidation(markdown) {
  const sections = parseSections(markdown);
  const checkboxItems = [...markdown.matchAll(/- \[( |x|X)\] (.+)/g)]
    .map(match => ({
      done: match[1].toLowerCase() === 'x',
      text: match[2].trim(),
      section: findSectionForOffset(sections, match.index ?? 0)
    }))
    .filter(item => !item.done)
    .map(item => ({ type: 'Checkbox', section: item.section, text: item.text }));

  const resultItems = sections
    .filter(section => /```txt\npending\n```/.test(section.body))
    .map(section => ({ type: 'Result block', section: section.title, text: 'Replace pending with the actual result.' }));

  const items = [...checkboxItems, ...resultItems];
  return { status: items.length === 0 ? 'READY' : 'PENDING', items };
}

function analyzeValidationEvidence(markdown) {
  const sections = parseSections(markdown);
  const items = [];
  for (const section of sections) {
    const txtBlocks = [...section.body.matchAll(/```txt\n([\s\S]*?)\n```/g)].map(match => match[1]);
    for (const block of txtBlocks) {
      if (block.trim() === 'pending') items.push({ type: 'Pending block', section: section.title, text: 'Replace pending with evidence.' });
      for (const line of block.split('\n')) {
        const match = /^([a-zA-Z_ ]+):\s*$/.exec(line.trim());
        if (match) items.push({ type: 'Missing field', section: section.title, text: `Fill ${match[1].trim()}.` });
      }
    }
  }
  return { status: items.length === 0 ? 'READY' : 'PENDING', items };
}

function parseSections(markdown) {
  const headingMatches = [...markdown.matchAll(/^## (.+)$/gm)];
  return headingMatches.map((match, index) => {
    const start = match.index ?? 0;
    const next = headingMatches[index + 1];
    const end = next?.index ?? markdown.length;
    return { title: match[1].trim(), start, end, body: markdown.slice(start, end) };
  });
}

function findSectionForOffset(sections, offset) {
  return sections.find(section => offset >= section.start && offset < section.end)?.title ?? 'Document';
}

function toRow(item) {
  return `| ${item.type} | ${item.section} | ${item.text} |`;
}
