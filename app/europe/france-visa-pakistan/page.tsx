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
import { SCHENGEN_FEE as F, SCHENGEN_SRC } from '@/lib/abroad-fees';
import { SCHENGEN_PK, approved, count, total } from '@/lib/schengen-pk';
import { EU_GRANTS } from '@/lib/study-ratios';
import { VISIT_SRC, eurInPkr } from '@/lib/visit-fees';

/**
 * France visa from Pakistan (batch 57, 31 December 2026).
 *
 * Read that day, date on each page in brackets:
 * - French embassy in Islamabad: TLScontact replaces AEG from 16 November 2026 (10 November
 *   2026), applying for a visa (9 March 2026), fraud warning (28 May 2026);
 * - Service-Public, the French government's public site: short-stay visa, refusals and appeals
 *   (13 August 2026), daily amounts (12 October 2025), host's certificate (21 October 2025),
 *   students (18 December 2026);
 * - European Commission: fee, 15 and 45 days, daily amounts by country (8 June 2026);
 * - Commission Decision C(2018) 6863, Annex III: the document list for Pakistan;
 * - Campus France Pakistan: study procedure, PKR 30,000 and €877.50 a month.
 *
 * NOT read: france-visas.gouv.fr (bot check) and visas-fr.tlscontact.com (blocked). So the
 * TLScontact service fee and the long-stay visa fee are not printed. Service-Public says an
 * application can be made 3 months ahead; the embassy and the Commission say 6, used here.
 *
 * Ours: the rupee guide, the ten-day sums, and the approval shares (lib/schengen-pk.ts).
 * The firm sells visit visas only, so the study and work parts say where to apply and stop.
 * RE-CHECK MONTHLY: the TLScontact fee and the embassy's appointment page.
 *
 * Every source above was read again by a second person on 1 January 2027: no figure had changed.
 */
export const metadata: Metadata = {
  title: { absolute: 'France Visa from Pakistan: Price, Appointment, Ratio' },
  description:
    'France visa from Pakistan: the €90 fee in rupees, the new TLScontact appointment system, documents, money per day and the 62.8% approved in 2025.',
  alternates: { canonical: '/europe/france-visa-pakistan' },
};

const PAGE = 'france-visa';
const CHECKED = '31 December 2026';
const D = SCHENGEN_PK.france;
const [, STUDY_2024, STUDY_2025] = EU_GRANTS.find(([country]) => country === 'France')!;

/** France's official daily amounts, in euros. */
const DAY = { hotel: 65, host: 32.5, none: 120 } as const;
const HOST_CERTIFICATE = 30;
const STUDY_MONTH = 877.5;

const S = {
  tls: 'https://pk.diplomatie.gouv.fr/en/travelling-to-france/schedule-appointment-applying-visa-tlscontact',
  apply: 'https://pk.diplomatie.gouv.fr/en/applying-for-a-visa',
  fraud: 'https://pk.diplomatie.gouv.fr/en/visa-application-beware-fraudulent-service-offers',
  work: 'https://pk.diplomatie.gouv.fr/en/working-in-france',
  tlsSite: 'https://visas-fr.tlscontact.com/en-us',
  franceVisas: 'https://france-visas.gouv.fr/en/',
  track: 'https://france-visas.gouv.fr/en/suivre-votre-demande',
  shortStay: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F16146?lang=en',
  entry: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F21921?lang=en',
  host: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2191?lang=en',
  student: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2231?lang=en',
  daily: 'https://home-affairs.ec.europa.eu/document/download/9bf9a98f-3bd1-4e14-9b39-c9087a08a32f_en?filename=Reference_amounts_table.pdf',
  campus: 'https://www.pakistan.campusfrance.org/apply-to-long-stay-french-student-visa',
  campusFile: 'https://www.pakistan.campusfrance.org/apply-directly-to-french-higher-education-institutions-pre-consular-application',
  campusFaq: 'https://www.pakistan.campusfrance.org/frequently-asked-questions-students',
} as const;

const FAQS = [
  {
    q: 'France ka visa kitne ka hai?',
    a: `France ka visit visa €${F.adult} ka hai, yani ${eurInPkr(F.adult).replace('about', 'taqreeban')}. 6 se 11 saal ke bachon ki fee €${F.child} hai. TLScontact ki service fee is ke ilawa hai. Visa refuse ho jaye to fee wapas nahi milti.`,
  },
  {
    q: 'How long does a France visa take from Pakistan?',
    a: 'Usually 15 days after you hand in the file, and up to 45 if the embassy looks closer. The wait for an appointment comes on top. You can apply up to six months before the trip and should apply at least 15 days before.',
  },
  {
    q: 'Is AEG still the visa office for France in Pakistan?',
    a: 'No. The French embassy says TLScontact replaced AEG, and appointments have been booked on TLScontact’s website since 16 November 2026. Appointments are not given by phone.',
  },
  {
    q: 'Can I apply for a France visa in Lahore or Karachi?',
    a: 'The embassy’s page names one place to hand in the file: the French embassy in Islamabad, in person. You can do the form and the booking online from any city. Passports are returned at the TLScontact centre in Islamabad, or by courier if you buy that service.',
  },
  {
    q: 'How do I track my France visa application?',
    a: 'Use the tracking page on the France-Visas website. The embassy says you will also get an email and a text message when your passport is ready.',
  },
  {
    q: 'What is the France visa ratio for Pakistani students?',
    a: `We found no official percentage. Eurostat counts only approvals: France gave ${count(STUDY_2025)} new study permits to Pakistanis in 2025, up from ${count(STUDY_2024)} in 2024. It does not say how many were refused, so any “ratio” you see is a guess.`,
  },
  {
    q: 'Can I use a France visa to visit Italy or Spain?',
    a: 'Yes. A Schengen visa is generally valid in all 29 countries. But France must be where you spend the most time, or the first country you enter if the stays are equal.',
  },
  {
    q: 'Can I work in France on a visit visa?',
    a: 'Not in an ordinary job. France asks for a work authorisation for most paid work, even on a short stay, and a visit visa does not let you settle there.',
  },
];

export default function FranceVisaPage() {
  return (
    <>
      <PageHero
        eyebrow="France · Visas from Pakistan"
        title={
          <>
            France visa from Pakistan: <span className="text-gold-300">the price, the new appointment system and the real ratio</span>
          </>
        }
        subtitle={`From the French embassy in Islamabad, the French government and the European Commission, read on ${CHECKED}.`}
      >
        <VisitButtons page={PAGE} country="France" />
      </PageHero>
      <ShortAnswer question="How do you get a France visa from Pakistan?">
        A France visit visa from Pakistan costs €{F.adult}, {eurInPkr(F.adult)}, plus a TLScontact service fee. Fill in the form on France-Visas, book online with TLScontact,
        then go in person to the French embassy in Islamabad. A decision usually takes 15 days and can take 45. In 2025, {approved(D.y2025)} of decisions in
        Pakistan were approvals.
      </ShortAnswer>
      <OnThisPage path="/europe/france-visa-pakistan" />

      <Section tone="paper">
        <SectionHeading eyebrow="Price" title="What is the France visa price in Pakistan?" subtitle="There are two payments: the visa fee and the TLScontact service fee." />
        <Prose>
          <p>
            A France visit visa costs a Pakistani adult €{F.adult}, {eurInPkr(F.adult)}, on {CHECKED}. The euro fee is the same for{' '}
            <Out href={SCHENGEN_SRC.apply}>every Schengen country</Out>.
          </p>
        </Prose>
        <CompareTable
          caption="France visit visa fee from Pakistan, with a rupee guide"
          columns={['Applicant', 'Visa fee', 'Rupee guide']}
          rows={[
            { label: 'Aged 12 or over', cells: [`€${F.adult}`, eurInPkr(F.adult)] },
            { label: 'Aged 6 to 11', cells: [`€${F.child}`, eurInPkr(F.child)] },
            { label: 'Under 6', cells: ['Free', 'Free'] },
          ]}
        />
        <Prose>
          <p>The rupee column is our own conversion at the January 2027 rate. You pay the visa fee when you hand in the file, and it is not returned if you are refused.</p>
          <p>
            <strong>The service fee is separate.</strong> TLScontact asks for it online after it gives you an appointment. We could not open its price page on {CHECKED}, so
            we do not print an amount. Read it on <Out href={S.tlsSite}>TLScontact’s site</Out> before you pay.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Appointments" title="How do you get a France visa appointment in Pakistan?" subtitle="The system changed in November 2026. Older guides that mention AEG are out of date." />
        <Prose>
          <p>
            Since 16 November 2026, every France visa appointment in Pakistan is booked online with TLScontact. The <Out href={S.tls}>embassy says</Out> it replaced the old
            company, AEG.
          </p>
          <ol>
            <li>
              Fill in the form on <Out href={S.franceVisas}>France-Visas</Out>. Print the form, the receipt and the list of documents.
            </li>
            <li>
              Register on <Out href={S.tlsSite}>TLScontact</Out> and ask for an appointment. None are given by phone.
            </li>
            <li>When you get a slot, pay the service fee online before the deadline in the message. If you miss it, the slot is cancelled.</li>
            <li>Print the confirmation and the paper called “Receipt for Appointment and Passport Collection”. You need it to pass security.</li>
            <li>Go in person to the French embassy in the Diplomatic Enclave, G-5, Islamabad, with originals and copies.</li>
          </ol>
          <p>
            This is for people who live in Pakistan. As a rule you apply <Out href={SCHENGEN_SRC.apply}>where you legally live</Out>, so a Pakistani living in Dubai applies there.
          </p>
        </Prose>
        <CompareTable
          caption="Where each step of a France visa application happens"
          columns={['Step', 'Where']}
          rows={[
            { label: 'Form', cells: ['France-Visas website'] },
            { label: 'Appointment and service fee', cells: ['TLScontact website'] },
            { label: 'Handing in the file', cells: ['French embassy, Islamabad, in person'] },
            { label: 'Getting the passport back', cells: ['TLScontact centre, Islamabad, or by courier if you pay for it'] },
          ]}
        />
        <div className="mx-auto mt-10 max-w-3xl">
          <Callout title="Watch for people who claim to be the embassy">
            <p>
              The <Out href={S.fraud}>embassy warned on 28 May 2026</Out> that people pretend to be the embassy or consulate and charge several hundred euros. The embassy
              never asks for payment by unofficial means. Be just as careful if someone uses our name.
            </p>
          </Callout>
        </div>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Documents" title="Which documents do you need for a France visit visa from Pakistan?" subtitle="The EU has one list for people who apply in Pakistan. France-Visas prints your own list after the form." />
        <Prose>
          <p>For a France visit visa, Pakistanis need a passport, travel bookings, an FRC, six months of bank statements, tax papers, job papers and insurance.</p>
        </Prose>
        <CompareTable
          caption="Documents for a French Schengen visa from Pakistan"
          columns={['Document', 'What it should be']}
          rows={[
            { label: 'Passport', cells: ['Less than 10 years old, valid three months after the visa ends, with two blank pages'] },
            { label: 'Form, photo and CNIC copy', cells: ['The France-Visas form, printed and signed'] },
            { label: 'Flights', cells: ['A return reservation, and bookings for travel between countries'] },
            { label: 'Where you will stay', cells: ['A booking for the whole stay, or the host’s certificate described below'] },
            { label: 'NADRA family certificate', cells: [<>The <Link key="f" href="/canada-immigration-from-pakistan/nadra-frc" className={a}>FRC</Link>, in English</>] },
            { label: 'Bank statements', cells: ['The last six months, signed and stamped by the bank'] },
            { label: 'Tax papers', cells: ['NTN certificate and FBR returns for two years'] },
            { label: 'If you have a job', cells: ['Contract, three months of payslips, and a letter approving your leave. Government staff need a No Objection Certificate'] },
            { label: 'If you own a business', cells: ['The company registration certificate'] },
            { label: 'Travel medical insurance', cells: ['At least €30,000'] },
          ]}
        />
        <Prose>
          <p>
            <strong>Staying with family or a friend?</strong> Your host must get a certificate called an <em>attestation d’accueil</em> from their town hall before you apply. It{' '}
            <Out href={S.host}>costs the host</Out> €{HOST_CERTIFICATE}, {eurInPkr(HOST_CERTIFICATE)}.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Money" title="How much bank balance do you need for a France visa?" subtitle="France publishes an amount per day, not a bank balance." />
        <Prose>
          <p>
            Pakistanis need to show €{DAY.hotel} a day for France, {eurInPkr(DAY.hotel)}, if they have a hotel booking. The daily amount changes with where you sleep.
          </p>
        </Prose>
        <NumberTable
          caption="Money per day France expects a visitor to have"
          columns={['Where you stay', 'Per day', 'In rupees', 'Ten days']}
          rows={[
            { label: 'Hotel, with a booking', cells: [`€${DAY.hotel}`, eurInPkr(DAY.hotel), `€${DAY.hotel * 10}, ${eurInPkr(DAY.hotel * 10)}`] },
            { label: 'With a host’s certificate', cells: [`€${DAY.host.toFixed(2)}`, eurInPkr(DAY.host), `€${DAY.host * 10}, ${eurInPkr(DAY.host * 10)}`] },
            { label: 'No proof of a hotel', cells: [`€${DAY.none}`, eurInPkr(DAY.none), `€${count(DAY.none * 10)}, ${eurInPkr(DAY.none * 10)}`] },
          ]}
        />
        <Prose>
          <p>
            The daily amounts are in the <Out href={S.daily}>EU list of 8 June 2026</Out> and on the <Out href={S.entry}>French government’s site</Out>. The ten-day sums are
            ours. They do not include flights.
          </p>
          <p>
            It is a minimum, not a pass mark. Your statements must show six months of movements, so do not borrow money to make the last page look bigger.
          </p>
        </Prose>
      </Section>

      <MidPagePrompt />

      <Section tone="paper">
        <SectionHeading eyebrow="Official results" title="What is the France visa ratio for Pakistani applicants?" subtitle="Visit visas and other short stays only. The share approved out of those decided." />
        <Prose>
          <p>
            France approved {approved(D.y2025)} of the short-stay visas it decided in Pakistan in 2025, up from {approved(D.y2024)} in 2024. The counts are from the{' '}
            <Out href={SCHENGEN_SRC.stats}>European Commission</Out>, and the share is our sum.
          </p>
        </Prose>
        <NumberTable
          caption="Short-stay visa decisions at the French embassy in Islamabad"
          columns={['Year', 'Applications', 'Approved', 'Not issued', 'Share approved']}
          rows={[
            {
              label: '2025',
              cells: [count(D.y2025.applied), count(D.y2025.issued), count(D.y2025.refused), <strong key="n" className="text-ink-900">{approved(D.y2025)}</strong>],
            },
            { label: '2024', cells: [count(D.y2024.applied), count(D.y2024.issued), count(D.y2024.refused), approved(D.y2024)] },
          ]}
        />
        <Prose>
          <p>
            All Schengen offices in Pakistan together approved {approved(total('y2025'))} in 2025. At the French embassy, {D.y2025.multi}% of the visas given that year allowed
            more than one entry. “Not issued” also counts files that were stopped before a decision.
          </p>
          <p>
            This describes past applicants, not your chances. Every country is on our{' '}
            <Link href="/visit-visa-ratio-pakistan" className={a}>
              visit visa ratio page
            </Link>
            . Do not apply to France for a trip that is mainly to another country.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Study and work" title="How do you apply for a France study visa from Pakistan?" subtitle="We do not handle French study or work visas. This is where to go." />
        <Prose>
          <p>
            Pakistanis apply for a France study visa through Campus France’s online system, Études en France, before they book the visa appointment. It is{' '}
            <Out href={S.campus}>compulsory for most courses</Out> longer than three months.
          </p>
          <ul>
            <li>
              Campus France Pakistan <Out href={S.campusFile}>charges PKR 30,000</Out> for the file. It does not give the money back.
            </li>
            <li>
              Since 1 August 2026 it asks for proof of €{STUDY_MONTH.toFixed(2)} a month, {eurInPkr(STUDY_MONTH)}. The <Out href={S.student}>French government’s page</Out> says
              €891.80, so plan for the higher one.
            </li>
            <li>After your admission and the Campus France interview, you book with TLScontact and go to the embassy in Islamabad.</li>
            <li>
              Campus France says a <Out href={S.campusFaq}>result can take</Out> from two weeks to two months.
            </li>
          </ul>
          <p>
            Compare student numbers on our{' '}
            <Link href="/study-visa-ratio-pakistan" className={a}>
              study visa ratio page
            </Link>
            . For jobs, the <Out href={S.work}>embassy’s work page</Out> links to the French government’s service for foreign workers and employers.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Refusals" title="What can you do if France refuses your visa?" />
        <Prose>
          <p>
            After a France visit visa refusal in Pakistan, you have 30 days to appeal, counted from the day you get the decision. The first appeal is a letter to the visa
            sub-director (<em>sous-directeur des visas</em>) at the French interior ministry.
          </p>
          <ul>
            <li>You must take this step before any court.</li>
            <li>No reply to the appeal within two months means it is rejected.</li>
            <li>You then have two months to go to the administrative court in Nantes.</li>
            <li>No answer to the visa application itself for two months also counts as a refusal.</li>
          </ul>
          <p>
            These rules are on the <Out href={S.shortStay}>French government’s visa page</Out>. The other choice is a better new application that fixes the reason in the letter.
            Our article on{' '}
            <Link href="/blog/schengen-visa-refusals-pakistan-2025" className={a}>
              Schengen refusals
            </Link>{' '}
            explains each reason. Do not hide the old refusal.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Our part" title="How do we help with a France visit visa?" subtitle="You can apply without us. People come to us after a refusal, or when their papers are not simple." />
        <VisitHelp>
          <li>We do not sell appointments. TLScontact gives them, and you go to the embassy yourself.</li>
        </VisitHelp>
        <OtherVisits path="/europe/france-visa-pakistan" />
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about the France visa?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
      </Section>

      <Section tone="alt" size="sm">
        <SectionHeading eyebrow="Read it at the source" title="Where does this information come from?" subtitle={`We read these on ${CHECKED}. If one has changed, follow it, not us.`} />
        <Prose>
          <ul>
            <li>
              French embassy in Islamabad: <Out href={S.tls}>TLScontact appointments</Out> (10 November 2026), <Out href={S.apply}>applying for a visa</Out> (9 March 2026) and{' '}
              <Out href={S.fraud}>the fraud warning</Out> (28 May 2026)
            </li>
            <li>
              French government, Service-Public: <Out href={S.shortStay}>short-stay visas and appeals</Out> (13 August 2026), <Out href={S.entry}>money per day</Out> (12 October
              2025) and <Out href={S.host}>the host’s certificate</Out> (21 October 2025)
            </li>
            <li>
              European Commission: <Out href={SCHENGEN_SRC.apply}>fees and times</Out>, <Out href={S.daily}>daily amounts</Out> (8 June 2026),{' '}
              <Out href={SCHENGEN_SRC.stats}>visa figures</Out> and the <Out href={VISIT_SRC.euDocs}>document list for Pakistan</Out>
            </li>
            <li>
              Campus France Pakistan: <Out href={S.campus}>student visa</Out> and <Out href={S.campusFaq}>questions</Out>
            </li>
            <li>
              We could not open <Out href={S.franceVisas}>France-Visas</Out> or <Out href={S.tlsSite}>TLScontact</Out> that day. Nothing here is taken from them. You can{' '}
              <Out href={S.track}>track your file</Out> on France-Visas.
            </li>
          </ul>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <ReviewedBy updated={CHECKED} />
        </div>
      </Section>
      <VisitCta page={PAGE} country="France" />
    </>
  );
}
