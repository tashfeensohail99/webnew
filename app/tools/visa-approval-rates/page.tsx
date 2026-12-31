import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { NumberTable } from '@/components/NumberTable';
import { OnThisPage } from '@/components/OnThisPage';
import { ReviewedBy } from '@/components/ReviewedBy';
import { PageHero, Section, SectionHeading, Callout, FAQ, CTASection, Prose, ShortAnswer } from '@/components/ui';
import { ApprovalRates, type ApprovalRow } from '@/components/tools/ApprovalRates';
import { ALL, AS_OF, DATASET, LATEST, RANK_MIN, SO_FAR, THROUGH, YEARS, countries, n, ranked, shareOf, yearLabel } from '@/lib/ircc-approvals';
import { site, SERVICE } from '@/lib/site';

/**
 * Share of Canadian temporary-residence applications approved, by nationality.
 * Counts are IRCC's; the division is ours (lib/ircc-approvals.ts has the limits).
 * Refresh monthly with scripts/ircc-approvals.py. Read 16 December 2026.
 *
 * Batch 57 (31 December 2026) added the Bangladesh and India sections, from the same counts
 * and with the same limits. Read that day and typed here: IRCC's own approval rates for new
 * study permits by country of residence, 2022, 2023 and January 2024 (brief of 28 February
 * 2024); the visitor visa refusal rates for all countries (brief of 4 May 2026); and India's
 * 81% for December 2024 (minister's transition binder, March 2025). IRCC gives no yearly
 * visitor visa rate for either country, so never print one.
 */
export const metadata: Metadata = {
  title: 'Canada Visa Approval Rate by Country',
  description:
    'Canada visa approval rates by nationality, worked out from IRCC’s own monthly counts: applications decided and approved since 2023, for every passport.',
  alternates: { canonical: '/tools/visa-approval-rates' },
};

const PATH = '/tools/visa-approval-rates';
const COMMITTEES = 'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/transparency/committees';
const STUDENTS_2024 = `${COMMITTEES}/cimm-feb-28-2024/intake-output-issued.html`;
const VISITORS_2026 = `${COMMITTEES}/cimm-may-04-2026/management-expired-cancelled-visas.html`;
const BINDER_2025 = 'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/transparency/transition-binders/minister-2025-03/visa-integrity.html';
const a = 'font-semibold text-accent-500 link-underline';
const Out = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} rel="noopener noreferrer" target="_blank" className={a}>
    {children}
  </a>
);

/** One nationality, year by year, from the same counts as the tool. */
function CountryTable({ name, people }: { name: string; people: string }) {
  const r = countries[name];
  return (
    <NumberTable
      caption={`Applications from ${people} decided and approved by IRCC, by year`}
      columns={['Year', 'Decided', 'Approved', 'Share', 'Visit visas approved']}
      rows={YEARS.map((y, i) => ({
        label: yearLabel(y),
        cells: [n(r.p[i]), n(r.a[i]), <strong key="s" className="text-ink-900">{shareOf(name, y)}%</strong>, n(r.v[i])],
      }))}
    />
  );
}

export default function ApprovalRatesPage() {
  const rows: ApprovalRow[] = Object.entries(countries).map(([k, r]) => [k, YEARS.map((_, i) => [r.p[i], r.a[i], r.v[i]])]);
  const pct = (c: string) => `${shareOf(c, LATEST)}%`;
  const top = ranked.slice(0, 5);
  const low = ranked.slice(-5).reverse();
  const last = YEARS.length - 1;
  const prev = YEARS[last - 1];
  const bd = countries.Bangladesh;
  const india = countries.India;

  const faqs = [
    {
      q: 'Which country has the highest Canada visa approval rate?',
      a: `In ${SO_FAR}, ${top[0].name} had the highest share among nationalities with at least ${RANK_MIN.toLocaleString('en-CA')} decisions: ${Math.round(top[0].pct)}% of applications were approved. ${top[1].name} and ${top[2].name} followed.`,
    },
    {
      q: 'Does IRCC publish an approval rate by country?',
      a: 'Not in its monthly data. IRCC publishes two monthly tables by country: applications finalized, and applications approved. This page divides one by the other. The counts are IRCC’s and the percentages are ours. Now and then IRCC gives Parliament a rate for one type of permit, such as new study permits.',
    },
    {
      q: 'Is this the approval rate for visit visas?',
      a: 'No. The figures combine visitor visas, study permits, work permits and extensions, because IRCC does not split the approved table by type. IRCC does publish how many visitor visas it approved for each country, and the tool shows that count too. For all countries together, IRCC says it refused 51% of visitor visa applications in 2025, 54% in 2024 and 39% in 2023.',
    },
    {
      q: 'Does a low rate mean my visa will be refused?',
      a: 'No. The rate describes thousands of past decisions. An officer decides your application on your own purpose, funds, ties and documents. A strong file from a low-rate country can be approved, and a weak one from a high-rate country can be refused.',
    },
    {
      q: 'Should I apply with a different passport?',
      a: 'Use the passport of the nationality you hold and declare every other nationality you have. Hiding one, or a past refusal, can be treated as misrepresentation, which carries a five-year ban.',
    },
    {
      q: 'How often is this updated?',
      a: `IRCC updates its tables monthly. These figures run to ${THROUGH}, and come from IRCC’s files as of ${AS_OF}.`,
    },
  ];

  const dataset = {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: `Canadian temporary residence applications finalized and approved by nationality, ${YEARS[0]} to ${THROUGH}`,
    description:
      'Applications for Canadian visitor visas, study permits, work permits and extensions finalized and approved by IRCC, by nationality and year, with the share approved. Counts from IRCC open data, rounded by IRCC to the nearest 5.',
    url: `${site.url}${PATH}`,
    creator: { '@type': 'Organization', name: site.name, url: site.url },
    isBasedOn: DATASET,
    license: 'https://open.canada.ca/en/open-government-licence-canada',
    isAccessibleForFree: true,
    temporalCoverage: `${YEARS[0]}-01/${LATEST}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dataset) }} />
      <PageHero
        eyebrow="Free tool · From IRCC’s own counts"
        title={
          <>
            Canada visa approval rates, <span className="text-gold-300">by nationality</span>
          </>
        }
        subtitle={`Choose your passport to see how many applications Canada decided and how many it approved, ${YEARS[0]} to ${THROUGH}.`}
      >
        <Link href="#check-your-nationality" className="btn btn-gold">
          Check my nationality <span aria-hidden="true">↓</span>
        </Link>
        <Link href="/book-consultation" className="btn btn-ghost">
          Book a free consultation
        </Link>
      </PageHero>
      <ShortAnswer question="What is Canada's visa approval rate by country?">
        From {SO_FAR}, Canada approved {pct(ALL)} of the temporary applications it decided: {pct('India')} for Indians,{' '}
        {pct('Nigeria')} for Nigerians, {pct('Bangladesh')} for Bangladeshis and {pct('Pakistan')} for Pakistanis. These are our
        percentages from IRCC’s counts. They cover visits, study, work and extensions together, not one type of visa.
      </ShortAnswer>
      <OnThisPage path="/tools/visa-approval-rates" />

      <Section tone="paper">
        <SectionHeading eyebrow="The tool" id="check-your-nationality" title="What is the approval rate for your nationality?" />
        <div className="mt-10 max-w-3xl">
          <ApprovalRates rows={rows} years={YEARS.map(yearLabel)} first="Pakistan" all={ALL} />
        </div>
      </Section>

      <Section tone="alt">
        <SectionHeading
          eyebrow="Highest and lowest"
          title="Which nationalities are approved most and least often?"
          subtitle={`${SO_FAR}, among the ${ranked.length} nationalities with at least ${RANK_MIN.toLocaleString('en-CA')} decisions.`}
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {[
            ['Highest share approved', top],
            ['Lowest share approved', low],
          ].map(([h, list]) => (
            <div key={h as string} className="card p-7">
              <h3 className="font-serif text-xl text-ink-900">{h as string}</h3>
              <ol className="mt-4 space-y-2 text-ink-600">
                {(list as typeof top).map((r) => (
                  <li key={r.name} className="flex justify-between gap-4 border-b border-rule pb-2">
                    <span>{r.name}</span>
                    <span className="tabular-nums text-ink-900">{Math.round(r.pct)}%</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="paper">
        <SectionHeading
          eyebrow="Full table"
          title="How do all the countries compare?"
          subtitle={`${SO_FAR}. Nationalities with at least ${RANK_MIN.toLocaleString('en-CA')} decisions, highest share first.`}
        />
        <div className="mt-8 max-h-[32rem] overflow-auto rounded-2xl border border-rule bg-paper" tabIndex={0} role="region" aria-label="Approval share for each nationality">
          <table className="w-full text-left text-xs sm:text-sm">
            <caption className="sr-only">Applications decided and approved by nationality, {SO_FAR}</caption>
            <thead className="sticky top-0 bg-paper text-ink-500 shadow-[0_1px_0_0_var(--color-rule)]">
              <tr>
                {['Nationality', 'Decided', 'Approved', 'Share'].map((h) => (
                  <th key={h} scope="col" className="px-3 py-3 font-semibold sm:px-4">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-rule">
              {ranked.map((r) => (
                <tr key={r.name}>
                  <th scope="row" className="px-3 py-2.5 font-medium text-ink-900 sm:px-4">{r.name}</th>
                  <td className="px-3 py-2.5 tabular-nums text-ink-600 sm:px-4">{n(r.decided)}</td>
                  <td className="px-3 py-2.5 tabular-nums text-ink-600 sm:px-4">{n(r.approved)}</td>
                  <td className="px-3 py-2.5 tabular-nums font-semibold text-ink-900 sm:px-4">{Math.round(r.pct)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Bangladesh" id="bangladesh" title="What is the Canada visa ratio from Bangladesh?" subtitle="Visits, study, work and extensions, counted together." />
        <p className="mt-8 max-w-3xl text-ink-600 text-pretty">
          The Canada visa ratio from Bangladesh was {pct('Bangladesh')} from {SO_FAR}: Canada approved {n(bd.a[last])} of the {n(bd.p[last])} applications it decided
          for Bangladeshis. It was {shareOf('Bangladesh', prev)}% in {prev}.
        </p>
        <CountryTable name="Bangladesh" people="Bangladeshis" />
        <Prose>
          <p>
            <strong>Visit visas.</strong> There is no official Canada visit visa ratio from Bangladesh. IRCC approved {n(bd.v[last])} visitor visas for Bangladeshis
            from {SO_FAR}, but it does not say how many it refused.
          </p>
          <p>
            <strong>Students.</strong> The last official Canada visa ratio for Bangladeshi students is 39%, for 2023: IRCC approved 5,452 new study permits and refused
            8,450. It was 50% in 2022, and 18% in January 2024 alone. These are <Out href={STUDENTS_2024}>IRCC’s own rates</Out>, by country of residence. We found
            nothing newer.
          </p>
          <p>
            The yearly share counts withdrawn applications as decided, and it includes extensions by people already in Canada, which are approved more often. So the share among
            first-time applicants from Bangladesh may be lower.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="India" id="india" title="What is the Canada visa success rate for Indians?" subtitle="Visits, study, work and extensions, counted together." />
        <p className="mt-8 max-w-3xl text-ink-600 text-pretty">
          The Canada visa success rate for Indians was {pct('India')} from {SO_FAR}: Canada approved {n(india.a[last])} of the {n(india.p[last])} applications it
          decided. It was {shareOf('India', prev)}% in {prev}.
        </p>
        <CountryTable name="India" people="Indians" />
        <Prose>
          <p>
            <strong>Visitor visas.</strong> IRCC publishes no yearly visitor visa success rate for India. It approved {n(india.v[last])} visitor visas for Indians from{' '}
            {SO_FAR}. A <Out href={BINDER_2025}>briefing for its minister</Out> gave one month only: an 81% visa refusal rate for India in December 2024. For all
            countries together, IRCC <Out href={VISITORS_2026}>refused 51%</Out> of visitor visa applications in 2025.
          </p>
          <p>
            <strong>Students.</strong> The last official yearly study visa success rate for India is 73%, for 2023: IRCC approved 218,764 new study permits and refused
            80,640. It was 54% in 2022. These are <Out href={STUDENTS_2024}>IRCC’s own rates</Out>, by country of residence, from before the student cap of 2024. For all
            countries, IRCC refused 59% of new study permit applications in 2025.
          </p>
          <p>
            The yearly share counts withdrawn applications as decided, and it includes extensions by people already in Canada, which are approved more often. So the share among
            first-time applicants from India may be much lower.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Read this before you quote it" title="What do these approval rates leave out?" />
        <Prose>
          <ul>
            <li>
              <strong>They mix application types.</strong> Visits, study, work and extensions are counted together. IRCC does not publish
              the approved table by type.
            </li>
            <li>
              <strong>Extensions are included.</strong> They come from people already in Canada. A nationality with many extensions may show a
              higher share than its first-time applicants get.
            </li>
            <li>
              <strong>“Decided” means finalized.</strong> IRCC says an application can be approved, refused or withdrawn, so the rest were not all
              refusals.
            </li>
            <li>
              <strong>They follow nationality, not residence.</strong> A Pakistani who applies from Dubai is counted with Pakistan. That is our
              reading of IRCC’s rows.
            </li>
            <li>
              <strong>They are rounded.</strong> IRCC rounds each count to the nearest 5 and may revise it later.
            </li>
          </ul>
        </Prose>
        <div className="mx-auto mt-8 max-w-3xl">
          <Callout title="A rate is not your chance">
            <p>
              Nobody can turn these figures into odds for one person. Our{' '}
              <Link href="/tools/visit-visa-refusal-risk" className={a}>
                refusal-risk check
              </Link>{' '}
              looks at what does matter: your purpose, your money and your reasons to return.
            </p>
          </Callout>
        </div>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Where this comes from" title="What is the source of these figures?" />
        <Prose>
          <p>
            IRCC’s open data set, <Out href={DATASET}>Operational Processing: Monthly IRCC Updates</Out>, as of {AS_OF}. We used three tables:
            temporary resident applications finalized, the same applications approved, and visitor visas approved.
          </p>
          <p>
            The student rates for Bangladesh and India are from IRCC’s <Out href={STUDENTS_2024}>brief of 28 February 2024</Out>. The visitor visa refusal rates for
            all countries are from its <Out href={VISITORS_2026}>brief of 4 May 2026</Out>. India’s 81% for December 2024 is from a{' '}
            <Out href={BINDER_2025}>briefing for the minister</Out> of March 2025. We read all three on 31 December 2026.
          </p>
          <p>
            Contains information licensed under the{' '}
            <Out href="https://open.canada.ca/en/open-government-licence-canada">Open Government Licence – Canada</Out>. Journalists and other
            websites may reuse our percentages with a link to this page.
          </p>
          <p>
            More on one country: our page on the{' '}
            <Link href="/canada-visa-ratio-pakistan" className={a}>
              Canada visa ratio for Pakistanis
            </Link>
            . For other destinations, see the{' '}
            <Link href="/visit-visa-ratio-pakistan" className={a}>
              visit visa ratio from Pakistan by country
            </Link>
            . For waiting times, use the{' '}
            <Link href="/tools/processing-times" className={a}>
              processing times tool
            </Link>
            .
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about approval rates?" />
        <div className="mt-10">
          <FAQ items={faqs} />
        </div>
        <div className="mx-auto mt-10 max-w-3xl">
          <ReviewedBy updated="1 January 2027" />
        </div>
      </Section>

      <CTASection
        eyebrow="Your file, not the average"
        title="Find the weak points before an officer does"
        subtitle="Tell us what you are applying for and whether you have been refused before. We will tell you what an officer is likely to question. Nobody can promise an approval, and we won’t."
        page="visa-approval-rates"
        service={SERVICE.VISIT_VISA}
        targetCountry="Canada"
        waMessage="Hi, I saw the Canada visa approval rates on your website and I’d like my case looked at."
      />
    </>
  );
}
