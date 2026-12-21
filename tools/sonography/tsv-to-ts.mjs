#!/usr/bin/env node
/**
 * Turns tools/sonography/sonography-defaults.tsv into the ROWS block of
 * src/lib/hpo-sonography/sonography-defaults.ts.
 *
 *   node tools/sonography/tsv-to-ts.mjs            print the generated block (paste it into the .ts file)
 *   node tools/sonography/tsv-to-ts.mjs --check    verify that the .ts file already contains exactly that block
 *   node tools/sonography/tsv-to-ts.mjs my.tsv     use another TSV file
 *
 * The TSV needs a header row. Column order does not matter; names do. Empty cells and "-" both mean "empty".
 * Lines starting with # and blank lines are ignored. Cutoffs: "P5" = 5th percentile, a bare number = ratio.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const TS_FILE = path.resolve(here, '../../src/lib/hpo-sonography/sonography-defaults.ts');
const BEGIN = '// BEGIN GENERATED ROWS';
const END = '// END GENERATED ROWS';

const ALL_COLUMNS = [
  'entity', 'abbreviation', 'anchor_id', 'anchor_label',
  'low_id', 'low_label', 'low_cutoff', 'low_note',
  'high_id', 'high_label', 'high_cutoff', 'high_note',
];
const REQUIRED = ['entity', 'anchor_id', 'anchor_label'];
/** Order of the cells in the TypeScript row tuple (SonographyDefaultRow). */
const TS_ORDER = [
  'entity', 'anchor_id', 'anchor_label',
  'low_id', 'low_label', 'low_cutoff', 'low_note',
  'high_id', 'high_label', 'high_cutoff', 'high_note',
  'abbreviation',
];
const HPO_ID = /^HP:\d{7}$/;
const PERCENTILE = /^P(\d+(?:\.\d+)?)$/i;

// ---------------------------------------------------------------------------------------------

function clean(cell) {
  let s = cell.trim();
  // Spreadsheets may quote cells that contain quotes: "..." with "" for a literal quote.
  if (s.length >= 2 && s.startsWith('"') && s.endsWith('"')) s = s.slice(1, -1).replace(/""/g, '"');
  return s === '-' ? '' : s;
}

function parseCutoff(cell) {
  const m = PERCENTILE.exec(cell);
  if (m) {
    const p = Number(m[1]);
    return p > 0 && p < 100 ? { kind: 'percentile', value: p } : null;
  }
  const v = Number(cell);
  return Number.isFinite(v) && v > 0 && cell !== '' ? { kind: 'ratio', value: v } : null;
}

function readTsv(file) {
  const errors = [];
  const rows = [];
  let header = null;

  readFileSync(file, 'utf8').split(/\r?\n/).forEach((raw, i) => {
    const line = i + 1;
    if (!raw.trim() || raw.startsWith('#')) return;
    const cells = raw.split('\t').map(clean);

    if (!header) {
      header = cells.map((c) => c.toLowerCase());
      for (const c of header) if (!ALL_COLUMNS.includes(c)) errors.push(`line ${line}: unknown column "${c}"`);
      for (const c of REQUIRED) if (!header.includes(c)) errors.push(`line ${line}: missing required column "${c}"`);
      const dup = header.find((c, k) => header.indexOf(c) !== k);
      if (dup) errors.push(`line ${line}: duplicate column "${dup}"`);
      return;
    }
    if (cells.length > header.length) {
      errors.push(`line ${line}: ${cells.length} cells but the header has ${header.length}`);
      return;
    }
    const r = Object.fromEntries(ALL_COLUMNS.map((c) => [c, '']));
    header.forEach((c, k) => { if (c in r) r[c] = cells[k] ?? ''; });
    rows.push({ line, r });
  });
  if (!header) errors.push('no header row found');
  return { rows, errors };
}

function validate(rows) {
  const errors = [];
  const anchors = new Map();
  const abbreviations = new Map();

  for (const { line, r } of rows) {
    const where = `line ${line} (${r.entity || '?'})`;
    if (!r.entity) errors.push(`${where}: empty entity`);
    if (!HPO_ID.test(r.anchor_id)) errors.push(`${where}: bad anchor_id "${r.anchor_id}"`);
    if (!r.anchor_label) errors.push(`${where}: empty anchor_label`);
    if (anchors.has(r.anchor_id)) errors.push(`${where}: anchor ${r.anchor_id} already used on line ${anchors.get(r.anchor_id)}`);
    anchors.set(r.anchor_id, line);

    if (r.abbreviation) {
      if (abbreviations.has(r.abbreviation)) {
        errors.push(`${where}: abbreviation "${r.abbreviation}" already used on line ${abbreviations.get(r.abbreviation)}`);
      }
      abbreviations.set(r.abbreviation, line);
    }

    const sides = {};
    for (const side of ['low', 'high']) {
      const [id, label, cutoff] = [r[`${side}_id`], r[`${side}_label`], r[`${side}_cutoff`]];
      if (!id && !label && !cutoff) {
        if (r[`${side}_note`]) errors.push(`${where}: ${side}_note given without a ${side} term`);
        continue;
      }
      if (!HPO_ID.test(id)) errors.push(`${where}: bad ${side}_id "${id}"`);
      if (!label) errors.push(`${where}: empty ${side}_label`);
      const parsed = parseCutoff(cutoff);
      if (!parsed) errors.push(`${where}: ${side}_cutoff must be P<1-99> (percentile) or a positive ratio, got "${cutoff}"`);
      sides[side] = { id, parsed };
    }
    if (!sides.low && !sides.high) errors.push(`${where}: needs a low or a high term`);
    if (sides.low && sides.high) {
      if (sides.low.id === sides.high.id) errors.push(`${where}: low and high term are identical`);
      const [a, b] = [sides.low.parsed, sides.high.parsed];
      if (a && b && a.kind === b.kind && a.value >= b.value) errors.push(`${where}: low cutoff must be below the high cutoff`);
    }
  }
  return errors;
}

function generate(rows, tsvLabel) {
  const body = rows.map(({ r }) => {
    const cells = TS_ORDER.map((c) => JSON.stringify(r[c] === '' ? '-' : r[c]));
    return `  [${cells.join(', ')}],`;
  });
  return [
    `${BEGIN} (from ${tsvLabel}; do not edit by hand, edit the TSV and regenerate)`,
    '// prettier-ignore',
    'const ROWS: readonly SonographyDefaultRow[] = [',
    ...body,
    '];',
    END,
  ].join('\n');
}

// ---------------------------------------------------------------------------------------------

const args = process.argv.slice(2);
const check = args.includes('--check');
const tsvArg = args.find((a) => !a.startsWith('--'));
const tsvFile = path.resolve(tsvArg ?? path.join(here, 'sonography-defaults.tsv'));

const { rows, errors: readErrors } = readTsv(tsvFile);
const errors = [...readErrors, ...(readErrors.length ? [] : validate(rows))];
if (errors.length) {
  console.error(`${path.basename(tsvFile)}: ${errors.length} problem(s)`);
  for (const e of errors) console.error('  ' + e);
  process.exit(1);
}

const block = generate(rows, path.relative(process.cwd(), tsvFile) || path.basename(tsvFile));

if (!check) {
  console.log(block);
  console.error(`\n// ${rows.length} rows`);
  process.exit(0);
}

const ts = readFileSync(TS_FILE, 'utf8').replace(/\r\n/g, '\n');
const a = ts.indexOf(BEGIN);
const b = ts.indexOf(END);
if (a === -1 || b === -1 || b < a) {
  console.error(`${path.relative(process.cwd(), TS_FILE)}: markers "${BEGIN}" / "${END}" not found`);
  process.exit(1);
}
const current = ts.slice(a, b + END.length);
// Compare ignoring the "(from <path> ...)" part of the first line, which depends on where you run it.
const strip = (s) => s.replace(/^(\/\/ BEGIN GENERATED ROWS).*$/m, '$1');
if (strip(current) === strip(block)) {
  console.log(`OK: ${path.relative(process.cwd(), TS_FILE)} matches ${path.basename(tsvFile)} (${rows.length} rows)`);
} else {
  console.error(`OUT OF DATE: ${path.relative(process.cwd(), TS_FILE)} does not match ${path.basename(tsvFile)}.`);
  console.error('Regenerate with: node tools/sonography/tsv-to-ts.mjs   and paste the block between the markers.');
  process.exit(1);
}