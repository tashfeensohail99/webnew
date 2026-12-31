import type { Metadata } from 'next';
import Link from 'next/link';
import { CompareTable } from '@/components/CompareTable';
import { MidPagePrompt } from '@/components/MidPagePrompt';
import { NumberTable } from '@/components/NumberTable';
import { OnThisPage } from '@/components/OnThisPage';
import { Out, textLink as a } from '@/components/Out';
import { ReviewedBy } from '@/components/ReviewedBy';
import { TimeBars } from '@/components/tools/TimeBars';
import { PageHero, Section, SectionHeading, Callout, CTASection, FAQ, Prose, ShortAnswer } from '@/components/ui';
import { gbp, gbpInPkr } from '@/lib/abroad-fees';
import { AUSTRALIA, STUDY_SRC, UK, last, num, share, type Row } from '@/lib/study-ratios';

/**
 * UK visa ratio for Pakistani students (batch 57, 31 December 2026). Guide only: the firm
 * does not handle UK study visas, so the page says where to apply and stops.
 *
 * Yearly counts are in lib/study-ratios.ts. QUARTERS and ALL_COUNTRIES are from the same
 * Home Office file (entry clearance visa outcomes, data to September 2026, sheet
 * Data_Vis_D02: Student subgroup, main applicants), recounted on 31 December 2026. The four
 * quarters of 2025 add up to the year in lib, and the three of 2026 to its nine months.
 * Dependants and short-term study are from that file too.
 *
 * Read again on 31 December 2026: the Home Office study release of 26 November 2026, the
 * sponsor compliance guidance (paragraphs 2.14 and 2.16), the visa brake page, Appendix
 * Student ST 3.3 and GOV.UK's Student visa money page. The compliance page is stamped
 * 31 December 2026, but that day's change was to two other guides; its text is version
 * 06/2026, in use since 1 June 2026. All recounted and re-read on 1 January 2027.
 *
 * Ours: every percentage, the sum that counts withdrawn applications, and the point that a
 * university may check applicants harder. The Home Office gives no reason for Pakistan, and
 * names no country when it says some universities have cut back. Keep it that way.
 *
 * RE-CHECK every three months: next data about late February 2027.
 */
const CHECKED = '31 December 2026';

const SRC = {
  release: 'https://www.gov.uk/government/statistics/immigration-system-statistics-year-ending-september-2026/why-do-people-come-to-the-uk-study',
  compliance: 'https://www.gov.uk/government/publications/student-sponsor-guidance/student-sponsor-compliance-accessible',
  brake: 'https://www.gov.uk/guidance/visa-brake-changes-to-the-uk-visa-system',
  apply: 'https://www.gov.uk/student-visa',
  money: 'https://www.gov.uk/student-visa/money',
} as const;

const QUARTERS: Row[] = [
  { period: 'Jan to Mar 2025', approved: 7780, refused: 474, other: 370 },
  { period: 'Apr to Jun 2025', approved: 5812, refused: 330, other: 80 },
  { period: 'Jul to Sep 2025', approved: 14248, refused: 956, other: 29 },
  { period: 'Oct to Dec 2025', approved: 2624, refused: 1851, other: 350 },
  { period: 'Jan to Mar 2026', approved: 2162, refused: 1466, other: 2867 },
  { period: 'Apr to Jun 2026', approved: 575, refused: 299, other: 255 },
  { period: 'Jul to Sep 2026', approved: 4720, refused: 1184, other: 255 },
];
/** Every nationality together, same filters. */
const ALL_COUNTRIES = {
  y2025: { period: '2025', approved: 393712, refused: 14578 },
  y2026: { period: 'Jan to Sep 2026', approved: 277308, refused: 14946 },
} as const;
/** Pakistani dependants of students, January to September 2026. */
const FAMILY = { approved: 581, refused: 143 } as const;
/** Pounds a month to live on, for up to nine months. */
const MONEY = { london: 1570, elsewhere: 1203 } as const;

const NOW = last(UK);
const Y2025 = UK[UK.length - 2];
const Y2024 = UK[UK.length - 3];
const WITHDRAWN = NOW.other ?? 0;
const withWithdrawn = Math.round((100 * NOW.approved) / (NOW.approved + NOW.refused + WITHDRAWN));
const [, , SUMMER25, AUTUMN25, WINTER26, , SUMMER26] = QUARTERS;

export const metadata: Metadata = {
  title: 'UK Visa Ratio for Pakistani Students 2026',
  description: `UK visa ratio for Pakistani students: ${share(NOW)}% of Student visas decided from January to September 2026 were approved, down from ${share(Y2025)}% in 2025. Each year and quarter.`,
  alternates: { canonical: '/study-visa-ratio-pakistan/uk' },
};

const Share = ({ row }: { row: Row }) => <strong className="text-ink-900">{share(row)}%</strong>;

const FAQS = [
  {
    q: 'What is the UK student visa refusal rate for Pakistan?',
    a: `${100 - share(NOW)}% of decisions from January to September 2026: ${num(NOW.refused)} refusals against ${num(NOW.approved)} visas. In 2025 it was ${100 - share(Y2025)}%. Withdrawn applications are not in either figure.`,
  },
  {
    q: 'How many Pakistani students got a UK visa in 2025?',
    a: `${num(Y2025.approved)} main applicants applying from outside the UK, down from ${num(Y2024.approved)} in 2024. From January to September 2026 it was ${num(NOW.approved)}.`,
  },
  {
    q: 'Has the UK stopped student visas for Pakistan?',
    a: `No. The UK’s “visa brake” stops Student visas for four nationalities: Afghanistan, Cameroon, Myanmar and Sudan. Pakistan was not on that list on ${CHECKED}. GOV.UK says all other applications are processed as normal.`,
  },
  {
    q: 'Is the UK easier than Australia for Pakistani students?',
    a: `You cannot tell from the ratios. The UK approved ${share(NOW)}% in January to September 2026 and Australia ${share(last(AUSTRALIA))}% in January to October 2026, but the students, courses and rules were different. Pick a course that follows from your past studies and that you can pay for.`,
  },
  {
    q: 'Can an agent get me a UK study visa with a 100% ratio?',
    a: 'No agent decides your visa. The Home Office does, and its own figures for Pakistan are far below 100%. Ask where any percentage comes from, and pay your university directly.',
  },
  {
    q: 'When will the next UK student visa figures come out?',
    a: 'About late February 2027. The Home Office publishes this table every three months. The 2026 numbers are still provisional and can be corrected.',
  },
  {
    q: 'UK ka student visa ratio kitna hai?',
    a: `January se September 2026 tak UK ne Pakistani students ke ${share(NOW)}% faislon mein visa diya. 2025 mein yeh ${share(Y2025)}% tha. Is mein wapas li gayi applications shamil nahi hain. Yeh doosre logon ka result hai, is se aap ke visa ka pata nahi chalta.`,
  },
];

export default function UkStudyVisaRatioPage() {
  return (
    <>
      <PageHero
        eyebrow="Official figures · UK Student visa"
        title={
          <>
            UK visa ratio for Pakistani students: <span className="text-gold-300">every year and every quarter</span>
          </>
        }
        subtitle={`Counted from the Home Office’s own file, with data to September 2026. Read on ${CHECKED}. This is a free guide: we do not handle UK study visas.`}
      >
        <Link href="/study-visa-ratio-pakistan" className="btn btn-gold">
          Compare other countries <span aria-hidden="true">→</span>
        </Link>
        <Link href="/uk/visa-fees-pakistan" className="btn btn-ghost">
          UK visa fees in rupees
        </Link>
      </PageHero>
      <ShortAnswer question="What is the UK visa ratio for Pakistani students?">
        The UK approved {share(NOW)}% of the Student visas it decided for Pakistanis from January to September 2026: {num(NOW.approved)} approved and {num(NOW.refused)}{' '}
        refused. It was {share(Y2025)}% in 2025 and {share(Y2024)}% in 2024. Another {num(WITHDRAWN)} applications were withdrawn in 2026 and are not in the ratio. It
        describes past applicants, not your own chance.
      </ShortAnswer>
      <OnThisPage path="/study-visa-ratio-pakistan/uk" />

      <Section tone="paper">
        <SectionHeading
          eyebrow="Year by year"
          title="What is the UK study visa ratio for Pakistan in 2026?"
          subtitle={`For Pakistani students, the UK study visa ratio was ${share(NOW)}% from January to September 2026, down from ${share(Y2025)}% in 2025.`}
        />
        <div className="mt-10 max-w-3xl">
          <TimeBars
            caption="Share of UK Student visa decisions for Pakistanis that were approvals, by year"
            max={100}
            bars={UK.map((r) => ({
              label: r === NOW ? '2026 so far' : r.period,
              value: share(r),
              text: `${share(r)}%`,
              strong: r === NOW,
            }))}
          />
        </div>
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
            The counts are from the <Out href={STUDY_SRC.uk}>Home Office tables</Out>. The ratio is our sum: approved, divided by approved plus refused. The
            withdrawn column for 2022 includes one lapsed case.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading
          eyebrow="The trend"
          title="Is the UK student visa ratio for Pakistan going up or down?"
          subtitle={`Over a year it is down: the UK approved ${share(SUMMER26)}% for Pakistanis in July to September 2026, against ${share(SUMMER25)}% in the same months of 2025.`}
        />
        <NumberTable
          caption="UK Student visa decisions for Pakistani main applicants, by quarter"
          columns={['Quarter', 'Approved', 'Refused', 'Withdrawn', 'Ratio']}
          rows={QUARTERS.map((r) => ({
            label: r.period,
            cells: [num(r.approved), num(r.refused), num(r.other ?? 0), <Share key="s" row={r} />],
          }))}
        />
        <Prose>
          <p>
            The drop came suddenly, in October to December 2025, when the ratio fell to {share(AUTUMN25)}%. It has climbed in each quarter since, but it is not back to
            where it was. In January to March 2026 more Pakistani applications were withdrawn ({num(WINTER26.other ?? 0)}) than approved ({num(WINTER26.approved)}).
          </p>
          <p>
            Far fewer Pakistanis are getting a visa too. July to September is the main season. It brought {num(SUMMER26.approved)} visas in 2026, against{' '}
            {num(SUMMER25.approved)} in 2025.
          </p>
          <p>
            Other countries did not fall the same way. For all nationalities together the UK approved {share(ALL_COUNTRIES.y2026)}% in the first nine months of 2026 and{' '}
            {share(ALL_COUNTRIES.y2025)}% in 2025.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading
          eyebrow="The reasons"
          title="Why did the UK visa ratio for Pakistani students fall?"
          subtitle="The Home Office has given no reason for the fall in the UK ratio for Pakistan, so nobody can say for certain. Two official facts help to explain the pressure."
        />
        <Prose>
          <p>
            <strong>Universities now have a stricter limit.</strong> For checks since 1 June 2026, a university must keep its visa refusals{' '}
            <Out href={SRC.compliance}>under 5%</Out>. Before, it was under 10%.
          </p>
          <p>
            <strong>Some universities have cut back.</strong> The Home Office’s <Out href={SRC.release}>November 2026 report</Out> says these rules, together with its
            credibility checks, led some of them to reduce their sponsorship “in certain countries”. It does not name the countries. The same report says study visas for
            Pakistani students fell 72% in the year to September 2026.
          </p>
          <p>
            So expect a university to check you before it gives you a CAS, the confirmation you need to apply. It may ask for your bank papers or hold an interview. That
            is our reading, not a rule.
          </p>
          <p>
            Pakistan is not banned. The <Out href={SRC.brake}>visa brake</Out> covers four other countries. Our article on the{' '}
            <Link href="/blog/uk-visa-brake-pakistan" className={a}>
              UK visa brake and Pakistan
            </Link>{' '}
            explains it.
          </p>
        </Prose>
      </Section>

      <MidPagePrompt />

      <Section tone="alt">
        <SectionHeading
          eyebrow="What is counted"
          title="What does the UK study visa ratio count, and what is left out?"
          subtitle="The UK ratio counts Pakistani nationals who applied from outside the UK for their own Student visa and got a yes or a no."
        />
        <CompareTable
          caption="What is inside and outside the UK Student visa ratio for Pakistanis"
          columns={['Group', 'In the ratio?', 'The numbers']}
          rows={[
            { label: 'Students applying from abroad', cells: ['Yes', 'By nationality, so Pakistanis who live in the Gulf or elsewhere are included'] },
            {
              label: 'Withdrawn applications',
              cells: [
                'No',
                `${num(WITHDRAWN)} from January to September 2026. If you add them, ${withWithdrawn}% of the finished applications ended in a visa. That sum is ours`,
              ],
            },
            {
              label: 'Husband, wife and children',
              cells: ['No', `${num(FAMILY.approved)} approved and ${num(FAMILY.refused)} refused from January to September 2026`],
            },
            { label: 'English courses of 6 to 11 months', cells: ['No, it is a separate visa', 'In 2025 the UK approved 5 for Pakistanis and refused 4,597'] },
            { label: 'Extensions inside the UK', cells: ['No', 'They are in another Home Office table'] },
          ]}
        />
      </Section>

      <Section tone="paper">
        <SectionHeading
          eyebrow="Your file"
          title="What can the UK ratio not tell a Pakistani student?"
          subtitle="The UK ratio cannot tell you your own chance. It describes Pakistanis whose files were decided up to September 2026, not yours."
        />
        <Prose>
          <ul>
            <li>It does not show results by university, course, degree level or city.</li>
            <li>It gives no refusal reasons.</li>
            <li>The 2026 figures are provisional.</li>
          </ul>
          <p>
            What you control is the file. You need a CAS from a university with a student sponsor licence, and money for any fees still unpaid. You also need {gbp(MONEY.london)} a month (
            {gbpInPkr(MONEY.london)}) to study in London, or {gbp(MONEY.elsewhere)} ({gbpInPkr(MONEY.elsewhere)}) elsewhere, for up to nine months. The{' '}
            <Out href={SRC.money}>money must sit in the account</Out> for 28 days in a row.
          </p>
          <p>
            Our article on the{' '}
            <Link href="/blog/uk-student-visa-funds-30-november-2026" className={a}>
              UK student funds rules
            </Link>{' '}
            shows the common mistakes. You apply yourself, online, on <Out href={SRC.apply}>GOV.UK</Out>.
          </p>
        </Prose>
        <div className="mx-auto mt-2 max-w-3xl">
          <Callout title="Declare every old refusal">
            <p>A refusal from any country should be on your form if it asks. A wrong answer can hurt you more than the refusal itself.</p>
          </Callout>
        </div>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about UK student visas from Pakistan?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
      </Section>

      <Section tone="paper" size="sm">
        <SectionHeading eyebrow="Read it at the source" title="Where do these UK figures come from?" subtitle={`We read these on ${CHECKED}. If one has changed, follow it, not us.`} />
        <Prose>
          <ul>
            <li>
              Home Office: <Out href={STUDY_SRC.uk}>immigration statistics data tables</Out>, entry clearance visa outcomes to September 2026, published 26 November 2026
            </li>
            <li>
              Home Office: <Out href={SRC.release}>Why do people come to the UK? Study</Out>, 26 November 2026
            </li>
            <li>
              UK Visas and Immigration: <Out href={SRC.compliance}>Student sponsor compliance guidance</Out>, the version in use since 1 June 2026
            </li>
            <li>
              GOV.UK: <Out href={SRC.brake}>visa brake</Out>, updated 26 March 2026, and <Out href={SRC.money}>money for a Student visa</Out>
            </li>
          </ul>
          <p>
            Other countries: the{' '}
            <Link href="/study-visa-ratio-pakistan" className={a}>
              study visa ratio by country
            </Link>{' '}
            and the{' '}
            <Link href="/study-visa-ratio-pakistan/australia" className={a}>
              Australia ratio for Pakistani students
            </Link>
            . For a short trip, see the{' '}
            <Link href="/visit-visa-ratio-pakistan" className={a}>
              visit visa ratios
            </Link>
            .
          </p>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <ReviewedBy updated={CHECKED} />
        </div>
      </Section>

      <CTASection
        title="Thinking about Canada, or a visit abroad?"
        subtitle="We do not handle UK study visas, and this page is a free guide. For Canada, or for a visit visa, tell us your situation and we will say what your file needs."
        page="study-visa-ratio-uk"
        targetCountry="Not decided"
        waMessage="Hi, I read your page on the UK student visa ratio and I have a question about my options."
      />
    </>
  );
}
