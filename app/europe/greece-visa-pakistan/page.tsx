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
import { eurInPkr } from '@/lib/visit-fees';

/**
 * Greece visa from Pakistan (batch 57, 31 December 2026).
 *
 * The Greek foreign ministry's site (mfa.gr) refused our connection (403), so nothing
 * here rests on it. Read that day instead:
 * - pk-gr.gvcworld.eu, Global Visa Center World, which says it is the "exclusive External
 *   Service Provider of the Greek Consular Authorities in Pakistan" (10 June 2026): visa,
 *   fee, centre and long-stay pages and its dated notices. It opens in a browser only;
 * - two checklists published there: "Embassy of Greece, Islamabad, Consular Section,
 *   Schengen visa" (file dated 11 June 2026) and the dependent employment list;
 * - the EU's consular protection site: the embassy's address and phone;
 * - the EU list of visa offices, 10 December 2026: Greece decides in Islamabad, and Italy
 *   acts for Greece in Karachi. It has no star (visa centre) for Greece in Pakistan yet.
 * All read a second time on 1 January 2027, with no change.
 *
 * Is the centre official? A search of mfa.gr on 1 January 2027 showed the embassy's own
 * notice of 12 June 2026, "Announcement - Visa Appointments", naming pk-gr.gvcworld.eu.
 * The page itself did not open for us, so we link it and ask the reader to look.
 *
 * The centre's own pages disagree in four places, and we say so or take the safer one:
 * - time for a decision: 15 days, 30 when other countries are consulted, up to 45;
 * - latest day to apply: 30 days before the trip in one line, 15 in others. We say 30;
 * - photos: two on the web page, one on the checklist. We say two;
 * - visa fee: "paid directly to the Embassy" under Fees, paid at the centre higher up.
 *
 * Ours: the rupee guide, the totals and the approval shares (lib/schengen-pk.ts). Work,
 * study and family visas are guide only. RE-CHECK MONTHLY: fees, the slot notice, and the
 * long-stay booking rules that start on 4 January 2027. NOT CONFIRMED: Greece's time
 * limit for an appeal, and its study visa fee.
 */
export const metadata: Metadata = {
  title: { absolute: 'Greece Visa from Pakistan: Appointment, Price, Work Visa' },
  description:
    'Greece visa from Pakistan: free online appointments in Islamabad and Lahore, the €90 fee in rupees, documents, and the new work visa booking rules for 2027.',
  alternates: { canonical: '/europe/greece-visa-pakistan' },
};

const PAGE = 'greece-visa';
const CHECKED = '31 December 2026';
const D = SCHENGEN_PK.greece;

const GVCW = 'https://pk-gr.gvcworld.eu/en';
const S = {
  tourism: `${GVCW}/visa-info-tourism`,
  book: `${GVCW}/schedule-appointment`,
  centres: `${GVCW}/choose-your-location`,
  long: `${GVCW}/long-term-national-d-visa`,
  faq: `${GVCW}/frequently-asked-questions`,
  news: `${GVCW}/news`,
  opened: `${GVCW}/news/global-visa-center-world-in-pakistan`,
  slots: `${GVCW}/news/next-appointment-release-schengen-attestation-slots`,
  free: `${GVCW}/news/important-information-regarding-appointments`,
  missing: `${GVCW}/news/important-notice-regarding-missing-documents`,
  long2027: `${GVCW}/news/new-appointment-procedure-for-national-visa-applications-2027-0`,
  attest: `${GVCW}/news/attestation-of-documents`,
  checklist: 'https://pk-gr.gvcworld.eu/sites/default/files/paragraph/files/Schengen_checklist_PK.pdf',
  workList: 'https://pk-gr.gvcworld.eu/sites/default/files/paragraph/files/National%20checklist%20PK.pdf',
  embassy: 'https://consular-protection.ec.europa.eu/representation-offices/greece-gr-representation-pakistan-pk_en',
  notice: 'https://www.mfa.gr/missionsabroad/en/pakistan-en/news/announcement--visa-appointments.html',
  euList: 'https://home-affairs.ec.europa.eu/document/download/0a7b7e97-075c-4c1a-ba13-2be7532972c1_en',
} as const;

/** Euros. The centre turns its service fee into rupees at each day's rate. */
const FEE = { visit: 90, service: 30, seasonal: 75, employment: 180, signature: 30, family: 90 } as const;
const TOTAL = FEE.visit + FEE.service;

const FAQS = [
  {
    q: 'Greece ka visa kitne ka hai?',
    a: `Greece ke visit visa ki sarkari fee €${FEE.visit} hai, yani ${eurInPkr(FEE.visit).replace('about', 'taqreeban')}. Visa centre ki service fee €${FEE.service} alag hai. Dono mila kar ${eurInPkr(TOTAL).replace('about', 'taqreeban')} bante hain. 12 saal se kam umar ke bachon ki visa fee nahi hai.`,
  },
  {
    q: 'How much bank balance is required for a Greece visa?',
    a: 'The embassy’s list names no amount. It asks for an original bank statement for the last three months, stamped and signed by the bank. It also asks for two years of Pakistani tax declarations. The money should cover the trip and fit your income.',
  },
  {
    q: 'Is there a Greece visa centre in Karachi?',
    a: 'No. The centre’s website lists two offices in Pakistan, Islamabad and Lahore. But the EU’s list of 10 December 2026 shows Italy’s consulate acting for Greece in Karachi. The Greek centre does not mention that. If you live in Sindh or Balochistan, ask the centre which office takes your file before you book.',
  },
  {
    q: 'What happens if I forget a document on the day?',
    a: 'You can come back within five working days without a new appointment and without an extra charge. Bring your first appointment letter. This is for visit visas. For work, family and study visas, the centre refuses the file and does not give another date.',
  },
  {
    q: 'Can an agent get me an earlier Greece visa appointment?',
    a: 'Do not pay for that. The centre says booking is free, and it announces the day when new slots open. Keep your password to yourself: the centre warns that someone who has your login could cancel your booking.',
  },
  {
    q: 'Do children need to go to the Greece visa centre?',
    a: 'Yes. Everyone must come in person, whatever their age. Children under 12 do not give fingerprints. Fingerprints from an earlier Schengen visa may be used again for 59 months.',
  },
  {
    q: 'Can I work in Greece on a visit visa?',
    a: 'No. The visa centre says a Schengen visa is not for taking a job or staying over 90 days. A job in Greece needs a national D visa, and that starts with an approval from the Greek authorities for one named employer.',
  },
];

export default function GreeceVisaPage() {
  return (
    <>
      <PageHero
        eyebrow="Greece · Visas from Pakistan"
        title={
          <>
            Greece visa from Pakistan: <span className="text-gold-300">the free appointment, the price and the 2027 work visa rules</span>
          </>
        }
        subtitle={`From Greece’s visa centre in Pakistan, the embassy’s checklist and the European Commission, read on ${CHECKED}.`}
      >
        <VisitButtons page={PAGE} country="Greece" />
      </PageHero>
      <ShortAnswer question="How do you get a Greece visa from Pakistan?">
        Book a free appointment online with Global Visa Center World, Greece’s visa centre in Islamabad and Lahore, then bring your papers in person. A visit visa costs €
        {FEE.visit} plus a €{FEE.service} service fee, {eurInPkr(TOTAL)} together. The embassy decides, in 15 to 45 days.
      </ShortAnswer>
      <OnThisPage path="/europe/greece-visa-pakistan" />

      <Section tone="paper">
        <SectionHeading eyebrow="Appointments" title="How do you book a Greece visa appointment in Pakistan?" />
        <Prose>
          <p>
            Pakistanis book a Greece visit visa appointment online, free of charge, with <Out href={S.book}>Global Visa Center World</Out>. Visit visa appointments are on Thursdays
            and Fridays.
          </p>
          <ol>
            <li>Make an account on the centre’s website and choose Islamabad or Lahore, based on your home address.</li>
            <li>Fill in the visa form online and print it.</li>
            <li>Pick a date, print the appointment letter and bring it with your papers.</li>
          </ol>
          <p>
            <strong>Slots open a month at a time.</strong> The centre set <Out href={S.slots}>21 December 2026, 12 noon</Out>, for the January 2027 slots. Watch its{' '}
            <Out href={S.news}>news page</Out> for the next date.
          </p>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <Callout title="Older advice may be wrong">
            <p>
              This centre is new. Its notice gives <Out href={S.opened}>22 June 2026</Out> as the first day in Islamabad and 29 June in Lahore. It says it is the only company that takes
              visa applications for Greece in Pakistan.
            </p>
            <p>
              Booking is <Out href={S.free}>free</Out>. Nobody should charge you for a slot, and that includes anyone using our name.
            </p>
          </Callout>
        </div>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="The embassy" title="Where is the Greece embassy in Islamabad?" />
        <Prose>
          <p>
            The Greece embassy in Islamabad is at 33-A School Road, F-6/2, and its phone number is 051-2822558. It decides every Greek visa in Pakistan, but you normally hand in
            your file at the visa centre.
          </p>
        </Prose>
        <CompareTable
          caption="Greece’s embassy and visa centres in Pakistan"
          columns={['Place', 'Address', 'What you do there']}
          rows={[
            {
              label: 'Embassy, Islamabad',
              cells: ['33-A School Road, F-6/2', <>Interviews for long-stay visas, and <Out key="a" href={S.attest}>attestation of documents</Out> on Fridays, by appointment</>],
            },
            {
              label: 'Visa centre, Islamabad',
              cells: ['Gerry’s Building, next to Punjab Cash & Carry, Park Road, Chattha Bakhtawar, Chak Shahzad', 'Hand in papers 9:00 am to 3:00 pm. Collect passports 10:00 am to 3:00 pm'],
            },
            {
              label: 'Visa centre, Lahore',
              cells: ['Ground floor, MCT Madina Corporate Tower, 8 Queens Road', 'The same hours, Monday to Friday'],
            },
          ]}
        />
        <Prose>
          <p>
            The centre’s helpline is 0900-07860, Monday to Friday, 9:00 am to 5:00 pm. Its <Out href={S.centres}>address page</Out> has the maps and the closing days. The centre also
            says EU law lets you apply at the embassy itself. It does not explain how, so ask the embassy.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Price" title="What is the Greece visa price in Pakistan?" />
        <Prose>
          <p>
            A Greece visit visa costs €{FEE.visit} in Pakistan, {eurInPkr(FEE.visit)}, and the visa centre adds €{FEE.service}. That makes €{TOTAL}, {eurInPkr(TOTAL)}, for an
            adult ({CHECKED}).
          </p>
        </Prose>
        <CompareTable
          caption="Greece visit visa fees for applicants in Pakistan"
          columns={['What you pay for', 'Euros', 'Rupee guide']}
          rows={[
            { label: 'Visit visa, aged 12 or over', cells: [`€${FEE.visit}`, eurInPkr(FEE.visit)] },
            { label: 'Visit visa, under 12', cells: ['Free', 'Free'] },
            { label: 'Service fee, for each application', cells: [`€${FEE.service}`, eurInPkr(FEE.service)] },
          ]}
        />
        <Prose>
          <p>
            You pay in rupees. The centre works out its fee at each day’s rate, so our rupee figures are a guide. Fees are not returned after a refusal.
          </p>
          <p>
            <strong>Ask where to pay.</strong> The centre’s <Out href={S.tourism}>fee section</Out> says the visa fee is paid directly to the embassy, on a visit the centre
            arranges for you. Another line on the same page says you pay it at the centre. If you apply in Lahore, ask first whether you must also go to Islamabad.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Documents" title="Which documents do you need for a Greece visit visa?" />
        <Prose>
          <p>
            The Greek embassy’s checklist for Pakistan asks visitors for the papers below, with three months of bank statements and two years of tax declarations.
          </p>
        </Prose>
        <CompareTable
          caption="Documents on the Greek embassy’s checklist for a visit visa from Pakistan"
          columns={['Document', 'What the checklist asks for']}
          rows={[
            { label: 'Passport', cells: ['Under ten years old, two empty pages, valid three months after the visa ends. Bring old passports too'] },
            { label: 'Copies', cells: ['The first and last page of the passport, and every visa and stamp'] },
            { label: 'Form, photos and letter', cells: ['The signed form, two photos on a white background, and a cover letter that explains the trip'] },
            { label: 'Travel insurance', cells: ['At least €30,000, for all Schengen countries and the whole stay. The centre also says the insurer must have an office in the EU, so ask before you buy'] },
            { label: 'Flights and stay', cells: ['A return reservation and hotel bookings. If you stay with someone, proof from the host'] },
            { label: 'Money', cells: ['An original bank statement for the last three months, stamped and signed, and tax declarations for two years'] },
            { label: 'Job', cells: ['Three months of payslips, the contract, and a statement that your leave is approved'] },
            { label: 'Own business', cells: ['The company’s registration certificate'] },
            {
              label: 'Husband and wife travelling together',
              cells: [
                <>
                  Each name written in the other’s passport, or the original marriage certificate attested by{' '}
                  <Link key="m" href="/canada-immigration-from-pakistan/mofa-lahore" className={a}>
                    MOFA
                  </Link>
                </>,
              ],
            },
            { label: 'Child with one parent, or alone', cells: ['Written consent, certified by a notary, from each parent who is not travelling'] },
          ]}
        />
        <Prose>
          <p>
            Tourists add a document that shows the travel plan. People visiting relatives add proof of the family link. Business, medical and other trips have their own lines in the{' '}
            <Out href={S.checklist}>checklist</Out>.
          </p>
          <p>
            If a paper is missing on the day, you can <Out href={S.missing}>return within five working days</Out> without booking again.
          </p>
        </Prose>
      </Section>

      <MidPagePrompt />

      <Section tone="paper">
        <SectionHeading eyebrow="Time" title="How long does a Greece visa take from Pakistan?" />
        <Prose>
          <p>
            A Greece visit visa from Pakistan takes 15 to 45 days after you hand in the file. The centre says 15 days in one place, and 30 when Greece must ask other Schengen
            countries. You can apply up to six months before the trip.
          </p>
          <p>
            <strong>Apply at least 30 days before you travel.</strong> The centre’s page gives two limits, 30 days in one place and 15 in another. The longer one is safer, and visit
            visa slots are only on two days a week.
          </p>
          <p>
            You can track the file on the centre’s website with the number on your receipt and your passport number.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Work, study and family" title="How do you apply for a Greece work visa from Pakistan in 2027?" />
        <Prose>
          <p>
            From 4 January 2027 you can no longer book a Greece work visa appointment online in Pakistan. Gerry’s call centre phones people whose work permit Greece has already
            approved.
          </p>
          <ul>
            <li>It starts with permits issued in January, February and March 2026, in order of date.</li>
            <li>
              If your phone number is not on the permit, email the scan and your details to nationalvisa.pkgr@gvc24assist.eu. Do this only when your month is being called.
            </li>
            <li>The appointment is free, like all the others.</li>
          </ul>
        </Prose>
        <CompareTable
          caption="Greece’s long-stay visas for Pakistanis: fee and how the appointment starts from 4 January 2027"
          columns={['Visa', 'Visa fee', 'How the appointment starts']}
          rows={[
            { label: 'Seasonal work', cells: [`€${FEE.seasonal}, ${eurInPkr(FEE.seasonal)}`, 'The call centre phones you'] },
            {
              label: 'Employment',
              cells: [`€${FEE.employment}, ${eurInPkr(FEE.employment)}, and €${FEE.signature} to attest your signature on the contract`, 'The call centre phones you'],
            },
            { label: 'Family reunification', cells: [`€${FEE.family}, ${eurInPkr(FEE.family)}`, 'The call centre phones you, after Greece sends the approval to the embassy'] },
            { label: 'Study', cells: ['Not shown on the centre’s page', 'You email your papers to studyvisa.pkgr@gvc24assist.eu'] },
          ]}
        />
        <Prose>
          <p>
            The €{FEE.service} service fee is extra for each one. These rules are in the centre’s <Out href={S.long2027}>notice of 10 December 2026</Out>, and the fees are on its{' '}
            <Out href={S.long}>long-stay page</Out>.
          </p>
          <p>
            <strong>What a work visa file needs.</strong> The <Out href={S.workList}>checklist</Out> asks for the Greek approval for one named employer, the contract, all old
            passports and insurance. Your passport must be valid for 18 months. The{' '}
            <Link href="/canada-immigration-from-pakistan/police-certificate" className={a}>
              police certificate
            </Link>{' '}
            must be under three months old and attested by MOFA. The medical certificate must be under two weeks old and from an authorised medical centre.
          </p>
          <p>
            The employer’s approval comes first, from Greece. If someone sells you a Greece work visa without it, there is no file to hand in.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Official results" title="What is the Greece visa ratio from Pakistan?" />
        <Prose>
          <p>
            In 2025 Greece approved {approved(D.y2025)} of the short-stay visas it decided in Pakistan, up from {approved(D.y2024)} in 2024. All Schengen offices in Pakistan
            together approved {approved(total('y2025'))}.
          </p>
        </Prose>
        <NumberTable
          caption="Greece short-stay visa results in Pakistan, 2025 and 2024"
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
            There were only {count(D.y2025.applied)} applications in 2025, so the share can move a lot from year to year. The counts are from the{' '}
            <Out href={SCHENGEN_SRC.stats}>European Commission</Out>, the shares are our sum, and they do not cover work visas. We have no official approval figure for Greek work
            visas.
          </p>
          <p>
            These figures describe past applicants, not your chances. Apply to the country where you will stay longest, not the one with the best share. See{' '}
            <Link href="/europe/easiest-schengen-visa-pakistan" className={a}>
              all 17 Schengen offices compared
            </Link>
            .
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Refusals" title="What can you do if Greece refuses your visa?" />
        <Prose>
          <p>
            A Pakistani refused a Greece visa can appeal or apply again. The refusal form must give the reason, the way to appeal and the deadline, so read it the same day. The visa{' '}
            <Out href={S.faq}>centre explains this</Out> in its questions page.
          </p>
          <p>
            We could not confirm Greece’s time limit on an official page we could open, so we do not print one. Go by your letter.
          </p>
          <p>
            Before you apply again, fix the exact reason and declare the refusal. Our article on{' '}
            <Link href="/blog/schengen-visa-refusals-pakistan-2025" className={a}>
              Schengen refusals
            </Link>{' '}
            explains each reason on the form.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Our part" title="How do we help with a Greece visit visa?" subtitle="You can apply without us. People come to us after a refusal, or when their papers are not simple." />
        <VisitHelp>
          <li>We do not sell appointments. You book the free slot in your own account, and we prepare the file.</li>
        </VisitHelp>
        <OtherVisits path="/europe/greece-visa-pakistan" />
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about the Greece visa?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
      </Section>

      <Section tone="paper" size="sm">
        <SectionHeading eyebrow="Read it at the source" title="Where does this Greece visa information come from?" subtitle={`We read these on ${CHECKED}. If one has changed, follow it, not us.`} />
        <Prose>
          <ul>
            <li>
              Global Visa Center World, Greece’s visa centre in Pakistan: <Out href={S.tourism}>visit visas and fees</Out>, <Out href={S.centres}>addresses</Out>,{' '}
              <Out href={S.long}>long-stay visas</Out>, and notices of <Out href={S.opened}>10 June</Out>, <Out href={S.missing}>23 June</Out>, <Out href={S.free}>30 June</Out>,{' '}
              <Out href={S.slots}>28 September</Out> and <Out href={S.long2027}>10 December 2026</Out>
            </li>
            <li>
              Greek embassy checklists, published by the centre: <Out href={S.checklist}>visit visa</Out>, June 2026, and <Out href={S.workList}>employment</Out>
            </li>
            <li>
              European Union: the <Out href={S.embassy}>embassy’s address and phone</Out>, and the <Out href={S.euList}>list of visa offices</Out> of 10 December 2026
            </li>
            <li>
              European Commission: <Out href={SCHENGEN_SRC.stats}>visa figures by consulate</Out> for 2024 and 2025
            </li>
          </ul>
          <p>
            The Greek foreign ministry’s own website did not open for us. In search results, the embassy’s notice of June 2026 sends applicants to this same centre. Open the{' '}
            <Out href={S.notice}>embassy’s notice</Out> yourself before you book. If it says something different, follow the embassy.
          </p>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <ReviewedBy updated={CHECKED} />
        </div>
      </Section>
      <VisitCta page={PAGE} country="Greece" />
    </>
  );
}
