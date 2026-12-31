import type { Metadata } from 'next';
import Link from 'next/link';
import { CompareTable } from '@/components/CompareTable';
import { MidPagePrompt } from '@/components/MidPagePrompt';
import { OnThisPage } from '@/components/OnThisPage';
import { Out, textLink as a } from '@/components/Out';
import { ReviewedBy } from '@/components/ReviewedBy';
import { TimeBars } from '@/components/tools/TimeBars';
import { WhatsAppCta } from '@/components/WhatsAppCta';
import { PageHero, Section, SectionHeading, Callout, FAQ, CTASection, Prose, ShortAnswer } from '@/components/ui';
import { currentTimes, history, say, IRCC_TIMES_PAGE, type Row } from '@/lib/ircc-times';
import { SERVICE } from '@/lib/site';

/**
 * Canada visit visa processing time from Pakistan (batch 56, 31 December 2026).
 *
 * Every current figure is read from IRCC's file by lib/ircc-times.ts, and every past
 * figure from the archived copies of the same file. None is typed. How IRCC counts is
 * from its Help Centre ("How are processing times calculated?", 14 December 2026).
 *
 * Ours, not IRCC's: the advice to add three weeks when planning. The text never says
 * why a time moved or predicts the next one, because IRCC does not.
 */
export const revalidate = 21600;

export const metadata: Metadata = {
  title: 'Canada Visit Visa Processing Time from Pakistan',
  description:
    'IRCC’s current Canada visit visa processing time from Pakistan, updated from its own file, how it has changed since 2018, and when to apply for your trip.',
  alternates: { canonical: '/canada-visit-visa/processing-time' },
};

const PAGE = 'canada-visit-visa-time';
const CALCULATED = 'https://ircc.canada.ca/english/helpcentre/answer.asp?qnum=068&top=3';
const FEES = 'https://ircc.canada.ca/english/information/fees/fees.asp';
const full = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const short = new Intl.DateTimeFormat('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });
const at = (iso: string) => new Date(`${iso}T00:00:00Z`);

export default async function VisitVisaTimePage() {
  const now = await currentTimes();
  const on = full.format(at(now.updated));
  const row = (c: string) => now.rows.find((r) => r[0] === c) as Row;
  const pk = row('PK');
  const visitor = say(pk[2], 'day');

  const past = history.dates.map((date, i) => ({ date, days: history.countries.PK.v[i] }));
  if (now.updated > past[past.length - 1].date) past.push({ date: now.updated, days: pk[2] });
  const on2018 = history.countries.PK.v[history.dates.indexOf('2018-09-04')];
  const on2021 = history.countries.PK.v[history.dates.indexOf('2021-02-02')];
  const on2025 = history.countries.PK.v[history.dates.indexOf('2025-03-12')];

  const faqs = [
    {
      q: 'How many days does a Canada visit visa take from Pakistan?',
      a: `IRCC showed ${visitor} on ${on}. That is how long it took to finish 80% of recent complete applications, so one in five took longer. It is not a maximum or a promise.`,
    },
    {
      q: 'Does the time start when I give fingerprints?',
      a: 'No. IRCC counts from the day you submit a complete application with its fees. But it leaves out the days you take to give your fingerprints, so book them as soon as the instruction letter arrives.',
    },
    {
      q: 'Can I get a Canada visit visa in one or two weeks?',
      a: 'Do not plan on it. Some files are decided sooner than the time shown, but nobody can choose which. IRCC’s fee list shows no express fee for a visitor visa.',
    },
    {
      q: 'My application has passed the time shown. What should I do?',
      a: 'Check your IRCC account for a message or a request you missed. Passing the time shown does not mean a refusal. IRCC advises people not to send a second application for the same trip.',
    },
    {
      q: 'Is a super visa quicker than a visit visa?',
      a: `Not on the latest figures. From Pakistan, IRCC showed ${say(pk[3], 'day')} for a super visa and ${visitor} for a visitor visa on ${on}. A super visa also needs medical insurance and a medical exam.`,
    },
    {
      q: 'Does applying through an agent make it faster?',
      a: 'No. IRCC decides every file itself, and an agent cannot move yours up. What helps is a complete application, because a missing paper can delay it or send it back.',
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Canada · Visit visa"
        title={
          <>
            Canada visit visa processing time from Pakistan: <span className="text-gold-300">{visitor}</span>
          </>
        }
        subtitle={`IRCC’s own figure, updated ${on}. This page reads it from IRCC’s file, so it changes here when IRCC changes it.`}
      >
        <Link href="/canada-visit-visa" className="btn btn-gold">
          See what you need to apply <span aria-hidden="true">→</span>
        </Link>
        <WhatsAppCta
          variant="ghost"
          intent={{ service: SERVICE.VISIT_VISA, page: PAGE, targetCountry: 'Canada', message: 'Hi, I’d like to ask how long a Canada visit visa will take.' }}
        >
          Ask about your dates
        </WhatsAppCta>
      </PageHero>
      <ShortAnswer question="How long does a Canada visit visa take from Pakistan?">
        IRCC showed {visitor} for a visitor visa from Pakistan on {on}. That is how long 80% of recent complete applications took. It leaves out the time you take
        to give fingerprints. IRCC updates the figure every week, so check it again on the day you apply.
      </ShortAnswer>
      <OnThisPage path="/canada-visit-visa/processing-time" />

      <Section tone="paper">
        <SectionHeading
          eyebrow="Since 2018"
          title="How has the Canada visit visa time from Pakistan changed?"
          subtitle="Days shown by IRCC for a visitor visa from Pakistan, on each date we have a copy of its file."
        />
        <div className="mt-10 max-w-3xl">
          <TimeBars
            caption="Canada visitor visa processing time from Pakistan by date"
            bars={past.map((p, i) => ({ label: short.format(at(p.date)), value: p.days, text: say(p.days, 'day'), strong: i === past.length - 1 }))}
          />
        </div>
        <Prose>
          <p>
            It was {on2018} days in September 2018, {on2021} days in February 2021 and only {on2025} days in March 2025. IRCC does not say why a time moves, so be
            careful with anyone who tells you what it will be next month.
          </p>
          <p>
            A friend’s wait last year tells you little about yours. The dates are uneven because they are the days a copy of the file was saved.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Planning" title="When should you apply for a Canada visit visa?" />
        <Prose>
          <p>
            Count back from your travel date. Start with the time IRCC shows today. Then add about three weeks of your own for fingerprints, a request for more papers
            and getting your passport back. The three weeks are our suggestion, not IRCC’s rule.
          </p>
        </Prose>
        <CompareTable
          caption="What the IRCC processing time covers and what it leaves out"
          columns={['Stage', 'In IRCC’s time?', 'What you can do']}
          rows={[
            { label: 'Collecting your documents', cells: ['No', 'Start with the bank statements, because the Islamabad checklist asks for 12 months'] },
            { label: 'Giving fingerprints and a photo', cells: ['No', <>Book as soon as the letter arrives. See our <Link key="b" href="/canada-immigration-from-pakistan/biometrics" className={a}>biometrics guide</Link></>] },
            { label: 'IRCC checking and deciding', cells: ['Yes', 'Watch your account and answer any request quickly'] },
            { label: 'Papers moving between the visa centre and IRCC', cells: ['No', 'Allow for it before you book travel'] },
          ]}
        />
        <div className="mx-auto mt-10 max-w-3xl">
          <Callout title="A wedding or a funeral does not change the queue">
            <p>
              IRCC shows no paid fast service for visitor visas. If your trip has a fixed date, say so in your letter with proof, and apply early. Do not buy a ticket
              you cannot change.
            </p>
          </Callout>
        </div>
      </Section>

      <MidPagePrompt />

      <Section tone="paper">
        <SectionHeading eyebrow="Side by side" title="How do other Canada applications from Pakistan compare?" subtitle={`IRCC’s times for people applying from Pakistan, updated ${on}.`} />
        <CompareTable
          caption="IRCC processing times from Pakistan for four kinds of application"
          columns={['Application', 'Time shown']}
          rows={[
            { label: 'Visit visa', cells: [<strong key="v" className="text-ink-900">{visitor}</strong>] },
            { label: 'Super visa for parents and grandparents', cells: [say(pk[3], 'day')] },
            { label: 'Study permit', cells: [say(pk[4], 'week')] },
            { label: 'Work permit', cells: [say(pk[5], 'week')] },
          ]}
        />
        <Prose>
          <p>
            Pakistanis living abroad see the time for the country they apply from. On the same date it was {say(row('AE')[2], 'day')} from the UAE and{' '}
            {say(row('SA')[2], 'day')} from Saudi Arabia. Our{' '}
            <Link href="/tools/processing-times" className={a}>
              processing times tool
            </Link>{' '}
            has every country. You must apply from where you really live.
          </p>
          <p>
            A super visa also has an income test for the child in Canada. The amounts are in our{' '}
            <Link href="/visitor-visa/super-visa" className={a}>
              super visa time and income guide
            </Link>
            .
          </p>
          <p>
            The work permit figure covers every type together. What it means for a business owner is in our guide to the{' '}
            <Link href="/work-permit-canada/processing-time" className={a}>
              C11 work permit processing time
            </Link>
            .
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Delays" title="What makes a Canada visit visa take longer?" />
        <Prose>
          <ul>
            <li>
              <strong>A missing paper.</strong> An incomplete application may be delayed or returned.
            </li>
            <li>
              <strong>Late fingerprints.</strong> Your file waits for them.
            </li>
            <li>
              <strong>A medical exam.</strong> Some visitors need one. Our{' '}
              <Link href="/canada-immigration-from-pakistan/medical-exam" className={a}>
                medical exam guide
              </Link>{' '}
              explains who.
            </li>
            <li>
              <strong>A request you did not see.</strong> IRCC writes to your online account. Look there and in your spam folder.
            </li>
          </ul>
          <p>
            A slow file is not a refused file. If you do get a refusal, read{' '}
            <Link href="/refusals/visitor-visa-appeal" className={a}>
              what you can do after a visitor visa refusal
            </Link>
            .
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about the waiting time?" />
        <div className="mt-10">
          <FAQ items={faqs} />
        </div>
      </Section>

      <Section tone="alt" size="sm">
        <SectionHeading eyebrow="Read it at the source" title="Where do these times come from?" />
        <Prose>
          <ul>
            <li>
              IRCC, <Out href={IRCC_TIMES_PAGE}>Check our current processing times</Out>: the figures on this page. If the two ever differ, IRCC is right.
            </li>
            <li>The Internet Archive’s copies of the same IRCC file: the past figures.</li>
            <li>
              IRCC Help Centre, <Out href={CALCULATED}>How are processing times calculated?</Out> (14 December 2026)
            </li>
            <li>
              IRCC, <Out href={FEES}>Fee list</Out>, read on 31 December 2026. What it costs is on our{' '}
              <Link href="/canada-immigration-from-pakistan/visa-fees" className={a}>
                Canada visa price page
              </Link>
              .
            </li>
          </ul>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <ReviewedBy updated="31 December 2026" />
        </div>
      </Section>

      <CTASection
        title="Have a date you must travel by?"
        subtitle="Tell us your travel date, who is paying and whether you have been refused before. We will tell you if the time is enough and what your file needs."
        page={PAGE}
        service={SERVICE.VISIT_VISA}
        targetCountry="Canada"
        waMessage="Hi, I have a travel date for Canada and want to know if there is time for a visit visa."
      />
    </>
  );
}
