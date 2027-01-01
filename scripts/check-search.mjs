// Runs everyday queries through the site search and the bundled offline script.
// Every match must reach the top three, unrelated queries must stay empty, and both engines must agree.
// Run node scripts/export-prompts.mjs first when the catalog or its aliases changed.
import { execFile } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { availableParallelism } from 'node:os';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { fieldNotes } from '../docs/field-notes.js';
import { motionEntries } from '../docs/motion-catalog.js';
import { createSearch } from '../docs/search.js';
import { visualEntries } from '../docs/visual-catalog.js';

const run = promisify(execFile);
const script = fileURLToPath(new URL('../skills/interface-fieldbook/scripts/find-prompts.py', import.meta.url));
const { matches, unrelated } = JSON.parse(await readFile(new URL('./search-cases.json', import.meta.url), 'utf8'));
const search = createSearch([...visualEntries, ...motionEntries, ...fieldNotes]);
const cases = [...Object.entries(matches), ...unrelated.map(query => [query, []])];
const failures = [];
const queue = cases.values();

async function check() {
  for (const [query, expected] of queue) {
    const site = search(query).slice(0, 10).map(entry => entry.id);
    const { stdout } = await run('python3', [script, query, '--limit', '10']);
    const skill = JSON.parse(stdout).map(entry => entry.id);

    const passed = expected.length ? site.slice(0, 3).some(id => expected.includes(id)) : !site.length;
    if (!passed) failures.push(`${query}: expected ${expected.join(' or ') || 'no result'}, found ${site.slice(0, 3).join(', ') || 'nothing'}`);
    if (String(site) !== String(skill)) failures.push(`${query}: site returned ${site}; skill returned ${skill}`);
  }
}

await Promise.all(Array.from({ length: availableParallelism() }, check));
if (failures.length) {
  console.error(failures.join('\n'));
  process.exitCode = 1;
}
console.log(`Checked ${cases.length} queries in both engines, ${failures.length} problems.`);
