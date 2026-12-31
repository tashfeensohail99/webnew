import type { Metadata } from 'next';
import Link from 'next/link';
import { MidPagePrompt } from '@/components/MidPagePrompt';
import { NumberTable } from '@/components/NumberTable';
import { OnThisPage } from '@/components/OnThisPage';
import { Out, textLink as a } from '@/components/Out';
import { ReviewedBy } from '@/components/ReviewedBy';
import { TimeBars } from '@/components/tools/TimeBars';
import { PageHero, Section, SectionHeading, Callout, CTASection, FAQ, Prose, ShortAnswer } from '@/components/ui';
import { AUSTRALIA, AUSTRALIA_SECTORS, STUDY_SRC, UK, last, num, share, type Row } from '@/lib/study-ratios';
import { audInPkr } from '@/lib/visit-fees';

/**
 * Australia visa ratio for Pakistani students (batch 57, 31 December 2026). Guide only:
 * the firm does not handle Australian study visas, so the page says where to apply and stops.
 *
 * Yearly counts and the 2025 course table are in lib/study-ratios.ts. The other counts here
 * are from the same Home Affairs file (BP0015, student visa grant rates to 31 October 2026,
 * saved on 16 December 2026), recounted from its raw records on 31 December 2026: Pakistani
 * citizens, month of decision. "Applying from abroad" is primary applicants outside
 * Australia. The recount gives the same yearly numbers as lib.
 *
 * data.gov.au was closed on 31 December 2026, "expected to be back online from 9am
 * 4 January 2027", so a newer file could not be checked. Look then.
 *
 * Read on 31 December 2026: Home Affairs' Student visa page (fee; updated 4 December 2026)
 * and its Genuine Student requirement page (updated 24 September 2026). The living-cost
 * amount is not printed: that page would not open.
 *
 * Ours: every percentage on the page except the tourist figure in the FAQ, which Home
 * Affairs prints (report BR0112 to 30 June 2026), and the rupee guide. RE-CHECK monthly.
 */
const CHECKED = '31 December 2026';

const SRC = {
  apply: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500',
  genuine: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500/genuine-student-requirement',
} as const;

/** Australian dollars, "From AUD2,500.00", Student visa (subclass 500). */
const FEE = 2500;
const aud = `AUD ${num(FEE)}`;

const QUARTERS: Row[] = [
  { period: 'Jan to Mar 2025', approved: 374, refused: 350 },
  { period: 'Apr to Jun 2025', approved: 401, refused: 468 },
  { period: 'Jul to Sep 2025', approved: 344, refused: 244 },
  { period: 'Oct to Dec 2025', approved: 437, refused: 478 },
  { period: 'Jan to Mar 2026', approved: 645, refused: 417 },
  { period: 'Apr to Jun 2026', approved: 561, refused: 412 },
  { period: 'Jul to Sep 2026', approved: 503, refused: 484 },
  { period: 'October 2026', approved: 166, refused: 98 },
];
/** January to October 2026, applying from abroad, by type of course. */
const COURSES_2026 = {
  research: { period: 'Research degree', approved: 205, refused: 14 },
  university: { period: 'Other university courses', approved: 1523, refused: 931 },
  english: { period: 'English language only', approved: 29, refused: 165 },
  vocational: { period: 'Vocational courses', approved: 42, refused: 294 },
} as const;
/** January to October 2026, every Pakistani student visa decision by group. */
const GROUPS: Row[] = [
  { period: 'Students applying from abroad', approved: 1875, refused: 1411 },
  { period: 'Family members applying from abroad', approved: 651, refused: 305 },
  { period: 'Students already in Australia', approved: 2718, refused: 1344 },
  { period: 'Family members already in Australia', approved: 360, refused: 143 },
];
const EVERYONE: Row = { period: 'Everyone together', approved: 5604, refused: 3203 };
const EVERYONE_2025: Row = { period: '2025', approved: 6206, refused: 4840 };
/** All nationalities, students applying from abroad. */
const WORLD = {
  y2025: { period: '2025', approved: 200767, refused: 28353 },
  y2026: { period: 'Jan to Oct 2026', approved: 120077, refused: 46162 },
} as const;
/** Pakistan, the same group before the pandemic. */
const Y2019: Row = { period: '2019', approved: 3975, refused: 976 };

const NOW = last(AUSTRALIA);
const Y2025 = AUSTRALIA[AUSTRALIA.length - 2];
const Y2024 = AUSTRALIA[AUSTRALIA.length - 3];
const Y2023 = AUSTRALIA[AUSTRALIA.length - 4];
const LAST_QUARTER = QUARTERS[QUARTERS.length - 2];
const [RESEARCH_2025, UNIVERSITY_2025, VOCATIONAL_2025] = AUSTRALIA_SECTORS;

export const metadata: Metadata = {
  title: 'Australia Visa Ratio for Pakistani Students 2026',
  description: `Australia visa ratio for Pakistani students: ${share(NOW)}% approved from January to October 2026, up from ${share(Y2025)}% in 2025. By year, by quarter and by type of course.`,
  alternates: { canonical: '/study-visa-ratio-pakistan/australia' },
};

const Share = ({ row }: { row: Row }) => <strong className="text-ink-900">{share(row)}%</strong>;

const FAQS = [
  {
    q: 'What is the Australia student visa refusal rate for Pakistan?',
    a: `${100 - share(NOW)}% of decisions from January to October 2026, for students applying from outside Australia: ${num(NOW.refused)} refusals against ${num(NOW.approved)} visas. In 2024 it was ${100 - share(Y2024)}%.`,
  },
  {
    q: 'What was the Australia student visa ratio for Pakistan in 2025?',
    a: `${share(Y2025)}% for students applying from outside Australia: ${num(Y2025.approved)} approved and ${num(Y2025.refused)} refused. With family members and people already in Australia it was ${share(EVERYONE_2025)}%.`,
  },
  {
    q: 'Was the Australia ratio ever higher for Pakistanis?',
    a: `Yes. In 2019 Australia approved ${share(Y2019)}% of students applying from outside the country. It fell to ${share(AUSTRALIA[0])}% in 2022 and ${share(Y2024)}% in 2024, and has risen since.`,
  },
  {
    q: 'Is Australia or the UK easier for a Pakistani student?',
    a: `The ratios cannot answer that. Australia approved ${share(NOW)}% in January to October 2026 and the UK ${share(last(UK))}% in January to September 2026. Different students applied, for different courses, under different rules.`,
  },
  {
    q: 'Is the Australia visit visa ratio the same as the student ratio?',
    a: 'No. They are separate visas with separate figures. Australia approved 55.2% of tourist visa decisions for Pakistanis from April to June 2026, on the government’s own count.',
  },
  {
    q: 'How often does Australia update these figures?',
    a: 'About once a month. This page uses the file to 31 October 2026. The government’s data site was closed at the end of December 2026 and said it expected to reopen on 4 January 2027.',
  },
  {
    q: 'Australia ka student visa kitne ka hai?',
    a: `Australia ke student visa ki sarkari fee ${aud} se shuru hoti hai, yani taqreeban ${audInPkr(FEE).replace('about ', '')}. Is mein university ki fees, insurance aur rehne ka kharcha shamil nahi. Apply karne se pehle Home Affairs ki website par fee dobara check karein.`,
  },
];

export default function AustraliaStudyVisaRatioPage() {
  return (
    <>
      <PageHero
        eyebrow="Official figures · Australia student visa"
        title={
          <>
            Australia visa ratio for Pakistani students: <span className="text-gold-300">by year, by quarter and by course</span>
          </>
        }
        subtitle={`Counted from the Australian government’s own file, with decisions to 31 October 2026. Checked on ${CHECKED}. This is a free guide: we do not handle Australian study visas.`}
      >
        <Link href="/study-visa-ratio-pakistan" className="btn btn-gold">
          Compare other countries <span aria-hidden="true">→</span>
        </Link>
        <Link href="/study-visa-ratio-pakistan/uk" className="btn btn-ghost">
          UK ratio for students
        </Link>
      </PageHero>
      <ShortAnswer question="What is the Australia visa ratio for Pakistani students?">
        Australia approved {share(NOW)}% of the student visas it decided for Pakistanis applying from abroad from January to October 2026: {num(NOW.approved)} approved and{' '}
        {num(NOW.refused)} refused. It was {share(Y2025)}% in 2025 and {share(Y2024)}% in 2024. The course matters a lot: research degrees{' '}
        {share(COURSES_2026.research)}%, vocational courses {share(COURSES_2026.vocational)}%. These are past results, not your chance.
      </ShortAnswer>
      <OnThisPage path="/study-visa-ratio-pakistan/australia" />

      <Section tone="paper">
        <SectionHeading
          eyebrow="Year by year"
          title="What is the Australia study visa ratio for Pakistan in 2026?"
          subtitle={`For Pakistani students applying from abroad, Australia’s ratio was ${share(NOW)}% from January to October 2026, up from ${share(Y2025)}% in 2025.`}
        />
        <div className="mt-10 max-w-3xl">
          <TimeBars
            caption="Share of Australian student visa decisions for Pakistanis applying from abroad that were approvals, by year"
            max={100}
            bars={AUSTRALIA.map((r) => ({
              label: r === NOW ? '2026 so far' : r.period,
              value: share(r),
              text: `${share(r)}%`,
              strong: r === NOW,
            }))}
          />
        </div>
        <NumberTable
          caption="Australian student visa decisions for Pakistanis applying from outside Australia, by year"
          columns={['Period', 'Approved', 'Refused', 'Ratio']}
          rows={AUSTRALIA.map((r) => ({ label: r.period, cells: [num(r.approved), num(r.refused), <Share key="s" row={r} />] }))}
        />
        <Prose>
          <p>
            The counts are from the <Out href={STUDY_SRC.australia}>Department of Home Affairs data file</Out>. The ratio is our sum: approved, divided by approved plus
            refused. It counts Pakistani citizens who applied from outside Australia as the student, for every type of course. Withdrawn applications are not in it.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading
          eyebrow="The trend"
          title="Is the Australia student visa ratio for Pakistan going up or down?"
          subtitle={`Up: Australia’s student visa ratio for Pakistanis was ${share(Y2024)}% in 2024, ${share(Y2025)}% in 2025 and ${share(NOW)}% in January to October 2026. It gives far fewer visas than in 2023.`}
        />
        <NumberTable
          caption="Australian student visa decisions for Pakistanis applying from outside Australia, by quarter"
          columns={['Period', 'Approved', 'Refused', 'Ratio']}
          rows={QUARTERS.map((r) => ({ label: r.period, cells: [num(r.approved), num(r.refused), <Share key="s" row={r} />] }))}
        />
        <Prose>
          <p>
            It moves up and down between quarters. The last full quarter, July to September 2026, was only {share(LAST_QUARTER)}%. So do not build a plan on one good
            month.
          </p>
          <p>
            The number of visas is much smaller than it was. It was {num(Y2023.approved)} in 2023 and {num(Y2025.approved)} in 2025. The first ten months of 2026 brought{' '}
            {num(NOW.approved)}.
          </p>
          <p>
            For all nationalities together it went the other way, from {share(WORLD.y2025)}% in 2025 to {share(WORLD.y2026)}% in January to October 2026. Pakistan is still
            below that average.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading
          eyebrow="By course"
          title="Does the course change the Australia visa ratio for Pakistani students?"
          subtitle={`Yes, a great deal. From January to October 2026 Australia approved ${share(COURSES_2026.research)}% of Pakistani research degree students and ${share(COURSES_2026.vocational)}% of vocational ones.`}
        />
        <NumberTable
          caption="Australian student visa decisions for Pakistanis applying from abroad, by type of course, January to October 2026 and 2025"
          columns={['Course', 'Approved', 'Refused', 'Ratio 2026', 'Ratio 2025']}
          rows={[
            { row: COURSES_2026.research, before: `${share(RESEARCH_2025)}%` },
            { row: COURSES_2026.university, before: `${share(UNIVERSITY_2025)}%` },
            { row: COURSES_2026.english, before: '0 of 6' },
            { row: COURSES_2026.vocational, before: `${share(VOCATIONAL_2025)}%` },
          ].map(({ row, before }) => ({
            label: row.period,
            cells: [num(row.approved), num(row.refused), <Share key="s" row={row} />, before],
          }))}
        />
        <Prose>
          <p>
            The counts are for January to October 2026. We left out schools, short non-award courses and government scholarships, because each had fewer than 40 decisions.
          </p>
          <p>
            This does not mean you should pick a course for its ratio. A PhD student and a diploma student are different applicants, with different records and money.
          </p>
        </Prose>
      </Section>

      <MidPagePrompt />

      <Section tone="alt">
        <SectionHeading
          eyebrow="Other numbers"
          title="Why do some websites show a higher Australia visa ratio for Pakistan?"
          subtitle={`They may count more people. If you add family members and people already in Australia, the student visa ratio for Pakistanis was ${share(EVERYONE)}% in January to October 2026.`}
        />
        <NumberTable
          caption="All Australian student visa decisions for Pakistanis by group, January to October 2026"
          columns={['Group', 'Approved', 'Refused', 'Ratio']}
          rows={[...GROUPS, EVERYONE].map((r) => ({ label: r.period, cells: [num(r.approved), num(r.refused), <Share key="s" row={r} />] }))}
        />
        <Prose>
          <p>
            If you are applying from Pakistan as the student, use the first row. The same wider rate was {share(EVERYONE_2025)}% in 2025, against {share(Y2025)}% for
            students applying from abroad.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading
          eyebrow="Your file"
          title="What can the ratio not tell a Pakistani student about Australia?"
          subtitle="Australia’s ratio cannot tell you your own chance. It describes Pakistanis whose files were decided up to October 2026, not yours."
        />
        <Prose>
          <p>The file has no refusal reasons, and it does not show results by university. What an officer looks at is on the official pages.</p>
          <p>
            Every applicant must meet the <Out href={SRC.genuine}>Genuine Student requirement</Out>. The online form asks you, in English and in up to 150 words each:
          </p>
          <ul>
            <li>what your life is like now: family, community, work and money;</li>
            <li>why you chose this course, in Australia, with this provider;</li>
            <li>how the course will help you.</li>
          </ul>
          <p>
            The department says it gives more weight to answers with documents behind them. It also looks at your travel history and any earlier visa refusals.
          </p>
          <p>
            The visa fee starts at {aud}, {audInPkr(FEE)}. You apply yourself, online, from the <Out href={SRC.apply}>Home Affairs Student visa page</Out>.
          </p>
        </Prose>
        <div className="mx-auto mt-2 max-w-3xl">
          <Callout title="Going only for a visit?">
            <p>
              That is a different visa with its own price and papers. See our{' '}
              <Link href="/visit-visa/australia" className={a}>
                Australia visit visa guide
              </Link>
              .
            </p>
          </Callout>
        </div>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about Australian student visas from Pakistan?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
      </Section>

      <Section tone="paper" size="sm">
        <SectionHeading eyebrow="Read it at the source" title="Where do these Australian figures come from?" subtitle={`We checked these on ${CHECKED}. If one has changed, follow it, not us.`} />
        <Prose>
          <ul>
            <li>
              Department of Home Affairs: <Out href={STUDY_SRC.australia}>student visa grant rates</Out> (file BP0015), decisions to 31 October 2026. The data site was
              closed on {CHECKED} and expected to reopen on 4 January 2027. We counted from the copy we saved on 16 December 2026.
            </li>
            <li>
              Department of Home Affairs: <Out href={SRC.apply}>Student visa (subclass 500)</Out>, updated 4 December 2026
            </li>
            <li>
              Department of Home Affairs: <Out href={SRC.genuine}>Genuine Student requirement</Out>, updated 24 September 2026
            </li>
          </ul>
          <p>
            Other countries: the{' '}
            <Link href="/study-visa-ratio-pakistan" className={a}>
              study visa ratio by country
            </Link>{' '}
            and the{' '}
            <Link href="/visit-visa-ratio-pakistan" className={a}>
              visit visa ratio by country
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
        subtitle="We do not handle Australian study visas, and this page is a free guide. For Canada, or for a visit visa, tell us your situation and we will say what your file needs."
        page="study-visa-ratio-australia"
        targetCountry="Not decided"
        waMessage="Hi, I read your page on the Australia student visa ratio and I have a question about my options."
      />
    </>
  );
}
