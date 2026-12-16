#!/usr/bin/env node
/**
 * Builds public/data/ircc-times.json, the history behind /tools/processing-times.
 *
 *   node scripts/ircc-times.mjs <folder of copies of data-ptime-en.json> <data-country-name-en.json>
 *
 * Each input is an unedited copy of the file behind IRCC's processing times tool
 * (canada.ca/content/dam/ircc/documents/json/data-ptime-en.json). The copies from
 * 2018 to December 2026 came from the Internet Archive on 16 December 2026. To add a
 * new week, save the live file into the same folder and run this again: copies with
 * the same "last updated" date are merged.
 *
 * Only the dates in KEEP are published from the older copies, so a year with twenty
 * archived copies does not drown one with two. From October 2026 on, one per month
 * plus the newest.
 *
 * Output: { dates: ["YYYY-MM-DD"], countries: { PK: { name, v, s, t, w } } }, where each
 * of v (visitor visa, days), s (super visa, days), t (study permit, weeks) and
 * w (work permit, weeks) lists one number per date, or null when IRCC gave no time.
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const [dir, namesFile] = process.argv.slice(2);
if (!dir || !namesFile) {
  console.error('usage: node scripts/ircc-times.mjs <folder> <country names json>');
  process.exit(1);
}
const KEEP = ['2018-09-04', '2021-02-02', '2022-01-18', '2022-06-28', '2022-09-06', '2023-10-24', '2024-05-28', '2025-03-12', '2026-07-07', '2026-08-19', '2026-09-22'];
const FIELDS = { v: 'visitor-outside-canada', s: 'supervisa', t: 'study', w: 'work' };

const read = (f) => JSON.parse(readFileSync(f, 'utf8').replace(/^\uFEFF/, ''));
const iso = (s) => new Date(`${s} UTC`).toISOString().slice(0, 10);
/** Days for visitor visas and super visas, weeks for permits, as IRCC prints them. Any other unit stops the run. */
const num = (v, unit) => {
  const m = String(v ?? '').trim().match(/^(\d+)\s+(day|week|month)s?$/i);
  if (!m) return null;
  if (m[2].toLowerCase() !== unit) throw new Error(`unexpected unit: ${v}`);
  return Number(m[1]);
};

const byDate = new Map();
for (const f of readdirSync(dir).filter((x) => /^\d+\.json$/.test(x)).sort()) {
  const d = read(join(dir, f));
  byDate.set(iso(d['visitor-outside-canada'].lastupdated), d);
}
const all = [...byDate.keys()].sort();
const lastOfMonth = new Map(all.filter((d) => d >= '2026-10-01').map((d) => [d.slice(0, 7), d]));
const dates = all.filter((d) => KEEP.includes(d) || lastOfMonth.get(d.slice(0, 7)) === d);

const ENT = { '&rsquo;': '’', '&amp;': '&', '&nbsp;': ' ', '&ccedil;': 'ç', '&ocirc;': 'ô', '&uuml;': 'ü' };
const clean = (s) => s.replace(/<[^>]+>/g, '').replace(/&\w+;/g, (e) => ENT[e] ?? e).replace(/\s+/g, ' ').trim();
const countries = {};
for (const [code, raw] of Object.entries(read(namesFile)['country-name'])) {
  if (code === 'CA') continue; // The page is about applying from outside Canada.
  const row = { name: clean(raw) };
  for (const [k, field] of Object.entries(FIELDS)) {
    row[k] = dates.map((d) => num(byDate.get(d)[field]?.[code], k === 'v' || k === 's' ? 'day' : 'week'));
  }
  countries[code] = row;
}
writeFileSync('public/data/ircc-times.json', JSON.stringify({ dates, countries }));
const bad = Object.values(countries).filter((c) => /[&;]/.test(c.name)).map((c) => c.name);
console.log(`${dates.length} dates: ${dates.join(' ')}; ${Object.keys(countries).length} countries; odd names: ${bad.join(', ') || 'none'}`);
