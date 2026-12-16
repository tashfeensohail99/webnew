import Link from 'next/link';
import { TimeBars } from '@/components/tools/TimeBars';
import { currentTimes, history, KINDS, say } from '@/lib/ircc-times';

/**
 * IRCC's live times for one or more countries, for the "applying from" guides.
 * Pages that use it must set `revalidate = 21600`, so the figures refresh with the tool.
 */
const full = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const month = new Intl.DateTimeFormat('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });
const at = (iso: string) => new Date(`${iso}T00:00:00Z`);

export async function timesFor(code: string) {
  const now = await currentTimes();
  const r = now.rows.find((x) => x[0] === code)!;
  return { on: full.format(at(now.updated)), updated: now.updated, name: r[1], v: say(r[2], 'day'), s: say(r[3], 'day'), t: say(r[4], 'week'), w: say(r[5], 'week'), days: r[2] };
}

export async function ApplyFromTimes({ code, short }: { code: string; short: string }) {
  const t = await timesFor(code);
  const past = history.countries[code].v;
  const values = [t.v, t.s, t.t, t.w];
  return (
    <div className="mt-10 max-w-4xl">
      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {KINDS.map((k, i) => (
          <div key={k.key} className="rounded-xl border border-rule bg-paper p-4">
            <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-600">{k.label}</dt>
            <dd className={values[i] === 'No time shown' ? 'mt-2 text-sm text-ink-600' : 'mt-2 whitespace-nowrap font-serif text-2xl text-ink-900 sm:text-3xl'}>{values[i]}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-sm text-ink-500 text-pretty">
        IRCC’s times for applications from {short}, updated {t.on}. Not a maximum or a guarantee, and they leave out the time you need to give biometrics.
      </p>
      <h3 className="mt-10 font-serif text-2xl text-ink-900">Visitor visa time from {short}, since 2018</h3>
      <div className="mt-5">
        <TimeBars
          caption={`Visitor visa processing time from ${short}, by date`}
          bars={[
            ...history.dates
              .map((d, i) => ({ d, x: past[i] }))
              .filter((p) => p.d < t.updated && p.x !== null)
              .map((p) => ({ label: month.format(at(p.d)), value: p.x, text: say(p.x, 'day') })),
            { label: month.format(at(t.updated)), value: t.days, text: t.v, strong: true },
          ]}
        />
      </div>
      <p className="mt-5 text-sm text-ink-500 text-pretty">
        The dates are the copies of IRCC’s file that survive, so they are unevenly spaced. Every country is in our{' '}
        <Link href="/tools/processing-times" className="font-semibold text-accent-500 link-underline">
          processing times tool
        </Link>
        .
      </p>
    </div>
  );
}
