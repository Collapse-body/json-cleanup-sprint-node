// Writes the judged program text to entry.txt in the output dir.
// The inner program dedupes by id (first wins) and sorts numerically.
// See README.md for the full description and verification notes.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entrySource = [
  'async function main() {',
  '  // Stream stdin chunks into buffers before parsing to handle large inputs safely',
  '  const chunks = [];',
  '  for await (const chunk of process.stdin) {',
  "    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);",
  '  }',
  '',
  "  const input = Buffer.concat(chunks).toString('utf8').trim();",
  '  const records = input ? JSON.parse(input) : [];',
  '',
  '  // Single-pass Map deduplication: O(n), preserving the first record per id',
  '  const firstById = new Map();',
  '  for (const record of records) {',
  '    if (!firstById.has(record.id)) {',
  '      firstById.set(record.id, record);',
  '    }',
  '  }',
  '',
  '  // Numeric ascending sort by id (handles negative and multi-digit safe integers)',
  '  const result = Array.from(firstById.values()).sort((a, b) => a.id - b.id);',
  '',
  "  process.stdout.write(JSON.stringify(result) + '\\n');",
  '}',
  '',
  'main();',
  '',
].join('\n');

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entrySource, 'utf8');
