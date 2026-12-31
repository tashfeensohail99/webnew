import type { Metadata } from 'next';
import Link from 'next/link';
import { CompareTable } from '@/components/CompareTable';
import { MidPagePrompt } from '@/components/MidPagePrompt';
import { NumberTable } from '@/components/NumberTable';
import { OnThisPage } from '@/components/OnThisPage';
import { Out, textLink as a } from '@/components/Out';
import { OtherVisits, VisitButtons, VisitHelp } from '@/components/VisitGuide';
import { ReviewedBy } from '@/components/ReviewedBy';
import { PageHero, Section, SectionHeading, Callout, CTASection, FAQ, Prose, ShortAnswer } from '@/components/ui';
import { SCHENGEN_FEE as F, SCHENGEN_SRC } from '@/lib/abroad-fees';
import { SCHENGEN_PK, approved, count } from '@/lib/schengen-pk';
import { SERVICE } from '@/lib/site';
import { EU_GRANTS } from '@/lib/study-ratios';
import { eurInPkr } from '@/lib/visit-fees';

/**
 * Netherlands visa from Pakistan (batch 57, 31 December 2026).
 *
 * Read that day:
 * - netherlandsworldwide.nl, the Dutch foreign ministry's site (no dates on its pages):
 *   applying in Pakistan, fees in Pakistan ("Consular fees 2027"), costs, waiting time,
 *   objections, sponsorship, private accommodation (the €55 a day), MVV in Pakistan;
 * - VFS Global, the centre the ministry names: the three centre pages (address, hours,
 *   service fee €27 or PKR 8,182), booking page, and the ministry's five-page checklist
 *   for tourism and family visits (a PDF, read by eye in the browser);
 * - IND, the Dutch immigration service: objections (19 November 2026), study permits
 *   (24 December 2026), fees (they change every 1 January);
 * - European Commission: money per day by country, 8 June 2026, which also says €55.
 *
 * Two official pages disagree, and we print the first of each pair:
 * - service fee: €27 (PKR 8,182) on the centre pages, PKR 7,718 on VFS's older visa
 *   information page. The ministry tells people to use the centre pages;
 * - time: 18 to 21 days on the ministry's page, "average 15" on the VFS page.
 *
 * Ours: the rupee guide, the totals, the ten-day sum and the approval shares, which are
 * issued out of issued plus not issued (lib/schengen-pk.ts). "Not issued" also counts
 * files stopped before a decision. The firm sells visit visas only, so the study and work
 * part says where to apply and stops. RE-CHECK MONTHLY: service fee and waiting time.
 *
 * Every source above was read again by a second person on 1 January 2027: no figure had changed.
 */
export const metadata: Metadata = {
  title: { absolute: 'Netherlands Visa from Pakistan: Appointment, Price, Ratio' },
  description:
    'Netherlands visa from Pakistan: the €90 fee in rupees, VFS appointments in Islamabad, Lahore and Karachi, bank balance per day, documents and 2025 results.',
  alternates: { canonical: '/europe/netherlands-visa-pakistan' },
};

const PAGE = 'netherlands-visa';
const CHECKED = '31 December 2026';
const D = SCHENGEN_PK.netherlands;
const [, STUDY_2024, STUDY_2025] = EU_GRANTS.find(([country]) => country === 'Netherlands')!;

/** VFS Global's charge per application, as shown on its three centre pages. */
const SERVICE_FEE = { eur: 27, pkr: '8,182' } as const;
/** Hours for handing in papers, the same at all three centres. */
const HOURS = 'Monday to Friday, 9:00 am to 3:00 pm. Until 2:00 pm in Ramadan';
/** Money per person per day, in euros. */
const DAY = 55;
const ROW = [
  { year: '2025', d: D.y2025 },
  { year: '2024', d: D.y2024 },
];

const NW = 'https://www.netherlandsworldwide.nl';
const S = {
  apply: `${NW}/visa-the-netherlands/schengen-visa/apply-pakistan`,
  fees: `${NW}/consular-fees/pakistan`,
  costs: `${NW}/visa-the-netherlands/visa-costs`,
  time: `${NW}/visa-the-netherlands/waiting-time-after-visa-application`,
  refused: `${NW}/visa-the-netherlands/objecting-refuse-application`,
  sponsor: `${NW}/visa-the-netherlands/sponsoring`,
  stay: `${NW}/visa-the-netherlands/arrange-proof-private-accommodation`,
  mvv: `${NW}/visa-the-netherlands/mvv-long-stay/apply-pakistan`,
  embassy: `${NW}/contact/embassies-consulates-general/pakistan/embassy-islamabad`,
  form: 'https://consular.mfaservices.nl/schengen-visa/short-stay?lang=en',
  book: 'https://visa.vfsglobal.com/pak/en/nld/book-an-appointment',
  centres: 'https://visa.vfsglobal.com/pak/en/nld/attend-centre',
  vfsInfo: 'https://visa.vfsglobal.com/one-pager/netherlands/pakistan/english/',
  checklist:
    'https://visa.vfsglobal.com/one-pager/netherlands/pakistan/english/pdf/checklist-visa-application-tourism-and-visiting-family-or-friends-pakistan.pdf',
  after: `${NW}/visa-the-netherlands/after-objecting-refused-application`,
  object: 'https://ind.nl/en/short-stay/object-to-decision-on-schengen-or-transit-visa',
  study: 'https://ind.nl/en/residence-permits/study/student-residence-permit-for-university-or-higher-professional-education',
  permits: 'https://ind.nl/en/residence-permits',
  indFees: 'https://ind.nl/en/fees-costs-of-an-application',
  daily: 'https://home-affairs.ec.europa.eu/document/download/9bf9a98f-3bd1-4e14-9b39-c9087a08a32f_en?filename=Reference_amounts_table.pdf',
} as const;

const FAQS = [
  {
    q: 'Netherland ka visa kitne ka hai?',
    a: `Netherlands ke visit visa ki fee €${F.adult} hai, yani ${eurInPkr(F.adult).replace('about', 'taqreeban')}. 6 se 11 saal ke bachon ki fee €${F.child} hai. VFS ki service fee €${SERVICE_FEE.eur}, yani PKR ${SERVICE_FEE.pkr}, is ke ilawa hai. Visa na lage to paise wapas nahi milte.`,
  },
  {
    q: 'Can I apply for a visit visa at the Dutch embassy in Islamabad?',
    a: 'No. Visit visa applications go to VFS Global in Islamabad, Lahore or Karachi. The embassy sees people for other things, such as the long-stay visa sticker after an approval. Embassy appointments are free and booked by email.',
  },
  {
    q: 'Can someone in the Netherlands pay for my trip?',
    a: 'Yes. The sponsor must be an adult living there with a steady, sufficient income for at least the next 12 months. They sign the sponsorship form at their municipality, and you apply for your visa within six months of that.',
  },
  {
    q: 'Do children need to go to the VFS appointment?',
    a: 'Yes, even babies. Each person needs a separate appointment. Children under 12 do not give fingerprints. A child travelling with one parent or none also needs an affidavit of consent and copies of the absent parent’s CNIC and passport.',
  },
  {
    q: 'Do I have to give fingerprints again for a Netherlands visa?',
    a: 'Not if you gave them for a Schengen visa in the last 59 months. In that case someone you authorise in writing can hand in the application for you.',
  },
  {
    q: 'Can I work in the Netherlands on a visit visa?',
    a: 'No. It is for visits of up to 90 days in any 180. Paid work needs a Dutch work permit, and a stay of over 90 days needs a long-stay visa. Overstaying can bring a two-year visa ban across the Schengen countries.',
  },
];

export default function NetherlandsVisaPage() {
  return (
    <>
      <PageHero
        eyebrow="Netherlands · Visas from Pakistan"
        title={
          <>
            Netherlands visa from Pakistan: <span className="text-gold-300">the appointment, the price and the real results</span>
          </>
        }
        subtitle={`From the Dutch government, its visa centre and the European Commission, read on ${CHECKED}.`}
      >
        <VisitButtons page={PAGE} country="Netherlands" />
      </PageHero>
      <ShortAnswer question="How do you get a Netherlands visa from Pakistan?">
        Book your own appointment at VFS Global in Islamabad, Lahore or Karachi, up to six months before you travel. The visit visa fee is €{F.adult}, {eurInPkr(F.adult)}, plus
        a €{SERVICE_FEE.eur} service fee. A decision takes about 18 to 21 days. In 2025, {approved(D.y2025)} of decisions in Pakistan ended in a visa.
      </ShortAnswer>
      <OnThisPage path="/europe/netherlands-visa-pakistan" />

      <Section tone="paper">
        <SectionHeading eyebrow="Appointments" title="How do you get a Netherlands visa appointment in Pakistan?" />
        <Prose>
          <p>
            Pakistanis book a Netherlands visa appointment online with <Out href={S.book}>VFS Global</Out>, which has three centres: Islamabad, Lahore and Karachi. The
            Dutch government says it is the only way to book.
          </p>
        </Prose>
        <CompareTable
          caption="VFS Global centres in Pakistan that take Netherlands visa applications"
          columns={['City', 'Address', 'Hand in papers']}
          rows={[
            { label: 'Islamabad', cells: ['Park Road, Chattha Bakhtawar, Chak Shahzad', HOURS] },
            { label: 'Lahore', cells: ['8-A Queen’s Road, opposite the CCPO office', HOURS] },
            { label: 'Karachi', cells: ['Bahria Complex IV, 4th floor, Main Chaudhary Khaliq uz Zaman Road, Gizri, Clifton', HOURS] },
          ]}
        />
        <Prose>
          <ol>
            <li>
              Fill in the <Out href={S.form}>Dutch visa form online</Out> yourself and print it. Handwritten forms are not accepted.
            </li>
            <li>Book one appointment for each person. Choose the right visa type: with the wrong one, VFS turns you away and keeps the service fee.</li>
            <li>At the centre you hand in the papers and passport, give fingerprints, answer questions about the trip and pay.</li>
          </ol>
          <p>
            <strong>Living abroad?</strong> These centres are for people who live in Pakistan or Afghanistan. If you live in Dubai, for example, the Dutch government’s site shows
            where to apply there.
          </p>
          <p>
            <strong>Going to Finland instead?</strong> The same three centres take{' '}
            <Link href="/europe/finland-visa-pakistan" className={a}>
              Finland visa
            </Link>{' '}
            applications. Finland’s own document rules apply.
          </p>
        </Prose>
        <div className="mx-auto max-w-3xl">
          <Callout title="Nobody can sell you an appointment">
            <p>
              The Dutch government tells applicants to <Out href={S.apply}>book for themselves</Out> and says any other booking offer is a scam. That includes anyone using our
              name.
            </p>
          </Callout>
        </div>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Price" title="What is the Netherlands visa price in Pakistan?" />
        <Prose>
          <p>
            A Netherlands visit visa costs €{F.adult} in Pakistan, {eurInPkr(F.adult)}, on the government’s <Out href={S.fees}>2027 fee list</Out>. VFS Global adds €
            {SERVICE_FEE.eur}, or PKR {SERVICE_FEE.pkr}. That makes {eurInPkr(F.adult + SERVICE_FEE.eur)} for an adult.
          </p>
        </Prose>
        <CompareTable
          caption="Netherlands visit visa fees for applicants in Pakistan"
          columns={['Applicant', 'Government fee', 'With the VFS service fee']}
          rows={[
            { label: 'Aged 12 or over', cells: [`€${F.adult}, ${eurInPkr(F.adult)}`, `€${F.adult + SERVICE_FEE.eur}, ${eurInPkr(F.adult + SERVICE_FEE.eur)}`] },
            { label: 'Aged 6 to 11', cells: [`€${F.child}, ${eurInPkr(F.child)}`, `€${F.child + SERVICE_FEE.eur}, ${eurInPkr(F.child + SERVICE_FEE.eur)}`] },
            { label: 'Under 6', cells: ['Free', `€${SERVICE_FEE.eur}, PKR ${SERVICE_FEE.pkr}`] },
          ]}
        />
        <Prose>
          <p>
            If you searched for the Holland visa price, this is it: the same country and the same fee. You pay in cash, in rupees, at that day’s rate, so our rupee figures are a
            guide. Neither fee is returned after a refusal.
          </p>
          <p>
            An older <Out href={S.vfsInfo}>VFS page</Out> still shows a service fee of PKR 7,718. Ours is from the <Out href={S.centres}>centre pages</Out>, which the government
            tells people to check.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Money" title="How much bank balance do you need for a Netherlands visa?" />
        <Prose>
          <p>
            Visitors from Pakistan should plan on at least €{DAY} each for every day in the Netherlands, {eurInPkr(DAY)}. For ten days that is €{DAY * 10}, {eurInPkr(DAY * 10)}, on top of
            flights. With less than €{DAY} a day, the Dutch government says you <Out href={S.stay}>may need a sponsor</Out>.
          </p>
          <p>
            No balance secures a visa. The checklist for Pakistan asks for six months of statements, signed and stamped by the bank. Our suggestion: if a large deposit arrived just
            before you apply, explain it honestly and prove it.
          </p>
          <p>
            A host can pay instead, with the <Out href={S.sponsor}>sponsorship form</Out> and proof of income.
          </p>
        </Prose>
      </Section>

      <MidPagePrompt />

      <Section tone="alt">
        <SectionHeading eyebrow="Documents" title="Which documents do you need for a Netherlands visit visa?" />
        <Prose>
          <p>
            The Dutch checklist for Pakistan asks tourists and family visitors for the papers below, each as an original with one copy. They must be in Dutch, English,
            French or Spanish, or translated.
          </p>
        </Prose>
        <CompareTable
          caption="Documents on the Dutch checklist for tourism and family visits from Pakistan"
          columns={['Document', 'What the checklist asks for']}
          rows={[
            { label: 'Passport', cells: ['Under ten years old, with two empty pages, valid three months after you leave. Copy every page'] },
            { label: 'Form, photo and CNIC', cells: ['The printed online form, signed. A photo under six months old. A copy of your CNIC'] },
            { label: 'Flights', cells: ['A return reservation you can cancel, and bookings for travel between countries'] },
            { label: 'Where you will stay', cells: ['A booking for the whole stay, or your host’s sponsorship or accommodation form'] },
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
            { label: 'Job', cells: ['Three months of payslips, the contract and a leave letter with the employer’s phone number'] },
            { label: 'Business or government job', cells: ['The company registration, or a No Objection Certificate with your travel dates'] },
            { label: 'Insurance', cells: ['In your name, at least €30,000, for all Schengen countries and every day of the stay'] },
          ]}
        />
        <Prose>
          <p>
            If you cannot produce a tax paper, the <Out href={S.checklist}>checklist</Out> accepts other proof of income. Only the passport comes back, so ask VFS before you
            hand over an original you cannot replace.
          </p>
          <p>
            <strong>Keep your host’s original form.</strong> Show it at the counter, hand in a colour copy, and carry the original with you. You need it at the Dutch border.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Time" title="How long does a Netherlands visa take from Pakistan?" />
        <Prose>
          <p>
            A Netherlands visa from Pakistan takes 18 to 21 calendar days on average, and up to 45 for some files ({CHECKED}). The Dutch government warned that the busy season can
            add more.
          </p>
          <ul>
            <li>Apply no more than six months and no less than 15 days before the trip. With these times, 15 days is too tight for most people.</li>
            <li>The days count from when the Dutch foreign ministry gets your papers, not from your booking.</li>
            <li>The email that it is finished does not say yes or no. You learn that from your passport.</li>
            <li>
              The government <Out href={S.time}>says it cannot</Out> speed a file up. After 45 days with no news, phone NetherlandsWorldwide.
            </li>
          </ul>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Official results" title="What is the Netherlands visa ratio from Pakistan?" />
        <Prose>
          <p>
            In 2025 the Netherlands gave a visa in {approved(D.y2025)} of its short-stay decisions in Pakistan, down from {approved(D.y2024)} in 2024. It had{' '}
            {count(D.y2025.applied)} applications, the second most in Pakistan after Germany.
          </p>
        </Prose>
        <NumberTable
          caption="Netherlands short-stay visa results in Pakistan, 2025 and 2024"
          columns={['Year', 'Applications', 'Visas issued', 'Not issued', 'Approved']}
          rows={ROW.map(({ year, d }) => ({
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
            Applications rose by {Math.round(100 * (D.y2025.applied / D.y2024.applied - 1))}% in a year. Of the visas issued in 2025, {D.y2025.multi}% allowed more than one
            entry. The shares are our sum from the <Out href={SCHENGEN_SRC.stats}>European Commission’s figures</Out>. “Not issued” also counts files that were stopped.
          </p>
          <p>
            These figures describe past applicants, not your chances. You must apply to the country where you will stay longest, not the one with the best share. All 17 are on our
            page about{' '}
            <Link href="/europe/easiest-schengen-visa-pakistan" className={a}>
              Schengen approval figures
            </Link>
            .
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Refusals" title="What can you do if the Netherlands refuses your visa?" />
        <Prose>
          <p>
            A Pakistani refused a Netherlands visa has four weeks from the date on the decision to <Out href={S.object}>object to the IND</Out>, the Dutch immigration
            service. It is free.
          </p>
          <ul>
            <li>Write in Dutch, English, German or French. Sign it, say why the decision is wrong, and attach the decision and proof.</li>
            <li>If you were visiting family or friends, your host can object online for you.</li>
            <li>The IND then has up to 12 weeks to decide, counted from the end of those four weeks. If it says no, you can go to a Dutch court.</li>
            <li>
              If it says yes, you do not pay the visa fee again, <Out href={S.after}>only the VFS service fee</Out>. You must enter the Netherlands within six months.
            </li>
          </ul>
          <p>
            If the trip is soon, the <Out href={S.refused}>government says</Out> a new application is the better choice. Fix the exact reason in the letter first. Our article on{' '}
            <Link href="/blog/schengen-visa-refusals-pakistan-2025" className={a}>
              Schengen refusals
            </Link>{' '}
            explains each reason.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Over 90 days" title="Where do you apply for a Netherlands study or work visa?" />
        <Prose>
          <p>
            For over 90 days, Pakistanis apply to the Dutch immigration service, the IND, not to VFS. The long-stay visa is called an MVV, and usually someone in the
            Netherlands applies for you.
          </p>
          <ul>
            <li>
              <strong>Study:</strong> only the Dutch university or college <Out href={S.study}>can apply for your permit</Out>.
            </li>
            <li>
              <strong>Work or family:</strong> usually the employer or the family member applies. Find your case in the <Out href={S.permits}>IND’s list of permits</Out>.
            </li>
            <li>
              <strong>After approval:</strong> you have three months to ask the <Out href={S.mvv}>embassy in Islamabad</Out> for the MVV sticker, by email. The sticker can take
              10 working days.
            </li>
          </ul>
          <p>
            <Out href={S.indFees}>IND fees</Out> change every 1 January, so read the 2027 list before you pay. By Eurostat’s count, the Netherlands gave {STUDY_2025} study permits
            to Pakistanis in 2025 and {STUDY_2024} in 2024. That counts approvals only, so it is not a{' '}
            <Link href="/study-visa-ratio-pakistan" className={a}>
              study visa ratio
            </Link>
            .
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Our part" title="How do we help with a Netherlands visit visa?" subtitle="You can apply without us. People come to us after a refusal, or when their papers are not simple." />
        <VisitHelp>
          <li>We do not sell appointments. You book your own with VFS Global, and we prepare the file with you.</li>
        </VisitHelp>
        <OtherVisits path="/europe/netherlands-visa-pakistan" />
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about the Netherlands visa?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
      </Section>

      <Section tone="paper" size="sm">
        <SectionHeading eyebrow="Read it at the source" title="Where does this information come from?" subtitle={`We read these on ${CHECKED}. If one has changed, follow it, not us.`} />
        <Prose>
          <ul>
            <li>
              Dutch foreign ministry: <Out href={S.apply}>applying in Pakistan</Out>, <Out href={S.fees}>fees in Pakistan</Out>, <Out href={S.costs}>who pays no fee</Out>,{' '}
              <Out href={S.time}>waiting time</Out>, <Out href={S.refused}>refusals</Out>, <Out href={S.mvv}>MVV in Pakistan</Out> and the{' '}
              <Out href={S.embassy}>embassy in Islamabad</Out>
            </li>
            <li>
              VFS Global, its visa centre: <Out href={S.centres}>centres and service fee</Out> and the <Out href={S.checklist}>checklist for tourism and family visits</Out>
            </li>
            <li>
              IND, the Dutch immigration service: <Out href={S.object}>objections</Out> (19 November 2026) and <Out href={S.study}>study permits</Out> (24 December 2026)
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
      {/* The words of VisitCta, but with “the” in the text only, so enquiries are filed under “Netherlands”. */}
      <CTASection
        title="Planning a visit to the Netherlands?"
        subtitle="Tell us why you are going, who is paying and whether you have been refused before. We will tell you what your file needs."
        page={PAGE}
        service={SERVICE.VISIT_VISA}
        targetCountry="Netherlands"
        waMessage="Hi, I’d like to ask about a visit visa for the Netherlands."
      />
    </>
  );
}
