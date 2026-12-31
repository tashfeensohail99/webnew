import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { OnThisPage } from '@/components/OnThisPage';
import { ReviewedBy } from '@/components/ReviewedBy';
import { PageHero, Section, SectionHeading, Callout, FAQ, CTASection, Prose, ShortAnswer } from '@/components/ui';
import { ProcessingTimes } from '@/components/tools/ProcessingTimes';
import { TimeBars } from '@/components/tools/TimeBars';
import { currentTimes, history, say, IRCC_TIMES_PAGE, type Row } from '@/lib/ircc-times';
import { site, SERVICE } from '@/lib/site';

/**
 * Canada visa processing times for every country, with their history.
 *
 * Every figure is read from IRCC's file (lib/ircc-times.ts) or from archived copies of
 * it; none is typed. How IRCC measures is from its Help Centre ("How are processing
 * times calculated?", 2026-12-14) and the note under each result in its tool, both
 * read on 16 December 2026. The text never predicts a time or explains why one moved:
 * IRCC does not say, so neither do we.
 */
export const revalidate = 21600;

export const metadata: Metadata = {
  title: 'Canada Visa Processing Times by Country',
  description:
    'Current IRCC processing times for Canada visitor visas, super visas, study and work permits from every country, and how they have changed since 2018.',
  alternates: { canonical: '/tools/processing-times' },
};

const PATH = '/tools/processing-times';
const CALCULATED = 'https://ircc.canada.ca/english/helpcentre/answer.asp?qnum=068&top=3';
const FEES = 'https://ircc.canada.ca/english/information/fees/fees.asp';
const a = 'font-semibold text-accent-500 link-underline';
const full = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const month = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
const at = (iso: string) => new Date(`${iso}T00:00:00Z`);

/** Where this site's readers apply from: South Asia, the Gulf, the UK and the USA. */
const COMPARE = ['PK', 'IN', 'BD', 'AE', 'SA', 'QA', 'KW', 'OM', 'BH', 'GB', 'US'];

function Out({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} rel="noopener noreferrer" target="_blank" className={a}>
      {children}
    </a>
  );
}

/** Short cell text: "45 days", or a dash read out as "no time shown". */
function Cell({ n, unit }: { n: number | null; unit: 'day' | 'week' }) {
  return n === null ? (
    <>
      <span aria-hidden="true">–</span>
      <span className="sr-only">no time shown</span>
    </>
  ) : (
    <>{say(n, unit)}</>
  );
}

export default async function ProcessingTimesPage() {
  const now = await currentTimes();
  const on = full.format(at(now.updated));
  const row = (c: string) => now.rows.find((r) => r[0] === c) as Row;
  const [pk, ind, ae] = [row('PK'), row('IN'), row('AE')];
  const past = (c: string, date: string) => history.countries[c].v[history.dates.indexOf(date)];

  const shown = now.rows.filter((r) => r.slice(2).some((n) => n !== null));
  const compare = COMPARE.map(row).sort((x, y) => (x[2] ?? Infinity) - (y[2] ?? Infinity));

  const faqs = [
    {
      q: 'How long does a Canada visit visa take from Pakistan?',
      a: `IRCC showed ${say(pk[2], 'day')} for a visitor visa applied for from Pakistan, updated ${on}. A study permit showed ${say(pk[4], 'week')} and a work permit ${say(pk[5], 'week')}. These are not a maximum or a guarantee.`,
    },
    {
      q: 'Does the processing time include biometrics?',
      a: 'Not for visitor visas, study permits and work permits from outside Canada. IRCC says those times leave out the time you need to give your biometrics, and the time to send an application between a visa application centre and its office.',
    },
    {
      q: 'Why is there no processing time for my country?',
      a: 'IRCC says it needs to have processed enough recent applications to show a time. If it has not, it shows none, but it says your application is still being processed.',
    },
    {
      q: 'My application has taken longer than this. Is something wrong?',
      a: 'Not necessarily. The time is how long it took IRCC to finish 80% of complete applications, so one in five took longer. IRCC advises you not to send a new application, and says it will contact you if it needs anything.',
    },
    {
      q: 'Does a long wait mean my visa will be refused?',
      a: 'No. The processing time says how long decisions take, not what they are. IRCC’s tool gives no approval rate, and nobody can tell you the result from how long it has taken.',
    },
    {
      q: 'How often do the times change?',
      a: `IRCC updates these times every week. This page checks IRCC’s file every six hours and shows the date of the latest update, which is ${on}.`,
    },
    {
      q: 'Can I pay to get a faster decision?',
      a: 'IRCC’s fee list shows no express fee for visitor visas, study permits or work permits. Be careful with anyone who says they can speed up IRCC’s decision for money.',
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Free tool · Updated from IRCC"
        title={
          <>
            Canada visa processing times, <span className="text-gold-300">for every country</span>
          </>
        }
        subtitle={`Choose where you are applying from to see IRCC’s current time, and how it has changed since 2018. Latest IRCC update: ${on}.`}
      >
        <Link href="#choose-your-country" className="btn btn-gold">
          Check my country <span aria-hidden="true">↓</span>
        </Link>
        <Link href="/book-consultation" className="btn btn-ghost">
          Book a free consultation
        </Link>
      </PageHero>
      <ShortAnswer question="How long does a Canada visa take to process?">
        It depends on where you apply from and what for. On {on}, IRCC showed {say(pk[2], 'day')} for a visitor visa from
        Pakistan, {say(ind[2], 'day')} from India and {say(ae[2], 'day')} from the UAE. That is how long 80% of recent
        applications took. It is not a promise, and IRCC changes it every week.
      </ShortAnswer>
      <OnThisPage path="/tools/processing-times" />

      {/* ===================== THE TOOL ===================== */}
      <Section tone="paper">
        <SectionHeading eyebrow="The tool" id="choose-your-country" title="How long will your Canada visa take?" />
        <div className="mt-10 max-w-4xl">
          <ProcessingTimes
            updated={now.updated}
            rows={now.rows}
            dates={history.dates}
            first="PK"
            firstPast={history.countries.PK}
            pageUrl={`${site.url}${PATH}`}
          />
        </div>
      </Section>

      {/* ===================== COMPARE ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Side by side"
          title="Where is the visitor visa quickest right now?"
          subtitle={`South Asia, the Gulf, the UK and the USA, quickest first. IRCC’s update of ${on}.`}
        />
        <div className="mt-10 max-w-3xl">
          <TimeBars
            caption="Visitor visa processing time by country, quickest first"
            bars={compare.map((r) => ({ label: r[1].replace(' of America', ''), value: r[2], text: say(r[2], 'day'), strong: r[0] === 'PK' }))}
          />
        </div>
        <div className="mt-10 max-w-3xl">
          <Callout title="You cannot pick the quicker country">
            <p>
              These are the times for people applying from each place. Giving an address where you do not live is a false
              statement, and can be treated as{' '}
              <Link href="/refusals/misrepresentation" className={a}>
                misrepresentation
              </Link>
              .
            </p>
          </Callout>
        </div>
        <p className="mt-8 max-w-3xl text-ink-600 text-pretty">
          Applying from Pakistan? See the documents, fee and steps for a{' '}
          <Link href="/canada-visit-visa" className={a}>Canada visit visa from Pakistan</Link>, and{' '}
          <Link href="/canada-visit-visa/processing-time" className={a}>how its waiting time has moved since 2018</Link>. If you own a business, read about the{' '}
          <Link href="/work-permit-canada" className={a}>C11 work permit</Link>.
        </p>
        <p className="mt-4 max-w-3xl text-ink-600 text-pretty">
          Living in the Gulf? See how to apply from <Link href="/canada-visa-from-uae" className={a}>the UAE</Link>,{' '}
          <Link href="/canada-visa-from-saudi-arabia" className={a}>Saudi Arabia</Link> or{' '}
          <Link href="/canada-visa-from-gulf" className={a}>Qatar, Kuwait, Oman and Bahrain</Link>. For how often applications succeed, see{' '}
          <Link href="/tools/visa-approval-rates" className={a}>approval rates by nationality</Link>.
        </p>
      </Section>

      {/* ===================== HISTORY ===================== */}
      <Section tone="paper">
        <SectionHeading eyebrow="The bigger picture" title="How much have the times changed?" />
        <Prose>
          <p>
            A great deal. From Pakistan, IRCC showed {past('PK', '2018-09-04')} days for a visitor visa in{' '}
            {month.format(at('2018-09-04'))}, {past('PK', '2021-02-02')} days in {month.format(at('2021-02-02'))} and{' '}
            {past('PK', '2025-03-12')} days in {month.format(at('2025-03-12'))}. By{' '}
            {month.format(at('2026-09-22'))} it was {past('PK', '2026-09-22')} days.
          </p>
          <p>
            India and the UAE swung just as hard. In {month.format(at('2022-01-18'))} IRCC showed{' '}
            {past('IN', '2022-01-18')} days from India and {past('AE', '2022-01-18')} from the UAE. In{' '}
            {month.format(at('2022-06-28'))} it was {past('IN', '2022-06-28')} from India and {past('AE', '2022-06-28')}{' '}
            from the UAE.
          </p>
          <p>
            So a friend’s experience last year tells you little about this year. Check the time in the week you apply,
            and again before you book travel.
          </p>
        </Prose>
      </Section>

      {/* ===================== ALL COUNTRIES ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Full list"
          title="What are the times for every country?"
          subtitle={`${shown.length} countries and territories with at least one time, updated ${on}. A dash means IRCC shows no time.`}
        />
        <div className="mt-8 max-h-[32rem] overflow-auto rounded-2xl border border-rule bg-paper" tabIndex={0} role="region" aria-label="Processing times for every country">
          <table className="w-full text-left text-xs sm:text-sm">
            <caption className="sr-only">IRCC processing times by country for four kinds of application</caption>
            <thead className="sticky top-0 bg-paper text-ink-500 shadow-[0_1px_0_0_var(--color-rule)]">
              <tr>
                {['Applying from', 'Visitor visa', 'Super visa', 'Study permit', 'Work permit'].map((h) => (
                  <th key={h} scope="col" className="px-2 py-3 font-semibold sm:px-4">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-rule">
              {shown.map((r) => (
                <tr key={r[0]}>
                  <th scope="row" className="px-2 py-2.5 font-medium text-ink-900 sm:px-4">
                    {r[1]}
                  </th>
                  <td className="px-2 py-2.5 tabular-nums text-ink-600 sm:px-4"><Cell n={r[2]} unit="day" /></td>
                  <td className="px-2 py-2.5 tabular-nums text-ink-600 sm:px-4"><Cell n={r[3]} unit="day" /></td>
                  <td className="px-2 py-2.5 tabular-nums text-ink-600 sm:px-4"><Cell n={r[4]} unit="week" /></td>
                  <td className="px-2 py-2.5 tabular-nums text-ink-600 sm:px-4"><Cell n={r[5]} unit="week" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* ===================== HOW IT IS MEASURED ===================== */}
      <Section tone="paper">
        <SectionHeading eyebrow="Reading the number" title="How does IRCC work out these times?" />
        <Prose>
          <p>
            These four times look back, not forward. IRCC’s <Out href={CALCULATED}>Help Centre</Out> says they show how
            long it took to process 80% of complete applications in the past.
          </p>
          <ul>
            <li>The clock starts when you submit a complete application with its fees, and stops at the decision.</li>
            <li>It leaves out the time you need to give biometrics.</li>
            <li>It leaves out sending papers between the visa application centre and IRCC.</li>
            <li>An incomplete application may be delayed or returned.</li>
          </ul>
          <p>
            Permanent residence times are different: IRCC estimates them looking forward. Those, and what each
            application costs, are in our guide to{' '}
            <Link href="/canada-immigration-from-pakistan/visa-fees" className={a}>
              Canada visa fees and times from Pakistan
            </Link>
            .
          </p>
        </Prose>
      </Section>

      {/* ===================== SOURCES ===================== */}
      <Section tone="alt">
        <SectionHeading eyebrow="Where this comes from" title="What are the sources?" />
        <Prose>
          <ul>
            <li>
              IRCC, <Out href={IRCC_TIMES_PAGE}>Check our current processing times</Out>: today’s figures, read from the
              tool’s own data file. If this page and IRCC ever differ, IRCC is right.
            </li>
            <li>
              The Internet Archive’s copies of that same file, {month.format(at(history.dates[0]))} to{' '}
              {month.format(at(history.dates[history.dates.length - 1]))}: the past figures.
            </li>
            <li>
              IRCC Help Centre, <Out href={CALCULATED}>How are processing times calculated?</Out> (14 December 2026)
            </li>
            <li>
              IRCC, <Out href={FEES}>Fee list</Out> (16 December 2026)
            </li>
          </ul>
          <p>Journalists and other websites may reuse these figures with a link to this page.</p>
        </Prose>
      </Section>

      {/* ===================== FAQ ===================== */}
      <Section tone="paper">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about processing times?" />
        <div className="mt-10">
          <FAQ items={faqs} />
        </div>
        <div className="mx-auto mt-10 max-w-3xl">
          <ReviewedBy updated="16 December 2026" />
        </div>
      </Section>

      <CTASection
        eyebrow="Before you apply"
        title="Don’t lose weeks to a returned application"
        subtitle="Tell us what you are applying for and where you live. We will tell you what your file needs before you send it. Nobody can shorten IRCC’s queue, and we won’t claim to."
        page="processing-times"
        service={SERVICE.VISIT_VISA}
        targetCountry="Canada"
        waMessage="Hi, I checked the Canada processing times on your website and I’d like help with my application."
      />
    </>
  );
}
