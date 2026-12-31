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
import { PKR_PER_GBP, SCHENGEN_FEE as F, SCHENGEN_SRC } from '@/lib/abroad-fees';
import { SCHENGEN_PK, approved, count } from '@/lib/schengen-pk';
import { EU_GRANTS } from '@/lib/study-ratios';
import { eurInPkr } from '@/lib/visit-fees';

/**
 * Sweden visa from Pakistan (batch 57, 31 December 2026).
 *
 * Read that day:
 * - Embassy of Sweden in Islamabad (swedenabroad.se, opened in a browser because it refuses
 *   scripts): visiting, contact, fees (1 October 2026), agents warning (21 December 2026);
 * - Swedish Migration Agency (no dates on its guide pages): visits up to 90 days, invitations,
 *   refusals, the permit to look for work or start a business, higher education, fake job
 *   offers, and the work permit salary level (news of 16 June 2026);
 * - VFS Global: the Islamabad centre, the fee table (rupee amounts set 7 July 2025) and the
 *   four-page checklist for Pakistan (a PDF, read by eye);
 * - European Commission: money per day by country, 8 June 2026, which also says SEK 700.
 *
 * Official pages that disagree:
 * - the VFS checklist still says a sponsor must show SEK 450 a day. The Migration Agency and
 *   the Commission's list both say 700, so we print 700 and say so;
 * - VFS writes the child fee as "6 to 12 years", the Migration Agency 6 to 11. We use 6 to 11;
 * - the embassy shows two e-mail addresses for visa questions, so we print neither.
 *
 * Ours: the rupee guide for kronor (HMRC, January 2027: 13.4122 SEK and 352.4211 PKR to the
 * pound), the sums by days and months, and the approval shares (lib/schengen-pk.ts).
 * The firm sells visit visas only: the job seeker, study and work parts are a free guide.
 * RE-CHECK in January 2027: the study amount per month (new each year), then monthly.
 *
 * Every source above was read again by a second person on 1 January 2027: Lahore and Karachi were
 * still closed and the study page still had no 2027 amount. The pay floor for work permits has
 * exceptions (75% of the median for a list of jobs), so the page says "most jobs".
 */
export const metadata: Metadata = {
  title: { absolute: 'Sweden Visa from Pakistan: Price, Bank Balance, Job Seeker' },
  description:
    'Sweden visa from Pakistan: the €90 fee in rupees, SEK 700 a day in bank balance, the VFS centre in Islamabad, embassy contacts and the job seeker permit.',
  alternates: { canonical: '/europe/sweden-visa-pakistan' },
};

const PAGE = 'sweden-visa';
const CHECKED = '31 December 2026';
const D = SCHENGEN_PK.sweden;
const [, STUDY_2024, STUDY_2025] = EU_GRANTS.find(([country]) => country === 'Sweden')!;

/** HMRC's rate for January 2027. */
const SEK_PER_GBP = 13.4122;
const sek = (n: number) => `SEK ${n.toLocaleString('en-GB')}`;
/** Rounded to the nearest 500 rupees, like eurInPkr. */
const sekInPkr = (n: number) => `about PKR ${(Math.round((n * PKR_PER_GBP) / SEK_PER_GBP / 500) * 500).toLocaleString('en-GB')}`;

/** What VFS Global shows for Sweden in Pakistan. */
const VFS = { adultPkr: '29,600', childPkr: '14,800', service: 24 } as const;
/** Our sums: those rupee fees plus €24 at the January 2027 rate, to the nearest 500. */
const WITH_SERVICE = { adult: 'PKR 36,500', child: 'PKR 22,000' } as const;
/** Money per person per day on a visit, kronor. */
const DAY = 700;
/** Residence permit to look for work or start a business. */
const JOB = { fee: 2200, month: 13000, months: 9 } as const;
/** Residence permit for higher education. The monthly amount is for applications made in 2026. */
const STUDY = { fee: 1500, month: 10656 } as const;
const WORK_SALARY = 34470;

const EMB = 'https://www.swedenabroad.se/en/about-sweden-non-swedish-citizens/pakistan/going-to-sweden';
const MV = 'https://www.migrationsverket.se/en';
const S = {
  visiting: `${EMB}/visiting-sweden/`,
  contact: 'https://www.swedenabroad.se/en/embassies/pakistan-islamabad/contact/',
  embassyFees: `${EMB}/working-in-sweden/fees/`,
  agents: `${EMB}/working-in-sweden/warning-fraudulent-visa-agents/`,
  embassyBook: `${EMB}/working-in-sweden/book-an-appointment/`,
  visit90: `${MV}/you-want-to-apply/visiting-sweden/visiting-sweden-for-up-to-90-days-entry-visa.html`,
  invite: `${MV}/you-want-to-apply/visiting-sweden/invite-family-friends-or-partners.html`,
  rejected: `${MV}/you-have-received-a-decision/visiting-sweden/your-application-for-an-entry-visa-has-been-rejected.html`,
  job: `${MV}/you-want-to-apply/work/look-for-work/look-for-work-or-start-a-business.html`,
  scams: `${MV}/you-want-to-apply/work/avoid-being-scammed.html`,
  salary: `${MV}/news/2026-06-16-new-median-salary-affects-the-salary-requirement-for-work-permits.html`,
  study: `${MV}/you-want-to-apply/study/higher-education.html`,
  book: 'https://visa.vfsglobal.com/pak/en/swe/book-an-appointment',
  centres: 'https://visa.vfsglobal.com/pak/en/swe/attend-centre',
  vfsInfo: 'https://visa.vfsglobal.com/one-pager/sweden/pakistan/english/',
  checklist: 'https://visa.vfsglobal.com/one-pager/sweden/pakistan/english/pdf/Tourism-or-Visiting-Family-and-Friends-for-Pakistan-New.pdf',
  daily: 'https://home-affairs.ec.europa.eu/document/download/9bf9a98f-3bd1-4e14-9b39-c9087a08a32f_en?filename=Reference_amounts_table.pdf',
} as const;

const FAQS = [
  {
    q: 'Sweden ka visa kitne ka hai?',
    a: `Sweden ke visit visa ki fee €${F.adult} hai, yani VFS ke mutabiq PKR ${VFS.adultPkr}. 6 se 11 saal ke bachon ki fee €${F.child}, yani PKR ${VFS.childPkr} hai. VFS ki service fee €${VFS.service} is ke ilawa hai, yani baray shakhs ka kul kharch taqreeban ${WITH_SERVICE.adult}. Visa na lage to paise wapas nahi milte.`,
  },
  {
    q: 'Can I apply for a Sweden visa in Lahore or Karachi?',
    a: `Not on ${CHECKED}. VFS Global listed its Sweden centres in Lahore and Karachi as temporarily closed that day. Only Islamabad was open, so check the centre page before you travel.`,
  },
  {
    q: 'How long does a Sweden visit visa take from Pakistan?',
    a: 'Normally 15 calendar days from when the Swedish Migration Agency gets your file. It can take longer if they need to check more. You can apply up to six months before the trip.',
  },
  {
    q: 'Can my family in Sweden pay for my visit?',
    a: 'Yes. Your host says so on the invitation form 241011 and sends you proof of income with their other papers. You attach all of it to your application.',
  },
  {
    q: 'Can I get a Sweden job seeker visa with a bachelor’s degree?',
    a: 'A bachelor’s degree is not on the Migration Agency’s list. It names a master’s degree, a professional degree of 60 to 330 credits, or a doctorate. The agency decides whether yours counts.',
  },
  {
    q: 'Can I look for a job in Sweden on a visit visa?',
    a: 'Do not plan on it. A visit visa does not let you work, except in rare cases. You must apply for a first job seeker permit from outside Sweden, or it may be refused.',
  },
];

export default function SwedenVisaPage() {
  return (
    <>
      <PageHero
        eyebrow="Sweden · Visas from Pakistan"
        title={
          <>
            Sweden visa from Pakistan: <span className="text-gold-300">the price, the bank balance and the job seeker permit</span>
          </>
        }
        subtitle={`From the Swedish embassy in Islamabad, the Swedish Migration Agency and VFS Global, read on ${CHECKED}.`}
      >
        <VisitButtons page={PAGE} country="Sweden" />
      </PageHero>
      <ShortAnswer question="How do you get a Sweden visa from Pakistan?">
        For a visit of up to 90 days, apply at VFS Global in Islamabad. The fee is €{F.adult}, PKR {VFS.adultPkr}, plus a €{VFS.service} service charge. Show {sek(DAY)},{' '}
        {sekInPkr(DAY)}, for each day of the trip. The Swedish Migration Agency decides, normally in 15 days. Study and job seeker permits are separate, and you apply online.
      </ShortAnswer>
      <OnThisPage path="/europe/sweden-visa-pakistan" />

      <Section tone="paper">
        <SectionHeading eyebrow="How to apply" title="How do you apply for a Sweden visit visa from Pakistan?" />
        <Prose>
          <p>
            Pakistanis apply for a Sweden visit visa at VFS Global in Islamabad, the one centre open for Sweden on {CHECKED}. It is on Park Road, Chattha Bakhtawar, Chak
            Shahzad, and takes papers Monday to Friday, 9:00 am to 3:00 pm, or until 2:00 pm in Ramadan.
          </p>
          <ol>
            <li>
              Fill in the Schengen form for Sweden from the <Out href={S.vfsInfo}>VFS page</Out> on a computer, in English or Swedish, and print it.
            </li>
            <li>
              <Out href={S.book}>Book the appointment</Out> with VFS yourself, up to six months before the trip.
            </li>
            <li>Go in person. VFS takes your fingerprints, photo, papers and the fees, in cash. If you gave Schengen fingerprints in the last five years, someone you authorise can go.</li>
            <li>The Swedish Migration Agency decides, not VFS and not the embassy.</li>
          </ol>
          <p>
            If Sweden is only one stop, apply to the country that is your main destination. If you live outside Pakistan, for example in Dubai, the{' '}
            <Out href={S.visit90}>Migration Agency’s page</Out> shows where to apply there.
          </p>
        </Prose>
        <div className="mx-auto max-w-3xl">
          <Callout title="Sweden warns about agents in Pakistan">
            <p>
              The embassy says it works only with VFS Global and Gerry’s. Its <Out href={S.agents}>warning</Out>, updated on 21 December 2026, is about agents who promise early
              appointments, faster files or a certain result. No agent can do that, and nor can we.
            </p>
          </Callout>
        </div>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Price" title="What is the Sweden visa price in Pakistan?" />
        <Prose>
          <p>
            A Sweden visit visa costs €{F.adult} in Pakistan, which VFS Global lists as PKR {VFS.adultPkr}. Its service charge of €{VFS.service}, {eurInPkr(VFS.service)}, is
            extra. Together that is about {WITH_SERVICE.adult} for an adult and {WITH_SERVICE.child} for a child.
          </p>
        </Prose>
        <CompareTable
          caption="Sweden visit visa fees in Pakistan"
          columns={['Applicant', 'Fee', 'Rupees, as listed by VFS']}
          rows={[
            { label: 'Aged 12 or over', cells: [`€${F.adult}`, `PKR ${VFS.adultPkr}`] },
            { label: 'Aged 6 to 11', cells: [`€${F.child}`, `PKR ${VFS.childPkr}`] },
            { label: 'Under 6', cells: ['Free', 'Free'] },
            { label: 'VFS service charge, each person', cells: [`€${VFS.service}`, `${eurInPkr(VFS.service)}, our estimate`] },
          ]}
        />
        <Prose>
          <p>
            VFS set those rupee amounts on 7 July 2025 and can change them without notice, so ask for the day’s price. You get nothing back after a refusal.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Money" title="How much bank balance do you need for a Schengen visa to Sweden?" />
        <Prose>
          <p>
            Sweden asks Pakistani visitors to show {sek(DAY)}, {sekInPkr(DAY)}, for each person for each day, plus the cost of going home. There is no fixed bank balance beyond
            that.
          </p>
        </Prose>
        <NumberTable
          caption="Money to show for a visit to Sweden, by length of trip"
          columns={['Length of visit', 'Swedish kronor', 'Rupee guide']}
          rows={[7, 10, 15, 30].map((days) => ({ label: `${days} days`, cells: [sek(days * DAY), sekInPkr(days * DAY)] }))}
        />
        <Prose>
          <p>
            The daily amount is from the <Out href={S.visit90}>Swedish Migration Agency</Out> and the <Out href={S.daily}>EU’s list of 8 June 2026</Out>. The VFS checklist for
            Pakistan still says SEK 450, so do not plan with that figure.
          </p>
          <p>
            It can be lower for young children, if hotels and meals are already paid, or if you stay with family. You also hand in six months of statements, so they should match your
            job and tax papers.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Documents" title="Which documents do you need for a Sweden visit visa?" />
        <Prose>
          <p>
            Sweden’s checklist for Pakistan asks tourists and family visitors for the papers below. Papers from Pakistani authorities that are not in
            English need an authorised translator’s version in English or Swedish.
          </p>
        </Prose>
        <CompareTable
          caption="Documents on Sweden’s checklist for visitors from Pakistan"
          columns={['Document', 'What Sweden asks for']}
          rows={[
            { label: 'Passports', cells: ['The current one, signed, with a copy, and copies of old ones. Under ten years old, two blank pages, valid three months after the visa ends'] },
            { label: 'Form and CNIC', cells: ['The signed Schengen form and a copy of your CNIC. VFS takes your photo. You need a printed one only if someone else hands in your papers'] },
            { label: 'Trip', cells: ['A return flight reservation, and a booking for the whole stay or your host’s invitation'] },
            {
              label: 'Host in Sweden',
              cells: [
                <>
                  <Out key="i" href={S.invite}>Invitation form 241011</Out>, a copy of their ID and a population register extract. A residence permit card does not count as ID
                </>,
              ],
            },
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
            { label: 'Money', cells: ['Six months of stamped bank statements, your NTN certificate and two years of FBR returns'] },
            { label: 'Work', cells: ['Three months of payslips, the contract and a leave letter. Owners show the company registration, government staff an NOC'] },
            { label: 'Insurance', cells: ['At least €30,000 for all Schengen countries, from the list of companies approved for Pakistan on the VFS page'] },
          ]}
        />
        <Prose>
          <p>
            The <Out href={S.checklist}>checklist</Out> says a missing paper can lead to a refusal. If you have no tax papers, it accepts other proof of income.
          </p>
        </Prose>
      </Section>

      <MidPagePrompt />

      <Section tone="paper">
        <SectionHeading eyebrow="Look for work" title="Who can get a Sweden job seeker visa from Pakistan?" />
        <Prose>
          <p>
            Sweden’s job seeker visa is a residence permit of up to nine months, open to Pakistanis with a master’s, professional or doctoral degree. It costs{' '}
            {sek(JOB.fee)}, {sekInPkr(JOB.fee)}, and you need no job offer.
          </p>
        </Prose>
        <CompareTable
          caption="Requirements for Sweden’s permit to look for work or start a business"
          columns={['Requirement', 'What Sweden asks for']}
          rows={[
            { label: 'Degree', cells: ['A master’s of 60 or 120 credits, a professional degree of 60 to 330 credits, or a doctorate'] },
            {
              label: 'Money',
              cells: [
                `${sek(JOB.month)} in the bank for each month, ${sekInPkr(JOB.month)}. For nine months, ${sek(JOB.month * JOB.months)}, ${sekInPkr(JOB.month * JOB.months)}. The ticket home is extra`,
              ],
            },
            { label: 'Health insurance', cells: ['Full cover in Sweden for the whole stay: hospital, emergency dental care and medical return'] },
            { label: 'Time', cells: ['Three in four complete applications were decided within five months, over the last 12 months'] },
          ]}
        />
        <Prose>
          <p>
            You apply online yourself, on the <Out href={S.job}>Swedish Migration Agency’s page</Out>, and wait outside Sweden for the decision. The embassy in Islamabad may then ask for your passport and fingerprints. If
            you find a job, you apply for a work permit from inside Sweden before you start.
          </p>
          <p>
            <strong>Already have a job offer?</strong> That is a work permit, not this one. Since <Out href={S.salary}>16 June 2026</Out> most jobs must pay at least{' '}
            {sek(WORK_SALARY)} a month, {sekInPkr(WORK_SALARY)}. No company or agent can promise you a permit, the agency says. It shows how to{' '}
            <Out href={S.scams}>check a job offer</Out>.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Study" title="How do you get a Sweden study visa from Pakistan?" />
        <Prose>
          <p>
            For three months or more, a Pakistani student needs a Swedish residence permit for studies. It costs {sek(STUDY.fee)}, {sekInPkr(STUDY.fee)}, and three in four recent
            decisions came within three months.
          </p>
          <ul>
            <li>You must be admitted to full-time study and have paid any tuition fee before you apply.</li>
            <li>
              You must show {sek(STUDY.month)} a month, {sekInPkr(STUDY.month)}, for the whole permit. That is the 2026 amount. The page still had no 2027 amount on 1 January 2027.
            </li>
            <li>
              The money must be in your own account. Shares, microfinance bank accounts and deposits that stay locked during your permit do not count. A relative cannot be your
              sponsor, so family money must reach your own account first.
            </li>
            <li>The bank statement must be no more than four months old on the day you want the permit to start.</li>
          </ul>
          <p>
            Apply on the <Out href={S.study}>Migration Agency’s study page</Out>. By Eurostat’s count, Sweden gave {STUDY_2025} study permits to Pakistanis in 2025, up from
            {STUDY_2024} in 2024. That counts approvals only, so it is not a{' '}
            <Link href="/study-visa-ratio-pakistan" className={a}>
              study visa ratio
            </Link>
            .
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Embassy" title="Where is the Sweden embassy in Islamabad, and what does it do?" />
        <Prose>
          <p>
            The Embassy of Sweden is at House No. 4, Street No. 5, Sector F-6/3, Islamabad. You need an appointment to enter, and visit visa
            applications go to VFS Global instead.
          </p>
          <ul>
            <li>
              <strong>Permit questions:</strong> +92 51 207 26 80, Monday to Thursday, 2:00 pm to 3:00 pm. For a visit visa file, the embassy says to ask the Swedish Migration
              Agency.
            </li>
            <li>
              <strong>Residence permit appointments:</strong> the <Out href={S.embassyBook}>embassy’s online form</Out>. They are free.
            </li>
            <li>
              <strong>What it does:</strong> interviews, and <Out href={S.embassyFees}>free</Out> passport checks, fingerprints and handover of permit cards.
            </li>
          </ul>
          <p>
            Sweden also has consulates in Lahore and Karachi, but the embassy sends visit visa applicants to VFS in Islamabad. Other missions are in our list of{' '}
            <Link href="/embassies/european-embassies-in-pakistan" className={a}>
              European embassies in Pakistan
            </Link>
            .
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Results and refusals" title="What is the Sweden visa ratio from Pakistan, and can you appeal?" />
        <Prose>
          <p>
            In 2025 Sweden gave a visa in {approved(D.y2025)} of its short-stay decisions in Pakistan, but it had only {count(D.y2025.applied)} applications. So few cases say very
            little, and they describe past applicants, not your chances.
          </p>
        </Prose>
        <NumberTable
          caption="Sweden short-stay visa results in Pakistan, 2025 and 2024"
          columns={['Year', 'Applications', 'Visas issued', 'Not issued', 'Approved']}
          rows={[
            { year: '2025', d: D.y2025 },
            { year: '2024', d: D.y2024 },
          ].map(({ year, d }) => ({ label: year, cells: [count(d.applied), count(d.issued), count(d.refused), approved(d)] }))}
        />
        <Prose>
          <p>
            The{' '}
            <Link href="/europe/netherlands-visa-pakistan" className={a}>
              Netherlands
            </Link>{' '}
            had {count(SCHENGEN_PK.netherlands.y2025.applied)}. VFS began taking Sweden’s applications in Islamabad on 7 July 2025, so later years may look different. The shares are
            our sum from the <Out href={SCHENGEN_SRC.stats}>European Commission’s figures</Out>. All 17 countries are on our page about{' '}
            <Link href="/europe/easiest-schengen-visa-pakistan" className={a}>
              Schengen approval figures
            </Link>
            .
          </p>
          <p>
            <strong>If Sweden refuses you,</strong> you can appeal in writing within <Out href={S.rejected}>three weeks</Out> of getting the decision. The Migration Agency looks
            again first, then a Migration Court in Sweden. If the file was weak, a better new application may help more. Our article on{' '}
            <Link href="/blog/schengen-visa-refusals-pakistan-2025" className={a}>
              Schengen refusals
            </Link>{' '}
            explains each reason.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Our part" title="How do we help with a Sweden visit visa?" subtitle="You can apply without us. People come to us after a refusal, or when their papers are not simple." />
        <VisitHelp>
          <li>We do not sell appointments. You book your own with VFS Global, and we prepare the file with you.</li>
        </VisitHelp>
        <OtherVisits path="/europe/sweden-visa-pakistan" />
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about the Sweden visa?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
      </Section>

      <Section tone="paper" size="sm">
        <SectionHeading eyebrow="Read it at the source" title="Where does this information come from?" subtitle={`We read these on ${CHECKED}. If one has changed, follow it, not us.`} />
        <Prose>
          <ul>
            <li>
              Embassy of Sweden in Islamabad: <Out href={S.visiting}>visiting Sweden</Out>, <Out href={S.contact}>contacts</Out>, <Out href={S.embassyFees}>fees</Out> (1 October
              2026) and the <Out href={S.agents}>agents warning</Out> (21 December 2026)
            </li>
            <li>
              Swedish Migration Agency: <Out href={S.visit90}>visits up to 90 days</Out>, <Out href={S.rejected}>refusals</Out>, <Out href={S.job}>looking for work</Out> and{' '}
              <Out href={S.study}>higher education</Out>
            </li>
            <li>
              VFS Global, its visa centre: <Out href={S.centres}>centres</Out>, <Out href={S.vfsInfo}>fees</Out> and the <Out href={S.checklist}>checklist for Pakistan</Out>
            </li>
            <li>
              European Commission: <Out href={S.daily}>money per day by country</Out> (8 June 2026) and the <Out href={SCHENGEN_SRC.stats}>2024 and 2025 visa figures</Out>
            </li>
          </ul>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <ReviewedBy updated={CHECKED} />
        </div>
      </Section>
      <VisitCta page={PAGE} country="Sweden" />
    </>
  );
}
