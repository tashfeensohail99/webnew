import type { Metadata } from 'next';
import Link from 'next/link';
import { CompareTable } from '@/components/CompareTable';
import { MidPagePrompt } from '@/components/MidPagePrompt';
import { NumberTable } from '@/components/NumberTable';
import { OnThisPage } from '@/components/OnThisPage';
import { Out, textLink as a } from '@/components/Out';
import { OtherVisits, VisitButtons, VisitCta, VisitHelp } from '@/components/VisitGuide';
import { ReviewedBy } from '@/components/ReviewedBy';
import { PageHero, Section, SectionHeading, Callout, FAQ, Prose, ShortAnswer } from '@/components/ui';
import { SCHENGEN_SRC } from '@/lib/abroad-fees';
import { SCHENGEN_PK, approved, count, total } from '@/lib/schengen-pk';
import { eurInPkr, rs } from '@/lib/visit-fees';

/**
 * Portugal visa from Pakistan (batch 57, 31 December 2026).
 *
 * Read that day:
 * - the Portuguese embassy in Islamabad: visa page (updated 1 July 2026), appointment and
 *   job seeker notice (page dated 17 March 2025, text changed since), general information
 *   (9 January 2026: full inbox, honorary consuls), consular fees (14 July 2025),
 *   contacts, and its checklists for visit (15 May 2025), work and D7
 *   visas (both 4 July 2025);
 * - the foreign ministry's visa portal, vistos.mne.gov.pt (no dates on its pages): job
 *   seeker visa, deadlines, fees, money per day, appeals;
 * - the visa centre's site, visa.vfsglobal.com/pak/en/prt: rupee fees, addresses, hours.
 * The web pages were read a second time on 1 January 2027, with no change. The checklists
 * were compared from the copies saved on 31 December.
 *
 * Official pages that disagree, and what we print:
 * - the embassy calls the centre Gerry's and links portugalvisa-pakistan.com, which did
 *   not open that day. The ministry names VFS Global and links the site we link;
 * - the embassy's page says to apply "at least" six months ahead. The ministry says six
 *   months is the earliest, which is also the EU rule. We explain both;
 * - replies to emails: 15 working days on the visa page, 10 on older pages. We print 15;
 * - decisions: 15 working days on the embassy's page, 15 calendar days as a minimum at the
 *   centre, 15 calendar days at the ministry. We print the embassy's, the slowest;
 * - the centre's site has a "Book an appointment" button, but it opens the embassy's PDF
 *   that says email only;
 * - the centre still lists a job seeker category. The embassy and the ministry say no;
 * - the centre prints PKR 13,984 for the €45 child fee, which does not match its own rate
 *   (that gives 13,894). We print "about PKR 14,000".
 *
 * Ours: the totals, the ten-day money sum, the D7 yearly sum, the rupees marked "about",
 * and the approval shares (lib/schengen-pk.ts). Work, study and D7 are guide only: they
 * say where to apply and stop. RE-CHECK MONTHLY: rupee fees and the job seeker visa.
 * The minimum wage is €970 from 1 January 2027 (Portuguese government, decree-law approved
 * on 16 December 2026). The visa portal still showed the 2026 figure, €920, that day.
 */
export const metadata: Metadata = {
  title: { absolute: 'Portugal Visa from Pakistan: Price, Job Seeker, Embassy' },
  description:
    'Portugal visa from Pakistan: the €90 fee in rupees, how to email the embassy for an appointment, documents, and why the job seeker visa is closed.',
  alternates: { canonical: '/europe/portugal-visa-pakistan' },
};

const PAGE = 'portugal-visa';
const CHECKED = '31 December 2026';
const D = SCHENGEN_PK.portugal;
const EMAIL = 'sconsular.islamabad@mne.pt';

const EMBASSY = 'https://islamabad.embaixadaportugal.mne.gov.pt';
const PORTAL = 'https://vistos.mne.gov.pt/en';
const CENTRE = 'https://visa.vfsglobal.com/pak/en/prt';
const S = {
  visas: `${EMBASSY}/en/consular-section/visas`,
  notice: `${EMBASSY}/en/the-embassy/news/visas-and-legalizations-procedures-for-requesting-appointments-3`,
  general: `${EMBASSY}/en/consular-section/general-information`,
  fees: `${EMBASSY}/en/consular-section/consular-fees`,
  contacts: `${EMBASSY}/en/the-embassy/contacts`,
  checklist: `${EMBASSY}/files/new_checklist_schengen.pdf`,
  work: `${EMBASSY}/files/temporary_national_checklists/national_visa_eng/d1_new_en.pdf`,
  d7: `${EMBASSY}/files/temporary_national_checklists/national_visa_eng/d7_new_en.pdf`,
  jobSeeker: `${PORTAL}/national-visas/necessary-documentation/job-seeker-visa`,
  residency: `${PORTAL}/national-visas/necessary-documentation/residency`,
  longMoney: `${PORTAL}/national-visas/necessary-documentation/means-of-subsistence`,
  longTime: `${PORTAL}/national-visas/general-information/deadlines`,
  deadlines: `${PORTAL}/short-stay-visas-schengen/general-information/deadline-for-filing-application`,
  money: `${PORTAL}/short-stay-visas-schengen/required-documentation/means-of-subsistence`,
  appeal: `${PORTAL}/short-stay-visas-schengen/appeal-mechanisms`,
  centres: `${CENTRE}/attend-centre`,
  centreFees: `${CENTRE}/visa-type#tourism`,
  fraud: `${CENTRE}/news/beware-of-fraud`,
  wage: 'https://portugal.gov.pt/gc25/governo/comunicados-do-conselho-de-ministros/comunicado-do-conselho-de-ministros-de-16-de-dezembro-de-2026',
} as const;

/** Euros, and the rupees the visa centre printed on 31 December 2026. */
const VISIT = { eur: 90, child: 45, pkr: 27_787 } as const;
const SERVICE_FEE = { eur: 38, pkr: 11_732 } as const;
const LONG = { eur: 110, pkr: 33_962 } as const;
const APPEAL = 75;
/** Money Portugal asks a visitor to have: once per entry, and per day. */
const MONEY = { entry: 75, day: 40 } as const;
const TEN_DAYS = MONEY.entry + MONEY.day * 10;
/** Portugal's monthly minimum wage, the base for long-stay visas: from 1 January 2027, and in 2026. */
const WAGE = 970;
const WAGE_2026 = 920;

const FAQS = [
  {
    q: 'Portugal ka visa kitne ka hai?',
    a: `Portugal ke visit visa ki sarkari fee €${VISIT.eur} hai, yani ${rs(VISIT.pkr)}. Visa centre ki service fee €${SERVICE_FEE.eur}, yani ${rs(SERVICE_FEE.pkr)}, alag hai. Aik adult ka total ${rs(VISIT.pkr + SERVICE_FEE.pkr)} banta hai. Visa na lage to fee wapas nahi milti.`,
  },
  {
    q: 'An agent is selling me a Portugal job seeker visa. Is it real?',
    a: 'No. The Portuguese embassy in Islamabad says that visa has been discontinued and it does not accept applications or answer emails about it. Do not pay for an appointment, a file or a “slot” in that category.',
  },
  {
    q: 'Where is the Portugal embassy in Pakistan?',
    a: 'House 8, Street 36, F-7/1, Islamabad. The phone line, 051-8447041, is open Monday to Friday, 9:00 am to 5:00 pm. For visas, email the consular section at sconsular.islamabad@mne.pt. The embassy also lists honorary consuls in Lahore and Karachi, but visa requests go only to that email.',
  },
  {
    q: 'Is the Portugal visa centre in Pakistan VFS or Gerry’s?',
    a: 'Both names are used. The embassy’s page says Gerry’s, and Portugal’s foreign ministry says VFS Global. The centre’s own site shows offices in Islamabad, Lahore and Karachi. Go to the place named in your appointment email.',
  },
  {
    q: 'How much bank balance is required for a Portugal visa?',
    a: `Portugal asks a visitor to have €${MONEY.entry} for each entry plus €${MONEY.day} a day. For ten days that is €${TEN_DAYS}, ${eurInPkr(TEN_DAYS)}, by our sum. The checklist also wants six months of stamped bank statements. Meeting the amount does not mean you will get the visa.`,
  },
  {
    q: 'Can I work in Portugal on a visit visa?',
    a: 'No. The embassy lists tourism, family visits, business meetings and medical treatment for the short-stay visa. A job needs a work visa, and that starts with a contract or a written promise from an employer in Portugal.',
  },
];

export default function PortugalVisaPage() {
  return (
    <>
      <PageHero
        eyebrow="Portugal · Visas from Pakistan"
        title={
          <>
            Portugal visa from Pakistan: <span className="text-gold-300">the price, the appointment email and the closed job seeker visa</span>
          </>
        }
        subtitle={`From the Portuguese embassy in Islamabad, Portugal’s foreign ministry and the visa centre, read on ${CHECKED}.`}
      >
        <VisitButtons page={PAGE} country="Portugal" />
      </PageHero>
      <ShortAnswer question="How do you get a Portugal visa from Pakistan?">
        Email the Portuguese embassy in Islamabad for an appointment, then hand in your file in person at the visa centre in Islamabad, Lahore or Karachi. A visit visa costs €
        {VISIT.eur} plus a €{SERVICE_FEE.eur} service fee, {rs(VISIT.pkr + SERVICE_FEE.pkr)} together. A decision usually takes 15 working days, sometimes 45 days. The job seeker
        visa is closed.
      </ShortAnswer>
      <OnThisPage path="/europe/portugal-visa-pakistan" />

      <Section tone="paper">
        <SectionHeading eyebrow="Appointments" title="How do you get a Portugal visa appointment in Pakistan?" />
        <Prose>
          <p>
            You get a Portugal visa appointment in Pakistan by email only, at <strong>{EMAIL}</strong>. The embassy may take up to 15 working days to reply.
          </p>
        </Prose>
        <CompareTable
          caption="What to write in the email that asks for a Portugal visa appointment"
          columns={['Part of the email', 'What the embassy wants']}
          rows={[
            { label: 'Who you are', cells: ['Full name, passport number, occupation and the type of visa'] },
            { label: 'Your trip', cells: ['The travel plan and the exact purpose, explained in detail'] },
            { label: 'Old visas', cells: ['Copies, if you have any'] },
            { label: 'How to reach you', cells: ['Your name, phone number and email address at the end'] },
            { label: 'For a stay over 90 days', cells: ['The work contract or company letter, the university letter and proof of enrolment, or the family approval from AIMA, Portugal’s migration agency'] },
          ]}
        />
        <Prose>
          <p>
            The embassy does not answer emails with something missing. It also ignores people who send more than two emails a day about the same request, and may block them. If your
            email bounces, the <Out href={S.general}>inbox is full for that day</Out>. Send it again the next day.
          </p>
          <p>
            <strong>There is no online slot to buy.</strong> The visa centre’s website has a “Book an appointment” button, but it only opens the embassy’s instructions to send
            this email.
          </p>
          <p>
            The embassy says every application goes to its visa centre, which it calls Gerry’s. The centre’s site shows three offices, open to applicants Monday to Friday, 9:00 am
            to 3:00 pm (2:00 pm in Ramadan). You must go yourself. You give fingerprints there, unless you gave them for a Schengen visa in the last five years.
          </p>
        </Prose>
        <CompareTable
          caption="Portugal visa application centres in Pakistan"
          columns={['City', 'Address']}
          rows={[
            { label: 'Islamabad', cells: ['Park Road, Chattha Bakhtawar, Chak Shahzad'] },
            { label: 'Lahore', cells: ['8-A Queen’s Road, opposite the CCPO office'] },
            { label: 'Karachi', cells: ['Bahria Complex IV, 4th floor, Main Chaudhary Khaliq uz Zaman Road, Gizri, Clifton'] },
          ]}
        />
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Closed" title="Is the Portugal job seeker visa open to Pakistanis?" />
        <Prose>
          <p>
            The Portugal job seeker visa is closed to Pakistanis: the embassy in Islamabad says it has been discontinued. We read the{' '}
            <Out href={S.notice}>embassy’s notice</Out> on {CHECKED}. It gives a change in the immigration law as the reason.
          </p>
          <ul>
            <li>The embassy accepts no applications in this category.</li>
            <li>It does not answer emails that ask for a job seeker appointment.</li>
            <li>
              A new “skilled job seeker visa” is in the law, but Portugal’s foreign ministry marks it{' '}
              <Out href={S.jobSeeker}>not yet available at its consular offices</Out>. The detailed rules are still awaited.
            </li>
          </ul>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <Callout title="Do not pay anyone for this visa">
            <p>
              The visa centre’s website still lists a “Job Seeker” type with a fee, so an agent can show you a real page. The embassy decides, and it says no. There is no file,
              slot or waiting list to buy.
            </p>
            <p>
              The embassy also says no outside person or company has any part in its consular work, and warns about people who pose as its agents. That includes anyone using our
              name.
            </p>
          </Callout>
        </div>
        <Prose>
          <p>
            Germany does have an open job search route, the Opportunity Card. Its rules are on our{' '}
            <Link href="/europe/germany-visa-pakistan" className={a}>
              Germany visa page
            </Link>
            .
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Price" title="What is the Portugal visa price in Pakistan?" />
        <Prose>
          <p>
            A Portugal visit visa costs €{VISIT.eur} in Pakistan, which the visa centre lists as {rs(VISIT.pkr)}. With the service fee of €{SERVICE_FEE.eur}, or{' '}
            {rs(SERVICE_FEE.pkr)}, an adult pays {rs(VISIT.pkr + SERVICE_FEE.pkr)}.
          </p>
        </Prose>
        <CompareTable
          caption="Portugal visa fees in euros and rupees for applicants in Pakistan"
          columns={['What you pay for', 'Euros', 'Rupees']}
          rows={[
            { label: 'Visit visa, aged 12 or over', cells: [`€${VISIT.eur}`, rs(VISIT.pkr)] },
            { label: 'Visit visa, aged 6 to 11', cells: [`€${VISIT.child}`, 'about PKR 14,000'] },
            { label: 'Visit visa, under 6', cells: ['Free', 'Free'] },
            { label: 'Work, study or D7 visa, or joining a husband or wife', cells: [`€${LONG.eur}`, rs(LONG.pkr)] },
            { label: 'Service fee, added to each application', cells: [`€${SERVICE_FEE.eur}`, rs(SERVICE_FEE.pkr)] },
          ]}
        />
        <Prose>
          <p>
            The euro fees are on the <Out href={S.fees}>embassy’s fee page</Out>. The rupee amounts are from the <Out href={S.centreFees}>visa centre</Out> on {CHECKED} and
            move with the exchange rate. You pay the service fee in cash. The visa fee is not returned if you are refused or if you cancel. The
            centre lists no visa fee for children who join a parent with a Portuguese residence permit.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Documents" title="What are the Portugal visa requirements for Pakistanis?" />
        <Prose>
          <p>
            Pakistanis need the papers below for a Portugal visit visa, including six months of bank statements. The centre does not accept a file with a paper missing.
          </p>
        </Prose>
        <CompareTable
          caption="Documents for a Portugal visit visa on the embassy’s checklist"
          columns={['Document', 'What the checklist asks for']}
          rows={[
            { label: 'Passport', cells: ['Valid three months after the trip, with a copy of the details page. The centre wants two empty pages'] },
            { label: 'Form, photo and CNIC', cells: ['The signed Schengen form, a recent photo and a copy of your CNIC'] },
            { label: 'Travel insurance', cells: ['At least €30,000, for medical care and return home'] },
            { label: 'Flights and stay', cells: ['A round-trip ticket copy, and a booking for the whole stay or proof from your host'] },
            { label: 'Money', cells: ['Six months of bank statements signed and stamped by the bank, your NTN certificate and two years of FBR returns, or other proof of income'] },
            { label: 'Job', cells: ['Three months of payslips, the contract and a leave letter with dates, salary and the employer’s number'] },
            { label: 'Business or government job', cells: ['The company registration, or a No Objection Certificate with your travel dates'] },
            {
              label: 'Family',
              cells: [
                <>
                  An English{' '}
                  <Link key="f" href="/canada-immigration-from-pakistan/nadra-frc" className={a}>
                    FRC from NADRA
                  </Link>
                  . To visit your husband or wife, the marriage certificate too
                </>,
              ],
            },
          ]}
        />
        <Prose>
          <p>
            The <Out href={S.checklist}>embassy’s checklist</Out> also covers children and business or medical trips. The embassy keeps every paper you hand in, so ask before you
            give an original you cannot replace.
          </p>
          <p>
            <strong>Money for the trip.</strong> Portugal asks visitors to have <Out href={S.money}>€{MONEY.entry} for each entry and €{MONEY.day} a day</Out>. For ten days that
            is €{TEN_DAYS}, {eurInPkr(TEN_DAYS)}. A Portuguese citizen or legal resident can sign a statement of responsibility instead.
          </p>
        </Prose>
      </Section>

      <MidPagePrompt />

      <Section tone="paper">
        <SectionHeading eyebrow="Time" title="How long does a Portugal visa take from Pakistan?" />
        <Prose>
          <p>
            A Portugal visit visa from Pakistan usually takes up to 15 working days after you hand in a complete file, and up to 45 days for some. The wait for the embassy’s
            email comes before that.
          </p>
          <ul>
            <li>
              Portugal’s ministry says you can apply <Out href={S.deadlines}>up to six months before</Out> the trip and, as a rule, at least 15 days before.
            </li>
            <li>The visa centre calls 15 calendar days the minimum. It does not accept a file when the trip is less than 15 days away.</li>
          </ul>
          <p>
            <strong>One line on the embassy’s page is confusing.</strong> It says to apply “at least six (6) months in advance”, and later only in justified cases. The ministry
            and the EU treat six months as the earliest date. Our suggestion: send the email about six months before the trip, which fits both. If your trip is sooner, explain why in the
            email.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Work, study and D7" title="How do you apply for a Portugal work visa from Pakistan?" />
        <Prose>
          <p>
            A Portugal work visa from Pakistan starts with an employer in Portugal who gives you a contract or a written promise of one. The fee is €{LONG.eur}, or{' '}
            {rs(LONG.pkr)}. Without an employer you cannot apply for this visa.
          </p>
        </Prose>
        <CompareTable
          caption="Long-stay visas for Portugal and what each one starts with"
          columns={['Visa', 'The main paper you need first']}
          rows={[
            { label: 'Work (D1)', cells: [<Out key="w" href={S.work}>A job contract, a promise of one, or the employer’s written interest in you</Out>] },
            { label: 'Study', cells: [<Out key="s" href={S.visas}>The university’s official letter and proof of enrolment</Out>] },
            { label: 'D7: pension or own income', cells: [<Out key="d" href={S.d7}>Proof of steady income, such as a pension, rent or investments, that you can use in Portugal</Out>] },
            { label: 'Joining family', cells: [<Out key="f" href={S.residency}>Approval from AIMA. Then apply within 90 days</Out>] },
          ]}
        />
        <Prose>
          <p>
            Ask for the appointment by the same email and attach that paper. The embassy also wants a{' '}
            <Link href="/canada-immigration-from-pakistan/police-certificate" className={a}>
              police certificate
            </Link>{' '}
            under 90 days old with an{' '}
            <Link href="/canada-immigration-from-pakistan/mofa-lahore" className={a}>
              apostille from MOFA
            </Link>
            . Birth, marriage and FRC papers need an apostille too, and must be under six months old.
          </p>
          <p>
            The money test uses Portugal’s minimum wage. The government set it at <Out href={S.wage}>€{WAGE} a month from 1 January 2027</Out>. The ministry’s{' '}
            <Out href={S.longMoney}>visa page</Out> still shows the 2026 figure, €{WAGE_2026}. For the D7 you show 12 months, so €{(WAGE * 12).toLocaleString('en-GB')} for one
            adult, {eurInPkr(WAGE * 12)}, by our sum. The time limit is <Out href={S.longTime}>60 days</Out> for a residence visa and 30 for a temporary one.
          </p>
          <p>
            Planning to settle? Read first{' '}
            <Link href="/europe" className={a}>
              how long Portuguese citizenship now takes
            </Link>
            . Students can compare{' '}
            <Link href="/study-visa-ratio-pakistan" className={a}>
              study visa figures by country
            </Link>
            .
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Official results" title="What is the Portugal visa ratio from Pakistan?" />
        <Prose>
          <p>
            In 2025 Portugal approved {approved(D.y2025)} of the short-stay visas it decided in Pakistan, down from {approved(D.y2024)} in 2024. All Schengen offices in Pakistan
            together approved {approved(total('y2025'))}.
          </p>
        </Prose>
        <NumberTable
          caption="Portugal short-stay visa results in Pakistan, 2025 and 2024"
          columns={['Year', 'Applications', 'Visas issued', 'Not issued', 'Approved']}
          rows={[
            { year: '2025', d: D.y2025 },
            { year: '2024', d: D.y2024 },
          ].map(({ year, d }) => ({
            label: year,
            cells: [
              count(d.applied),
              count(d.issued),
              count(d.refused),
              <strong key="s" className="text-ink-900">
                {approved(d)}
              </strong>,
            ],
          }))}
        />
        <Prose>
          <p>
            Of the visas issued in 2025, {D.y2025.multi}% allowed more than one entry. The counts are from the{' '}
            <Out href={SCHENGEN_SRC.stats}>European Commission</Out> and the shares are our sum. They cover visit visas only, not work, study or D7.
          </p>
          <p>
            They describe past applicants, not your chances. Apply to the country where you will stay longest, not the one with the best share. Compare all 17 on our{' '}
            <Link href="/europe/easiest-schengen-visa-pakistan" className={a}>
              Schengen approval page
            </Link>
            .
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Refusals" title="What can you do if Portugal refuses your visa?" />
        <Prose>
          <p>
            A Pakistani refused a Portugal visa has 15 days from the refusal notice to file a complaint. You hand it in yourself at the visa centre, without an appointment. The fee
            is €{APPEAL}, {eurInPkr(APPEAL)}.
          </p>
          <p>
            Portugal’s ministry lists <Out href={S.appeal}>two more steps</Out>, each within three months: an appeal to the minister, and a case at the administrative court in
            Lisbon. You can use more than one. The same €{APPEAL} applies to the appeal to the minister.
          </p>
          <p>
            Often a better new application is more useful. Fix the exact reason, and declare the refusal. Our article on{' '}
            <Link href="/blog/schengen-visa-refusals-pakistan-2025" className={a}>
              Schengen refusals
            </Link>{' '}
            explains each reason on the form.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Our part" title="How do we help with a Portugal visit visa?" subtitle="You can apply without us. People come to us after a refusal, or when their papers are not simple." />
        <VisitHelp>
          <li>We are not connected to the embassy and we do not sell appointments. You send the email yourself, and we prepare the file.</li>
        </VisitHelp>
        <OtherVisits path="/europe/portugal-visa-pakistan" />
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about the Portugal visa?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
      </Section>

      <Section tone="paper" size="sm">
        <SectionHeading eyebrow="Read it at the source" title="Where does this Portugal visa information come from?" subtitle={`We read these on ${CHECKED}. If one has changed, follow it, not us.`} />
        <Prose>
          <ul>
            <li>
              Portuguese embassy in Islamabad: <Out href={S.visas}>visas</Out>, updated 1 July 2026; <Out href={S.notice}>appointments and the job seeker visa</Out>, a page dated 17
              March 2025; <Out href={S.general}>general information</Out>, updated 9 January 2026; <Out href={S.fees}>fees</Out>, updated 14 July 2025;{' '}
              <Out href={S.contacts}>contacts</Out>
            </li>
            <li>
              Embassy checklists: <Out href={S.checklist}>visit visa</Out>, 15 May 2025; <Out href={S.work}>work</Out> and <Out href={S.d7}>D7</Out>, 4 July 2025
            </li>
            <li>
              Portugal’s foreign ministry, no dates shown: <Out href={S.jobSeeker}>job seeker visa</Out>, <Out href={S.deadlines}>time limits</Out>, <Out href={S.money}>money</Out>{' '}
              and <Out href={S.appeal}>appeals</Out>
            </li>
            <li>
              The visa centre: <Out href={S.centres}>addresses and hours</Out>, <Out href={S.centreFees}>rupee fees</Out>, and its{' '}
              <Out href={S.fraud}>fraud warning</Out> of 28 January 2025. The embassy’s page links a different address for the centre, which did not open for us
            </li>
            <li>
              Portugal’s government: the <Out href={S.wage}>2027 minimum wage</Out>, 16 December 2026, in Portuguese, read on 1 January 2027
            </li>
            <li>
              European Commission: <Out href={SCHENGEN_SRC.stats}>visa figures by consulate</Out> for 2024 and 2025
            </li>
          </ul>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <ReviewedBy updated={CHECKED} />
        </div>
      </Section>
      <VisitCta page={PAGE} country="Portugal" />
    </>
  );
}
