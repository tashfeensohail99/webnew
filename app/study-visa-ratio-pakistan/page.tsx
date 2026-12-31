import type { Metadata } from 'next';
import Link from 'next/link';
import { OnThisPage } from '@/components/OnThisPage';
import { CompareTable } from '@/components/CompareTable';
import { NumberTable } from '@/components/NumberTable';
import { Out, textLink as a } from '@/components/Out';
import { ReviewedBy } from '@/components/ReviewedBy';
import { PageHero, Section, SectionHeading, Callout, FAQ, CTASection, Prose, ShortAnswer } from '@/components/ui';
import { SCHENGEN_PK, approved, total } from '@/lib/schengen-pk';
import { SERVICE } from '@/lib/site';
import {
  AUSTRALIA,
  AUSTRALIA_SECTORS,
  EU_GRANTS,
  FINLAND,
  NEW_ZEALAND,
  STUDY_CHECKED,
  STUDY_SRC,
  UK,
  last,
  num,
  share,
  type Row,
} from '@/lib/study-ratios';

/**
 * "Study visa ratio from Pakistan", country by country.
 *
 * Written 16 December 2026 (batch 38). Every count is in lib/study-ratios.ts, which
 * says what each government counts. The rule of this page: a share appears only where
 * the government publishes approvals AND refusals for Pakistanis. Eurostat's permits
 * are grants, so they are never shown as a ratio. Countries whose own sites we could
 * not open (France, Spain, Lithuania, Ireland, Hungary) are described as "we found no
 * official ratio", not as "not published".
 *
 * Reasons are not given for the UK's fall, because the Home Office gives none by
 * country. Finland's expired cases are printed beside its notice about Doha without
 * claiming that one caused the other.
 *
 * Batch 57, 31 December 2026: a heading and a one-sentence answer for each country people
 * search by name, and two child pages, /uk and /australia. New facts, all read that day:
 * - Ireland: Department of Justice open data, long-stay visas by nationality to 31 October
 *   2026, recounted (src57/ratios/ireland). Long stay is every stay over 90 days: study,
 *   work and joining family together. Never call it a student ratio. "Granted" includes
 *   appeals won; "refused" is the first decision.
 * - Italy: foreign ministry yearbook 2026, table 2.51.6. Visas of every kind, handled and
 *   issued in Pakistan. It has no table by country and purpose, so no student figure.
 * - Sweden: Migration Agency, first permits granted by citizenship, column "Högre
 *   utbildning" (higher education), files of 15 December 2026.
 * - Eurostat's file was updated on 16 December 2026; every count in EU_GRANTS is unchanged.
 * The visit visa shares under Italy and Spain are from lib/schengen-pk.ts.
 */
const CHECKED = '31 December 2026';
const SRC = {
  ireland: 'https://data.gov.ie/dataset/visa-applications-and-decisions-year-and-nationality',
  irelandVisas: 'https://www.ireland.ie/en/dfa/visas-for-ireland/',
  italyYearbook: 'https://www.esteri.it/wp-content/uploads/2026/12/ANNUARIO_STATISTICO_integrale_2026_WEB.pdf',
  sweden: 'https://www.migrationsverket.se/om-migrationsverket/statistik/studier.html',
} as const;

/** Every long-stay visa Ireland decided for Pakistanis, not only students. */
const IRELAND_LONG: Row[] = [
  { period: '2023', approved: 3094, refused: 1299 },
  { period: '2024', approved: 3310, refused: 1996 },
  { period: '2025', approved: 3590, refused: 2261 },
  { period: 'Jan to Oct 2026', approved: 2288, refused: 2051 },
];
/** First permits for higher education granted to Pakistanis by Sweden's own agency. */
const SWEDEN = { y2025: 656, y2026: 899 } as const;
/** Visas of every kind at Italy's offices in Pakistan, 2025. */
const ITALY = { handled: 35421, issued: 28910 } as const;

/** Study permits given to Pakistanis, from the Eurostat table on this page. */
const permits = (name: string) => {
  const row = EU_GRANTS.find(([c]) => c === name);
  if (!row) throw new Error(`No Eurostat row for ${name}`);
  return { y2024: num(row[1]), y2025: num(row[2]) };
};

export const metadata: Metadata = {
  title: 'Study Visa Ratio from Pakistan 2026, by Country',
  description:
    'Study visa ratio for Pakistani students in official figures: UK, Australia, Finland and New Zealand, and what exists for Italy, Lithuania, Romania and Sweden.',
  alternates: { canonical: '/study-visa-ratio-pakistan' },
};

const Share = ({ row }: { row: Row }) => <strong className="text-ink-900">{share(row)}%</strong>;
const before = (rows: Row[]) => rows[rows.length - 2];

const FAQS = [
  {
    q: 'What is the UK study visa ratio for Pakistani students in 2026?',
    a: `The Home Office issued ${num(last(UK).approved)} Student visas to Pakistanis applying from abroad from January to September 2026 and refused ${num(last(UK).refused)}. That is ${share(last(UK))}% approved, down from ${share(before(UK))}% in 2025. Another ${num(last(UK).other ?? 0)} applications were withdrawn and are not in that share.`,
  },
  {
    q: 'What is Australia’s student visa ratio for Pakistan now?',
    a: `Australia granted ${share(last(AUSTRALIA))}% of the student visas it decided for Pakistanis applying from outside Australia from January to October 2026. It was ${share(before(AUSTRALIA))}% in 2025 and ${share(AUSTRALIA[2])}% in 2024. Research students do far better than people applying for vocational courses.`,
  },
  {
    q: 'What is the Italy study visa ratio for Pakistani students?',
    a: 'Nobody can tell you, because we found no official figure. Italy’s published shares are for short visits: about 61% of decisions in Pakistan were approvals in 2025. A consultant who quotes a study visa ratio for Italy should be able to show you where it came from.',
  },
  {
    q: 'What is the Lithuania or Romania study visa ratio from Pakistan?',
    a: 'We found no official ratio for either. The EU’s statistics office does count permits: in 2025, Lithuania gave 938 study permits to Pakistanis and Romania 93. That shows how many people got one, not how many were refused.',
  },
  {
    q: 'What is the Germany study visa ratio for Pakistan?',
    a: 'Germany’s government keeps refusal figures by country restricted, so there is no public ratio. The EU’s statistics office counted 7,027 study permits given to Pakistanis by Germany in 2025, the most of any EU country with figures.',
  },
  {
    q: 'Which country is easiest for a study visa from Pakistan?',
    a: 'The figures do not answer that. Each country counts a different group, and the students who applied were not the same. A course that fits your past studies, money you can explain and a clear plan matter more than the country’s average.',
  },
  {
    q: 'What is the Canada study visa ratio for Pakistan?',
    a: 'The last full-year student rate we found from Canada for Pakistan alone was 37%, for 2021. Its newer approval counts mix visits, study, work and extensions: 37% of all those it finished from January to October 2026 were approved.',
  },
];

export default function StudyVisaRatioPage() {
  return (
    <>
      <PageHero
        eyebrow="Official figures · Pakistani students"
        title={
          <>
            Study visa ratio from Pakistan: <span className="text-gold-300">what each country really publishes</span>
          </>
        }
        subtitle={`Four countries publish approvals and refusals for Pakistani students. For the rest, be careful with any percentage you are quoted. Figures read on ${STUDY_CHECKED} and ${CHECKED}.`}
      >
        <Link href="/book-consultation" className="btn btn-gold">
          Book a free consultation <span aria-hidden="true">→</span>
        </Link>
        <Link href="/visit-visa-ratio-pakistan" className="btn btn-ghost">
          Visit visa ratios
        </Link>
      </PageHero>
      <ShortAnswer question="Which countries approve the most study visas from Pakistan?">
        Only four publish full results for Pakistani students. In the latest figures, Finland approved{' '}
        {share(last(FINLAND))}% of those it decided, the UK {share(last(UK))}%, Australia {share(last(AUSTRALIA))}% and New
        Zealand {share(last(NEW_ZEALAND))}%. We found no official ratio for Italy, Germany, Sweden, Lithuania, Romania or
        Hungary, so ask where any figure for them comes from.
      </ShortAnswer>
      <OnThisPage path="/study-visa-ratio-pakistan" />

      {/* ===================== THE FOUR ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="The four official ratios"
          title="What is the study visa ratio for Pakistani students in 2026?"
          subtitle={`For Pakistani students, the newest official ratios are ${share(last(FINLAND))}% in Finland, ${share(last(UK))}% in the UK, ${share(last(AUSTRALIA))}% in Australia and ${share(last(NEW_ZEALAND))}% in New Zealand.`}
        />
        <NumberTable
          caption="Student visa decisions for Pakistanis by country, latest period"
          columns={['Country and period', 'Approved', 'Refused', 'Ratio', 'Before']}
          rows={(
            [
              ['Finland', FINLAND],
              ['United Kingdom', UK],
              ['Australia', AUSTRALIA],
              ['New Zealand', NEW_ZEALAND],
            ] as [string, Row[]][]
          ).map(([name, rows]) => ({
            label: (
              <>
                {name}
                <span className="block font-normal text-ink-500">{last(rows).period}</span>
              </>
            ),
            cells: [
              num(last(rows).approved),
              num(last(rows).refused),
              <Share key="s" row={last(rows)} />,
              `${share(before(rows))}% in ${before(rows).period}`,
            ],
          }))}
        />
        <Prose>
          <p>
            The ratio is approved out of approved plus refused. The counts are each government’s; the percentages are ours. Do not read this as a league table. The UK, Australian and New Zealand counts are for people applying
            from abroad. Finland’s is for first residence permits. New Zealand’s newest full table is for 2025.
          </p>
          <p>
            Two countries had many applications that ended with neither answer. In 2026 so far, {num(last(UK).other ?? 0)}{' '}
            were withdrawn in the UK and {num(last(FINLAND).other ?? 0)} expired in Finland. They are not in the ratio.
          </p>
        </Prose>
      </Section>

      {/* ===================== UK ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="United Kingdom"
          title="What is the UK study visa ratio for Pakistan?"
          subtitle={`The UK approved ${share(last(UK))}% of the Student visas it decided for Pakistanis from January to September 2026, down from ${share(before(UK))}% in 2025.`}
        />
        <NumberTable
          caption="UK Student visa decisions for Pakistani main applicants, by year"
          columns={['Period', 'Approved', 'Refused', 'Withdrawn', 'Ratio']}
          rows={UK.map((r) => ({
            label: r.period,
            cells: [num(r.approved), num(r.refused), num(r.other ?? 0), <Share key="s" row={r} />],
          }))}
        />
        <Prose>
          <p>
            These are main applicants who applied from outside the UK. The ratio by quarter, and what the figure leaves out, are on our page about the{' '}
            <Link href="/study-visa-ratio-pakistan/uk" className={a}>
              UK visa ratio for Pakistani students
            </Link>
            .
          </p>
          <p>
            The change is sharp. The ratio was above 90% until 2024, and the number of visas has fallen too. For all
            nationalities together it was still 95% in the first nine months of 2026.
          </p>
          <p>
            The <Out href={STUDY_SRC.uk}>Home Office tables</Out> give no reasons by country. Pakistan is not on the UK’s
            list of stopped countries, as our article on the{' '}
            <Link href="/blog/uk-visa-brake-pakistan" className={a}>
              UK visa brake
            </Link>{' '}
            explains. Money is checked strictly, so read the{' '}
            <Link href="/blog/uk-student-visa-funds-30-november-2026" className={a}>
              funds rules for students
            </Link>
            .
          </p>
          <p>
            Short English courses are a separate visa with a very different result. In 2025 the UK issued 5 to Pakistanis
            and refused 4,597.
          </p>
        </Prose>
      </Section>

      {/* ===================== AUSTRALIA ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Australia"
          title="What is the Australia study visa ratio for Pakistan?"
          subtitle={`Australia approved ${share(last(AUSTRALIA))}% of the student visas it decided for Pakistanis applying from abroad from January to October 2026, up from ${share(before(AUSTRALIA))}% in 2025.`}
        />
        <NumberTable
          caption="Australian student visa decisions for Pakistanis applying from outside Australia"
          columns={['Period', 'Approved', 'Refused', 'Ratio']}
          rows={AUSTRALIA.map((r) => ({ label: r.period, cells: [num(r.approved), num(r.refused), <Share key="s" row={r} />] }))}
        />
        <Prose>
          <h3>Does the type of course matter?</h3>
          <p>Yes, a great deal. These are the same students in 2025, by course. A few very small groups are left out.</p>
        </Prose>
        <NumberTable
          caption="Australian student visa decisions for Pakistanis in 2025, by type of course"
          columns={['Course', 'Approved', 'Refused', 'Ratio']}
          rows={AUSTRALIA_SECTORS.map((r) => ({
            label: r.period,
            cells: [num(r.approved), num(r.refused), <Share key="s" row={r} />],
          }))}
        />
        <Prose>
          <p>
            You may see higher figures elsewhere. The <Out href={STUDY_SRC.australia}>Department of Home Affairs</Out>{' '}
            usually counts family members and people already in Australia as well, which gives 56% for 2025 instead of{' '}
            {share(AUSTRALIA[3])}%. The{' '}
            <Link href="/study-visa-ratio-pakistan/australia" className={a}>
              Australia visa ratio for Pakistani students
            </Link>{' '}
            has the 2026 figures by quarter and by course.
          </p>
        </Prose>
      </Section>

      {/* ===================== FINLAND / NZ ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Finland and New Zealand"
          title="What are the Finland and New Zealand study visa ratios?"
          subtitle={`Finland approved ${share(last(FINLAND))}% of first study permits for Pakistanis from January to November 2026, and New Zealand ${share(last(NEW_ZEALAND))}% of student visas in 2025.`}
        />
        <NumberTable
          caption="Finnish and New Zealand student decisions for Pakistanis"
          columns={['Country and period', 'Approved', 'Refused', 'Ratio']}
          rows={[...FINLAND.map((r) => ['Finland', r] as const), ...NEW_ZEALAND.map((r) => ['New Zealand', r] as const)].map(
            ([name, r]) => ({
              label: `${name}, ${r.period}`,
              cells: [num(r.approved), num(r.refused), <Share key="s" row={r} />],
            }),
          )}
        />
        <Prose>
          <p>
            Finland has a practical problem in 2026. Pakistani applicants must prove their identity in Doha. Finland said in
            July that they <Out href={STUDY_SRC.finlandDoha}>could not travel there</Out>, because Qatar had not yet decided their
            visas. {num(last(FINLAND).other ?? 0)} applications expired from January to November. Ask about this
            before you pay a Finnish university.
          </p>
          <p>
            The sources are the <Out href={STUDY_SRC.finland}>Finnish Immigration Service</Out> and{' '}
            <Out href={STUDY_SRC.newZealand}>Immigration New Zealand</Out>. New Zealand prints 45% for 2025, because it
            divides by every application, including nine with neither result.
          </p>
        </Prose>
      </Section>

      {/* ===================== NO RATIO ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="No official ratio"
          title="What about Italy, Germany, Sweden, Lithuania and Romania?"
          subtitle="We found no official study visa ratio for Pakistanis from these countries. What exists, except for Italy, is a count of the permits they gave, up to 2025."
        />
        <NumberTable
          caption="Study permits given to Pakistanis by EU countries, 2024 and 2025"
          columns={['Country', 'Permits in 2024', 'Permits in 2025']}
          rows={EU_GRANTS.map(([c, p, n]) => ({ label: c, cells: [num(p), <strong key="n" className="text-ink-900">{num(n)}</strong>] }))}
        />
        <Prose>
          <p>
            These come from <Out href={STUDY_SRC.eurostat}>Eurostat</Out>, the EU’s statistics office. They count approvals
            only. A large number can mean that many people applied, not that approval is easy. Italy, Ireland and Greece
            show 0 for every nationality, and Denmark is blank, so their real numbers are not there.
          </p>
        </Prose>
        <CompareTable
          caption="Why there is no study visa ratio for some countries"
          columns={['Country', 'What we found']}
          rows={[
            {
              label: 'Germany',
              cells: [
                <>
                  The government told parliament that refusal figures by country are{' '}
                  <Out href={STUDY_SRC.germany}>restricted</Out>. There is no public ratio.
                </>,
              ],
            },
            {
              label: 'Italy',
              cells: [
                <>
                  Its public shares are for short visits only. See our{' '}
                  <Link href="/europe/italy-visa-pakistan" className={a}>
                    Italy visa guide
                  </Link>
                  .
                </>,
              ],
            },
            { label: 'Sweden', cells: ['Its immigration agency publishes permits granted by citizenship, not refusals'] },
            {
              label: 'Norway',
              cells: [
                <>
                  It prints <Out href={STUDY_SRC.norway}>56% for 2025</Out>, but only 73 of those 178 permits were for
                  students. The rest were mostly for extra training and research.
                </>,
              ],
            },
            {
              label: 'Canada',
              cells: [
                <>
                  The last student rate for Pakistan was 37%, for 2021. Newer figures are on our{' '}
                  <Link href="/canada-visa-ratio-pakistan" className={a}>
                    Canada visa ratio page
                  </Link>
                  .
                </>,
              ],
            },
          ]}
        />
      </Section>

      {/* ===================== BY COUNTRY ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Lithuania"
          title="What is the Lithuania study visa ratio from Pakistan?"
          subtitle={`There is no official Lithuania study visa ratio for Pakistan that we could find. Lithuania gave Pakistanis ${permits('Lithuania').y2025} study permits in 2025, up from ${permits('Lithuania').y2024} in 2024.`}
        />
        <p className="mt-4 max-w-3xl text-ink-600 text-pretty">
          The count is from Eurostat, in the table above. It does not say how many Pakistanis were refused, so no percentage can be worked out.
        </p>

        <div className="mt-16">
          <SectionHeading
            eyebrow="Romania"
            title="What is the Romania study visa ratio from Pakistan?"
            subtitle={`There is no official Romania study visa ratio for Pakistan that we could find. Romania gave Pakistanis only ${permits('Romania').y2025} study permits in 2025, and ${permits('Romania').y2024} in 2024.`}
          />
          <p className="mt-4 max-w-3xl text-ink-600 text-pretty">
            That is a very small number. If an agent tells you Romania is “100% visa ratio”, ask for the government page that says so.
          </p>
        </div>

        <div className="mt-16">
          <SectionHeading
            eyebrow="Hungary"
            title="What is the Hungary visa ratio for Pakistani students?"
            subtitle={`There is no official Hungary student visa ratio for Pakistan that we could find. Hungary gave Pakistanis ${permits('Hungary').y2025} study permits in 2025, down from ${permits('Hungary').y2024} in 2024.`}
          />
        </div>

        <div className="mt-16">
          <SectionHeading
            eyebrow="Poland"
            title="What is the Poland study visa ratio from Pakistan?"
            subtitle={`There is no official Poland study visa ratio for Pakistan that we could find. Poland gave Pakistanis ${permits('Poland').y2025} study permits in 2025, and ${permits('Poland').y2024} in 2024.`}
          />
        </div>
      </Section>

      <Section tone="paper">
        <SectionHeading
          eyebrow="Sweden"
          title="What is the Sweden study visa ratio from Pakistan?"
          subtitle={`There is no official Sweden study visa ratio for Pakistan that we could find. Sweden gave Pakistanis ${num(SWEDEN.y2026)} first permits for higher education from January to November 2026, against ${num(SWEDEN.y2025)} in all of 2025.`}
        />
        <p className="mt-4 max-w-3xl text-ink-600 text-pretty">
          Those counts are from the <Out href={SRC.sweden}>Swedish Migration Agency</Out>, which lists permits given, not refusals. Eurostat’s own count for
          2025 is {permits('Sweden').y2025}. More permits can simply mean more applicants.
        </p>

        <div className="mt-16">
          <SectionHeading
            eyebrow="Italy"
            title="What is the Italy visa ratio for Pakistani students?"
            subtitle="There is no official Italy student visa ratio for Pakistan that we could find. Eurostat has no real count of Italian study permits for Pakistanis either."
          />
          <p className="mt-4 max-w-3xl text-ink-600 text-pretty">
            Italy’s foreign ministry counts every kind of visa together. In 2025 its offices in Pakistan handled {num(ITALY.handled)} applications and issued{' '}
            {num(ITALY.issued)} visas, says its <Out href={SRC.italyYearbook}>2026 yearbook</Out>. That mixes visits, work, family and study. For visit visas alone, Italy
            approved {approved(SCHENGEN_PK.italy.y2025)} of its decisions in 2025.
          </p>
        </div>

        <div className="mt-16">
          <SectionHeading
            eyebrow="Spain"
            title="What is the Spain study visa ratio from Pakistan?"
            subtitle={`There is no official Spain study visa ratio for Pakistan that we could find. Spain gave Pakistanis ${permits('Spain').y2025} study permits in 2025, down from ${permits('Spain').y2024} in 2024.`}
          />
          <p className="mt-4 max-w-3xl text-ink-600 text-pretty">
            The {approved(SCHENGEN_PK.spain.y2025)} you may see for Spain is for short visits in 2025, not for students.
          </p>
        </div>

        <div className="mt-16">
          <SectionHeading
            eyebrow="Austria"
            title="What is the Austria study visa ratio from Pakistan?"
            subtitle={`There is no official Austria study visa ratio for Pakistan that we could find. Austria gave Pakistanis ${permits('Austria').y2025} study permits in 2025, down from ${permits('Austria').y2024} in 2024.`}
          />
        </div>

        <div className="mt-16">
          <SectionHeading
            eyebrow="France and Germany"
            title="What is the France or Germany study visa ratio from Pakistan?"
            subtitle={`We found no public study visa ratio for Pakistan from France or Germany. In 2025 Germany gave Pakistanis ${permits('Germany').y2025} study permits and France ${permits('France').y2025}.`}
          />
          <p className="mt-4 max-w-3xl text-ink-600 text-pretty">
            Both gave more than in 2024, when Germany gave {permits('Germany').y2024} and France {permits('France').y2024}. For short visits, each Schengen office in Pakistan
            has an official ratio. See the{' '}
            <Link href="/europe/easiest-schengen-visa-pakistan" className={a}>
              Schengen visa ratios
            </Link>
            , which came to {approved(total('y2025'))} for all offices in Pakistan in 2025.
          </p>
        </div>
      </Section>

      <Section tone="alt">
        <SectionHeading
          eyebrow="Ireland"
          title="What is the Ireland visa ratio for Pakistani students?"
          subtitle={`We found no student-only ratio from Ireland for Pakistan. Ireland approved ${share(last(IRELAND_LONG))}% of all long-stay visas it decided for Pakistanis from January to October 2026.`}
        />
        <NumberTable
          caption="Irish long-stay visa decisions for Pakistanis: study, work and family together"
          columns={['Period', 'Approved', 'Refused', 'All long-stay ratio']}
          rows={IRELAND_LONG.map((r) => ({ label: r.period, cells: [num(r.approved), num(r.refused), <Share key="s" row={r} />] }))}
        />
        <Prose>
          <p>
            <strong>Long stay is not only students.</strong> It means <Out href={SRC.irelandVisas}>more than 90 days</Out>, so it also counts people going to work or to join
            family. The student share could be higher or lower, and this file does not show it.
          </p>
          <p>
            The counts are in the <Out href={SRC.ireland}>Department of Justice open data</Out>, to 31 October 2026. Visas won on appeal are added to the approved side. For
            short trips, see the{' '}
            <Link href="/visit-visa-ratio-pakistan" className={a}>
              visit visa ratio by country
            </Link>
            .
          </p>
        </Prose>
      </Section>

      {/* ===================== HOW TO USE ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Before you choose"
          title="How should you use a visa ratio?"
          subtitle="For Pakistani students, a visa ratio is a warning sign, not a reason to pick a country."
        />
        <Prose>
          <ul>
            <li>Ask for the source. A real figure has a government name, a period and a count of refusals.</li>
            <li>Be careful with “100% visa ratio”. None of the official figures we found is close to that in 2026.</li>
            <li>Choose a course that follows from what you have already studied or worked in.</li>
            <li>Show money that is yours or your family’s and has a history you can explain.</li>
            <li>Declare every earlier refusal, from any country.</li>
          </ul>
          <p>
            Comparing with Canada? Start with our guides to the{' '}
            <Link href="/study-in-canada/study-permit" className={a}>
              Canadian study permit
            </Link>{' '}
            and the usual{' '}
            <Link href="/study-in-canada/refusals" className={a}>
              reasons for refusal
            </Link>
            .
          </p>
        </Prose>
        <div className="mx-auto max-w-3xl">
          <Callout title="The ratio is not your chance">
            <p>It describes other people’s files. Yours is decided on its own facts, and nobody can promise the result.</p>
          </Callout>
        </div>
      </Section>

      {/* ===================== FAQ ===================== */}
      <Section tone="alt">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about study visa ratios?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
        <div className="mx-auto mt-10 max-w-3xl">
          <ReviewedBy updated={CHECKED} />
        </div>
      </Section>

      <CTASection
        eyebrow="Studying in Canada"
        title="Find out what a Canadian officer would question in your study plan"
        subtitle="Tell us your last qualification, the course you want and how you will pay. The first consultation is free, and we will say so if the plan is weak. For the UK, Australia and Europe this page is a free guide: we do not handle those study visas."
        page="study-visa-ratio"
        service={SERVICE.STUDY_VISA}
        waMessage="Hi, I read about study visa ratios for Pakistani students and I’d like my plan for Canada looked at."
      />
    </>
  );
}
