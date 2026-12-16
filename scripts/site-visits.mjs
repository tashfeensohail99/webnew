#!/usr/bin/env node
/**
 * Files the lines app/api/visit writes to the server log, and adds them up by day.
 *
 *   railway logs --json --lines 5000 --filter @geo:site-visit \
 *     --project <id> --service <id> --environment production \
 *     | node scripts/site-visits.mjs <records folder>/visits
 *
 * Railway keeps logs for the current deployment only, so run it nightly and before
 * every push, next to scripts/geo-visits.mjs. Raw lines go to <folder>/raw.csv (the
 * history); <folder>/daily.csv is rebuilt from it each time. If a run reads the full
 * 5,000 lines it says so: the log has outgrown one read and the job must run more often.
 */
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import readline from 'node:readline';

const dir = process.argv[2];
if (!dir) {
  console.error('usage: node scripts/site-visits.mjs <records folder>/visits');
  process.exit(1);
}
mkdirSync(dir, { recursive: true });
const raw = join(dir, 'raw.csv');
if (!existsSync(raw)) writeFileSync(raw, 'timestamp,event,path,source,zone\n');
const rows = readFileSync(raw, 'utf8').split(/\r?\n/).slice(1).filter(Boolean);
const seen = new Set(rows);

let read = 0;
let added = 0;
const rl = readline.createInterface({ input: process.stdin });
for await (const line of rl) {
  let v;
  try {
    v = JSON.parse(line);
    if (v.geo !== 'site-visit') v = { ...JSON.parse(v.message || '{}'), timestamp: v.timestamp };
  } catch {
    continue;
  }
  if (v?.geo !== 'site-visit' || !v.timestamp) continue;
  read++;
  const row = [v.timestamp, v.event, v.path, v.source ?? '', v.zone ?? ''].map((x) => String(x).replace(/[,\r\n]/g, ' ')).join(',');
  if (seen.has(row)) continue;
  seen.add(row);
  rows.push(row);
  appendFileSync(raw, `${row}\n`);
  added++;
}

// Days are Pakistan days (UTC+5, no daylight saving).
const days = new Map();
for (const r of rows) {
  const [ts, event, , source] = r.split(',');
  const day = new Date(Date.parse(ts) + 5 * 3600_000).toISOString().slice(0, 10);
  const d = days.get(day) ?? { visit: 0, view: 0, whatsapp: 0, phone: 0, form: 0, from: {} };
  d[event] = (d[event] ?? 0) + 1;
  if (event === 'visit') d.from[source] = (d.from[source] ?? 0) + 1;
  days.set(day, d);
}
const out = [...days].sort(([a], [b]) => (a < b ? -1 : 1)).map(([day, d]) => {
  const top = Object.entries(d.from).sort((x, y) => y[1] - x[1]).slice(0, 6).map(([s, n]) => `${s} ${n}`).join('; ');
  return [day, d.visit, d.visit + d.view, d.whatsapp, d.phone, d.form, top].join(',');
});
writeFileSync(join(dir, 'daily.csv'), ['day,visits,page_views,whatsapp_taps,phone_taps,forms,top_sources', ...out].join('\n') + '\n');

console.log(`added ${added} new lines; ${rows.length} in total`);
if (read >= 4900) console.log('WARNING: the log read is full. Some visits may be missing; run this more often.');
for (const l of out.slice(-7)) console.log(l);
