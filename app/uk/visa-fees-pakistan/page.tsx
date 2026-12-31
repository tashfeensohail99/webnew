import type { Metadata } from 'next';
import Link from 'next/link';
import { OnThisPage } from '@/components/OnThisPage';
import { CompareTable } from '@/components/CompareTable';
import { Out, textLink as a } from '@/components/Out';
import { ReviewedBy } from '@/components/ReviewedBy';
import { PageHero, Section, SectionHeading, Callout, FAQ, CTASection, Prose, ShortAnswer } from '@/components/ui';
import { SERVICE } from '@/lib/site';
import { UK_FEE, UK_FEES_DATE, UK_SRC, UK_TIMES_DATE, gbp, gbpInPkr } from '@/lib/abroad-fees';

/**
 * UK visa fees for people applying from Pakistan.
 *
 * Written 16 December 2026 (batch 38). Every figure is in lib/abroad-fees.ts,
 * which lists the sources and the date each was read. Re-check monthly.
 *
 * Batch 57 (31 December 2026) added the London, Scotland and England section, the work
 * visa totals, the cost of a visit and the Roman Urdu answer. The fee table, surcharge,
 * TB test and times were all read again that day. "One visa for the whole UK" is from
 * GOV.UK's eVisa guide, and the free and paid visa centres from its application guide.
 *
 * Our own arithmetic: the rupee amounts (HMRC's January 2027 rate, rounded to 500),
 * the worked surcharge and work visa totals, and the family of four. The surcharge
 * rule used for the 16-month example is GOV.UK's: a year plus half a year when the
 * visa is 18 months or less.
 * No maintenance money is printed here; it is in the student funds post.
 *
 * Added 1 January 2027 from VFS Global's own pages, read that day in a browser: Mirpur's
 * premium charge of GBP 158, which the pages for Islamabad, Lahore and Karachi do not have.
 */
export const metadata: Metadata = {
  title: { absolute: 'UK Visa Price in Pakistan: Visit, Work, Study Fee in Rupees' },
  description:
    'UK visa price in Pakistan in pounds and rupees: visit £135 for London, England or Scotland, work from £819, study £558, plus the health surcharge.',
  alternates: { canonical: '/uk/visa-fees-pakistan' },
};

const CHECKED = '31 December 2026';
const ONE_VISA = 'https://www.gov.uk/evisa/set-up-ukvi-account';
const CENTRES = 'https://www.gov.uk/apply-to-come-to-the-uk/paying-fees-and-proving-your-identity';
const VFS_CENTRES = 'https://visa.vfsglobal.com/pak/en/gbr/attend-centre';
const VFS_MIRPUR = 'https://visa.vfsglobal.com/pak/en/gbr/attend-centre/mirpur';
const VFS_FAQ = 'https://visa.vfsglobal.com/pak/en/gbr/faq';
const VFS_MISSED = 'https://visa.vfsglobal.com/pak/en/gbr/news/important-update-about-rescheduling-your-appointment';

/** A Skilled Worker visa of 3 or 5 years: the fee, plus the surcharge for each year. */
const WORK_3 = { fee: UK_FEE.skilledUpTo3, surcharge: UK_FEE.surchargeAdult * 3 };
const WORK_5 = { fee: UK_FEE.skilledOver3, surcharge: UK_FEE.surchargeAdult * 5 };
const FAMILY = 4;
/** VFS Global's charge for its premium centre in Mirpur, for each appointment. */
const MIRPUR = 158;
/** The rupee guide as a bare number, for Roman Urdu. */
const rupay = (n: number) => gbpInPkr(n).replace('about PKR ', '');

const money = (n: number) => (
  <>
    <strong className="text-ink-900">{gbp(n)}</strong> ({gbpInPkr(n)})
  </>
);

const FAQS = [
  {
    q: 'UK ka visa kitne ka hai?',
    a: `UK ka visit visa ${gbp(UK_FEE.visit6m)} ka hai, yani taqreeban ${rupay(UK_FEE.visit6m)} rupay. London, England aur Scotland ke liye yehi aik visa hai. Student visa ${gbp(UK_FEE.student)} (${rupay(UK_FEE.student)} rupay) aur 3 saal tak ka work visa ${gbp(UK_FEE.skilledUpTo3)} (${rupay(UK_FEE.skilledUpTo3)} rupay) ka hai. Student aur work visa par health surcharge alag hai.`,
  },
  {
    q: 'How much is a UK visit visa from Pakistan?',
    a: `The Standard Visitor visa for up to six months costs £135, ${gbpInPkr(UK_FEE.visit6m)} at HMRC’s January 2027 rate. Longer visas cost £506 for two years, £903 for five and £1,128 for ten. No health surcharge applies to a six-month visit.`,
  },
  {
    q: 'Does a 10-year UK visit visa let me stay longer?',
    a: 'No. GOV.UK says you can stay for at most six months on each visit, whichever visa you buy. The longer visas only save you from applying again.',
  },
  {
    q: 'How much is a UK student visa from Pakistan?',
    a: `The application fee is £558, ${gbpInPkr(UK_FEE.student)}. You also pay the health surcharge of £776 a year, so a visa lasting 16 months costs £1,722 in total. Tuition and living costs are separate.`,
  },
  {
    q: 'How much is a UK spouse visa from Pakistan?',
    a: 'The fee is £2,064 and the health surcharge is £3,105 for a visa of two years and nine months. That is £5,169 in all, about PKR 1.82 million, before the TB test, English test and translations.',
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
            UK visa price in Pakistan: <span className="text-gold-300">every official fee in pounds and rupees</span>
          </>
        }
        subtitle={`From the Home Office fee table dated ${UK_FEES_DATE}, read on ${CHECKED}. No agent’s charges are included.`}
      >
        <Link href="/book-consultation" className="btn btn-gold">
          Book a free consultation <span aria-hidden="true">→</span>
        </Link>
        <Link href="/uk" className="btn btn-ghost">
          UK visas guide
        </Link>
      </PageHero>
      <ShortAnswer question="What is the UK visa price in Pakistan?">
        A UK visit visa costs £135, {gbpInPkr(UK_FEE.visit6m)}, for London, England, Scotland or anywhere in the UK. A
        student visa is £558, a spouse visa £2,064 and a work visa £819 for up to three years. Visas longer
        than six months add a health surcharge: £776 a year for students, £1,035 for most other adults.
      </ShortAnswer>
      <OnThisPage path="/uk/visa-fees-pakistan" />

      {/* ===================== FEES ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Application fees"
          id="how-much-does-each-uk-visa-cost-from-pakistan"
          title="What is the UK visa price in Pakistan for each type of visa?"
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
            In this table the UK visa price in Pakistan runs from {gbp(UK_FEE.visit6m)}, {gbpInPkr(UK_FEE.visit6m)},
            for a six-month visit to {gbp(UK_FEE.family)}, {gbpInPkr(UK_FEE.family)}, for a husband, wife or partner
            visa. The pounds come from the <Out href={UK_SRC.fees}>Home Office fee table</Out>. The rupees are our
            conversion at <Out href={UK_SRC.rate}>HMRC’s rate for January 2027</Out>, PKR 352.42 to the pound,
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

      {/* ===================== LONDON, SCOTLAND, ENGLAND ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="London, England, Scotland"
          title="What is the London, England or Scotland visa price in Pakistan?"
        />
        <Prose>
          <p>
            One UK visa covers England, Scotland, Wales and Northern Ireland, so the London visa price in Pakistan
            is the UK price: <strong>{gbp(UK_FEE.visit6m)}</strong>, {gbpInPkr(UK_FEE.visit6m)}, for a visit of up
            to six months. GOV.UK has <Out href={ONE_VISA}>one UK visa for all four</Out>, and no separate London,
            England or Scotland visa.
          </p>
          <ul>
            <li>
              <strong>London, Manchester or Birmingham:</strong> the fee does not change with the city.
            </li>
            <li>
              <strong>Edinburgh, Glasgow or the rest of Scotland:</strong> the same fee, the same form and the same
              visa centres in Pakistan.
            </li>
            <li>
              <strong>Work or study in England, Scotland or Wales:</strong> also one UK price, in the table above.
            </li>
          </ul>
          <p>
            If you are quoted one price for London and another for Scotland, the difference is not a government fee.
          </p>
        </Prose>
      </Section>

      {/* ===================== WORK ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Work"
          title="What is the UK work visa price in Pakistan for 3 and 5 years?"
          subtitle="The fee is only part of it. The health surcharge is paid at the same time, for every year."
        />
        <Prose>
          <p>
            A UK Skilled Worker visa from Pakistan costs {gbp(WORK_3.fee + WORK_3.surcharge)},{' '}
            {gbpInPkr(WORK_3.fee + WORK_3.surcharge)}, for three years, or {gbp(WORK_5.fee + WORK_5.surcharge)},{' '}
            {gbpInPkr(WORK_5.fee + WORK_5.surcharge)}, for five, with the health surcharge included.
          </p>
        </Prose>
        <CompareTable
          caption="UK work visa cost for one person applying from Pakistan: fee plus health surcharge"
          columns={['Visa', 'Fee', 'Health surcharge', 'You pay']}
          rows={[
            {
              label: 'Skilled Worker, 3 years',
              cells: [
                gbp(WORK_3.fee),
                gbp(WORK_3.surcharge),
                <strong key="t" className="text-ink-900">
                  {gbp(WORK_3.fee + WORK_3.surcharge)} ({gbpInPkr(WORK_3.fee + WORK_3.surcharge)})
                </strong>,
              ],
            },
            {
              label: 'Skilled Worker, 5 years',
              cells: [
                gbp(WORK_5.fee),
                gbp(WORK_5.surcharge),
                <strong key="t" className="text-ink-900">
                  {gbp(WORK_5.fee + WORK_5.surcharge)} ({gbpInPkr(WORK_5.fee + WORK_5.surcharge)})
                </strong>,
              ],
            },
            { label: 'Health and Care Worker, up to 3 years', cells: [gbp(UK_FEE.healthUpTo3), 'None', money(UK_FEE.healthUpTo3)] },
            { label: 'Health and Care Worker, over 3 years', cells: [gbp(UK_FEE.healthOver3), 'None', money(UK_FEE.healthOver3)] },
          ]}
        />
        <Prose>
          <p>
            The totals are our sums from the official rates. A husband, wife or child pays separately, and children
            pay a lower surcharge.
          </p>
          <p>
            You cannot buy this visa on its own. It needs a job from a licensed UK sponsor at the salary on our{' '}
            <Link href="/uk" className={a}>
              UK visas page
            </Link>
            , and a real employer does not sell the job.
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

      {/* ===================== TOTAL COST OF A VISIT ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Total cost"
          title="What does a UK visit cost in total from Pakistan?"
          subtitle="Only charges with an official price are in this table."
        />
        <Prose>
          <p>
            The official cost of a UK visit from Pakistan is {gbp(UK_FEE.visit6m)}, {gbpInPkr(UK_FEE.visit6m)}, for
            each person, or {gbp(UK_FEE.visit6m + MIRPUR)}, {gbpInPkr(UK_FEE.visit6m + MIRPUR)}, if you give your
            fingerprints in Mirpur. VFS Global <Out href={VFS_FAQ}>lists no other compulsory charge</Out> for a stay that
            short.
          </p>
          <p>
            Mirpur is a premium centre, and VFS Global charges{' '}
            <Out href={VFS_MIRPUR}>{gbp(MIRPUR)} to use it</Out>. Its pages for Islamabad, Lahore and Karachi show no such
            charge. The dearer centre does not make a visa faster or more likely.
          </p>
        </Prose>
        <CompareTable
          caption="Official costs of a UK visit of up to six months for people applying from Pakistan"
          columns={['Item', 'One person', 'Family of four']}
          rows={[
            { label: 'Visit visa fee', cells: [money(UK_FEE.visit6m), money(UK_FEE.visit6m * FAMILY)] },
            {
              label: 'Fingerprint appointment',
              cells: [
                `No charge shown for Islamabad, Lahore or Karachi. Mirpur: ${gbp(MIRPUR)} (${gbpInPkr(MIRPUR)})`,
                `Mirpur: ${gbp(MIRPUR * FAMILY)} (${gbpInPkr(MIRPUR * FAMILY)})`,
              ],
            },
            { label: 'Uploading your own documents', cells: ['Free', 'Free'] },
            { label: 'Health surcharge and TB test', cells: ['Not needed', 'Not needed'] },
            { label: 'eVisa and UKVI account', cells: ['Free', 'Free'] },
            { label: 'Priority decision, if you choose it', cells: [money(UK_FEE.priority), money(UK_FEE.priority * FAMILY)] },
            { label: 'Rebooking a missed appointment, within 5 days', cells: [money(20), money(20 * FAMILY)] },
          ]}
        />
        <Prose>
          <p>
            Flights, hotels, food and certified translations have no official price, so we do not guess one. The
            visa form asks what you think the trip will cost. Officers compare that with your income and savings,
            and there is no fixed amount to show.
          </p>
          <p>
            We read GOV.UK on <Out href={CENTRES}>appointments and fees</Out>, and VFS Global on{' '}
            <Out href={VFS_CENTRES}>its centres</Out> and <Out href={VFS_MISSED}>missed appointments</Out>, on{' '}
            {CHECKED}, and the Mirpur charge on 1 January 2027. What happens after you pay is on our{' '}
            <Link href="/uk/visa-tracking-pakistan" className={a}>
              UK visa tracking page
            </Link>
            .
          </p>
        </Prose>
      </Section>

      {/* ===================== OTHER COSTS ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Other official costs"
          title="What else will you pay for in Pakistan?"
          subtitle="Some of these are required for your visa. Others are optional."
        />
        <Prose>
          <h3>TB test</h3>
          <p>
            Pakistanis need a tuberculosis certificate to go to the UK for six months or more, and for a fiancé or fiancée
            visa of any length. A visit of up to six months needs none. On{' '}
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
      <Section tone="paper">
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
            app. A decision can take longer if there are questions, an interview or a document check. GOV.UK’s advice is{' '}
            <Out href={UK_SRC.times}>not to book travel</Out> until you have the decision.
          </p>
        </Prose>
      </Section>

      {/* ===================== QUOTES ===================== */}
      <Section tone="alt">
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
      <Section tone="paper">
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
              <Link href="/study-visa-ratio-pakistan/uk" className={a}>
                The UK student visa ratio for Pakistanis
              </Link>
              , and{' '}
              <Link href="/study-visa-ratio-pakistan" className={a}>
                the same for other countries
              </Link>
            </li>
          </ul>
        </Prose>
      </Section>

      {/* ===================== FAQ ===================== */}
      <Section tone="alt">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about UK visa fees?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
        <div className="mx-auto mt-10 max-w-3xl">
          <ReviewedBy updated={CHECKED} />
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
