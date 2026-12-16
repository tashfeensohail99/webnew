import HISTORY from '@/public/data/ircc-times.json';

/**
 * IRCC processing times for temporary applications, by country.
 *
 * Current times come from the file behind IRCC's own processing times tool, re-read
 * every six hours (IRCC updates it weekly). Past times are in
 * public/data/ircc-times.json, built by scripts/ircc-times.mjs from archived copies
 * of the same file. Nothing here is typed by hand.
 *
 * PTIMES_URL overrides the source for local builds on networks where canada.ca is
 * unreachable; production reads IRCC directly.
 */
const FEED = process.env.PTIMES_URL || 'https://www.canada.ca/content/dam/ircc/documents/json/data-ptime-en.json';

export const IRCC_TIMES_PAGE =
  'https://www.canada.ca/en/immigration-refugees-citizenship/services/application/check-processing-times.html';

/** v visitor visa and s super visa in days; t study permit and w work permit in weeks. */
export type Kind = 'v' | 's' | 't' | 'w';
export const KINDS: { key: Kind; label: string; unit: 'day' | 'week'; field: string }[] = [
  { key: 'v', label: 'Visitor visa', unit: 'day', field: 'visitor-outside-canada' },
  { key: 's', label: 'Super visa', unit: 'day', field: 'supervisa' },
  { key: 't', label: 'Study permit', unit: 'week', field: 'study' },
  { key: 'w', label: 'Work permit', unit: 'week', field: 'work' },
];

export type Past = { name: string } & Record<Kind, (number | null)[]>;
export type History = { dates: string[]; countries: Record<string, Past> };
export const history = HISTORY as unknown as History;

/** [country code, name, visitor, super visa, study, work] */
export type Row = [string, string, number | null, number | null, number | null, number | null];
export type Times = { updated: string; rows: Row[] };

export const say = (n: number | null, unit: 'day' | 'week') => (n === null ? 'No time shown' : `${n} ${unit}${n === 1 ? '' : 's'}`);

function fromHistory(): Times {
  const last = history.dates.length - 1;
  return {
    updated: history.dates[last],
    rows: Object.entries(history.countries).map(([c, p]) => [c, p.name, p.v[last], p.s[last], p.t[last], p.w[last]]),
  };
}

/** A number in the expected unit, null when IRCC gives no time. Any other unit is an error, never a wrong figure. */
function read(v: unknown, unit: string): number | null {
  const m = String(v ?? '').trim().match(/^(\d+)\s+(\w+?)s?$/);
  if (!m) return null;
  if (m[2].toLowerCase() !== unit) throw new Error(`IRCC processing times: unexpected unit "${v}"`);
  return Number(m[1]);
}

function parse(json: unknown): Times {
  const d = json as Record<string, Record<string, unknown>>;
  const stamp = new Date(`${String(d?.['visitor-outside-canada']?.lastupdated ?? '')} UTC`);
  if (Number.isNaN(stamp.getTime())) throw new Error('IRCC processing times: no update date');
  const rows = Object.entries(history.countries).map(
    ([c, p]) => [c, p.name, ...KINDS.map((k) => read(d[k.field]?.[c], k.unit))] as Row,
  );
  if (rows.filter((r) => r[2] !== null).length < 100) throw new Error('IRCC processing times: too few countries');
  return { updated: stamp.toISOString().slice(0, 10), rows };
}

/**
 * Today's times. At build time a failed read falls back to the newest stored copy, so
 * the page always has figures and says which date they are from. On revalidation it
 * throws, which keeps the last good page live (the rule in lib/ee-draws.ts).
 */
export async function currentTimes(): Promise<Times> {
  try {
    const res = await fetch(FEED, { next: { revalidate: 21600 }, signal: AbortSignal.timeout(20_000) });
    if (!res.ok) throw new Error(`IRCC processing times: HTTP ${res.status}`);
    return parse(await res.json());
  } catch (err) {
    if (process.env.NEXT_PHASE === 'phase-production-build') return fromHistory();
    throw err;
  }
}
