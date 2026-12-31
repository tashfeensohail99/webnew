import type { Metadata } from 'next';
import Link from 'next/link';
import { CompareTable } from '@/components/CompareTable';
import { MidPagePrompt } from '@/components/MidPagePrompt';
import { OnThisPage } from '@/components/OnThisPage';
import { Out, textLink as a } from '@/components/Out';
import { ReviewedBy } from '@/components/ReviewedBy';
import { WhatsAppCta } from '@/components/WhatsAppCta';
import { PageHero, Section, SectionHeading, Callout, FAQ, CTASection, Prose, ShortAnswer } from '@/components/ui';
import { UK_FEE, UK_FEES_DATE, UK_SRC, UK_TIMES_DATE, gbp, gbpInPkr } from '@/lib/abroad-fees';
import { SERVICE } from '@/lib/site';
import { UK_VISIT_STATS as S, grantRate } from '@/lib/uk-visit-stats';

/**
 * The UK visit visa guide for people applying from Pakistan (20 December 2026, batch 48).
 *
 * Read that day, copies in batch-48-sources/2026-12-20:
 * - GOV.UK, "Visit the UK as a Standard Visitor" (all sections) and the guide to
 *   supporting documents (updated 8 October 2026);
 * - Immigration Rules, Appendix V: Visitor (V 4.2 to V 4.4, V 16.1, V 17.1);
 * - UKVI's Visit caseworker guidance, version 19.0 (10 December 2026; the only
 *   change from version 18.0 is about Eritrea);
 * - GOV.UK decision times (9 September 2026) and faster decisions;
 * - Home Office visa statistics, year ending September 2026 (lib/uk-visit-stats.ts);
 * - VFS Global's UK pages for Pakistan: centres, steps, missed appointments
 *   (6 October 2026) and unauthorised agents (20 July 2026). VFS blocks scripts;
 *   read it in a browser. Its Mirpur page opened on 1 January 2027: address and GBP 158 charge.
 *
 * Added 31 December 2026 (batch 57): the section on payslips, a husband who pays and
 * Umrah, from the supporting documents guide (sections 2 and 3) and the caseworker
 * guidance version 19.0 (supporting documents, travel history, third-party support),
 * both read again that day; and the FAQs on London and Scotland and on status. Naming a
 * marriage certificate, his statements and his job letter is our suggestion.
 *
 * Our own words, not the Home Office's: sending six months of bank statements, the
 * "what it should prove" column, and the advice to answer the last refusal first.
 *
 * Keep the visa fee table short: /uk/visa-fees-pakistan is the page for fees, and
 * /blog/uk-visit-visa-refused-pakistan for refusals. Re-check monthly with
 * lib/abroad-fees.ts, and the statistics in late February 2027.
 */
export const metadata: Metadata = {
  title: { absolute: 'UK Visit Visa from Pakistan: Requirements, Fee, Time' },
  description:
    'UK visit visa from Pakistan: the documents, bank statement, £135 fee, 3-week decision time, visa centres and how many Pakistanis were approved.',
  alternates: { canonical: '/uk/visit-visa-pakistan' },
};

const PAGE = 'uk-visit-visa';
const CHECKED = '20 December 2026';

const SRC = {
  overview: 'https://www.gov.uk/standard-visitor',
  business: 'https://www.gov.uk/standard-visitor/visit-on-business',
  child: 'https://www.gov.uk/standard-visitor/if-youre-under-18',
  documents: 'https://www.gov.uk/government/publications/visitor-visa-guide-to-supporting-documents/guide-to-supporting-documents-visiting-the-uk',
  rules: 'https://www.gov.uk/guidance/immigration-rules/immigration-rules-appendix-v-visitor',
  guidance: 'https://www.gov.uk/government/publications/visit-guidance/visit-caseworker-guidance-accessible--2',
  vfs: 'https://visa.vfsglobal.com/pak/en/gbr/attend-centre',
  vfsMirpur: 'https://visa.vfsglobal.com/pak/en/gbr/attend-centre/mirpur',
  vfsSteps: 'https://visa.vfsglobal.com/pak/en/gbr/apply-visa',
  vfsMissed: 'https://visa.vfsglobal.com/pak/en/gbr/news/important-update-about-rescheduling-your-appointment',
  vfsAgents: 'https://visa.vfsglobal.com/pak/en/gbr/news/unauthorized-agents-in-pakistan',
} as const;

const n = (x: number) => x.toLocaleString('en-GB');
const money = (x: number) => (
  <>
    <strong className="text-ink-900">{gbp(x)}</strong> ({gbpInPkr(x)})
  </>
);

const now = grantRate(S.pakistan.now);
const before = grantRate(S.pakistan.before);

const CAN = [
  {
    title: 'On a visit visa you can',
    items: [
      'have a holiday, or see family and friends',
      'attend meetings, interviews, conferences and trade fairs',
      'study for up to 6 months at an accredited institution',
      'have private medical treatment',
    ],
  },
  {
    title: 'You cannot',
    items: [
      'work for a UK company or for yourself, paid or unpaid',
      'claim benefits',
      'live in the UK through visit after visit',
      'marry there, which needs a Marriage Visitor visa',
    ],
  },
];

const FAQS = [
  {
    q: 'How much bank statement is required for a UK visit visa?',
    a: 'There is no fixed amount. The officer compares your income and savings, minus what you pay for at home, with the likely cost of your trip. GOV.UK gives no number of months either. We suggest six months of statements, and papers that explain any large deposit.',
  },
  {
    q: 'How long does a UK visit visa take from Pakistan?',
    a: `Usually 3 weeks after you give your fingerprints, on GOV.UK’s times of ${UK_TIMES_DATE}. If the priority service is offered when you apply, ${gbp(UK_FEE.priority)} more usually brings a decision within 5 working days. GOV.UK says not to book travel until you have the decision.`,
  },
  {
    q: 'What is the UK visit visa success rate for Pakistanis?',
    a: `${now}% in the year to ${S.year}: ${n(S.pakistan.now.granted)} granted and ${n(S.pakistan.now.refused)} refused, on Home Office figures. A year earlier it was ${before}%. For all nationalities it is ${grantRate(S.all.now)}%. Your own file decides your case, not the average.`,
  },
  {
    q: 'Is there a separate visa for London, Scotland or England?',
    a: `No. One UK visa from Pakistan covers England, Scotland, Wales and Northern Ireland. The visit visa costs ${gbp(UK_FEE.visit6m)}, ${gbpInPkr(UK_FEE.visit6m)}, whether you go to London, Edinburgh or both.`,
  },
  {
    q: 'How can I check my UK visit visa status?',
    a: 'There is no live tracker. VFS Global gives no status updates, and UKVI gives none while you are inside the usual 3 weeks. Count from your fingerprint appointment, use GOV.UK’s free processing time checker, and watch your email, including the junk folder.',
  },
  {
    q: 'How early can I apply for a UK visit visa?',
    a: 'Up to 3 months before you travel. Leave room for the appointment and at least 3 weeks for the decision.',
  },
  {
    q: 'Do I need an invitation letter for a UK visit visa?',
    a: 'Not always. If someone in the UK is paying or giving you a place to stay, show what they will provide, that they can afford it, how you are related, and that they are in the UK legally. A letter from them is the usual way to explain it.',
  },
  {
    q: 'Can I work in the UK on a visit visa?',
    a: 'No. You cannot take a job, paid or unpaid, for a UK company or for yourself. You can attend meetings, interviews, conferences and trade fairs, and sign contracts, if no UK organisation pays you.',
  },
  {
    q: 'Can I appeal a UK visit visa refusal?',
    a: 'Usually not. There is no appeal unless the refusal is also a human rights decision, and visit visas are not on the list for administrative review. Most people apply again with the refusal reasons answered.',
  },
  {
    q: 'Will I get a visa sticker in my passport?',
    a: 'No. Pakistani visitors now get an eVisa. The decision comes by email, and you see the visa in a free UKVI account. You get your passport back on the day of your appointment.',
  },
  {
    q: 'Do I need a TB test for a UK visit visa?',
    a: 'Not for a visit of up to 6 months. GOV.UK asks for a tuberculosis certificate only if you are visiting for more than 6 months.',
  },
];

export default function UkVisitVisaPage() {
  return (
    <>
      <PageHero
        eyebrow="United Kingdom · Visit visa"
        title={
          <>
            UK visit visa from Pakistan: <span className="text-gold-300">what to send, what it costs and how many are approved</span>
          </>
        }
        subtitle={`The official name is the Standard Visitor visa. Rules, fees and figures from GOV.UK and the Home Office, read on ${CHECKED}.`}
      >
        <WhatsAppCta
          intent={{
            service: SERVICE.VISIT_VISA,
            page: PAGE,
            targetCountry: 'United Kingdom',
            message: 'Hi, I’d like to ask about a UK visit visa.',
          }}
        >
          Ask about a UK visit visa
        </WhatsAppCta>
        <Link href="/uk/visa-fees-pakistan" className="btn btn-ghost">
          All UK visa fees
        </Link>
      </PageHero>
      <ShortAnswer question="What do you need for a UK visit visa from Pakistan?">
        To get a UK visa from Pakistan for a visit, apply on GOV.UK up to 3 months ahead and pay {gbp(UK_FEE.visit6m)}. You must show a real reason for the trip, enough money for
        it, and ties that will bring you home. You then give fingerprints in Islamabad, Lahore, Karachi or Mirpur, and usually get a decision in 3 weeks.
      </ShortAnswer>
      <OnThisPage path="/uk/visit-visa-pakistan" />

      {/* ===================== THE TEST ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="The test"
          title="What are the requirements for a UK visit visa?"
          subtitle="Every application is judged on one question: are you a genuine visitor?"
        />
        <Prose>
          <p>
            The <Out href={SRC.rules}>visitor rules</Out> say the officer must be satisfied that you:
          </p>
          <ul>
            <li>will leave the UK at the end of your visit;</li>
            <li>will not live in the UK through long or repeated visits;</li>
            <li>are coming for something a visitor is allowed to do;</li>
            <li>will not work or do anything else that is not allowed;</li>
            <li>have enough money for the whole trip, including the journey home.</li>
          </ul>
          <p>
            It is for you to show this, not for the officer to prove the opposite. Their <Out href={SRC.guidance}>guidance</Out> tells them to look at your past
            travel, your money, your family and work in Pakistan, and whether your reason for visiting makes sense for someone in your position.
          </p>
        </Prose>
        <div className="mx-auto mt-10 grid max-w-3xl gap-5 sm:grid-cols-2">
          {CAN.map((c) => (
            <div key={c.title} className="rounded-2xl border border-rule bg-paper p-6">
              <h3 className="font-serif text-xl">{c.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {c.items.map((item) => (
                  <li key={item} className="flex gap-3 text-ink-600 text-pretty">
                    <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* ===================== DOCUMENTS ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Documents"
          title="Which documents do you need for a UK visit visa from Pakistan?"
          subtitle="Only the passport is required from everyone. The rest is how you prove the five points above."
        />
        <CompareTable
          caption="Documents for a UK visit visa and what each one should prove"
          columns={['Document', 'What it should prove']}
          rows={[
            { label: 'Passport', cells: ['Who you are. It must be valid for your whole stay. Add old passports that show earlier travel.'] },
            { label: 'Bank statements', cells: ['That the money is yours, and where it came from. Statements more than a year old are little use.'] },
            { label: 'Employer’s letter', cells: ['Your job. On headed paper, with your role, salary and how long you have worked there.'] },
            { label: 'Business papers', cells: ['That your business is real and active: registration documents and recent invoices.'] },
            { label: 'A student’s letter', cells: ['That you are enrolled and have leave to travel.'] },
            {
              label: 'Papers from whoever is paying',
              cells: ['What they will pay for, that they can afford it, how you are related, and that they are in the UK legally.'],
            },
            { label: 'Event or business invitation', cells: ['Why you are going, from the organiser or company.'] },
            { label: 'Family papers', cells: ['Who stays in Pakistan while you travel, and how you are related to the person you are visiting.'] },
          ]}
        />
        <Prose>
          <p>
            All but the last row come from GOV.UK’s <Out href={SRC.documents}>guide to supporting documents</Out>. Anything not in English needs a full translation with
            the translator’s name, signature, date and contact details.
          </p>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <Callout title="Papers that do not help">
            <p>
              The same guide lists documents that are less useful. They include hotel and flight bookings, travel insurance, personal photographs, credit card
              statements, and your sponsor’s utility or council tax bills. GOV.UK also warns against booking travel before you have a decision.
            </p>
          </Callout>
        </div>
      </Section>

      {/* ===================== MONEY ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Bank statements"
          title="How much bank balance do you need for a UK visit visa?"
          subtitle="There is no official minimum, and anyone who quotes you one is guessing."
        />
        <Prose>
          <p>
            The officers’ guidance says plainly that there is <Out href={SRC.guidance}>no set level of funds</Out>. They work it out like this: your income and
            savings, minus what you must pay for at home, has to cover the trip. The trip also has to be a sensible amount for you to spend.
          </p>
          <ul>
            <li>
              <strong className="text-ink-900">New money raises questions.</strong> If most of the balance arrived recently, officers may check where it came from.
              Send the paper behind it, such as a sale deed.
            </li>
            <li>
              <strong className="text-ink-900">The form and the statements must match.</strong> If you write one salary and your bank shows another, that is a reason
              to doubt the rest.
            </li>
            <li>
              <strong className="text-ink-900">Someone else can pay,</strong> if you have a genuine personal or professional relationship and they can support you for
              the whole visit.
            </li>
          </ul>
          <p>
            GOV.UK does not say how many months of statements to send. We suggest at least six, so the officer can see a normal pattern. That is our advice, not a
            rule.
          </p>
        </Prose>
      </Section>

      {/* ===================== NO PAYSLIP, SPONSORED WIFE, UMRAH ===================== */}
      <Section tone="alt">
        <SectionHeading eyebrow="If your papers are not simple" title="What if you have no payslip, no income or only Umrah travel?" />
        <Prose>
          <p>
            You can apply for a UK visit visa from Pakistan without a payslip, a tax return or a job. Officers are told that a missing recommended paper is{' '}
            <Out href={SRC.guidance}>not by itself a reason to refuse</Out>. You still have to show the same things in another way.
          </p>
          <h3>No payslip or tax return</h3>
          <p>
            GOV.UK’s <Out href={SRC.documents}>document guide</Out> does not ask for either by name. For earnings, it suggests an employer’s letter with your start date,
            salary, role and contact details. If you work for yourself, it suggests business registration papers or recent invoices. Your bank statements should show
            where the money comes from.
          </p>
          <h3>A housewife whose husband is paying</h3>
          <p>
            Say on the form that your husband is paying. Officers may not count money from someone else that you did not declare. The guide then asks for proof of:
          </p>
          <ul>
            <li>what he will pay for, and how;</li>
            <li>enough money for himself, for you and for anyone else he supports;</li>
            <li>your relationship;</li>
            <li>his legal status there, if he lives in the UK.</li>
          </ul>
          <p>We suggest your marriage certificate, his bank statements and his job letter or business papers.</p>
          <h3>Umrah as travel history</h3>
          <p>
            Include your Umrah trips when the form asks about past travel, and send the pages of your passports that show them. The officers’ guidance says travel to
            other countries may help. It names the USA, Canada, Australia, New Zealand, Ireland, the Schengen countries and Switzerland. It does not mention Umrah or
            Saudi Arabia, so do not rely on it alone.
          </p>
        </Prose>
      </Section>

      {/* ===================== FEE ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Fee"
          title="How much is the UK visit visa fee from Pakistan?"
          subtitle={`From the Home Office fee table of ${UK_FEES_DATE}. Each person pays, children included.`}
        />
        <CompareTable
          caption="UK visit visa fees in pounds, with a rupee guide"
          columns={['Visa', 'Fee for one person', 'Longest stay']}
          rows={[
            { label: 'Up to 6 months', cells: [money(UK_FEE.visit6m), '6 months'] },
            { label: '2 years', cells: [money(UK_FEE.visit2y), '6 months each visit'] },
            { label: '5 years', cells: [money(UK_FEE.visit5y), '6 months each visit'] },
            { label: '10 years', cells: [money(UK_FEE.visit10y), '6 months each visit'] },
          ]}
        />
        <Prose>
          <p>
            You do not get the fee back if you are refused, or if you are given a shorter visa than you asked for. For a first visit, the 6-month visa is usually the
            sensible choice. Rupee amounts and every other UK visa are on our{' '}
            <Link href="/uk/visa-fees-pakistan" className={a}>
              UK visa fees page
            </Link>
            .
          </p>
        </Prose>
      </Section>

      {/* ===================== TIME ===================== */}
      <Section tone="alt">
        <SectionHeading eyebrow="Waiting time" title="How long does a UK visit visa take from Pakistan?" />
        <Prose>
          <p>
            <strong className="text-ink-900">Usually 3 weeks</strong> from your appointment, on GOV.UK’s <Out href={UK_SRC.times}>decision times</Out>, updated{' '}
            {UK_TIMES_DATE}.
          </p>
          <ul>
            <li>The earliest you can apply is 3 months before you travel.</li>
            <li>
              The <Out href={UK_SRC.faster}>priority service</Out> costs {gbp(UK_FEE.priority)} more and usually gives a decision within 5 working days. Super priority
              costs {gbp(UK_FEE.superPriority)} more and usually takes until the end of the next working day. You can buy them only if they are offered when you apply.
            </li>
            <li>Paying for speed does not change the decision. You do not usually get the money back if it takes longer.</li>
          </ul>
          <p>
            Already given your fingerprints? Our page on{' '}
            <Link href="/uk/visa-tracking-pakistan" className={a}>
              UK visa tracking from Pakistan
            </Link>{' '}
            shows how to count the days, what the emails mean and when UKVI will answer you.
          </p>
        </Prose>
      </Section>

      {/* ===================== STEPS ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Step by step"
          title="How do you apply for a UK visit visa from Pakistan?"
          subtitle="You can do all of this yourself. Nobody needs to use an agent."
        />
        <Prose>
          <ol>
            <li>
              Fill in the form on <Out href={UK_SRC.visitor}>GOV.UK</Out>. It asks for your travel dates, where you will stay, what the trip will cost, what you earn
              and your travel over the last 10 years.
            </li>
            <li>Pay the fee. You get a reference number that starts with GWF. Keep it.</li>
            <li>Book an appointment at a visa application centre. Each family member needs their own.</li>
            <li>
              Upload your documents. <Out href={SRC.vfsSteps}>Doing it yourself online is free</Out>. The centre can scan them for you, usually for a fee.
            </li>
            <li>Go to the appointment with your passport. They take your fingerprints and photo, and give the passport back the same day.</li>
            <li>Wait for the email. It says what to do next.</li>
            <li>
              If you are approved, open a free UKVI account to see your{' '}
              <Link href="/blog/uk-evisa-pakistan" className={a}>
                eVisa
              </Link>
              . There is no sticker.
            </li>
          </ol>
          <p>
            Missed the appointment? Since October 2026 you can <Out href={SRC.vfsMissed}>rebook within five days for £20</Out>, instead of starting again.
          </p>
        </Prose>
      </Section>

      <MidPagePrompt />

      {/* ===================== CENTRES ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Visa centres"
          title="Where is the UK visa centre in Pakistan?"
          subtitle="VFS Global runs the centres. They take your fingerprints and papers; they do not decide your visa."
        />
        <CompareTable
          caption="UK visa application centres in Pakistan, with addresses and opening hours"
          columns={['City', 'Address', 'Open']}
          rows={[
            { label: 'Islamabad', cells: ['Park Road, Chattha Bakhtawar, Chak Shahzad', 'Monday to Friday, 8 am to 5 pm'] },
            { label: 'Lahore', cells: ['Ground Floor, MCT Madina Corporate Tower, 8 Queens Road', 'Monday to Friday, 8 am to 5 pm'] },
            { label: 'Karachi', cells: ['Bahria Complex IV, Ground Floor, Chaudhary Khaliq-uz-Zaman Road, Gizri, Clifton', 'Monday to Friday, 8 am to 5 pm'] },
            { label: 'Mirpur', cells: ['Hanif Plaza, Sector D-4, New Mirpur City. A premium centre with an extra charge', 'Monday to Wednesday, 8 am to 5 pm'] },
          ]}
        />
        <Prose>
          <p>
            From <Out href={SRC.vfs}>VFS Global’s list of centres</Out>. You hand in your application earlier in the day, until 3 pm. The Mirpur centre{' '}
            <Out href={SRC.vfsMirpur}>charges {gbp(158)} more</Out>, {gbpInPkr(158)}, for each appointment. VFS <Out href={SRC.vfsAgents}>warns people</Out> not to deal with anyone outside the centre who says they work for it.
          </p>
        </Prose>
      </Section>

      {/* ===================== RESULTS ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Official results"
          title="What is the UK visit visa ratio for Pakistanis?"
          subtitle={`The UK granted ${now}% of visit visa decisions for Pakistanis in the year to ${S.year}, down from ${before}% the year before.`}
        />
        <CompareTable
          caption="UK visitor visa applications and decisions for Pakistani nationals, Home Office statistics"
          columns={['Pakistani nationals', `Year to ${S.before}`, `Year to ${S.year}`]}
          rows={[
            { label: 'Applications', cells: [n(S.pakistan.before.applied), n(S.pakistan.now.applied)] },
            { label: 'Granted', cells: [n(S.pakistan.before.granted), n(S.pakistan.now.granted)] },
            { label: 'Refused', cells: [n(S.pakistan.before.refused), n(S.pakistan.now.refused)] },
            { label: 'Share granted', cells: [`${before}%`, <strong key="now" className="text-ink-900">{now}%</strong>] },
            { label: 'Share granted, all nationalities', cells: [`${grantRate(S.all.before)}%`, `${grantRate(S.all.now)}%`] },
          ]}
        />
        <Prose>
          <p>
            In the latest three months, July to September 2026, it was {grantRate(S.pakistan.quarter)}%, against {grantRate(S.pakistan.quarterBefore)}% in the same
            months of 2025. So more people are being refused now, and a careful file matters more.
          </p>
          <p>
            These are <Out href={S.source}>Home Office statistics</Out> published on {S.published}. They count by nationality, so they include Pakistanis who applied
            from other countries. Figures from January 2026 may still be revised. The share is grants out of grants and refusals; we added up the earlier year and the
            three-month figures ourselves from the same data.
          </p>
          <p>
            To compare the UK with Canada, the USA, Australia and Europe, see our page on the{' '}
            <Link href="/visit-visa-ratio-pakistan" className={a}>
              visit visa ratio by country
            </Link>
            .
          </p>
        </Prose>
      </Section>

      {/* ===================== REFUSALS ===================== */}
      <Section tone="alt">
        <SectionHeading eyebrow="Refusals" title="Why are UK visit visas refused, and what can you do?" />
        <Prose>
          <p>Most problems come back to the same few doubts in the officers’ guidance:</p>
          <ul>
            <li>little to bring you home: few family, work or money ties in Pakistan;</li>
            <li>money that does not cover the trip, or that appeared just before you applied;</li>
            <li>a reason for visiting that does not fit your life or income;</li>
            <li>details on the form that do not match your papers, or what your sponsor says;</li>
            <li>breaking the immigration rules of the UK or another country before.</li>
          </ul>
          <p>
            A first-time traveller can still be approved. The guidance tells officers to look at the rest of the evidence when there is no travel history.
          </p>
          <p>
            If you are refused, there is usually no appeal. Read the letter first, because it names the exact reasons, and answer each one before you pay again. Our
            article on{' '}
            <Link href="/blog/uk-visit-visa-refused-pakistan" className={a}>
              UK visit visa refusals from Pakistan
            </Link>{' '}
            shows what evidence fits each reason.
          </p>
        </Prose>
      </Section>

      {/* ===================== FAMILY ===================== */}
      <Section tone="paper">
        <SectionHeading eyebrow="Family visits" title="How do you visit family in the UK, or bring a child?" />
        <Prose>
          <ul>
            <li>
              <strong className="text-ink-900">Visiting a son, daughter or relative:</strong> explain who they are, where you will stay and who pays. Their passport or
              residence status matters, and so do your own reasons to come home.
            </li>
            <li>
              <strong className="text-ink-900">Helping with a grandchild:</strong> a short family visit is fine. Being used as a child-minder is work, and is not allowed.
            </li>
            <li>
              <strong className="text-ink-900">A child under 18</strong> needs their own application and fee. Show a birth certificate and a parent’s passport. If no
              parent is travelling, add <Out href={SRC.child}>a signed letter of consent</Out> that says who will look after the child.
            </li>
          </ul>
        </Prose>
      </Section>

      {/* ===================== HELP ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Our part"
          title="How do we help with a UK visit visa?"
          subtitle="You can apply without us. People come to us when they have been refused, or when their papers are not simple."
        />
        <Prose>
          <ul>
            <li>We look at your reason for travelling, your money and any refusal, and tell you what is weak before you pay the fee.</li>
            <li>We check that the form, the bank statements and your sponsor’s papers tell the same story.</li>
            <li>We prepare the papers and a covering letter. The officer decides, and nobody can promise you a visa.</li>
          </ul>
          <p>
            Come to our{' '}
            <Link href="/immigration-consultant-lahore" className={a}>
              Lahore office
            </Link>{' '}
            or{' '}
            <Link href="/immigration-consultant-islamabad" className={a}>
              Islamabad office
            </Link>
            , or do it all by phone. Thinking about Canada instead? See the{' '}
            <Link href="/canada-visit-visa" className={a}>
              Canada visit visa guide
            </Link>
            . For America, see the{' '}
            <Link href="/usa/visit-visa-pakistan" className={a}>
              USA visit visa guide
            </Link>
            .
          </p>
        </Prose>
      </Section>

      {/* ===================== FAQ ===================== */}
      <Section tone="paper">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about the UK visit visa?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
      </Section>

      {/* ===================== SOURCES ===================== */}
      <Section tone="alt" size="sm">
        <SectionHeading
          eyebrow="Read it at the source"
          title="Where does this information come from?"
          subtitle={`We read each of these on ${CHECKED}. If one has changed since, follow it, not us.`}
        />
        <Prose>
          <ul>
            <li>
              GOV.UK: <Out href={SRC.overview}>Standard Visitor visa</Out>, <Out href={SRC.business}>business visits</Out> and <Out href={SRC.child}>visitors under 18</Out>
            </li>
            <li>
              <Out href={SRC.documents}>Guide to supporting documents</Out> (8 October 2026), read again with the officers’ guidance on 31 December 2026
            </li>
            <li>
              <Out href={SRC.rules}>Immigration Rules, Appendix V: Visitor</Out> and the <Out href={SRC.guidance}>officers’ guidance</Out>, version 19.0 (10 December
              2026)
            </li>
            <li>
              <Out href={UK_SRC.fees}>Home Office fees</Out> ({UK_FEES_DATE}) and <Out href={UK_SRC.times}>decision times</Out> ({UK_TIMES_DATE})
            </li>
            <li>
              <Out href={S.source}>Home Office visa statistics</Out> ({S.published})
            </li>
            <li>
              <Out href={SRC.vfs}>VFS Global, UK centres in Pakistan</Out>, with the Mirpur address and charge read on 1 January 2027
            </li>
          </ul>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <ReviewedBy updated="December 2026" />
        </div>
      </Section>

      <CTASection
        title="Planning a visit to the UK?"
        subtitle="Tell us why you are going, who is paying and whether you have been refused before. We will tell you what your file needs."
        page={PAGE}
        service={SERVICE.VISIT_VISA}
        targetCountry="United Kingdom"
        waMessage="Hi, I’d like to ask about a UK visit visa."
      />
    </>
  );
}
