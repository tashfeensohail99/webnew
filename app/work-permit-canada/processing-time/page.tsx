import type { Metadata } from 'next';
import Link from 'next/link';
import { CompareTable } from '@/components/CompareTable';
import { MidPagePrompt } from '@/components/MidPagePrompt';
import { NumberTable } from '@/components/NumberTable';
import { OnThisPage } from '@/components/OnThisPage';
import { Out, textLink as a } from '@/components/Out';
import { ReviewedBy } from '@/components/ReviewedBy';
import { TimeBars } from '@/components/tools/TimeBars';
import { WhatsAppCta } from '@/components/WhatsAppCta';
import { PageHero, Section, SectionHeading, Callout, FAQ, CTASection, Prose, ShortAnswer } from '@/components/ui';
import { currentTimes, history, say, IRCC_TIMES_PAGE, type Row } from '@/lib/ircc-times';
import { FEE, FEES_PAGE_DATE, OFFICIAL, cad, pkr } from '@/lib/official-fees';
import { SERVICE } from '@/lib/site';

/**
 * C11 and C10 work permits: processing time, cost and refusals (batch 57, 31 December 2026).
 *
 * The time from Pakistan and the Gulf is read live from IRCC's file by lib/ircc-times.ts,
 * and past times from the archived copies of that file. Fees are from lib/official-fees.ts.
 * Typed by hand, so re-check monthly: the two in-Canada times (IN_CANADA, read in IRCC's own
 * tool on 31 December 2026) and the approval figures (APPROVALS, from the data packages IRCC
 * publishes after committee hearings).
 *
 * No C11 or C10 time, approval rate or refusal rate exists. The page says so and gives the
 * figure for the whole International Mobility Program, with its limits.
 *
 * Ours, not IRCC's: the total fees, the rupee guide, the 87% (IRCC's 54% plus 33%), the
 * "what helps" column, and the reading that the refund of the compliance fee reaches a C11
 * owner, who is the employer.
 *
 * Checked again at the source on 1 January 2027: times, fees, approval figures, two-week rules.
 */
export const revalidate = 21600;

export const metadata: Metadata = {
  title: { absolute: 'C11 Work Permit Processing Time and Cost, Plus C10' },
  description:
    'C11 work permit processing time from Pakistan, read live from IRCC’s file. It covers C10 too. Plus C$470 in fees, and why no C11 success rate exists.',
  alternates: { canonical: '/work-permit-canada/processing-time' },
};

const PAGE = 'work-permit-canada-time';
const READ = '31 December 2026';

const IRCC = 'https://www.canada.ca/en/immigration-refugees-citizenship/';
const CODES = `${IRCC}corporate/publications-manuals/operational-bulletins-manuals/temporary-residents/foreign-workers/exemption-codes/`;
const HELP = 'https://ircc.canada.ca/english/helpcentre/answer.asp?qnum=';
const SRC = {
  c11: `${CODES}entrepreneurs-self-employed-seeking-only-temp-residence-r205-c11.html`,
  c10: `${CODES}canadian-interests-significant-benefit-general-guidelines-r205-c10.html`,
  calculated: `${HELP}068&top=3`,
  refund: `${HELP}1031&top=17`,
  twoWeeks: `${HELP}1386&top=17`,
  skills: `${IRCC}services/work-canada/special-instructions/global-skills-strategy.html`,
  inside: `${IRCC}services/work-canada/permit-inside/eligibility.html`,
  data2025: `${IRCC}corporate/transparency/committees/cimm-dec-04-2025/master-data.html`,
  data2026: `${IRCC}corporate/transparency/committees/cimm-apr-20-2026/comprehensive-data-package.html`,
  study: `${IRCC}corporate/reports-statistics/evaluations/evaluation-international-mobility-program.html`,
} as const;

/** From IRCC's processing times tool, "Work permit in Canada" and "Work permit extension in Canada". */
const IN_CANADA = {
  first: { time: '15 weeks', updated: '9 December 2026' },
  extension: { time: '10 weeks', updated: '12 December 2026' },
} as const;

/** New International Mobility Program work permits, all nationalities. IRCC rounds the counts and gives the rate. */
const APPROVALS: [string, string, string][] = [
  ['January and February 2025', '26,300', '65%'],
  ['January to September 2025', '106,400', '49%'],
  ['January and February 2026', '17,600', '79%'],
];

const C11_TOTAL = FEE.workPermit + FEE.employerCompliance + FEE.biometrics;
const C10_TOTAL = FEE.workPermit + FEE.biometrics;

const full = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const short = new Intl.DateTimeFormat('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });
const at = (iso: string) => new Date(`${iso}T00:00:00Z`);

export default async function C11TimePage() {
  const now = await currentTimes();
  const on = full.format(at(now.updated));
  const row = (c: string) => now.rows.find((r) => r[0] === c) as Row;
  const work = say(row('PK')[5], 'week');
  const uae = say(row('AE')[5], 'week');
  const saudi = say(row('SA')[5], 'week');

  const past = history.dates.map((date, i) => ({ date, weeks: history.countries.PK.w[i] }));
  const then = (date: string) => say(history.countries.PK.w[history.dates.indexOf(date)], 'week');
  if (now.updated > past[past.length - 1].date) past.push({ date: now.updated, weeks: row('PK')[5] });

  const faqs = [
    {
      q: 'Can I get a C11 visa in one month?',
      a: `Do not plan on it. IRCC showed ${work} for a work permit from Pakistan on ${on}. Some files are decided sooner, but nobody can choose which. IRCC’s fee list shows no fee for a faster decision.`,
    },
    {
      q: 'When does the C11 processing time start?',
      a: 'On the day IRCC receives your complete application with its fees. It stops when IRCC decides. The time for applications from Pakistan leaves out the days you take to give fingerprints, so book them as soon as the letter arrives.',
    },
    {
      q: 'Is a C10 faster than a C11?',
      a: `Not on IRCC’s tool. It showed ${work} for every work permit from Pakistan on ${on}, with no line for either code. A C10 job in management, or one that needs a degree, may qualify for quicker handling.`,
    },
    {
      q: 'My C11 application has passed the time shown. What should I do?',
      a: 'Check your IRCC account for a message or a request you missed. IRCC says not to send a new application. A long wait does not mean a refusal, and the time shown was never a maximum.',
    },
    {
      q: 'Do I get the money back if a C11 is refused?',
      a: `Part of it. IRCC says the ${cad(FEE.employerCompliance)} employer compliance fee is refunded automatically when the work permit is refused. On a C11 you are the employer, so it should come back to you. The ${cad(FEE.workPermit)} processing fee is not refunded once IRCC starts work.`,
    },
    {
      q: 'Is the C11 processing time different from Dubai or Riyadh?',
      a: `Yes. IRCC’s time depends on the country you apply from. On ${on} a work permit took ${uae} from the UAE, ${saudi} from Saudi Arabia and ${work} from Pakistan. Your nationality does not change the figure shown.`,
    },
    {
      q: 'Can an agent or consultant make a C11 faster?',
      a: 'No. IRCC decides every file and nobody outside it can move yours up. What you control is a complete application, because IRCC may delay or return one with papers missing.',
    },
    {
      q: 'C11 visa ki fees kitni hai?',
      a: `C11 ki sarkari fees ${cad(C11_TOTAL)} hai, yani ${pkr(C11_TOTAL).replace('about', 'taqreeban')}. Is mein work permit, employer compliance fee aur fingerprints shamil hain. Business ka paisa aur consultant ki fees alag hain. Faisla sirf IRCC karta hai.`,
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Canada · C11 and C10 work permits"
        title={
          <>
            C11 work permit processing time from Pakistan: <span className="text-gold-300">{work}</span>
          </>
        }
        subtitle={`IRCC’s figure for all work permits, updated ${on}. This page reads it from IRCC’s own file. The cost and the refusal figures are below.`}
      >
        <Link href="/work-permit-canada" className="btn btn-gold">
          See what a C11 needs <span aria-hidden="true">→</span>
        </Link>
        <WhatsAppCta
          variant="ghost"
          intent={{ service: SERVICE.WORK_PERMIT, page: PAGE, targetCountry: 'Canada', message: 'Hi, I’d like to ask how long a C11 or C10 work permit will take and what it costs.' }}
        >
          Ask about your case
        </WhatsAppCta>
      </PageHero>
      <ShortAnswer question="How long does a C11 work permit take from Pakistan?">
        Canada’s immigration department, IRCC, showed {work} for a work permit from Pakistan on {on}. Use that for a C11, because IRCC publishes no separate time for C11 or
        C10. It is how long 80% of recent complete applications took. Government fees are {cad(C11_TOTAL)}, {pkr(C11_TOTAL)}, and no official C11 success rate exists.
      </ShortAnswer>
      <OnThisPage path="/work-permit-canada/processing-time" />

      <Section tone="paper">
        <SectionHeading
          eyebrow="One time for all"
          title="Is there a separate C11 visa processing time?"
          subtitle="C11 and C10 are codes inside Canada’s work permit system, not visas with their own queue."
        />
        <Prose>
          <p>
            There is no separate C11 time. Canada’s immigration department, IRCC, publishes one figure for all work permits from Pakistan, and it was {work} on {on}. Anyone
            who gives you an “official C11 time” is quoting this figure or guessing.
          </p>
        </Prose>
        <CompareTable
          caption="What IRCC’s work permit time covers on a C11 application from Pakistan"
          columns={['Stage of a C11', 'In IRCC’s time?', 'What to know']}
          rows={[
            { label: 'Preparing the business plan, ownership and bank papers', cells: ['No', 'This is your own time, before you apply'] },
            { label: 'Your offer of employment in the Employer Portal', cells: ['No', `Send it and pay the ${cad(FEE.employerCompliance)} fee before the work permit application`] },
            {
              label: 'Fingerprints and photo in Islamabad, Lahore or Karachi',
              cells: ['No', <>Book as soon as the letter arrives. See our <Link key="b" href="/canada-immigration-from-pakistan/biometrics" className={a}>biometrics guide</Link></>],
            },
            { label: 'IRCC checking and deciding', cells: ['Yes', 'Watch your IRCC account and answer requests quickly'] },
            { label: 'Papers moving between the visa centre and IRCC', cells: ['No', 'Allow for it before you sign a lease or book a flight'] },
          ]}
        />
        <div className="mx-auto mt-10 max-w-3xl">
          <Callout title="A C11 may take longer than the time shown">
            <p>
              IRCC says it puts some farm, food and health jobs first, and that other jobs may wait longer than its figure. Its code for a C11 entrepreneur is not on that
              list. The time shown is not a maximum or a promise.
            </p>
          </Callout>
        </div>
      </Section>

      <Section tone="alt">
        <SectionHeading
          eyebrow="Since 2018"
          title="How has the work permit time from Pakistan changed?"
          subtitle="Weeks shown by IRCC for a work permit from Pakistan, on each date we have a copy of its file."
        />
        <div className="mt-10 max-w-3xl">
          <TimeBars
            caption="Canada work permit processing time from Pakistan by date"
            bars={past.map((p, i) => ({ label: short.format(at(p.date)), value: p.weeks, text: say(p.weeks, 'week'), strong: i === past.length - 1 }))}
          />
        </div>
        <Prose>
          <p>
            The Canada work permit time from Pakistan was {then('2022-06-28')} in June 2022, {then('2025-03-12')} in March 2025 and {then('2026-07-07')} in July 2026. IRCC
            does not say why it moves, so nobody can tell you what it will be next month.
          </p>
          <p>
            Pakistanis abroad see the time for the country they apply from. On {on} it was {uae} from the UAE and {saudi} from Saudi Arabia. Our{' '}
            <Link href="/tools/processing-times" className={a}>
              processing times tool
            </Link>{' '}
            has every country.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="C10" title="What is the C10 work permit processing time?" />
        <Prose>
          <p>
            For a C10 from Pakistan the official time is the same {work}, shown on {on}, because IRCC gives one figure for every work permit.
          </p>
          <p>
            Some C10 jobs may be handled sooner. IRCC’s <Out href={SRC.skills}>Global Skills Strategy</Out> aims for two weeks when all of this is true:
          </p>
          <ul>
            <li>you apply online, from outside Canada, with a complete file, including medical exam results if you need an exam;</li>
            <li>the job is in management or needs a university degree (TEER 0 or 1);</li>
            <li>the permit is for one employer, who has sent the job offer and paid the fee;</li>
            <li>you give your fingerprints within two weeks of the letter, if you are asked for them.</li>
          </ul>
          <p>
            Do not count on it. IRCC’s <Out href={SRC.twoWeeks}>Help Centre</Out>, on a page dated 14 December 2026, says these files will probably take longer than two
            weeks. Its pages do not say whether a C11 owner can use this route.
          </p>
          <p>
            What the job must prove is in our{' '}
            <Link href="/work-permit-canada/c10" className={a}>
              C10 visa guide
            </Link>
            .
          </p>
        </Prose>
      </Section>

      <MidPagePrompt />

      <Section tone="alt">
        <SectionHeading eyebrow="Inside Canada" title="How long does a C11 work permit take inside Canada?" />
        <Prose>
          <p>
            Inside Canada, IRCC showed {IN_CANADA.first.time} for a first work permit on {IN_CANADA.first.updated} and {IN_CANADA.extension.time} for an extension on{' '}
            {IN_CANADA.extension.updated}. Both cover people of every nationality, Pakistanis included, and every type of permit.
          </p>
        </Prose>
        <NumberTable
          caption="IRCC work permit processing times inside Canada and from Pakistan"
          columns={['Work permit application', 'Time shown', 'IRCC updated it']}
          rows={[
            { label: 'First permit, applied for in Canada', cells: [IN_CANADA.first.time, IN_CANADA.first.updated] },
            { label: 'Extension or change of conditions, in Canada', cells: [IN_CANADA.extension.time, IN_CANADA.extension.updated] },
            { label: 'From Pakistan', cells: [<strong key="p" className="text-ink-900">{work}</strong>, on] },
          ]}
        />
        <Prose>
          <p>
            The extension figure is IRCC’s forecast for someone who applies now. If your C11 is running out, apply to extend it while it is still valid.
          </p>
          <p>
            <strong>Most people cannot apply for a first permit from inside Canada.</strong> <Out href={SRC.inside}>IRCC’s list</Out> of who can includes people who hold a
            valid work or study permit, and their husbands, wives and children. Being in Canada on a visit visa is not on it.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Cost" title="How much does a C11 work permit cost?" subtitle={`Government fees for one person, from IRCC’s fee list dated ${FEES_PAGE_DATE}.`} />
        <Prose>
          <p>
            A C11 work permit from Pakistan costs {cad(C11_TOTAL)} in Canadian government fees, {pkr(C11_TOTAL)}. A C10 costs the worker {cad(C10_TOTAL)}, {pkr(C10_TOTAL)},
            because the employer pays the compliance fee.
          </p>
        </Prose>
        <CompareTable
          caption="Government fees for a C11 and a C10 work permit from Pakistan"
          columns={['Government fee', 'C11, you own the business', 'C10, an employer hires you']}
          rows={[
            { label: 'Work permit', cells: [cad(FEE.workPermit), cad(FEE.workPermit)] },
            {
              label: 'Employer compliance fee',
              cells: [`${cad(FEE.employerCompliance)}, paid by you, because you are also the employer`, `${cad(FEE.employerCompliance)}, paid by the employer, unless exempt`],
            },
            { label: 'Biometrics', cells: [cad(FEE.biometrics), cad(FEE.biometrics)] },
            {
              label: 'What you pay in all',
              cells: [
                <strong key="11" className="text-ink-900">{`${cad(C11_TOTAL)}, ${pkr(C11_TOTAL)}`}</strong>,
                <strong key="10" className="text-ink-900">{`${cad(C10_TOTAL)}, ${pkr(C10_TOTAL)}`}</strong>,
              ],
            },
          ]}
        />
        <Prose>
          <p>
            The money for the business and your family’s living costs is separate. It is not a government fee, and money you put into a business can be lost. A
            medical exam, translations and a consultant also cost extra. Our own fees for a C11 and a C10 are on our{' '}
            <Link href="/fees" className={a}>
              fees page
            </Link>
            .
          </p>
          <p>
            Canada sets no minimum investment for a C11. Our{' '}
            <Link href="/work-permit-canada" className={a}>
              C11 guide
            </Link>{' '}
            explains the two kinds of funds an officer looks for.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Official results" title="What is the C11 visa success rate?" subtitle="We looked for an official figure. This is what exists." />
        <Prose>
          <p>
            There is no official C11 visa success rate, for Pakistan or any other country. The approval tables IRCC publishes do not show C11 or C10 on their own.
          </p>
          <p>
            The nearest figure is for the International Mobility Program. That is the whole group of work permits that need no labour market test (LMIA), and C11 and C10 sit
            inside it.
          </p>
        </Prose>
        <NumberTable
          caption="New International Mobility Program work permits approved, all nationalities"
          columns={['Period', 'Approved', 'IRCC’s approval rate']}
          rows={APPROVALS.map(([when, count, rate]) => ({ label: when, cells: [count, rate] }))}
        />
        <Prose>
          <p>
            These cover every nationality and many kinds of permit, including ones for asylum claimants. The rate moved between 49% and 79% in these periods. It describes
            past applicants as a group, not your chances with a C11.
          </p>
          <p>
            An older <Out href={SRC.study}>IRCC study</Out> looked at nationality. It found that 47% of these applications from Pakistanis were refused between 2014 and 2022,
            against about 13% for everyone. IRCC had to estimate which refusals belonged to the program, and it notes that Pakistan had a high share of humanitarian permits.
          </p>
          <p>If someone quotes you a C11 success rate, ask for the government page it comes from.</p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Delays and refusals" title="What delays a C11 or C10 application, or gets it refused?" />
        <Prose>
          <p>
            A C11 or C10 application from Pakistan is delayed when IRCC has to check or ask for something. It is refused when the officer is not satisfied on one of the rules
            below.
          </p>
        </Prose>
        <CompareTable
          caption="What delays or stops a C11 or C10 work permit application"
          columns={['The problem', 'What it causes', 'What helps']}
          rows={[
            { label: 'Missing or unclear papers', cells: ['A delay, the file sent back, or a refusal', 'Clear copies, all sent together'] },
            { label: 'IRCC is verifying your documents or asking another office', cells: ['A delay', 'Nothing to pay. Keep reading your account messages'] },
            { label: 'The offer or compliance fee came after the application', cells: ['A refusal', 'Finish both first and keep the receipt'] },
            { label: 'No clear benefit to Canada', cells: ['A refusal', 'Proof about your own business or job, not text copied from IRCC'] },
            { label: 'The officer doubts you will leave', cells: ['A refusal', 'A plan to hand over the work, and ties outside Canada'] },
            { label: 'You do not seem able to do the work', cells: ['A refusal', 'Proof of experience, education and language for this work'] },
          ]}
        />
        <Prose>
          <p>
            The benefit is the hard part. In the IRCC study above, 87% of officers surveyed said evidence of a C10’s benefit was difficult to assess to a moderate or great
            extent.
          </p>
          <p>
            Already refused? See{' '}
            <Link href="/work-permit-canada/refusals" className={a}>
              what each C11 and C10 refusal reason means
            </Link>{' '}
            and how long you have to act.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about C11 and C10 times?" />
        <div className="mt-10">
          <FAQ items={faqs} />
        </div>
      </Section>

      <Section tone="paper" size="sm">
        <SectionHeading
          eyebrow="Read it at the source"
          title="Where do these times, fees and figures come from?"
          subtitle={`All of it is from Canada’s immigration department, IRCC. We read these pages on ${READ}. If one has changed, follow it, not us.`}
        />
        <Prose>
          <ul>
            <li>
              <Out href={IRCC_TIMES_PAGE}>Check our current processing times</Out>: the times from Pakistan, the Gulf and inside Canada
            </li>
            <li>The Internet Archive’s copies of the same IRCC file: the past times</li>
            <li>
              Help Centre: <Out href={SRC.calculated}>how times are calculated</Out>, <Out href={SRC.refund}>the compliance fee refund</Out> and{' '}
              <Out href={SRC.twoWeeks}>two-week processing</Out> (all 14 December 2026)
            </li>
            <li>
              <Out href={OFFICIAL.fees}>Fee list</Out> ({FEES_PAGE_DATE})
            </li>
            <li>
              Instructions to officers: <Out href={SRC.c11}>C11</Out> (27 May 2025) and <Out href={SRC.c10}>C10</Out> (20 October 2026)
            </li>
            <li>
              <Out href={SRC.skills}>Global Skills Strategy</Out>: who can get two-week processing (16 November 2026)
            </li>
            <li>
              <Out href={SRC.inside}>Who can apply from inside Canada</Out> (5 August 2026)
            </li>
            <li>
              Data given to Parliament: <Out href={SRC.data2025}>to 30 September 2025</Out> and <Out href={SRC.data2026}>to 28 February 2026</Out>
            </li>
            <li>
              <Out href={SRC.study}>Evaluation of the International Mobility Program</Out> (July 2024)
            </li>
          </ul>
          <p>The fee totals and the rupee amounts are our own sums.</p>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <ReviewedBy updated={READ} />
        </div>
      </Section>

      <CTASection
        title="Is a C11 or a C10 the right one for you?"
        subtitle="Tell us what you own, who the employer would be, and whether you have been refused before. We will tell you which code your facts point to and what the file is missing."
        page={PAGE}
        service={SERVICE.WORK_PERMIT}
        targetCountry="Canada"
        waMessage="Hi, I’d like to know if a C11 or a C10 work permit fits my case."
      />
    </>
  );
}
