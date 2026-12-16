'use client';

import { useEffect, useId, useMemo, useState } from 'react';
import { TimeBars } from '@/components/tools/TimeBars';
import type { History, Kind, Past, Row } from '@/lib/ircc-times';

/**
 * Pick a country, see IRCC's four times and how one of them has changed.
 *
 * Pakistan is in the page from the start. Other countries' histories load from one
 * static file the first time someone picks another country, so phones that never use
 * the list never download it. The choice goes in the address (#AE), so a shared link
 * opens on the same country.
 */
const KINDS: { key: Kind; label: string; unit: string; at: 2 | 3 | 4 | 5 }[] = [
  { key: 'v', label: 'Visitor visa', unit: 'day', at: 2 },
  { key: 's', label: 'Super visa', unit: 'day', at: 3 },
  { key: 't', label: 'Study permit', unit: 'week', at: 4 },
  { key: 'w', label: 'Work permit', unit: 'week', at: 5 },
];
const say = (n: number | null, unit: string) => (n === null ? 'No time shown' : `${n} ${unit}${n === 1 ? '' : 's'}`);
const month = new Intl.DateTimeFormat('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });
const full = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const at = (iso: string) => new Date(`${iso}T00:00:00Z`);

export function ProcessingTimes({
  updated,
  rows,
  dates,
  first,
  firstPast,
  pageUrl,
}: {
  updated: string;
  rows: Row[];
  dates: string[];
  first: string;
  firstPast: Past;
  pageUrl: string;
}) {
  const id = useId();
  const [code, setCode] = useState(first);
  const [kind, setKind] = useState<Kind>('v');
  const [past, setPast] = useState<Record<string, Past>>({ [first]: firstPast });
  const [failed, setFailed] = useState(false);

  const byCode = useMemo(() => new Map(rows.map((r) => [r[0], r])), [rows]);
  const row = byCode.get(code) ?? byCode.get(first)!;
  const k = KINDS.find((x) => x.key === kind)!;

  useEffect(() => {
    const fromHash = () => {
      const c = window.location.hash.slice(1).toUpperCase();
      if (byCode.has(c)) setCode(c);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, [byCode]);

  useEffect(() => {
    if (past[code] || failed) return;
    let live = true;
    fetch('/data/ircc-times.json')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((h: History) => live && setPast(h.countries))
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, [code, past, failed]);

  const mine = past[code];
  const bars = mine
    ? [
        ...dates
          .map((d, i) => ({ d, n: mine[kind][i] }))
          .filter((x) => x.d < updated && x.n !== null)
          .map((x) => ({ label: month.format(at(x.d)), value: x.n, text: say(x.n, k.unit) })),
        { label: full.format(at(updated)), value: row[k.at], text: say(row[k.at], k.unit), strong: true },
      ]
    : [];

  const share = `Canada visa processing times from ${row[1]}: visitor visa ${say(row[2], 'day').toLowerCase()}, study permit ${say(row[4], 'week').toLowerCase()}, work permit ${say(row[5], 'week').toLowerCase()} (IRCC, ${full.format(at(updated))}). ${pageUrl}#${code}`;

  return (
    <div>
      <div className="card p-6 sm:p-7">
        <label htmlFor={`${id}-country`} className="font-serif text-2xl text-ink-900">
          Where are you applying from?
        </label>
        <select
          id={`${id}-country`}
          value={code}
          onChange={(e) => {
            setCode(e.target.value);
            window.history.replaceState(null, '', `#${e.target.value}`);
          }}
          className="mt-4 w-full rounded-xl border border-rule bg-paper px-4 py-3 text-base text-ink-900 focus:border-gold-500"
        >
          {rows.map((r) => (
            <option key={r[0]} value={r[0]}>
              {r[1]}
            </option>
          ))}
        </select>

        <dl aria-live="polite" className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {KINDS.map((x) => (
            <div key={x.key} className="rounded-xl border border-rule bg-paper-alt p-4">
              <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-600">{x.label}</dt>
              <dd className={row[x.at] === null ? 'mt-2 text-sm text-ink-600' : 'mt-2 whitespace-nowrap font-serif text-2xl text-ink-900 sm:text-3xl'}>
                {say(row[x.at], x.unit)}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm text-ink-500 text-pretty">
          From IRCC, updated {full.format(at(updated))}. Not a maximum or a guarantee. “No time shown” means IRCC has not
          decided enough recent applications from there to give one.
        </p>
        <a
          href={`https://api.whatsapp.com/send?text=${encodeURIComponent(share)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ghost mt-5"
        >
          Share these times on WhatsApp
        </a>
      </div>

      <div className="card mt-6 p-6 sm:p-7">
        <h3 className="font-serif text-2xl text-ink-900">How it has changed: {row[1]}</h3>
        <div className="mt-4 flex flex-wrap gap-2">
          {KINDS.map((x) => (
            <button
              key={x.key}
              type="button"
              onClick={() => setKind(x.key)}
              aria-pressed={kind === x.key}
              className={`rounded-xl border px-4 py-2.5 text-sm transition-all ${
                kind === x.key
                  ? 'border-gold-500 bg-gold-50 font-semibold text-ink-900 shadow-soft'
                  : 'border-rule bg-paper text-ink-600 hover:border-ink-300 hover:bg-paper-alt'
              }`}
            >
              {x.label}
            </button>
          ))}
        </div>
        <div className="mt-6">
          {bars.length > 1 ? (
            <TimeBars caption={`${k.label} processing time from ${row[1]}, by date`} bars={bars} />
          ) : (
            <p className="text-sm text-ink-600">
              {mine ? 'IRCC gave no earlier time for this application from here.' : failed ? 'The history could not be loaded. Refresh the page to try again.' : 'Loading…'}
            </p>
          )}
        </div>
        <p className="mt-5 text-sm text-ink-500 text-pretty">
          The dates are unevenly spaced because they are the copies of IRCC’s file that survive. Dates with no time are
          left out. IRCC may also have changed how it measures over the years.
        </p>
      </div>
    </div>
  );
}
