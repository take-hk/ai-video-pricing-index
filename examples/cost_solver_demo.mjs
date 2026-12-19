#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { tkCostSolve } from '../src/index.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataPath = path.join(__dirname, '../data/pricing.json');
const { rows, updated } = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

const targetBrand = process.argv[2] || 'seedance';
const row = rows.find(
  (r) =>
    r.brand === targetBrand &&
    r.currency === 'USD' &&
    r.status === 'verified' &&
    (r.tier_main || r.per_second_main != null)
);

if (!row) {
  console.error(`No verified USD row found for brand "${targetBrand}".`);
  process.exit(1);
}

const adapted = row.per_second_entry != null || row.per_second_main != null
  ? { ...row, per_second: { entry: row.per_second_entry, main: row.per_second_main } }
  : row;

const budget = tkCostSolve(adapted, { dur: 15, target: 20, waste: 0.4, billing: 'monthly' });
console.log(`Snapshot: ${updated} | Brand: ${row.brand} ${row.version} | Platform: ${row.platform_id} | Res: ${row.resolution}`);
console.log(JSON.stringify(budget, null, 2));
