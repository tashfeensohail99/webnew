import type { Metadata } from 'next';
import Link from 'next/link';
import { OnThisPage } from '@/components/OnThisPage';
import { CompareTable } from '@/components/CompareTable';
import { Out, textLink as a } from '@/components/Out';
import { ReviewedBy } from '@/components/ReviewedBy';
import { PageHero, Section, SectionHeading, Callout, FAQ, CTASection, Prose, ShortAnswer } from '@/components/ui';
import { SERVICE } from '@/lib/site';
import { ABROAD_CHECKED, ITALY_FEE, SCHENGEN_SRC } from '@/lib/abroad-fees';

/**
 * Italy visas from Pakistan: visit, study, work and family.
 *
 * Written 16 December 2026 (batch 38) from the Embassy of Italy in Islamabad's own
 * pages, read that day:
 * - the English checklists ME15 (tourism and visits), ME10 (university study), ME06
 *   (work) and ME08 (family of a non-EU citizen), all updated 4 June 2026;
 * - "Where to apply" (16 June 2026), which still lists Multan and Faisalabad; the
 *   notice of 4 September 2026 closed both from 6 September;
 * - the notices of 29 May (study), 25 July (booking, fraud) and 7 September 2026.
 * Fees: Consulate General in Karachi, October to December 2026 (lib/abroad-fees.ts).
 * Statistics: European Commission 2025 consulate file, as in
 * /blog/schengen-visa-refusals-pakistan-2025.
 *
 * Not printed: the yearly sum of money a student must show (the checklist has it) and
 * any processing time for long-stay visas, because the embassy gives none. Work quotas
 * and click days belong to /blog/italy-click-days-2027-pakistan; link there rather
 * than repeat them. Re-check monthly; the rupee fees change every three months.
 */
export const metadata: Metadata = {
  title: 'Italy Visa from Pakistan: Price, Types, Documents',
  description:
    'Italy visa from Pakistan: official price in euros and rupees, visit, study, work and family visas, documents, where to apply and the 2025 approval share.',
  alternates: { canonical: '/europe/italy-visa-pakistan' },
};

const BASE = 'https://ambislamabad.esteri.it/en';
const VISAS = `${BASE}/servizi-consolari-e-visti/servizi-per-il-cittadino-straniero/visti`;
const SRC = {
  fees: 'https://conskarachi.esteri.it/en/servizi-consolari-e-visti/servizi-per-il-cittadino-straniero/visti/quanto-costa-un-visto-e-come-pagare/',
  where: `${VISAS}/dove-chiedere-un-visto/`,
  lists: `${VISAS}/scegli-il-visto-corretto-in-base-alle-tue-esigenze-e-controlla-quali-sono-i-documenti-necessari/`,
  closure: `${BASE}/news/dall_ambasciata/2026/09/public-notice-5/`,
  booking: `${BASE}/news/dall_ambasciata/2026/07/want-to-apply-for-an-italian-visa-heres-how-to-book-an-appointment/`,
  study: `${BASE}/news/dall_ambasciata/2026/05/new-procedures-for-enrolment-in-higher-education-courses-in-italy-for-international-students-academic-year-2026-2027-documentary-requirements-and-opening-of-applications/`,
  centre: 'https://www.intianaitalyvisa.com/',
  universitaly: 'https://www.universitaly.it/',
} as const;

const price = (f: { eur: number; pkr: string }) => (
  <>
    <strong className="text-ink-900">€{f.eur}</strong> (PKR {f.pkr})
  </>
);

const FAQS = [
  {
    q: 'Italy ka visa kitne ka hai?',
    a: `Italy ke visit visa ki sarkari fee €${ITALY_FEE.shortStay.eur} hai, yani PKR ${ITALY_FEE.shortStay.pkr} (October se December 2026 tak). University ke study visa ki fee €${ITALY_FEE.study.eur} (PKR ${ITALY_FEE.study.pkr}) aur work visa ki €${ITALY_FEE.longStay.eur} (PKR ${ITALY_FEE.longStay.pkr}) hai. Rupay ki raqam har teen mahine baad badalti hai, aur visa centre ke charges alag hain.`,
  },
  {
    q: 'What is the Italy visa price in Pakistan?',
    a: 'For October to December 2026, Italy’s consulate in Karachi listed PKR 29,240 (€90) for a short-stay visa, PKR 16,250 (€50) for a university study visa and PKR 37,690 (€116) for other long-stay visas, including work. It resets the rupee amounts every three months. On 1 January 2027 its page did not show the new ones yet.',
  },
  {
    q: 'Can I apply for an Italy work visa myself from Pakistan?',
    a: 'No. An employer in Italy must first get a work authorisation, the nulla osta, with your name on it. You apply for the visa only after that. Anyone selling you an Italian work visa without an employer is selling something that does not exist.',
  },
  {
    q: 'Do I need IELTS for an Italy study visa?',
    a: 'You need proof of the language your course is taught in, at level B2. For a course in English, the embassy’s checklist accepts certificates such as IELTS or TOEFL, or an equivalent certificate from an Italian university, if it shows B2 in all four skills.',
  },
  {
    q: 'Is there an Italy visa office in Multan or Faisalabad?',
    a: 'Not any more. The embassy closed both visa centres on 6 September 2026. People in the embassy’s area now apply in Islamabad or Lahore. Karachi and Quetta come under the Italian consulate in Karachi.',
  },
  {
    q: 'How long does an Italy visa take from Pakistan?',
    a: 'For a short-stay visa, EU rules normally allow 15 days, and up to 45 if your file needs a closer look. The embassy publishes no time for work, study or family visas, and it says there is a waiting list for work and family appointments.',
  },
  {
    q: 'What share of Italy visas from Pakistan is approved?',
    a: 'In 2025, Italy’s consulates in Pakistan received 10,809 short-stay applications and issued 6,439 visas. About 60.8% of decisions were approvals. That is for visits of up to 90 days only. The European Commission’s file does not cover work or study visas.',
  },
  {
    q: 'How do I check or track an Italy visa application?',
    a: 'Use the visa centre’s website or its call centre, +92 51 849 0870, open 9:00 to 18:00, Monday to Friday. The embassy says neither it nor the centre has an official WhatsApp or mobile number, so ignore messages that claim to be from them.',
  },
];

export default function ItalyVisaPakistanPage() {
  return (
    <>
      <PageHero
        eyebrow="Europe · Italy"
        title={
          <>
            Italy visa from Pakistan: <span className="text-gold-300">price, types and what each one really needs</span>
          </>
        }
        subtitle={`Visit, study, work and family visas, from the Italian embassy’s own pages. Checked on ${ABROAD_CHECKED}.`}
      >
        <Link href="/book-consultation" className="btn btn-gold">
          Book a free consultation <span aria-hidden="true">→</span>
        </Link>
        <Link href="/blog/italy-click-days-2027-pakistan" className="btn btn-ghost">
          2027 work visa dates
        </Link>
      </PageHero>
      <ShortAnswer question="How do I get an Italy visa from Pakistan, and what does it cost?">
        It depends on why you are going. A visit visa costs €90 (PKR 29,240) and you apply yourself. A study
        visa costs €50 (PKR 16,250) and starts with a university on the Universitaly website. A work visa
        costs €116 (PKR 37,690), and only an employer in Italy can start it.
      </ShortAnswer>
      <OnThisPage path="/europe/italy-visa-pakistan" />

      {/* ===================== TYPES ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Types and price"
          title="Which Italy visa do you need, and what is the price in Pakistan?"
          subtitle="Official consular fees for October to December 2026, still the latest on the consulate’s page on 1 January 2027. The visa centre may add its own service charge."
        />
        <CompareTable
          caption="Italian visa types for applicants in Pakistan, the fee, and who has to start the process"
          columns={['Visa', 'Official fee', 'Who starts it']}
          rows={[
            { label: 'Visit, tourism or business, up to 90 days', cells: [price(ITALY_FEE.shortStay), 'You, at the visa centre'] },
            { label: 'The same for a child aged 6 to 11', cells: [price(ITALY_FEE.shortStayChild), 'A parent or guardian, with the child'] },
            { label: 'University study', cells: [price(ITALY_FEE.study), 'You, by pre-enrolling on Universitaly'] },
            { label: 'Work', cells: [price(ITALY_FEE.longStay), 'The employer in Italy'] },
            { label: 'Joining family', cells: [price(ITALY_FEE.longStay), 'Usually your relative in Italy'] },
          ]}
        />
        <Prose>
          <p>
            Italy sets its fees in euros and <Out href={SRC.fees}>resets the rupee amount</Out> every three
            months, so expect a small change in January 2027. You can pay at the centre where you apply.
          </p>
          <p>
            An “Italy free visa” is not a visa type. Each long-stay visa above needs something that only a
            university, an employer or a family member in Italy can provide.
          </p>
        </Prose>
      </Section>

      {/* ===================== WHERE ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Where to apply"
          title="Where do you apply for an Italy visa in Pakistan?"
          subtitle="At the visa centre for the area where you live permanently, not at the embassy."
        />
        <CompareTable
          caption="Italian visa centres in Pakistan and the office they belong to"
          columns={['Centre', 'Belongs to', 'Status']}
          rows={[
            { label: 'Islamabad and Lahore', cells: ['Embassy of Italy, Islamabad', 'Open'] },
            { label: 'Karachi and Quetta', cells: ['Consulate General of Italy, Karachi', 'Listed by the embassy as open'] },
            { label: 'Multan and Faisalabad', cells: ['Embassy of Italy, Islamabad', 'Closed since 6 September 2026'] },
          ]}
        />
        <Prose>
          <p>
            A company called BLS-Intiana runs the centres, and you book on its{' '}
            <Out href={SRC.centre}>website</Out>. The embassy’s{' '}
            <Out href={SRC.where}>where-to-apply page</Out> still lists Multan and Faisalabad, but a later{' '}
            <Out href={SRC.closure}>notice</Out> closed them.
          </p>
          <p>
            There is a <Out href={SRC.booking}>waiting list</Out> for work and family visas. The embassy says
            everyone on it will get an appointment. For study visas, the centre contacts you.
          </p>
          <p>
            Italy also decides visit visas for Malta, which has no embassy here. See{' '}
            <Link href="/embassies/european-embassies-in-pakistan" className={a}>
              European countries with no embassy in Pakistan
            </Link>
            .
          </p>
        </Prose>
        <div className="mx-auto max-w-3xl">
          <Callout title="Never buy an appointment">
            <p>
              The embassy says agents are illegally selling visa appointments, and asks you to report them. It
              has no official WhatsApp number and never asks for a deposit to book a study visa.
            </p>
          </Callout>
        </div>
      </Section>

      {/* ===================== VISIT ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Visit visa"
          title="What documents do you need for an Italy visit visa?"
          subtitle="From the embassy’s checklist for tourism and visits to family or friends, updated 4 June 2026."
        />
        <Prose>
          <ul>
            <li>the Schengen application form and one recent photo;</li>
            <li>
              your passport, valid at least three months beyond the visa you ask for, with copies of old visas
              and stamps;
            </li>
            <li>a residence certificate and a copy of your CNIC;</li>
            <li>a return flight reservation, and bookings for travel between Schengen countries;</li>
            <li>a hotel booking, or a signed declaration from the person you will stay with;</li>
            <li>
              a <Link href="/canada-immigration-from-pakistan/nadra-frc" className={a}>NADRA Family Registration Certificate</Link> in English, with an apostille;
            </li>
            <li>travel insurance covering at least €30,000;</li>
            <li>six months of bank statements, signed and stamped by the bank;</li>
            <li>your NTN certificate and FBR tax return confirmations for two years;</li>
            <li>papers for your situation: a job, a business, a pension or your studies.</li>
          </ul>
          <p>
            Two details catch people out. Pakistani documents must carry an apostille, which you get from{' '}
            <Link href="/canada-immigration-from-pakistan/mofa-lahore" className={a}>
              MOFA
            </Link>
            . And the embassy does not accept fixed deposit accounts as proof of money.
          </p>
          <p>
            Papers count for six months from the day they were issued. Download the{' '}
            <Out href={SRC.lists}>current checklist</Out> before you start, because the embassy can ask for more.
          </p>
        </Prose>
      </Section>

      {/* ===================== STUDY ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Study visa"
          title="How does an Italy study visa work from Pakistan?"
          subtitle="The university comes first. Without its approval on Universitaly, you cannot apply."
        />
        <Prose>
          <ol>
            <li>Get admitted to a course at an Italian university.</li>
            <li>
              Pre-enrol on <Out href={SRC.universitaly}>Universitaly</Out>. The university must approve the
              request without conditions.
            </li>
            <li>
              Have your earlier education papers apostilled and translated into Italian. Get either the CIMEA
              statements of comparability and verification or a Declaration of Value.
            </li>
            <li>
              Wait for the visa centre’s email. It gives appointments in the order universities approved people.
            </li>
            <li>
              Attend with your motivation letter, B2 language certificate, insurance, housing and proof of money.
            </li>
          </ol>
          <p>
            For the 2026/27 year, the <Out href={SRC.study}>last day to apply for the visa</Out> was 30 November
            2026. We found no embassy notice for 2027/28 yet, so be careful with anyone who already quotes one.
          </p>
          <h3>How much money must a student show?</h3>
          <p>
            The embassy’s <Out href={SRC.lists}>study checklist</Out> sets a minimum for each year, held in the
            student’s own account. It also looks at whether the money is regular. One large deposit before you
            apply is not enough, and cash or a guarantee from outside the family is not accepted.
          </p>
        </Prose>
      </Section>

      {/* ===================== WORK ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Work visa"
          title="How do you get an Italy work visa from Pakistan?"
          subtitle="An employer in Italy applies first, on fixed days each year."
        />
        <Prose>
          <p>
            The employer asks the immigration desk in Italy, the Sportello Unico, for a work authorisation
            called a <em>nulla osta</em>. It names one employer and one worker. Requests under the yearly quota
            go in on set “click days”, and places are limited.
          </p>
          <p>
            The next ones are 12 January 2027 for farm work, 9 February for tourism, 16 February for most other
            listed jobs and 18 February for home care. Our{' '}
            <Link href="/blog/italy-click-days-2027-pakistan" className={a}>
              guide to the 2027 work visa dates
            </Link>{' '}
            has the number of places, the last date and what the employer must do.
          </p>
          <p>
            Once the nulla osta is issued, you apply in Pakistan with it, the contract from the same desk, the
            employer’s papers and a police certificate with an apostille. If you paid someone and never saw a
            nulla osta in your name, ask for it now.
          </p>
        </Prose>
      </Section>

      {/* ===================== FAMILY ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Family visa"
          title="How can you join your husband, wife or parent in Italy?"
          subtitle="The steps depend on whether your relative is an EU citizen."
        />
        <CompareTable
          caption="Italian family visas by the status of the relative in Italy"
          columns={['Your relative in Italy', 'First step', 'How you book']}
          rows={[
            {
              label: 'A Pakistani or other non-EU citizen',
              cells: [
                'A family nulla osta from the immigration desk in Italy, valid for six months',
                'The visa centre’s waiting list',
              ],
            },
            {
              label: 'An Italian or EU citizen',
              cells: ['The marriage or birth must be registered in Italy', 'By certified Italian email (PEC) to the embassy'],
            },
          ]}
        />
        <Prose>
          <p>
            To join a non-EU husband, a wife’s CNIC must already show his name. The Nikah Nama, the NADRA
            marriage certificate and the family certificate all need an apostille and a translation.
          </p>
        </Prose>
      </Section>

      {/* ===================== APPROVAL ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Official figures"
          title="What is the Italy visa ratio from Pakistan?"
          subtitle="European Commission figures for short-stay visas at Italy’s consulates in Pakistan."
        />
        <CompareTable
          caption="Italian short-stay visa results in Pakistan, 2025 and 2024"
          columns={['Year', 'Approved', 'Not approved']}
          rows={[
            { label: '2025', cells: ['60.8%', '39.2%'] },
            { label: '2024', cells: ['68.3%', '31.7%'] },
          ]}
        />
        <Prose>
          <p>
            In 2025, 10,809 people applied and 6,439 visas were issued. Across all Schengen countries in
            Pakistan, 54.1% of decisions were approvals. The figures come from the{' '}
            <Out href={SCHENGEN_SRC.stats}>Commission’s yearly file</Out>. Our page on the{' '}
            <Link href="/europe/easiest-schengen-visa-pakistan" className={a}>
              easiest Schengen visa from Pakistan
            </Link>{' '}
            compares every country, and the{' '}
            <Link href="/europe/schengen-visa-pakistan" className={a}>
              Schengen visa guide
            </Link>{' '}
            has the rules they share.
          </p>
          <p>
            These shares are for visits only. For students, see what is officially known on our{' '}
            <Link href="/study-visa-ratio-pakistan" className={a}>
              study visa ratio page
            </Link>
            .
          </p>
        </Prose>
      </Section>

      {/* ===================== FAQ ===================== */}
      <Section tone="alt">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about Italy visas?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
        <div className="mx-auto mt-10 max-w-3xl">
          <ReviewedBy updated={ABROAD_CHECKED} />
        </div>
      </Section>

      <CTASection
        eyebrow="Been offered an Italian visa?"
        title="Send us what you were told before you pay"
        subtitle="Send the offer, the nulla osta or the refusal letter. The first consultation is free, and we will tell you if something does not look right."
        page="europe-italy"
        service={SERVICE.VISIT_VISA}
        targetCountry="Italy"
        waMessage="Hi, I’d like to ask about an Italy visa from Pakistan."
      />
    </>
  );
}
