import type { Metadata } from 'next';
import Link from 'next/link';
import { CompareTable } from '@/components/CompareTable';
import { NumberTable } from '@/components/NumberTable';
import { OnThisPage } from '@/components/OnThisPage';
import { Out, textLink as a } from '@/components/Out';
import { OtherVisits } from '@/components/VisitGuide';
import { ReviewedBy } from '@/components/ReviewedBy';
import { PageHero, Section, SectionHeading, Callout, FAQ, Prose, ShortAnswer } from '@/components/ui';
import { SCHENGEN_FEE as F, SCHENGEN_SRC } from '@/lib/abroad-fees';
import { SCHENGEN_PK, approved, count, total } from '@/lib/schengen-pk';
import { eurInPkr } from '@/lib/visit-fees';

/**
 * Belgium and Luxembourg visas from Pakistan (batch 57, 31 December 2026).
 *
 * Read that day, date on each page in brackets:
 * - Belgian embassy in Islamabad: visa overview with the Luxembourg notices (8 October
 *   2026), tourist (17 June 2026) and family visas (23 March 2026), centres (8 July 2026),
 *   online procedure (10 March 2025), arrival declaration (6 May 2026), work permits (23
 *   March 2026), consular fee sheet (€250 long-stay fee from 1 July 2026, both countries);
 * - VFS Global, the centre the embassy names: €40 service fee online, visa fee in cash euros;
 * - Luxembourg's foreign ministry: Pakistan page (1 December 2026) and visa page (31
 *   December 2026); guichet.lu on salaried workers, which said it was being updated;
 * - European Commission: fee, 15 and 45 days, daily amounts by country (8 June 2026);
 * - Belgian embassy in the UAE: the 30-day appeal (21 May 2026).
 *
 * NOT read: dofi.ibz.be, the Belgian immigration office (bot check). Its daily amounts are
 * taken from the Commission's list. The embassy's general page still shows €180 for long
 * stays; its newer notice and fee sheet say €250, used here.
 *
 * Ours: the rupee guide, the totals, the seven-day sums and the approval shares
 * (lib/schengen-pk.ts). The Commission has no Luxembourg row for Pakistan. The firm sells
 * visit visas only, so the work part says where to apply and stops.
 * RE-CHECK MONTHLY: the VFS fee, the centre addresses and guichet.lu.
 *
 * Every source above was read again by a second person on 1 January 2027: no figure had changed.
 * WHO MAY CHARGE: the embassy's tourist, family, work and student pages (not its general page) all say
 * that no one, lawyers, private consultants and travel agencies included, may charge an applicant
 * money directly: only VFS/Gerry's and the embassy may.
 * Do not add a paid Belgium or Luxembourg offer, a WhatsApp button or VisitCta to this page.
 */
export const metadata: Metadata = {
  title: { absolute: 'Belgium Visa from Pakistan, and Luxembourg: Price, Ratio' },
  description:
    'Belgium visa from Pakistan: €90 plus a €40 service fee, the appointment wait, documents and ratio. Luxembourg visas go through the same embassy.',
  alternates: { canonical: '/europe/belgium-visa-pakistan' },
};

const CHECKED = '31 December 2026';
const D = SCHENGEN_PK.belgium;

const SERVICE_FEE = 40;
const LONG_STAY = 250;
/** Official daily amounts, in euros. */
const DAY = { hotel: 95, host: 45, luxembourg: 67 } as const;

const EMB = 'https://pakistan.diplomatie.belgium.be/en/travel-belgium/visa-belgium-and-grand-duchy-luxembourg';
const S = {
  overview: EMB,
  general: `${EMB}/general-information-schengen-visas`,
  tourist: `${EMB}/tourist-visa`,
  family: `${EMB}/privatefamily-visit-visa`,
  centres: `${EMB}/addresses-vfsgerrys-international-visa-drop-box`,
  online: `${EMB}/online-visa-application-procedure`,
  work: `${EMB}/visa-basis-work-permit`,
  study: `${EMB}/student-visa`,
  contact: 'https://pakistan.diplomatie.belgium.be/en/embassy-and-consulates/embassy-islamabad/about-us/contact-our-embassy-islamabad',
  feeSheet: 'https://pakistan.diplomatie.belgium.be/en/consular-services/consular-fees',
  vow: 'https://visaonweb.diplomatie.be/',
  vfs: 'https://visa.vfsglobal.com/pak/en/bel/',
  vfsFees: 'https://visa.vfsglobal.com/pak/en/bel/visa-type#tourist',
  vfsTrack: 'https://visa.vfsglobal.com/pak/en/bel/track-application',
  appeal: 'https://unitedarabemirates.diplomatie.belgium.be/en/travel-belgium/visa-belgium/refusal-visa-appeal',
  luxPakistan: 'https://mae.gouvernement.lu/en/missions-diplomatiques/missions-diplomatiques-et-consulaires-luxembourgeoises/pakistan.html',
  luxDirectory: 'https://mae.gouvernement.lu/dam-assets/missions-diplomatiques/annuaire-representations-consulaires-du-grand-duche-de-luxembourg-a-letranger.pdf',
  luxVisa: 'https://mae.gouvernement.lu/en/services-aux-citoyens/visa-immigration.html',
  luxWork: 'https://guichet.public.lu/en/citoyens/immigration/vivre/non-luxembourg/immigration/pays-tiers/salarie/salarie-pays-tiers.html',
  daily: 'https://home-affairs.ec.europa.eu/document/download/9bf9a98f-3bd1-4e14-9b39-c9087a08a32f_en?filename=Reference_amounts_table.pdf',
} as const;

const FAQS = [
  {
    q: 'Belgium ka visa kitne ka hai?',
    a: `Belgium ka visit visa €${F.adult} ka hai aur VFS ki service fee €${SERVICE_FEE} hai. Kul €${F.adult + SERVICE_FEE}, yani ${eurInPkr(F.adult + SERVICE_FEE).replace('about', 'taqreeban')}. Luxembourg ke visit visa ki fee bhi yehi hai. Visa refuse ho jaye to visa fee wapas nahi milti.`,
  },
  {
    q: 'Do I pay the Belgium visa fee in rupees?',
    a: `The visa centre’s page says no. The €${F.adult} visa fee must be paid in cash in euros at the centre. The €${SERVICE_FEE} service fee is paid online when you book.`,
  },
  {
    q: 'How long does a Belgium visa take from Pakistan?',
    a: 'Usually 15 days after you hand in the file, and up to 45 if the embassy looks closer. For family and business visits, the embassy asks for the file at least four weeks before you travel. The wait for an appointment comes on top.',
  },
  {
    q: 'How do I track a Belgium visa application in Pakistan?',
    a: 'Use the tracking page of the VFS centre, with the reference number on your receipt and your last name. The embassy also links to the Belgian immigration office’s tracking page, where you type “Islamabad” and your file number.',
  },
  {
    q: 'What is the Luxembourg visa ratio for Pakistanis?',
    a: `There is no separate official figure. The European Commission’s file has no row for Luxembourg in Pakistan. The Belgian embassy takes those applications, and ${approved(D.y2025)} of its decisions were approvals in 2025. The file does not say how many were for Luxembourg.`,
  },
  {
    q: 'Can an agent get me a faster Belgium appointment?',
    a: 'The embassy says it works with no agent or consultant. Appointments are booked only through the Visa on Web site. The visa fees are paid only to the VFS/Gerry’s centre or the embassy, never to an agent.',
  },
  {
    q: 'Do I have to register when I arrive in Belgium?',
    a: 'Yes, within three days, if you stay in a private home. Since 10 April 2026 you can do it online with a form called My Address in Belgium. People who stay in a hotel do not need to.',
  },
  {
    q: 'Where do I apply for a Belgium study visa from Pakistan?',
    a: `At the same VFS/Gerry’s centres, after a Belgian university accepts you. It is a long-stay visa and costs €${LONG_STAY}, ${eurInPkr(LONG_STAY)}. The embassy’s student page has the list of papers, which can include proof of a separate administrative fee. We do not handle Belgian study visas.`,
  },
];

export default function BelgiumVisaPage() {
  return (
    <>
      <PageHero
        eyebrow="Belgium and Luxembourg · Visas from Pakistan"
        title={
          <>
            Belgium visa from Pakistan, and Luxembourg: <span className="text-gold-300">one embassy, one price, one visa centre</span>
          </>
        }
        subtitle={`From the Belgian embassy in Islamabad, Luxembourg’s government and the European Commission, read on ${CHECKED}.`}
      >
        <Link href="/europe/schengen-visa-pakistan" className="btn btn-gold">
          Schengen visa rules <span aria-hidden="true">→</span>
        </Link>
        <Link href="/europe/easiest-schengen-visa-pakistan" className="btn btn-ghost">
          Compare countries
        </Link>
      </PageHero>
      <ShortAnswer question="How do you get a Belgium or Luxembourg visa from Pakistan?">
        A Belgium or Luxembourg visit visa from Pakistan costs €{F.adult} plus a €{SERVICE_FEE} service fee, {eurInPkr(F.adult + SERVICE_FEE)} in all. Fill in the form on
        Visa on Web, then go to the VFS/Gerry’s centre in Islamabad, Lahore or Karachi. The Belgian embassy handles both countries. In 2025, {approved(D.y2025)} of its
        decisions were approvals.
      </ShortAnswer>
      <OnThisPage path="/europe/belgium-visa-pakistan" />

      <Section tone="paper">
        <SectionHeading eyebrow="Price" title="What is the Belgium and Luxembourg visa price in Pakistan?" subtitle="A visit visa costs the same for both countries." />
        <Prose>
          <p>
            A Belgium or Luxembourg visit visa costs a Pakistani adult €{F.adult + SERVICE_FEE}, {eurInPkr(F.adult + SERVICE_FEE)}, on {CHECKED}. That is the visa fee and the
            visa centre’s service fee together.
          </p>
        </Prose>
        <NumberTable
          caption="Belgium and Luxembourg visit visa costs from Pakistan, with a rupee guide"
          columns={['Applicant', 'Visa fee', 'Service fee', 'Total in rupees']}
          rows={[
            { label: 'Aged 12 or over', cells: [`€${F.adult}`, `€${SERVICE_FEE}`, eurInPkr(F.adult + SERVICE_FEE)] },
            { label: 'Aged 6 to 11', cells: [`€${F.child}`, `€${SERVICE_FEE}`, eurInPkr(F.child + SERVICE_FEE)] },
            { label: 'Under 6', cells: ['Free', `€${SERVICE_FEE}`, eurInPkr(SERVICE_FEE)] },
          ]}
        />
        <Prose>
          <p>
            The <Out href={S.vfsFees}>visa centre’s page</Out> says the visa fee is paid <strong>in cash, in euros</strong>. The service fee is per application, paid online when you book. Our
            rupee column uses the January 2027 rate, so your money changer’s price will differ.
          </p>
          <p>
            The visa fee is not returned if you are refused. A long-stay visa for either country has cost €{LONG_STAY}, {eurInPkr(LONG_STAY)}, since{' '}
            <Out href={S.feeSheet}>1 July 2026</Out>.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Appointments" title="How do you get a Belgium visa appointment in Pakistan?" subtitle="The same steps work for a Luxembourg visit visa." />
        <Prose>
          <p>
            You book a Belgium visa appointment in Pakistan through Visa on Web, and the wait is usually under two weeks. In busy months such as summer it can reach{' '}
            <Out href={S.tourist}>six to eight weeks</Out> for tourists.
          </p>
          <ol>
            <li>
              Open an account on <Out href={S.vow}>Visa on Web</Out> and fill in the form. One account can hold the whole family.
            </li>
            <li>Send the form. The site then takes you to the VFS page to choose a date.</li>
            <li>Print the form and bring it to the centre with your papers and the visa fee.</li>
            <li>The centre takes your photo and, from age 12, your fingerprints. The embassy may still call you for an interview.</li>
          </ol>
          <p>
            The <Out href={S.online}>embassy says</Out> your online form is deleted if you have not been to the centre within 30 days. If your appointment is later than that, ask
            the centre before you go.
          </p>
        </Prose>
        <CompareTable
          caption="VFS/Gerry’s centres for Belgium and Luxembourg visas in Pakistan"
          columns={['City', 'Address']}
          rows={[
            { label: 'Islamabad', cells: ['Gerry’s Building, next to Punjab Cash and Carry, Park Road, Chattha Bakhtawar, Chak Shahzad'] },
            { label: 'Lahore', cells: ['First Floor, MCT Madina Corporate Tower, 8 Queens Road. It moved here on 29 June 2026'] },
            { label: 'Karachi', cells: ['4th Floor, Bahria Complex IV, Main Chaudhary Khaliq uz Zaman Road, Gizri, Clifton'] },
          ]}
        />
        <Prose>
          <p>
            The centres open Monday to Friday, 9 am to 5 pm, and close at 3 pm in Ramadan. Check the <Out href={S.centres}>embassy’s list</Out> before you go.
          </p>
          <p>
            These centres are for people who live in Pakistan. As a rule you apply <Out href={SCHENGEN_SRC.apply}>where you legally live</Out>, so a Pakistani living in Dubai applies
            there.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Documents" title="Which documents do you need for a Belgium visit visa from Pakistan?" subtitle="From the embassy’s lists for tourists and for family visits." />
        <Prose>
          <p>For a Belgium visit visa, Pakistanis need six months of bank statements, twelve months of salary slips, travel bookings and proof of ties to home.</p>
        </Prose>
        <CompareTable
          caption="Documents for a Belgian visit visa from Pakistan"
          columns={['Document', 'What the embassy asks for']}
          rows={[
            { label: 'Passport and CNIC', cells: ['Passport valid three months after the trip. Copies of its used pages, of your last passport and of your CNIC'] },
            { label: 'Form and photo', cells: ['The Visa on Web form and one recent photo'] },
            { label: 'Job', cells: ['Proof of your job and of approved leave'] },
            { label: 'Money', cells: ['Bank statements for six months, salary slips for twelve, and a credit card with a copy'] },
            { label: 'Flights', cells: ['A ticket reservation'] },
            { label: 'Tourists', cells: ['A hotel reservation for the whole stay and a detailed plan'] },
            { label: 'Family visits', cells: ['The host’s ID copy, proof of the host’s income, and proof you are related or an invitation letter'] },
            { label: 'Insurance', cells: ['At least €30,000, for all Schengen countries and the whole stay'] },
            { label: 'Ties to Pakistan', cells: ['Family, regular income, land or a house'] },
          ]}
        />
        <Prose>
          <p>
            <strong>Papers in Urdu:</strong> official papers must be in English, French, Dutch or German. The <Out href={S.overview}>embassy says</Out> others must be translated by a
            certified translator in Belgium.
          </p>
          <p>
            For a family visit, the embassy also recommends a sponsorship form from Belgium, called <em>annex 3bis</em>. Read the <Out href={S.tourist}>tourist list</Out> or the{' '}
            <Out href={S.family}>family list</Out>. The <Out href={S.vfsFees}>visa centre’s page</Out> has a checklist in Urdu.
          </p>
          <p>
            <strong>A host in Luxembourg</strong> can sign a promise to pay, the <em>engagement de prise en charge</em>. It is free, the{' '}
            <Out href={S.luxVisa}>ministry in Luxembourg</Out> must approve it, and it is valid for six months.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Money" title="How much bank balance do you need for a Belgium or Luxembourg visa?" subtitle="There is an official amount per day, not a fixed bank balance." />
        <Prose>
          <p>
            Pakistanis need to show €{DAY.hotel} a day for Belgium, {eurInPkr(DAY.hotel)}, if they stay in a hotel. Luxembourg’s amount is €{DAY.luxembourg} a day,{' '}
            {eurInPkr(DAY.luxembourg)}.
          </p>
        </Prose>
        <NumberTable
          caption="Money per day Belgium and Luxembourg expect a visitor to have"
          columns={['Stay', 'Per day', 'In rupees', 'Seven days']}
          rows={[
            { label: 'Belgium, hotel', cells: [`€${DAY.hotel}`, eurInPkr(DAY.hotel), `€${DAY.hotel * 7}, ${eurInPkr(DAY.hotel * 7)}`] },
            { label: 'Belgium, private home', cells: [`€${DAY.host}`, eurInPkr(DAY.host), `€${DAY.host * 7}, ${eurInPkr(DAY.host * 7)}`] },
            { label: 'Luxembourg', cells: [`€${DAY.luxembourg}`, eurInPkr(DAY.luxembourg), `€${DAY.luxembourg * 7}, ${eurInPkr(DAY.luxembourg * 7)}`] },
          ]}
        />
        <Prose>
          <p>
            The daily amounts are in the <Out href={S.daily}>EU list of 8 June 2026</Out>. The seven-day sums are ours, without flights. It is a minimum, so do not borrow money
            to make a statement look bigger.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Official results" title="What is the Belgium visa ratio from Pakistan?" subtitle="Visit visas and other short stays only. The share approved out of those decided." />
        <Prose>
          <p>
            Belgium approved {approved(D.y2025)} of the short-stay visas it decided in Pakistan in 2025, up from {approved(D.y2024)} in 2024. Figures for 2026 are not out yet.
          </p>
        </Prose>
        <NumberTable
          caption="Short-stay visa decisions at the Belgian embassy in Islamabad"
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
            More files ended without a visa than with one. “Not issued” also counts files that were stopped before a decision. All Schengen offices in Pakistan together approved{' '}
            {approved(total('y2025'))} in 2025. The counts are from the <Out href={SCHENGEN_SRC.stats}>European Commission</Out>, and the shares are our sum.
          </p>
          <p>
            This describes past applicants, not your chances. Compare countries on our{' '}
            <Link href="/visit-visa-ratio-pakistan" className={a}>
              visit visa ratio page
            </Link>
            , but apply to the one where you will really spend the most time.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Luxembourg" title="Which embassy handles a Luxembourg visa from Pakistan?" />
        <Prose>
          <p>
            The Belgian embassy in Islamabad takes every Luxembourg visa application from Pakistan, because there is no Luxembourg embassy in Pakistan. Luxembourg covers the country
            from Beijing, and its <Out href={S.luxPakistan}>foreign ministry</Out> sends both short-stay and long-stay applicants there. The{' '}
            <Out href={S.luxDirectory}>ministry’s list of consulates</Out> shows none in Pakistan.
          </p>
          <p>
            <strong>Belgian embassy:</strong> House 14, Street 17, F-7/2, Islamabad. You can enter only with an appointment. Visa questions go by email to
            islamabad.visa@diplobel.fed.be, not by phone.
          </p>
          <p>
            The <Out href={S.overview}>embassy warns</Out> that phone numbers and emails for it on Google are often changed by fraudsters. Take them only from its{' '}
            <Out href={S.contact}>own contact page</Out>. For other countries, see our list of{' '}
            <Link href="/embassies/european-embassies-in-pakistan" className={a}>
              European embassies in Pakistan
            </Link>
            .
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Work" title="How do you get a Luxembourg work visa from Pakistan?" subtitle="We do not handle work visas for Luxembourg or Belgium. This is where to go." />
        <Prose>
          <p>
            A Luxembourg work visa from Pakistan starts with a signed job contract, and the visa fee is €{LONG_STAY}, {eurInPkr(LONG_STAY)}. There is no
            shortcut.
          </p>
          <ol>
            <li>The employer reports the vacancy to ADEM, Luxembourg’s job agency.</li>
            <li>If ADEM finds nobody suitable in three weeks, the employer can ask for a certificate to hire you.</li>
            <li>You sign a contract that pays at least Luxembourg’s minimum wage.</li>
            <li>You apply for a long-stay visa (type D) through the VFS/Gerry’s centre, with the certificate, contract, diplomas and a police certificate under three months old.</li>
            <li>The visa lasts six months. You ask for the residence permit after you arrive, before the visa ends.</li>
          </ol>
          <p>
            This order is new. Since 1 October 2026 you no longer ask for a separate permission to stay first. The steps are on <Out href={S.luxWork}>guichet.lu</Out>, which
            said on {CHECKED} that the page was being updated.
          </p>
          <p>
            For any long stay, the <Out href={S.overview}>embassy asks for</Out> an apostille from Pakistan’s foreign ministry on official Pakistani papers. Diplomas follow a different
            rule, on the same page.
          </p>
          <p>
            For <strong>Belgium</strong>, the employer asks the region for a “single permit”. You apply for the visa only <Out href={S.work}>after it is granted</Out>.
          </p>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <Callout title="Agents and websites sell fake Luxembourg work permits">
            <p>
              Belgium and Luxembourg both warn about them on the embassy’s site. If you doubt a paper, ask Luxembourg’s immigration office at immigration.public@mai.etat.lu. Our
              page on{' '}
              <Link href="/free-visa-pakistan" className={a}>
                “free visa” offers
              </Link>{' '}
              explains the tricks.
            </p>
          </Callout>
        </div>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Refusals" title="What can you do if Belgium or Luxembourg refuses your visa?" />
        <Prose>
          <p>From Pakistan, you have 30 days to appeal a Belgium visa refusal and three months to appeal a Luxembourg one. The letter names the reason and the steps.</p>
          <ul>
            <li>
              <strong>Belgium:</strong> the appeal goes to a court in Brussels, the Council for Alien Law Litigation. The <Out href={S.appeal}>embassy cannot change</Out> the
              decision or take extra papers.
            </li>
            <li>
              <strong>Luxembourg:</strong> write to the <Out href={S.luxVisa}>visa office of the foreign ministry</Out>. You must sign the letter by hand. A late or unsigned letter is
              not read.
            </li>
          </ul>
          <p>
            The other choice is a new, complete application that answers the reason for the refusal. Our article on{' '}
            <Link href="/blog/schengen-visa-refusals-pakistan-2025" className={a}>
              Schengen refusals
            </Link>{' '}
            explains each reason. Do not hide the old refusal.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Agents" title="Do you need an agent for a Belgium or Luxembourg visa?" subtitle="No. The embassy’s site and the visa centre have everything you need." />
        <Prose>
          <p>
            You do not need an agent for a Belgium or Luxembourg visa from Pakistan. The Belgian embassy says only the VFS/Gerry’s centre and the embassy may charge applicants money
            directly. Its <Out href={S.tourist}>tourist visa page</Out> names lawyers, consultants and travel agencies among those who may not.
          </p>
          <p>
            So this page is a free guide: we do not offer a paid Belgium or Luxembourg visa service here. Pay the visa fee at the centre, and the service fee online when you book.
          </p>
        </Prose>
        <OtherVisits path="/europe/belgium-visa-pakistan" />
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about Belgium and Luxembourg visas?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
      </Section>

      <Section tone="paper" size="sm">
        <SectionHeading eyebrow="Read it at the source" title="Where does this information come from?" subtitle={`We read these on ${CHECKED}. If one has changed, follow it, not us.`} />
        <Prose>
          <ul>
            <li>
              Belgian embassy in Islamabad: <Out href={S.overview}>visas for Belgium and Luxembourg</Out> (8 October 2026), <Out href={S.general}>general rules</Out> (6 May 2026),{' '}
              <Out href={S.tourist}>tourists</Out> (17 June 2026), <Out href={S.family}>family visits</Out> (23 March 2026), <Out href={S.centres}>centres</Out> (8 July 2026) and{' '}
              <Out href={S.study}>students</Out>
            </li>
            <li>
              VFS Global for Belgium: <Out href={S.vfs}>home page</Out>, <Out href={S.vfsFees}>fees</Out> and <Out href={S.vfsTrack}>tracking</Out>
            </li>
            <li>
              Luxembourg: <Out href={S.luxPakistan}>foreign ministry on Pakistan</Out> (1 December 2026), <Out href={S.luxVisa}>visa rules</Out> (31 December 2026) and{' '}
              <Out href={S.luxWork}>guichet.lu on work</Out>
            </li>
            <li>
              European Commission: <Out href={SCHENGEN_SRC.apply}>fees and times</Out>, <Out href={S.daily}>daily amounts</Out> (8 June 2026) and{' '}
              <Out href={SCHENGEN_SRC.stats}>visa figures</Out>
            </li>
            <li>
              Appeals: the <Out href={S.appeal}>Belgian embassy in the UAE</Out> (21 May 2026). The Islamabad embassy’s pages do not describe the appeal
            </li>
          </ul>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <ReviewedBy updated={CHECKED} />
        </div>
      </Section>
    </>
  );
}
