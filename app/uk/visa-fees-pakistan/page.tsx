import type { Metadata } from 'next';
import Link from 'next/link';
import { OnThisPage } from '@/components/OnThisPage';
import { CompareTable } from '@/components/CompareTable';
import { Out, textLink as a } from '@/components/Out';
import { ReviewedBy } from '@/components/ReviewedBy';
import { PageHero, Section, SectionHeading, Callout, FAQ, CTASection, Prose, ShortAnswer } from '@/components/ui';
import { SERVICE } from '@/lib/site';
import { ABROAD_CHECKED, UK_FEE, UK_FEES_DATE, UK_SRC, UK_TIMES_DATE, gbp, gbpInPkr } from '@/lib/abroad-fees';

/**
 * UK visa fees for people applying from Pakistan.
 *
 * Written 16 December 2026 (batch 38). Every figure is in lib/abroad-fees.ts,
 * which lists the sources and the date each was read. Re-check monthly.
 *
 * Our own arithmetic: the rupee amounts (HMRC's December 2026 rate, rounded to 500)
 * and the two worked totals. The surcharge rule used for the 16-month example is
 * GOV.UK's: a year plus half a year when the visa is 18 months or less.
 * No maintenance money is printed here; it is in the student funds post.
 */
export const metadata: Metadata = {
  title: 'UK Visa Fees from Pakistan 2026: Visit, Study, Work',
  description:
    'UK visa fees from Pakistan in pounds and rupees: visit, student, work and spouse visas, the health surcharge, TB test and processing times.',
  alternates: { canonical: '/uk/visa-fees-pakistan' },
};

const money = (n: number) => (
  <>
    <strong className="text-ink-900">{gbp(n)}</strong> ({gbpInPkr(n)})
  </>
);

const FAQS = [
  {
    q: 'How much is a UK visit visa from Pakistan?',
    a: 'The Standard Visitor visa for up to six months costs £135, about PKR 49,000 at HMRC’s December 2026 rate. Longer visas cost £506 for two years, £903 for five and £1,128 for ten. No health surcharge applies to a six-month visit.',
  },
  {
    q: 'Does a 10-year UK visit visa let me stay longer?',
    a: 'No. GOV.UK says you can stay for at most six months on each visit, whichever visa you buy. The longer visas only save you from applying again.',
  },
  {
    q: 'How much is a UK student visa from Pakistan?',
    a: 'The application fee is £558, about PKR 203,000. You also pay the health surcharge of £776 a year, so a visa lasting 16 months costs £1,722 in total. Tuition and living costs are separate.',
  },
  {
    q: 'How much is a UK spouse visa from Pakistan?',
    a: 'The fee is £2,064 and the health surcharge is £3,105 for a visa of two years and nine months. That is £5,169 in all, about PKR 1.88 million, before the TB test, English test and translations.',
  },
  {
    q: 'How much is a UK work visa from Pakistan?',
    a: 'A Skilled Worker visa costs £819 for a job of up to three years, or £1,618 for longer. The health surcharge adds £1,035 a year. The employer pays its own charges, and nobody should sell you the job or the certificate of sponsorship.',
  },
  {
    q: 'Is the UK visa fee refunded if I am refused?',
    a: 'No. GOV.UK says you can only get the application fee back if it has not started to process your application. The health surcharge is different: it is refunded when a visa is refused.',
  },
  {
    q: 'How long does a UK visa take from Pakistan?',
    a: 'GOV.UK’s times, updated 9 September 2026, are 3 weeks for visit, student and Skilled Worker visas and 12 weeks for a partner or spouse. The clock starts when you give your fingerprints or prove your identity in the app, not when you pay.',
  },
];

export default function UkVisaFeesPage() {
  return (
    <>
      <PageHero
        eyebrow="United Kingdom · Fees"
        title={
          <>
            UK visa fees from Pakistan: <span className="text-gold-300">the official price in pounds and rupees</span>
          </>
        }
        subtitle={`From the Home Office fee table dated ${UK_FEES_DATE}, read on ${ABROAD_CHECKED}. No agent’s charges are included.`}
      >
        <Link href="/book-consultation" className="btn btn-gold">
          Book a free consultation <span aria-hidden="true">→</span>
        </Link>
        <Link href="/uk" className="btn btn-ghost">
          UK visas guide
        </Link>
      </PageHero>
      <ShortAnswer question="How much is a UK visa from Pakistan?">
        A UK visit visa costs £135, about PKR 49,000. A student visa is £558 and a spouse visa £2,064. A
        Skilled Worker visa costs £819 for up to three years. Visas longer than six months also carry a
        health surcharge of £776 a year for students and £1,035 for most other adults.
      </ShortAnswer>
      <OnThisPage path="/uk/visa-fees-pakistan" />

      {/* ===================== FEES ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Application fees"
          title="How much does each UK visa cost from Pakistan?"
          subtitle="One person, applying from outside the UK. Each family member pays the same fee again."
        />
        <CompareTable
          caption="UK visa application fees for applicants outside the UK, with a rupee guide"
          columns={['Visa', 'Application fee', 'Health surcharge']}
          rows={[
            { label: 'Visit, up to 6 months', cells: [money(UK_FEE.visit6m), 'None'] },
            { label: 'Visit, 2 years', cells: [money(UK_FEE.visit2y), 'None'] },
            { label: 'Visit, 5 years', cells: [money(UK_FEE.visit5y), 'None'] },
            { label: 'Visit, 10 years', cells: [money(UK_FEE.visit10y), 'None'] },
            { label: 'Student', cells: [money(UK_FEE.student), `${gbp(UK_FEE.surchargeStudent)} a year`] },
            { label: 'Skilled Worker, up to 3 years', cells: [money(UK_FEE.skilledUpTo3), `${gbp(UK_FEE.surchargeAdult)} a year`] },
            { label: 'Skilled Worker, over 3 years', cells: [money(UK_FEE.skilledOver3), `${gbp(UK_FEE.surchargeAdult)} a year`] },
            { label: 'Health and Care Worker, up to 3 years', cells: [money(UK_FEE.healthUpTo3), 'None'] },
            { label: 'Husband, wife or partner', cells: [money(UK_FEE.family), `${gbp(UK_FEE.surchargeAdult)} a year`] },
            { label: 'Global Talent', cells: [money(UK_FEE.globalTalent), `${gbp(UK_FEE.surchargeAdult)} a year`] },
          ]}
        />
        <Prose>
          <p>
            The pounds come from the <Out href={UK_SRC.fees}>Home Office fee table</Out>. The rupees are our
            conversion at <Out href={UK_SRC.rate}>HMRC’s rate for December 2026</Out>, PKR 363.69 to the pound,
            rounded to the nearest 500. The visa website and your bank may use another rate.
          </p>
          <p>
            A longer visit visa does not mean a longer stay. You can still spend{' '}
            <Out href={UK_SRC.visitor}>no more than six months</Out> in the UK on each visit. What to send with the
            application is in our{' '}
            <Link href="/uk/visit-visa-pakistan" className={a}>
              UK visit visa guide
            </Link>
            .
          </p>
        </Prose>
      </Section>

      {/* ===================== SURCHARGE ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="The cost people miss"
          title="What is the UK health surcharge, and who pays it?"
          subtitle="It pays for the National Health Service, and you pay all of it when you apply."
        />
        <CompareTable
          caption="Worked examples of the UK visa fee plus health surcharge"
          columns={['Example', 'Fee', 'Surcharge', 'Total']}
          rows={[
            {
              label: 'Student, 16-month visa',
              cells: [gbp(558), gbp(1164), <strong key="t" className="text-ink-900">{gbp(1722)} ({gbpInPkr(1722)})</strong>],
            },
            {
              label: 'Spouse, 2 years 9 months',
              cells: [gbp(2064), gbp(3105), <strong key="t" className="text-ink-900">{gbp(5169)} ({gbpInPkr(5169)})</strong>],
            },
          ]}
        />
        <Prose>
          <p>
            Students, their families and anyone under 18 pay {gbp(UK_FEE.surchargeStudent)} a year. Most other
            adults pay {gbp(UK_FEE.surchargeAdult)}. If you apply from outside the UK for six months or less,
            you pay nothing.
          </p>
          <p>
            Part years are rounded up. Six months or less of an extra year counts as half a year, and more than
            that as a full one. GOV.UK sets out <Out href={UK_SRC.surcharge}>how much you have to pay</Out>.
          </p>
        </Prose>
      </Section>

      {/* ===================== OTHER COSTS ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Other official costs"
          title="What else will you pay for in Pakistan?"
          subtitle="Some of these are required for your visa. Others are optional."
        />
        <Prose>
          <h3>TB test</h3>
          <p>
            Pakistanis need a tuberculosis certificate for a UK stay of more than six months. On{' '}
            <Out href={UK_SRC.tb}>GOV.UK’s list of clinics</Out>, the test costs PKR 14,000 or PKR 15,000 from
            age 11, and PKR 10,000 or PKR 11,000 for a younger child. There are clinics in Islamabad, Lahore,
            Karachi and Mirpur. Only a certificate from a listed clinic counts.
          </p>
          <h3>Faster decision</h3>
          <p>
            If you are eligible, the <Out href={UK_SRC.faster}>priority service</Out> costs{' '}
            {gbp(UK_FEE.priority)} more and usually brings a decision in five working days. For family visas it
            is 30. Super priority costs {gbp(UK_FEE.superPriority)} and aims for the next working day. Neither
            changes whether you are approved.
          </p>
          <h3>The rest</h3>
          <p>
            An English test, certified translations and the visa centre’s optional extras are separate. They
            go to the provider, not the Home Office.
          </p>
        </Prose>
      </Section>

      {/* ===================== TIMES ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Processing times"
          title="How long does a UK visa take from Pakistan?"
          subtitle={`GOV.UK’s times for applications made outside the UK, updated ${UK_TIMES_DATE}.`}
        />
        <CompareTable
          caption="UK visa processing times for applications outside the UK"
          columns={['Visa', 'Usual decision time']}
          rows={[
            { label: 'Visit', cells: ['3 weeks'] },
            { label: 'Student', cells: ['3 weeks'] },
            { label: 'Skilled Worker', cells: ['3 weeks'] },
            { label: 'Husband, wife or partner', cells: ['12 weeks'] },
          ]}
        />
        <Prose>
          <p>
            The clock starts on the day of your fingerprint appointment, or when you prove your identity in the
            app. It can stop for questions, an interview or a document check. GOV.UK’s advice is{' '}
            <Out href={UK_SRC.times}>not to book travel</Out> until you have the decision.
          </p>
        </Prose>
      </Section>

      {/* ===================== QUOTES ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Before you pay anyone"
          title="Why is the UK visa price you were quoted higher?"
          subtitle="The difference is somebody’s service fee. That can be fair if you can see it."
        />
        <Prose>
          <p>
            Ask for two separate figures in writing: the Home Office charges, matching the table above, and the
            fee for the work. Pay the government part yourself, on GOV.UK, wherever you can.
          </p>
          <p>Be careful with anyone who:</p>
          <ul>
            <li>gives one “UK visa price in Pakistan” and will not split it;</li>
            <li>charges for a certificate of sponsorship or a job;</li>
            <li>says a higher fee makes approval more likely;</li>
            <li>promises a visa. Nobody can.</li>
          </ul>
        </Prose>
        <div className="mx-auto max-w-3xl">
          <Callout title="Already refused once?">
            <p>
              Another fee will not fix the reason you were refused. Read{' '}
              <Link href="/blog/uk-visit-visa-refused-pakistan" className={a}>
                UK visit visa refusals from Pakistan
              </Link>{' '}
              before you pay again.
            </p>
          </Callout>
        </div>
      </Section>

      {/* ===================== RELATED ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Read next"
          title="What do you need besides the UK visa fee?"
          subtitle="The fee only gets your application read. These pages cover what decides it."
        />
        <Prose>
          <ul>
            <li>
              <Link href="/blog/uk-student-visa-funds-30-november-2026" className={a}>
                Money a student must show
              </Link>
              , and the 28-day rule
            </li>
            <li>
              <Link href="/uk" className={a}>
                The Skilled Worker salary rules
              </Link>
              , and why “self-sponsorship” is not a visa
            </li>
            <li>
              <Link href="/blog/uk-visa-brake-pakistan" className={a}>
                The UK “visa brake”
              </Link>
              , and whether Pakistan is on the list
            </li>
            <li>
              <Link href="/blog/uk-evisa-pakistan" className={a}>
                The UK eVisa
              </Link>
              , which replaced the sticker for most visas
            </li>
            <li>
              <Link href="/study-visa-ratio-pakistan" className={a}>
                How many Pakistani students are approved
              </Link>
              , in the UK and elsewhere
            </li>
          </ul>
        </Prose>
      </Section>

      {/* ===================== FAQ ===================== */}
      <Section tone="paper">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about UK visa fees?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
        <div className="mx-auto mt-10 max-w-3xl">
          <ReviewedBy updated={ABROAD_CHECKED} />
        </div>
      </Section>

      <CTASection
        eyebrow="Before you pay the fee"
        title="Have your UK application checked first"
        subtitle="Send us your plan or your refusal letter. The first consultation is free, and government fees and our own fee are shown as separate lines in writing."
        page="uk-visa-fees"
        service={SERVICE.VISIT_VISA}
        targetCountry="United Kingdom"
        waMessage="Hi, I’d like to know what my UK visa application would cost."
      />
    </>
  );
}
