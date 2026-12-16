'use client';

import { useEffect, useId, useState } from 'react';
import { TimeBars } from '@/components/tools/TimeBars';

/** [name, per year: [decided, approved, visitor visas approved]] */
export type ApprovalRow = [string, [number | null, number | null, number | null][]];

const fmt = (x: number | null) => (x === null ? 'Under 5' : x.toLocaleString('en-CA'));
const pct = (a: number | null, p: number | null) => (a === null || p === null || p < 100 ? null : Math.round((100 * a) / p));
const slug = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ’']/g, '').replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');

/** Pick a nationality, see the share approved each year. The choice goes in the address, so a shared link opens on it. */
export function ApprovalRates({ rows, years, first, all }: { rows: ApprovalRow[]; years: string[]; first: string; all: string }) {
  const id = useId();
  const [name, setName] = useState(first);
  useEffect(() => {
    const read = () => {
      const hit = rows.find((r) => slug(r[0]) === window.location.hash.slice(1).toLowerCase());
      if (hit) setName(hit[0]);
    };
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, [rows]);

  const mine = rows.find((r) => r[0] === name)!;
  const world = rows.find((r) => r[0] === all)!;
  const last = years.length - 1;
  const now = pct(mine[1][last][1], mine[1][last][0]);

  return (
    <div className="card p-6 sm:p-7">
      <label htmlFor={`${id}-n`} className="font-serif text-2xl text-ink-900">
        What passport do you hold?
      </label>
      <select
        id={`${id}-n`}
        value={name}
        onChange={(e) => {
          setName(e.target.value);
          window.history.replaceState(null, '', `#${slug(e.target.value)}`);
        }}
        className="mt-4 w-full rounded-xl border border-rule bg-paper px-4 py-3 text-base text-ink-900 focus:border-gold-500"
      >
        {rows.map((r) => (
          <option key={r[0]} value={r[0]}>
            {r[0]}
          </option>
        ))}
      </select>

      <div aria-live="polite">
        <p className="mt-6 font-serif text-4xl text-ink-900">{now === null ? 'Too few to say' : `${now}% approved`}</p>
        <p className="mt-2 text-ink-600 text-pretty">
          {name}, {years[last]}: {fmt(mine[1][last][1])} approved out of {fmt(mine[1][last][0])} decided. All nationalities:{' '}
          {pct(world[1][last][1], world[1][last][0])}%.
        </p>
        <div className="mt-6">
          <TimeBars
            caption={`Share of applications approved, ${name}, by year`}
            max={100}
            bars={years.map((y, i) => {
              const v = pct(mine[1][i][1], mine[1][i][0]);
              return { label: y, value: v, text: v === null ? 'Too few' : `${v}%`, strong: i === last };
            })}
          />
        </div>
        <p className="mt-6 text-sm text-ink-600">
          Visitor visas approved: {years.map((y, i) => `${y} ${fmt(mine[1][i][2])}`).join('; ')}.
        </p>
      </div>
    </div>
  );
}
