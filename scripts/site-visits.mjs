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
 * history); <folder>/daily.csv and <folder>/posts.csv (one line for each post code, from
 * links ending ?p=<code>) are rebuilt from it each time. If a run reads the full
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
const HEAD = 'timestamp,event,path,source,zone,post';
const [head, ...old] = existsSync(raw) ? readFileSync(raw, 'utf8').split(/\r?\n/) : [''];
// Rows filed before post codes existed have five columns; give them an empty sixth.
const rows = old.filter(Boolean).map((r) => (r.split(',').length === 5 ? `${r},` : r));
if (head !== HEAD) writeFileSync(raw, [HEAD, ...rows].join('\n') + '\n');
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
  const row = [v.timestamp, v.event, v.path, v.source ?? '', v.zone ?? '', v.post ?? ''].map((x) => String(x).replace(/[,\r\n]/g, ' ')).join(',');
  if (seen.has(row)) continue;
  seen.add(row);
  rows.push(row);
  appendFileSync(raw, `${row}\n`);
  added++;
}

// Days are Pakistan days (UTC+5, no daylight saving).
const days = new Map();
const posts = new Map();
for (const r of rows) {
  const [ts, event, , source, , post] = r.split(',');
  const day = new Date(Date.parse(ts) + 5 * 3600_000).toISOString().slice(0, 10);
  const d = days.get(day) ?? { visit: 0, view: 0, whatsapp: 0, phone: 0, form: 0, from: {} };
  d[event] = (d[event] ?? 0) + 1;
  if (event === 'visit') d.from[source] = (d.from[source] ?? 0) + 1;
  days.set(day, d);
  if (post) {
    const p = posts.get(post) ?? { visit: 0, whatsapp: 0, phone: 0, form: 0, first: day, last: day };
    p[event]++;
    if (day < p.first) p.first = day;
    if (day > p.last) p.last = day;
    posts.set(post, p);
  }
}
const out = [...days].sort(([a], [b]) => (a < b ? -1 : 1)).map(([day, d]) => {
  const top = Object.entries(d.from).sort((x, y) => y[1] - x[1]).slice(0, 6).map(([s, n]) => `${s} ${n}`).join('; ');
  return [day, d.visit, d.visit + d.view, d.whatsapp, d.phone, d.form, top].join(',');
});
writeFileSync(join(dir, 'daily.csv'), ['day,visits,page_views,whatsapp_taps,phone_taps,forms,top_sources', ...out].join('\n') + '\n');

const perPost = [...posts].sort(([, a], [, b]) => b.visit - a.visit).map(([c, p]) => [c, p.visit, p.whatsapp, p.phone, p.form, p.first, p.last].join(','));
writeFileSync(join(dir, 'posts.csv'), ['post,visits,whatsapp_taps,phone_taps,forms,first_day,last_day', ...perPost].join('\n') + '\n');

console.log(`added ${added} new lines; ${rows.length} in total`);
if (read >= 4900) console.log('WARNING: the log read is full. Some visits may be missing; run this more often.');
for (const l of out.slice(-7)) console.log(l);
if (perPost.length) console.log(`posts (post,visits,whatsapp,phone,forms,first,last):\n${perPost.join('\n')}`);
