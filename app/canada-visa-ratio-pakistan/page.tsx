import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { OnThisPage } from '@/components/OnThisPage';
import { NumberTable } from '@/components/NumberTable';
import { ReviewedBy } from '@/components/ReviewedBy';
import { PageHero, Section, SectionHeading, Callout, FAQ, CTASection, Prose, ShortAnswer } from '@/components/ui';
import { TimeBars } from '@/components/tools/TimeBars';
import { ALL, AS_OF, DATASET, LATEST, RANK_MIN, SO_FAR, THROUGH, YEARS, countries, n, ranked, recentPakistan, shareOf, yearLabel } from '@/lib/ircc-approvals';
import { SERVICE } from '@/lib/site';

/**
 * "Canada visa ratio" for Pakistanis, from IRCC's counts.
 *
 * Written 16 December 2026. Yearly and monthly counts come from lib/ircc-approvals.json.
 * Study permit approval rates by country of residence, 2019 to January 2022, are IRCC's
 * own, from its brief to the House of Commons immigration committee of 24 March 2022.
 * The 59% refusal rate for new study permits in 2025 (all countries) is from its brief of
 * 22 April 2026. We found no later rate for Pakistan alone, and say so.
 *
 * Batch 57 (31 December 2026): headings and first sentences use the words people search
 * ("visit visa ratio", "success rate"), and the all-country visitor visa refusal rates
 * (39%, 54%, 51%) and early 2026 approval rates were added from IRCC's brief of 4 May
 * 2026. Those cover every nationality. IRCC still gives no visit visa rate for Pakistan,
 * so never print one. Look for a newer brief when the monthly counts are refreshed.
 *
 * 1 January 2027: this page used to say IRCC gives no work permit rate by country. It gave
 * one: its evaluation of the International Mobility Program (July 2024) has a 47% refusal
 * rate for new applications from Pakistani citizens, 2014 to 2022. It is old, covers only
 * permits that need no LMIA, and used a proxy to pick out the refusals. Say all that with it.
 */
export const metadata: Metadata = {
  title: { absolute: 'Canada Visa Ratio from Pakistan 2026: Visit and Student' },
  description: `Canada visa ratio from Pakistan, from IRCC’s own counts: ${shareOf('Pakistan', LATEST)}% approved from ${SO_FAR}, visit visas approved, and the student visa success rate.`,
  alternates: { canonical: '/canada-visa-ratio-pakistan' },
};

const COMMITTEE_2022 =
  'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/transparency/committees/cimm-mar-24-2022/student-approval-rates.html';
const COMMITTEE_2026 =
  'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/transparency/committees/cimm-apr-22-2026/international-students.html';
const COMMITTEE_VISITORS =
  'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/transparency/committees/cimm-may-04-2026/management-expired-cancelled-visas.html';
const IMP_STUDY =
  'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/reports-statistics/evaluations/evaluation-international-mobility-program.html';
const a = 'font-semibold text-accent-500 link-underline';
const Out = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} rel="noopener noreferrer" target="_blank" className={a}>
    {children}
  </a>
);

/** IRCC's table: year, approved, refused, its approval rate for Pakistan, and for all countries. */
const STUDY: [string, string, string, string, string][] = [
  ['2019', '1,004', '2,412', '29%', '60%'],
  ['2020', '707', '1,459', '33%', '51%'],
  ['2021', '2,123', '3,619', '37%', '60%'],
];

export default function VisaRatioPage() {
  const pk = countries.Pakistan;
  const i = YEARS.length - 1;
  const now = shareOf('Pakistan', LATEST);
  const prev = YEARS[i - 1];
  const rank = ranked.findIndex((r) => r.name === 'Pakistan') + 1;
  const yearList = YEARS.map((y) => `${shareOf('Pakistan', y)}% in ${y}`);
  const months = recentPakistan.map(([, p, ok]) => Math.round((100 * ok) / p));

  const faqs = [
    {
      q: 'What is the Canada visit visa success rate from Pakistan in 2026?',
      a: `There is no official one. IRCC does not publish a rate for visit visas alone by country. It does say it approved ${n(pk.v[i])} visitor visas for Pakistanis from ${SO_FAR}, against ${n(pk.v[i - 1])} in all of ${prev}. Across visits, study, work and extensions together, ${now}% of decided applications were approved.`,
    },
    {
      q: 'Is there a 2026 Canada student visa success rate for Pakistan?',
      a: `Not for Pakistan alone. The last yearly rates IRCC gave for Pakistan were 29% in 2019, 33% in 2020 and 37% in 2021, for new study permits by country of residence. In 2025 IRCC refused 59% of new study permit applications from all countries together.`,
    },
    {
      q: 'What is the Canada work visa ratio for Pakistan?',
      a: 'There is no current official one. An IRCC study from July 2024 looked at 2014 to 2022. It found that 47% of new work permit applications from Pakistanis were refused, against about 13% for all nationalities. It covers only permits that need no labour market test (LMIA). Many Pakistani cases were humanitarian, and IRCC had to estimate which refusals to count. The monthly figures on this page do not show work permits separately.',
    },
    {
      q: 'Why is Pakistan’s ratio lower than other countries’?',
      a: 'IRCC’s tables do not give reasons by country, so nobody can say for certain. In refusal letters, officers usually point to purpose of travel, funds, and ties to the home country. Those are things a stronger file can address.',
    },
    {
      q: 'Can a consultant improve the ratio or guarantee approval?',
      a: 'No. An IRCC officer makes the decision. Anyone who quotes their own success rate cannot prove it to you. What a good adviser can do is find the weak points in your file before you apply.',
    },
    {
      q: 'Will a past refusal lower my chances?',
      a: 'A refusal does not ban you, but the officer will see it. You must declare it. Applying again with the same facts often brings the same answer, so fix the reason first.',
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Official figures · Pakistan"
        title={
          <>
            Canada visa ratio for Pakistanis, <span className="text-gold-300">from Canada’s own numbers</span>
          </>
        }
        subtitle={`How many applications from Pakistanis Canada decided and approved, ${YEARS[0]} to ${THROUGH}. No guesses and no agent’s “success rate”.`}
      >
        <Link href="/book-consultation" className="btn btn-gold">
          Book a free consultation <span aria-hidden="true">→</span>
        </Link>
        <Link href="/tools/visa-approval-rates" className="btn btn-ghost">
          Compare every country
        </Link>
      </PageHero>
      <ShortAnswer question="What is Canada's visa ratio for Pakistan in 2026?">
        Canada approved {now}% of the temporary applications it decided for Pakistanis from {SO_FAR}: {n(pk.a[i])} out of {n(pk.p[i])}. That
        covers visits, study, work and extensions together. It was {shareOf('Pakistan', prev)}% in {prev}. There is no official ratio for visit
        visas alone. We worked out the percentages from IRCC’s monthly counts.
      </ShortAnswer>
      <OnThisPage path="/canada-visa-ratio-pakistan" />

      <Section tone="paper">
        <SectionHeading
          eyebrow="Year by year"
          id="what-share-of-pakistani-applications-does-canada-approve"
          title="What is the Canada visa success rate for Pakistanis?"
          subtitle="Visitor visas, study permits, work permits and extensions, counted together."
        />
        <p className="mt-8 max-w-3xl text-ink-600 text-pretty">
          The Canada visa success rate for Pakistanis was {now}% from {SO_FAR}: {n(pk.a[i])} applications approved out of {n(pk.p[i])} decided. The approval rate
          for all countries together was {shareOf(ALL, LATEST)}%.
        </p>
        <div className="mt-10 max-w-3xl">
          <TimeBars
            caption="Share of applications from Pakistanis approved, by year"
            max={100}
            bars={YEARS.map((y) => ({ label: yearLabel(y), value: shareOf('Pakistan', y), text: `${shareOf('Pakistan', y)}%`, strong: y === LATEST }))}
          />
        </div>
        <NumberTable
          caption="Applications from Pakistanis decided and approved by IRCC, by year"
          columns={['Year', 'Decided', 'Approved', 'Share', 'All countries']}
          rows={YEARS.map((y, k) => ({
            label: yearLabel(y),
            cells: [n(pk.p[k]), n(pk.a[k]), <strong key="s" className="text-ink-900">{shareOf('Pakistan', y)}%</strong>, `${shareOf(ALL, y)}%`],
          }))}
        />
        <Prose>
          <p>
            The share was {yearList.slice(0, -1).join(', ')}, and is {yearList[i]} so far. It is still low. Among the {ranked.length}{' '}
            nationalities with at least {RANK_MIN.toLocaleString('en-CA')} decisions this year, Pakistan is number {rank} from the top.
          </p>
          <p>
            Two cautions. “Decided” means finalized, which also counts applications people withdrew, so the rest were not all refusals. And the figures
            include extensions by people already in Canada, which are approved more often. So the share among first-time applicants from Pakistan may be lower. The full list is in our{' '}
            <Link href="/tools/visa-approval-rates" className={a}>
              approval rates by country
            </Link>{' '}
            tool.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading
          eyebrow="Month by month"
          id="is-the-ratio-going-up-or-down"
          title="Is Canada’s approval rate for Pakistanis going up or down?"
          subtitle="The last twelve months IRCC has published."
        />
        <p className="mt-8 max-w-3xl text-ink-600 text-pretty">
          Canada’s approval rate for Pakistanis {now! >= shareOf('Pakistan', prev)! ? 'has gone up' : 'has gone down'}: it was {yearList[i - 2]}, {yearList[i - 1]} and{' '}
          {now}% from {SO_FAR}. Over the last twelve months it moved between {Math.min(...months)}% and {Math.max(...months)}%.
        </p>
        <div className="mt-10 max-w-3xl">
          <TimeBars
            caption="Share of applications from Pakistanis approved, last twelve months"
            max={100}
            bars={recentPakistan.map(([m, p, ok], k) => {
              const v = Math.round((100 * ok) / p);
              return { label: m, value: v, text: `${v}%`, strong: k === recentPakistan.length - 1 };
            })}
          />
        </div>
        <p className="mt-6 max-w-3xl text-sm text-ink-500 text-pretty">
          One month can swing with the mix of applications decided, so read the direction over several months rather than any single bar.
        </p>
      </Section>

      <Section tone="paper">
        <SectionHeading
          eyebrow="Visit visas"
          id="how-many-visit-visas-does-canada-approve-for-pakistanis"
          title="What is the Canada visit visa ratio from Pakistan?"
        />
        <p className="mt-8 max-w-3xl text-ink-600 text-pretty">
          There is no official Canada visit visa ratio from Pakistan, because Canada publishes the visit visas it approves for Pakistanis but not the ones it
          refuses. It approved {n(pk.v[i])} from {SO_FAR}, against {n(pk.v[i - 1])} in all of {prev}.
        </p>
        <NumberTable
          caption="Visitor visas approved for Pakistanis, by year"
          columns={['Year', 'Visitor visas approved']}
          rows={YEARS.map((y, k) => ({ label: yearLabel(y), cells: [<strong key="v" className="text-ink-900">{n(pk.v[k])}</strong>] }))}
        />
        <Prose>
          <p>
            These are approvals only. IRCC does not publish how many visit visa applications it decided for each country, so a visit visa ratio cannot
            be worked out. Be careful with anyone who quotes you one. For the UK, USA, Europe and Australia, see the{' '}
            <Link href="/visit-visa-ratio-pakistan" className={a}>
              visit visa ratio by country
            </Link>
            .
          </p>
          <p>
            IRCC does give a rate for <strong>all countries together</strong>. It <Out href={COMMITTEE_VISITORS}>refused 51%</Out> of visitor visa applications in
            2025, 54% in 2024 and 39% in 2023. In January and February 2026 it approved 54%. Pakistan’s own rate may be higher or lower.
          </p>
          <p>
            What an officer looks for is in our{' '}
            <Link href="/canada-visit-visa" className={a}>
              Canada visit visa guide
            </Link>
            , and what it costs is in our guide to{' '}
            <Link href="/canada-immigration-from-pakistan/visa-fees" className={a}>
              fees and times
            </Link>
            .
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading
          eyebrow="Student visas"
          id="what-is-the-canada-study-visa-ratio-for-pakistani-students"
          title="What is the Canada student visa ratio for Pakistani students?"
          subtitle="IRCC’s own approval rates for new study permits, by country of residence."
        />
        <p className="mt-8 max-w-3xl text-ink-600 text-pretty">
          The last full-year Canada student visa ratio that IRCC has given for Pakistan is 37%, for 2021. It approved 2,123 new study permits and refused 3,619
          that year. No newer official study visa ratio exists for Pakistan alone, as far as we could find.
        </p>
        <NumberTable
          caption="New study permit applications from residents of Pakistan, 2019 to 2021"
          columns={['Year', 'Approved', 'Refused', 'Pakistan', 'All countries']}
          rows={STUDY.map(([y, ok, no, r, w]) => ({ label: y, cells: [ok, no, <strong key="r" className="text-ink-900">{r}</strong>, w] }))}
        />
        <Prose>
          <p>
            These come from <Out href={COMMITTEE_2022}>IRCC’s brief to Parliament</Out> of 24 March 2022, which also gives 26% for January 2022 alone. For
            all countries, IRCC said in <Out href={COMMITTEE_2026}>April 2026</Out> that it refused 59% of new study permit applications in 2025, up from 52%
            in 2024. In January and February 2026 it <Out href={COMMITTEE_VISITORS}>approved 38%</Out>.
          </p>
          <p>
            Fewer Pakistanis now get a study decision at all. IRCC finalized {n(pk.s[0])} of their new study permit applications in {YEARS[0]},{' '}
            {n(pk.s[1])} in {YEARS[1]} and {n(pk.s[2])} in {YEARS[2]}. From {SO_FAR} it was {n(pk.s[i])}.
          </p>
          <p>
            The usual reasons, and how to answer them, are in our{' '}
            <Link href="/study-in-canada/refusals" className={a}>
              study permit refusals guide
            </Link>
            . For the UK, Australia and Europe, see the{' '}
            <Link href="/study-visa-ratio-pakistan" className={a}>
              study visa ratio by country
            </Link>
            .
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="What you can do" title="How do you avoid ending up on the wrong side of the ratio?" />
        <Prose>
          <p>You cannot change the Canada visa ratio from Pakistan, but you can remove the doubts in your own file before an officer reads it.</p>
          <ul>
            <li>Make the purpose of the trip specific, and have every document agree with it.</li>
            <li>
              Show money that fits your income. A{' '}
              <Link href="/visitor-visa/bank-statement" className={a}>
                sudden deposit needs an explanation
              </Link>
              .
            </li>
            <li>Show what brings you back: work, business, family and property.</li>
            <li>Declare every past refusal, from any country.</li>
            <li>
              Refused already? Read the officer’s note first. Our{' '}
              <Link href="/canada-visa-refused" className={a}>
                visa refused guide
              </Link>{' '}
              sets out the options.
            </li>
          </ul>
        </Prose>
        <div className="mx-auto mt-8 max-w-3xl">
          <Callout title="The ratio is not your chance">
            <p>It describes other people’s files. Yours is decided on its own facts, and nobody can guarantee the result.</p>
          </Callout>
        </div>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Read it at the source" title="Where do these figures come from?" />
        <Prose>
          <ul>
            <li>
              IRCC open data, <Out href={DATASET}>Operational Processing: Monthly IRCC Updates</Out>, as of {AS_OF}. Counts are rounded to the nearest 5
              and may be revised.
            </li>
            <li>
              IRCC, <Out href={COMMITTEE_2022}>Student approval rates by country of residence</Out> (24 March 2022)
            </li>
            <li>
              IRCC, <Out href={COMMITTEE_2026}>International students</Out>, brief to the immigration committee (22 April 2026)
            </li>
            <li>
              IRCC, <Out href={COMMITTEE_VISITORS}>Management of expired and cancelled visas</Out>, brief to the same committee (4 May 2026)
            </li>
            <li>
              IRCC, <Out href={IMP_STUDY}>Evaluation of the International Mobility Program</Out> (July 2024), for the work permit refusal rate from 2014 to 2022
            </li>
          </ul>
          <p>
            For how many Pakistanis move to Canada each year, see the{' '}
            <Link href="/canada-immigration-statistics-pakistan" className={a}>
              official figures for Pakistan
            </Link>
            .
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about the visa ratio?" />
        <div className="mt-10">
          <FAQ items={faqs} />
        </div>
        <div className="mx-auto mt-10 max-w-3xl">
          <ReviewedBy updated="1 January 2027" />
        </div>
      </Section>

      <CTASection
        eyebrow="Your file, not the average"
        title="Find out what an officer would question"
        subtitle="Tell us what you want to apply for and whether you have been refused before. The first consultation is free, and we will tell you plainly if it is too early to apply."
        page="visa-ratio-pakistan"
        service={SERVICE.VISIT_VISA}
        targetCountry="Canada"
        waMessage="Hi, I read about the Canada visa ratio for Pakistanis and I’d like my case looked at."
      />
    </>
  );
}
