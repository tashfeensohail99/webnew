import Link from 'next/link';
import { NumberTable } from '@/components/NumberTable';
import { textLink as a } from '@/components/Out';
import { Section, SectionHeading } from '@/components/ui';
import { CRS_GRID_VERIFIED_ON, CRS_TABLES } from '@/lib/crs-grid';
import type { Draw } from '@/lib/ee-draws';
import type { ReactNode } from 'react';

/**
 * The CRS points grid, printed from the numbers the calculator itself uses, so the
 * tables and the calculator can never disagree. Latest rounds come from IRCC's feed.
 */
const ALONE = 'No spouse coming';
const TOGETHER = 'Spouse coming';

function Block({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <div className="mt-12">
      <h3 className="font-serif text-2xl text-ink-900">{title}</h3>
      {note ? <p className="mt-3 text-ink-600 text-pretty">{note}</p> : null}
      {children}
    </div>
  );
}

const shortDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

export function CrsTables() {
  const t = CRS_TABLES;
  const pair = (rows: readonly { label: string; points: readonly [number, number] }[]) =>
    rows.map((r) => ({ label: r.label, cells: [r.points[0], r.points[1]] }));

  return (
    <Section tone="paper">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="The points grid"
          title="How many CRS points do you get for age, education and language?"
          subtitle={`The same numbers our calculator adds up, checked against IRCC’s tables on ${CRS_GRID_VERIFIED_ON}. You get slightly fewer points in each table if your husband, wife or partner is coming too, because they can earn points of their own.`}
        />

        <Block title="Age">
          <NumberTable caption="CRS points for age" columns={['Age', ALONE, TOGETHER]} rows={pair(t.age)} />
        </Block>

        <Block title="Education" note="A foreign degree counts only with an Educational Credential Assessment.">
          <NumberTable caption="CRS points for education" columns={['Highest level', ALONE, TOGETHER]} rows={pair(t.education)} />
        </Block>

        <Block
          title="First language"
          note="These points are for each of the four skills: listening, reading, writing and speaking. Add the four together."
        >
          <NumberTable
            caption="CRS points per skill for the first official language"
            columns={['Level in that skill', ALONE, TOGETHER]}
            rows={pair(t.language)}
          />
          <p className="mt-4 text-ink-600 text-pretty">
            Our{' '}
            <Link href="/tools/clb-converter" className={a}>
              language converter
            </Link>{' '}
            turns an IELTS, PTE Core, CELPIP, TEF or TCF score into a CLB level.
          </p>
        </Block>

        <Block title="Work experience in Canada" note="High-wage occupations can add up to 70 more, as explained above.">
          <NumberTable caption="CRS points for Canadian work experience" columns={['Length', ALONE, TOGETHER]} rows={pair(t.canadianWork)} />
        </Block>

        <Block title="Extra points">
          <NumberTable
            caption="Additional CRS points"
            columns={['What you have', 'Points']}
            rows={t.additional.map((r) => ({ label: r.label, cells: [r.points] }))}
          />
        </Block>

        <p className="mt-8 text-ink-600 text-pretty">
          Combinations add up to 100 more. They reward good language scores or Canadian experience together with
          a degree, foreign work or a trade certificate. The calculator works those out for you.
        </p>
      </div>
    </Section>
  );
}

/** The latest rounds, so the reader can place a score. Hidden if IRCC's feed did not answer. */
export function LatestRounds({ draws }: { draws: Draw[] }) {
  if (draws.length === 0) return null;
  return (
    <Section tone="alt">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="What score is enough"
          title="What CRS score was invited in the latest rounds?"
          subtitle="Read from IRCC’s own data every hour. The lowest score depends on the type of round, so compare yours with the right one."
        />
        <NumberTable
          caption="The latest Express Entry rounds of invitations"
          columns={['Date', 'Round', 'Lowest score', 'Invitations']}
          rows={draws.map((d) => ({
            label: shortDate(d.date),
            cells: [
              d.type,
              <strong key="crs" className="text-ink-900">
                {d.crs}
              </strong>,
              d.invitations.toLocaleString('en-CA'),
            ],
          }))}
        />
        <p className="mt-6 text-ink-600 text-pretty">
          A provincial nomination round looks high because the nomination itself adds 600 points. See{' '}
          <Link href="/express-entry/draws" className={a}>
            every round and its cut-off
          </Link>
          .
        </p>
      </div>
    </Section>
  );
}
