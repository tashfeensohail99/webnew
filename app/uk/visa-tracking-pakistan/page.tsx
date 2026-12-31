import type { Metadata } from 'next';
import Link from 'next/link';
import { CompareTable } from '@/components/CompareTable';
import { MidPagePrompt } from '@/components/MidPagePrompt';
import { OnThisPage } from '@/components/OnThisPage';
import { Out, textLink as a } from '@/components/Out';
import { ReviewedBy } from '@/components/ReviewedBy';
import { PageHero, Section, SectionHeading, Callout, FAQ, CTASection, Prose, ShortAnswer } from '@/components/ui';
import { PKR_PER_GBP, UK_FEE, UK_SRC, UK_TIMES_DATE, gbp, gbpInPkr } from '@/lib/abroad-fees';
import { SERVICE } from '@/lib/site';

/**
 * UK visa tracking and status for people who applied from Pakistan (batch 57).
 *
 * Read on 31 December 2026:
 * - GOV.UK: processing times outside the UK (9 September 2026), Check your visa
 *   processing time, How to apply for a visa to come to the UK, faster decisions and
 *   refunds, Contact UKVI (outside the UK, "checking when you will get your visa
 *   decision"), About our services (6 August 2026, the "straightforward" wording),
 *   eVisas, administrative review, and getting documents back;
 * - VFS Global's UK pages for Pakistan: FAQ, Apply for a visa, Contact us, and the
 *   10 November 2023 notice on passport collection. VFS blocks scripts; read it in a
 *   browser and wait for the page to load.
 *
 * The point of the page: both VFS Global and UKVI say they give no status updates while
 * a case is inside its normal time. "We found no official page" is our own search.
 *
 * Ours: the rupee amounts, the Monday example, and the advice on paid trackers and on
 * what to have ready before contacting UKVI.
 *
 * Second read on 1 January 2027: the GOV.UK checker lists visit, study and work visas but
 * not family visas; UKVI gives a second phone number for people who cannot call 0300
 * numbers; and the update note of 8 April 2025 says the times leave out bank holidays.
 * The advice to allow a day for each UK holiday is ours.
 *
 * Re-check monthly with lib/abroad-fees.ts: times, the contact form price, call cost.
 */
export const metadata: Metadata = {
  title: { absolute: 'UK Visa Tracking from Pakistan: Status, GWF Number, Time' },
  description:
    'UK visa tracking from Pakistan: why there is no live status, what the GWF number is for, the 3 weeks counted from biometrics, and when UKVI will answer.',
  alternates: { canonical: '/uk/visa-tracking-pakistan' },
};

const PAGE = 'uk-visa-tracking';
const CHECKED = '31 December 2026';

const SRC = {
  checker: 'https://www.gov.uk/check-visa-processing-time',
  apply: 'https://www.gov.uk/apply-to-come-to-the-uk/applying-online-and-getting-a-decision',
  faster: 'https://www.gov.uk/faster-decision-visa-settlement/applying-from-outside-the-uk',
  refund: 'https://www.gov.uk/faster-decision-visa-settlement/getting-a-refund',
  contact: 'https://www.gov.uk/contact-ukvi-inside-outside-uk/y/outside-the-uk/checking-when-you-will-get-your-visa-decision',
  about: 'https://www.gov.uk/government/organisations/uk-visas-and-immigration/about/about-our-services',
  evisa: 'https://www.gov.uk/evisa/set-up-ukvi-account',
  evisaError: 'https://www.gov.uk/evisa/report-error-evisa',
  documents: 'https://www.gov.uk/visa-documents-returned',
  review: 'https://www.gov.uk/ask-for-a-visa-administrative-review',
  vfsFaq: 'https://visa.vfsglobal.com/pak/en/gbr/faq',
  vfsSteps: 'https://visa.vfsglobal.com/pak/en/gbr/apply-visa',
  vfsContact: 'https://visa.vfsglobal.com/pak/en/gbr/contact-us',
  vfsPassports: 'https://visa.vfsglobal.com/pak/en/gbr/news/important-process-changes-affecting-customers-in-pakistan',
} as const;

/** UKVI's online form, for one question, and its phone line, for one minute. */
const FORM_COST = 2.74;
const CALL_IN_PKR = `about PKR ${Math.round((0.69 * PKR_PER_GBP) / 50) * 50}`;
const REVIEW_COST = 80;

const FAQS = [
  {
    q: 'Can I track my UK visa with a GWF number?',
    a: 'Not the decision. The GWF number works with your email address for the VFS Global appointment account, and you need it to set up a UKVI account. We found no official page where you type it and see whether your visa is approved.',
  },
  {
    q: 'Can VFS Global tell me my UK visa status?',
    a: 'No. VFS Global’s UK pages for Pakistan say it gives no updates on applications and takes no part in the decision. It books appointments, takes fingerprints and scans papers. Questions about the decision go to UK Visas and Immigration.',
  },
  {
    q: 'Does a late decision mean my UK visa is refused?',
    a: 'No. Late means undecided. GOV.UK’s reasons for delay include high demand, checks on your papers, an interview or a technical fault. The result comes only in the decision email or letter.',
  },
  {
    q: 'Do weekends count in the UK visa processing time?',
    a: 'No. GOV.UK’s times follow the UK working week, Monday to Friday. VFS Global gives most visas as 15 working days from your fingerprints, which is 3 weeks, and settlement visas as 60 working days.',
  },
  {
    q: 'Can I pay for a faster UK visa decision after my fingerprints?',
    a: `No. VFS Global says priority and super priority must be paid for online after you reserve the appointment and before you attend. You cannot add them at the counter. They cost ${gbp(UK_FEE.priority)}, ${gbpInPkr(UK_FEE.priority)}, or ${gbp(UK_FEE.superPriority)}, ${gbpInPkr(UK_FEE.superPriority)}, for each person.`,
  },
  {
    q: 'Can I correct a mistake after I send my UK visa application?',
    a: 'Not on the form itself. VFS Global says to write a letter that gives the correct information and upload it with your papers. After your fingerprints, contact UKVI. You cannot change your name or passport while you wait for the decision.',
  },
  {
    q: 'Should I book my flight while my UK visa is pending?',
    a: 'No. GOV.UK says not to book travel until you have the decision. It does not repay travel costs if the visa is late or refused.',
  },
  {
    q: 'How will I know that my UK visa is approved?',
    a: 'You get an email or letter saying a decision has been made and what to do next. If you are approved, you sign in to a free UKVI account and see your eVisa there. No sticker is put in the passport.',
  },
];

export default function UkVisaTrackingPage() {
  return (
    <>
      <PageHero
        eyebrow="United Kingdom · After you apply"
        title={
          <>
            UK visa tracking from Pakistan: <span className="text-gold-300">what you can check, and when</span>
          </>
        }
        subtitle={`From GOV.UK and VFS Global’s UK pages for Pakistan, read on ${CHECKED}.`}
      >
        <a href={SRC.checker} rel="noopener noreferrer" target="_blank" className="btn btn-gold">
          Open GOV.UK’s free checker <span aria-hidden="true">→</span>
        </a>
        <Link href="/blog/uk-visit-visa-refused-pakistan" className="btn btn-ghost">
          My UK visa was refused
        </Link>
      </PageHero>
      <ShortAnswer question="How do you track a UK visa application from Pakistan?">
        There is no live UK visa tracker for Pakistan, so count the usual 3 weeks from your fingerprint appointment for a visit, student or Skilled Worker visa. A
        spouse visa usually takes 12 weeks. GOV.UK’s free checker gives visit, study and work applicants a date to expect. VFS Global gives no status updates. The
        decision comes by email.
      </ShortAnswer>
      <OnThisPage path="/uk/visa-tracking-pakistan" />

      {/* ===================== STATUS ===================== */}
      <Section tone="paper">
        <SectionHeading eyebrow="Status check" title="How can you check your UK visa status online from Pakistan?" />
        <Prose>
          <p>
            From Pakistan you can check the date to expect a UK visa decision, but not the progress of your file. On {CHECKED} we found no official page that shows a
            live status.
          </p>
        </Prose>
        <CompareTable
          caption="What each official service shows after you apply for a UK visa from Pakistan"
          columns={['Where to look', 'What it shows', 'What you need']}
          rows={[
            {
              label: <Out href={SRC.checker}>GOV.UK processing time checker</Out>,
              cells: [
                'The date you can expect a decision on a visit, study or work visa. Family visas are not on its list',
                'The day you gave your fingerprints, or proved your identity in the app',
              ],
            },
            { label: 'Your email', cells: ['That a decision is made, or that it will take longer', 'The address on your form. Look in the junk folder too'] },
            { label: 'VFS Global account', cells: ['Your appointment and what you paid for, not the decision', 'Your email address and GWF number'] },
            { label: 'UKVI account', cells: ['Your eVisa, once you are approved', 'Your passport, phone and email, and your GWF or UAN number'] },
            {
              label: 'UKVI contact centre',
              cells: ['A status update, only if you are past the normal time and have heard nothing', `A form that costs ${gbp(FORM_COST)}, or a paid call`],
            },
          ]}
        />
        <Prose>
          <p>
            VFS Global runs the centres in Islamabad, Lahore, Karachi and Mirpur, but it <Out href={SRC.vfsFaq}>gives no updates</Out> on applications. The{' '}
            <Out href={SRC.vfsSteps}>“track your application” step</Out> on its own site sends you to GOV.UK’s processing times.
          </p>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <Callout title="Do not pay anyone for tracking">
            <p>
              The GOV.UK checker is free. Be careful with a website or an agent that asks for money, a passport copy or your email password to “track” a UK visa.
            </p>
          </Callout>
        </div>
      </Section>

      {/* ===================== GWF ===================== */}
      <Section tone="alt">
        <SectionHeading eyebrow="GWF number" title="What is the GWF number on a UK visa application?" />
        <Prose>
          <p>
            When you apply for a UK visa from Pakistan, the GWF number is your application number: the letters GWF, usually followed by nine digits. You get it{' '}
            <Out href={SRC.vfsSteps}>when you pay on GOV.UK</Out>. GWF is short for global web form.
          </p>
          <p>You use it to:</p>
          <ul>
            <li>book or change your appointment with VFS Global;</li>
            <li>set up a UKVI account and see your eVisa;</li>
            <li>report a mistake on your eVisa.</li>
          </ul>
          <p>
            Lost it? GOV.UK says it is on the emails and letters the Home Office sent about your application. Search your inbox for “GWF”. Some applications have a
            unique application number, a UAN, instead.
          </p>
        </Prose>
      </Section>

      {/* ===================== TIME ===================== */}
      <Section tone="paper">
        <SectionHeading eyebrow="After biometrics" title="How long does a UK visa take after biometrics from Pakistan?" />
        <Prose>
          <p>
            A UK visit, student or Skilled Worker visa from Pakistan usually takes 3 weeks after biometrics, and a husband, wife or partner visa 12 weeks. These are{' '}
            <Out href={UK_SRC.times}>GOV.UK’s times</Out>, updated {UK_TIMES_DATE}.
          </p>
        </Prose>
        <CompareTable
          caption="Usual UK visa decision times from the fingerprint appointment, with and without a faster service"
          columns={['Visa', 'Normal time', `Priority, ${gbp(UK_FEE.priority)} more`, `Super priority, ${gbp(UK_FEE.superPriority)} more`]}
          rows={[
            { label: 'Visit', cells: ['3 weeks', '5 working days', 'End of the next working day'] },
            { label: 'Student', cells: ['3 weeks', '5 working days', 'End of the next working day'] },
            { label: 'Skilled Worker', cells: ['3 weeks', '5 working days', 'End of the next working day'] },
            { label: 'Husband, wife or partner', cells: ['12 weeks', '30 working days', 'See if it is offered when you book'] },
          ]}
        />
        <Prose>
          <p>How to count the days:</p>
          <ul>
            <li>
              <strong>Start at the fingerprint appointment,</strong> not the day you filled in the form or paid. If you used the UK Immigration: ID Check app, start
              when you sent everything through it.
            </li>
            <li>
              <strong>Count UK working days,</strong> Monday to Friday. VFS Global gives most visas as <Out href={SRC.vfsContact}>15 working days</Out>.
            </li>
            <li>
              <strong>Public holidays:</strong> allow an extra day for each UK public holiday, to be safe. Holidays in Pakistan, such as Eid, do not change the count.
            </li>
            <li>
              <strong>An example:</strong> fingerprints on a Monday mean a decision by about the Monday three weeks later.
            </li>
          </ul>
          <p>
            A <Out href={SRC.faster}>faster service</Out> is sold only if it is offered when you book. It changes the wait, not the decision.
          </p>
        </Prose>
      </Section>

      {/* ===================== EMAILS ===================== */}
      <Section tone="alt">
        <SectionHeading eyebrow="Emails" title="What do UK visa emails mean, and what is “not straightforward”?" />
        <Prose>
          <p>
            UKVI writes to applicants in Pakistan when it makes a UK visa decision, and when a decision will take longer than the normal 3 or 12 weeks. Silence before
            then is normal.
          </p>
        </Prose>
        <CompareTable
          caption="Messages you may get after applying for a UK visa from Pakistan"
          columns={['The message', 'What it tells you', 'What to do']}
          rows={[
            {
              label: 'A decision has been made',
              cells: ['Your case is finished. A refusal comes with a letter or email that explains why', 'Read all of it, with every attachment, and do the next step it gives'],
            },
            { label: 'It will take longer', cells: ['Your case is still open. This is not a refusal', 'Wait, and keep checking your junk folder'] },
            { label: 'Send more information', cells: ['The Home Office needs a paper or an answer', 'Reply by the date in the message'] },
            { label: 'VFS Global appointment email', cells: ['Only your booking', 'Bring the appointment letter and your passport'] },
          ]}
        />
        <Prose>
          <p>
            <strong>“Not straightforward” is about time, not the result.</strong> UKVI calls an application <Out href={SRC.about}>straightforward</Out> when, for
            example, it can decide without asking you for more. If it cannot, it writes to say why and what happens next.
          </p>
          <p>
            <Out href={UK_SRC.times}>GOV.UK’s reasons</Out> for a longer wait include:
          </p>
          <ul>
            <li>information in the form that is not accurate, or needs more thought;</li>
            <li>more evidence needed, for example of your money;</li>
            <li>documents that have to be verified;</li>
            <li>an interview;</li>
            <li>personal circumstances, such as a criminal conviction;</li>
            <li>high demand, or a technical fault.</li>
          </ul>
          <p>
            The GOV.UK pages we read give no new deadline for these cases. They also do not explain short status lines such as “under process”, so do not read an approval
            or a refusal into one.
          </p>
        </Prose>
      </Section>

      <MidPagePrompt kind="refusal" />

      {/* ===================== CONTACT ===================== */}
      <Section tone="paper">
        <SectionHeading eyebrow="Late decisions" title="How do you contact UKVI about a late UK visa from Pakistan?" />
        <Prose>
          <p>
            Contact UKVI only when your UK visa is past its normal time, 3 weeks for most visas from Pakistan or 12 for a spouse, and it has not written to you. Before
            that, its staff{' '}
            <Out href={SRC.contact}>cannot give you an update</Out>.
          </p>
          <ul>
            <li>
              <strong>Online form:</strong> {gbp(FORM_COST)} for each question, {gbpInPkr(FORM_COST)}. Follow-up emails on the same question are free. The reply
              should come within 5 working days.
            </li>
            <li>
              <strong>Phone:</strong> +44 300 790 6268, or +44 203 875 4669 if that number does not connect. A call costs 69p a minute, {CALL_IN_PKR}, plus your
              network’s charge. English is open 24 hours, Monday to Friday, except UK public holidays.
            </li>
            <li>
              <strong>Language:</strong> the phone line lists Hindi, but not Urdu.
            </li>
          </ul>
          <p>
            Staff cannot tell you when the decision will come, or what it will be. Have your GWF number, your passport and your fingerprint date in front of you.
          </p>
          <p>
            Paid for a faster decision that came late? You <Out href={SRC.refund}>do not usually get that fee back</Out>, and not when the Home Office needed more
            information from you.
          </p>
        </Prose>
      </Section>

      {/* ===================== PASSPORT AND EVISA ===================== */}
      <Section tone="alt">
        <SectionHeading eyebrow="Passport and eVisa" title="When do you get your passport back, and where is the UK visa?" />
        <Prose>
          <p>
            In Pakistan you get your passport back <Out href={SRC.vfsSteps}>at the fingerprint appointment</Out>, and an approved UK visa is an online eVisa, not a
            sticker. To see it:
          </p>
          <ol>
            <li>
              Create a <Out href={SRC.evisa}>free UKVI account</Out> with your passport, phone number, email and GWF number. If you already have an account, use that one.
            </li>
            <li>Confirm your identity, usually with a smartphone app.</li>
            <li>Link the account to your eVisa. It usually shows at once, but can take up to 24 hours.</li>
            <li>Check your name, passport number and visa dates before you travel.</li>
          </ol>
          <p>
            Still nothing after 24 hours? <Out href={SRC.evisaError}>Report an error</Out>. Our article on the{' '}
            <Link href="/blog/uk-evisa-pakistan" className={a}>
              UK eVisa from Pakistan
            </Link>{' '}
            covers airlines, new passports and share codes.
          </p>
          <p>
            If the centre did keep your passport, wait until you are contacted. You then have <Out href={SRC.documents}>3 months to collect it</Out>. VFS Global{' '}
            <Out href={SRC.vfsPassports}>does not let agents collect passports</Out> in Pakistan.
          </p>
        </Prose>
      </Section>

      {/* ===================== REFUSAL ===================== */}
      <Section tone="paper">
        <SectionHeading eyebrow="Refusals" title="What should you do after a UK visa refusal from Pakistan?" />
        <Prose>
          <p>
            Read the refusal letter first: it gives the reasons, and says whether you can ask for a review or an appeal. A UK visit visa refused from Pakistan usually
            has neither, so most people apply again with better evidence.
          </p>
          <p>
            If your letter does allow an <Out href={SRC.review}>administrative review</Out>, you have 28 days and it costs {gbp(REVIEW_COST)}, {gbpInPkr(REVIEW_COST)}.
            The result can take 12 months or more, and a new visa application cancels it.
          </p>
          <p>
            The visa fee is not refunded. Before you pay it again, read our article on{' '}
            <Link href="/blog/uk-visit-visa-refused-pakistan" className={a}>
              UK visit visa refusals from Pakistan
            </Link>
            , which matches evidence to each reason. The papers for a new application are in our{' '}
            <Link href="/uk/visit-visa-pakistan" className={a}>
              UK visit visa guide
            </Link>
            .
          </p>
        </Prose>
      </Section>

      {/* ===================== FAQ ===================== */}
      <Section tone="alt">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about UK visa tracking?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
      </Section>

      {/* ===================== SOURCES ===================== */}
      <Section tone="paper" size="sm">
        <SectionHeading
          eyebrow="Read it at the source"
          title="Where does this information come from?"
          subtitle={`We read these on ${CHECKED}. If one has changed, follow it, not us.`}
        />
        <Prose>
          <ul>
            <li>
              GOV.UK on time: <Out href={UK_SRC.times}>processing times outside the UK</Out> ({UK_TIMES_DATE}), the <Out href={SRC.checker}>time checker</Out> and{' '}
              <Out href={SRC.faster}>faster decisions</Out>
            </li>
            <li>
              GOV.UK on messages: <Out href={SRC.apply}>getting a decision</Out>, <Out href={SRC.contact}>contacting UKVI</Out> and <Out href={SRC.about}>UKVI’s
              service standards</Out> (6 August 2026)
            </li>
            <li>
              GOV.UK on what comes next: <Out href={SRC.evisa}>eVisas</Out> and <Out href={SRC.review}>administrative review</Out>
            </li>
            <li>
              VFS Global, UK pages for Pakistan: <Out href={SRC.vfsFaq}>questions and answers</Out>, <Out href={SRC.vfsSteps}>the steps</Out> and{' '}
              <Out href={SRC.vfsPassports}>passport collection</Out> (10 November 2023)
            </li>
          </ul>
          <p>
            Rupee amounts are our conversion at the January 2027 rate. All visa prices are on our{' '}
            <Link href="/uk/visa-fees-pakistan" className={a}>
              UK visa price page
            </Link>
            .
          </p>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <ReviewedBy updated={CHECKED} />
        </div>
      </Section>

      <CTASection
        eyebrow="After the decision"
        title="Refused a UK visit visa?"
        subtitle="Send us the letter. We will tell you what it says and what a new application would need. We cannot see your file at UKVI or hurry a decision."
        page={PAGE}
        service={SERVICE.VISIT_VISA}
        targetCountry="United Kingdom"
        waMessage="Hi, my UK visit visa was refused and I’d like the letter reviewed."
      />
    </>
  );
}
