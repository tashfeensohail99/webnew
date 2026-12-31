import type { Metadata } from 'next';
import Link from 'next/link';
import { OnThisPage } from '@/components/OnThisPage';
import { CompareTable } from '@/components/CompareTable';
import { NumberTable } from '@/components/NumberTable';
import { Out, textLink as a } from '@/components/Out';
import { ReviewedBy } from '@/components/ReviewedBy';
import { PageHero, Section, SectionHeading, Callout, FAQ, CTASection, Prose, ShortAnswer } from '@/components/ui';
import { SERVICE } from '@/lib/site';

/**
 * The NADRA Family Registration Certificate (FRC): what it is, its types, the fee,
 * where to apply, and which visa files ask for it.
 *
 * Written 30 December 2026 from NADRA's own website as read that day (its footer said
 * "Last Updated 28-12-2026"):
 * - the FRC page: the definition, Rule 19 of the NADRA (NIC) Rules 2002, the four
 *   types, eligibility, the one requirement, the seven places to apply, the six steps
 *   at a centre (a picture on that page), and thirteen questions and answers;
 * - the fee structure page: "FRC (Alpha / Beta / Gama family)" PKR 1,000 and
 *   "FRC (Both)" PKR 2,000, both in the Executive column only, one day;
 * - the PakID page: what the app does, and that payment methods depend on the service.
 *
 * Limits, so nobody fills them in from memory:
 * - NADRA's pages do not say which of alpha, beta and gamma is which family. The FRC
 *   page only says "By All" covers "both alpha and beta family members". The page
 *   here says one family or both, and does not map the letters.
 * - No public "check an FRC by CNIC" lookup was found on nadra.gov.pk that day. People
 *   search for one; the page says we found none, not that none exists.
 * - No fee for the PakID app or for overseas applicants is printed for the FRC. Do not
 *   state one.
 * - Which visa asks for an FRC comes from our own guides (Italy, Schengen, Denmark,
 *   Spain, Switzerland, Turkey), each sourced on its own page. IRCC is not said to
 *   require one.
 *
 * Search words (Ahrefs, Pakistan, monthly, read 30 December 2026): frc nadra 13,000,
 * frc 9,500, frc nadra fee 3,300, frc stands for 2,100, family tree nadra 1,500,
 * frc nadra online 1,200, what is frc 1,100.
 * Re-check the fee monthly.
 */
export const metadata: Metadata = {
  // Absolute: the brand suffix would push the words people search past what Google shows.
  title: { absolute: 'NADRA FRC: Fee, Types and How to Apply Online (2026)' },
  description:
    'The NADRA Family Registration Certificate (FRC) costs PKR 1,000, or PKR 2,000 for both families, and takes one day. Types, documents, where to apply and which visas ask for it.',
  alternates: { canonical: '/canada-immigration-from-pakistan/nadra-frc' },
};

const CHECKED = '30 December 2026';

const SRC = {
  frc: 'https://www.nadra.gov.pk/identityDocument/certificates/frc?tab=frc',
  fees: 'https://www.nadra.gov.pk/feeStructure',
  pakid: 'https://www.nadra.gov.pk/aboutPakID',
} as const;

const FAQS = [
  {
    q: 'What does FRC stand for?',
    a: 'FRC stands for Family Registration Certificate. NADRA issues it to show who is in your family according to its records: your parents and siblings, or your spouse and children. Many people call it the NADRA family tree.',
  },
  {
    q: 'What is the NADRA FRC fee in 2026?',
    a: 'NADRA’s fee page shows PKR 1,000 for an FRC of one family and PKR 2,000 for an FRC of both families. It lists the Executive category only, with a time of one day. We read this on 30 December 2026.',
  },
  {
    q: 'Can I apply for an FRC online?',
    a: 'NADRA says you can get an FRC at its centres or through its PakID mobile app, and it lists the app among the places to apply. We found no fee for the app on NADRA’s fee page, so pay what the app shows you.',
  },
  {
    q: 'Which documents are required for an FRC?',
    a: 'NADRA lists one requirement: the applicant’s 13-digit identity number, from a CNIC, NICOP, POC, Juvenile Card or child registration certificate. Every family member should also be registered with NADRA and have a 13-digit number.',
  },
  {
    q: 'Does an FRC expire?',
    a: 'NADRA says it does not technically expire, but you need a new one if any family member’s record changes. An embassy may still ask for a recent certificate, so check what your visa checklist says.',
  },
  {
    q: 'Is an FRC proof of Pakistani nationality?',
    a: 'No. NADRA says the FRC only shows the family data in its records and is not proof of nationality.',
  },
  {
    q: 'Can I get more than one type of FRC?',
    a: 'Yes. NADRA says one person may hold several, for example one by birth and one by marriage, depending on what each is for.',
  },
  {
    q: 'Can I correct a mistake on my FRC?',
    a: 'Not on the certificate itself. NADRA says the FRC cannot be changed on its own: the record behind it has to be corrected first, and then a new FRC is issued.',
  },
  {
    q: 'Why is my spouse missing from my FRC by marriage?',
    a: 'NADRA says you must update your marital status in your CNIC record, and your spouse’s record must be linked to yours, before a complete FRC can be issued.',
  },
  {
    q: 'Why does my former spouse still appear?',
    a: 'Because NADRA’s record still shows you as married. NADRA says to hand in the divorce documents and ask for your CNIC record to be changed.',
  },
  {
    q: 'Will my foreign spouse appear on the FRC?',
    a: 'Only if he or she holds a valid Pakistan Origin Card and NADRA’s record is up to date, according to NADRA.',
  },
  {
    q: 'Why is my child born abroad not on the FRC?',
    a: 'NADRA says the child must first have an identity document in its system: a child registration certificate, a Juvenile Card or a NICOP.',
  },
  {
    q: 'Do stepchildren appear on an FRC?',
    a: 'No. NADRA says all of a person’s own children, from every spouse, appear. Stepchildren do not.',
  },
  {
    q: 'Can a family member who has died be on the FRC?',
    a: 'Yes. NADRA says a deceased member can still appear if their record exists and is up to date in its database.',
  },
];

export default function NadraFrcPage() {
  return (
    <>
      <PageHero
        eyebrow="From Pakistan · Family documents"
        title={
          <>
            NADRA FRC: <span className="text-gold-300">fee, types, and how to get your family registration certificate</span>
          </>
        }
        subtitle={`What NADRA’s own website says about the Family Registration Certificate, read on ${CHECKED}, and which visa files ask for one.`}
      >
        <a href={SRC.frc} rel="noopener noreferrer" target="_blank" className="btn btn-gold">
          Open NADRA’s FRC page <span aria-hidden="true">↗</span>
        </a>
        <Link href="/blog/nadra-marriage-certificate-canada-spouse" className="btn btn-ghost">
          NADRA marriage certificate
        </Link>
      </PageHero>
      <ShortAnswer question="What is a NADRA FRC, and how much does it cost?">
        An FRC is NADRA’s Family Registration Certificate. It lists your family as NADRA has it on record,
        and embassies use it to check family ties. NADRA’s fee page shows PKR 1,000 for one family and
        PKR 2,000 for both, issued in one day. You apply at a NADRA centre or in the PakID app with your
        13-digit identity number.
      </ShortAnswer>
      <OnThisPage path="/canada-immigration-from-pakistan/nadra-frc" />

      {/* ===================== WHAT IT IS ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="The basics"
          title="What is a Family Registration Certificate?"
          subtitle="FRC stands for Family Registration Certificate. Many people call it the NADRA family tree."
        />
        <Prose>
          <p>
            NADRA describes the <Out href={SRC.frc}>FRC</Out> as a certificate that shows and verifies the
            make-up of a registered person’s family. It is issued under Rule 19 of the NADRA (NIC) Rules,
            2002. NADRA says it is generally used for immigration, visa processing and other legal or
            administrative purposes.
          </p>
          <p>
            It is not an identity card and, NADRA says, not proof of nationality. It only repeats what is
            already in NADRA’s database. So if a marriage, a child or a divorce is missing from your record,
            it will be missing from your FRC too.
          </p>
        </Prose>
      </Section>

      {/* ===================== TYPES ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Types of FRC"
          title="Which type of FRC do you need?"
          subtitle="NADRA issues four. The office that asks for your FRC decides which one it wants."
        />
        <CompareTable
          caption="The four types of NADRA Family Registration Certificate and who appears on each"
          columns={['Type', 'Who is listed', 'Often used when']}
          rows={[
            { label: 'By birth', cells: ['Your parents and your brothers and sisters', 'You must show the family you were born into'] },
            { label: 'By marriage', cells: ['Your spouse and your children', 'You must show your own household'] },
            { label: 'By adoption', cells: ['Your guardian and the adopted family members', 'A guardian is on record for you'] },
            { label: 'By all', cells: ['Both families together', 'The checklist asks for your whole family'] },
          ]}
        />
        <Prose>
          <p>
            The first two columns are NADRA’s. The third is our plain reading of them, not a NADRA rule. If a
            visa checklist only says “family registration certificate”, ask the embassy or its visa centre
            which type it wants before you pay.
          </p>
          <p>
            NADRA says one person may hold more than one type. A married applicant visiting a brother
            abroad, for example, may need the certificate by birth to show the brother and the one by
            marriage to show the family staying behind.
          </p>
        </Prose>
      </Section>

      {/* ===================== FEE ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Official fee"
          title="How much is the NADRA FRC fee?"
          subtitle={`Pakistani rupees, from NADRA’s fee structure page, read on ${CHECKED}.`}
        />
        <NumberTable
          caption="NADRA Family Registration Certificate fee and processing time in Pakistani rupees"
          columns={['FRC', 'Fee', 'Time']}
          rows={[
            { label: 'One family', cells: ['1,000', '1 day'] },
            { label: 'Both families', cells: ['2,000', '1 day'] },
          ]}
        />
        <Prose>
          <p>
            NADRA’s <Out href={SRC.fees}>fee page</Out> lists the FRC in its Executive column only. It shows
            no cheaper Normal fee and no Urgent fee, so there is one price and one speed.
          </p>
          <p>
            That page names the two rows “Alpha / Beta / Gama family” and “Both”. It does not say which
            letter is which family, so tell the officer in plain words whose names you need on the
            certificate.
          </p>
          <p>
            We found no separate FRC fee for the PakID app or for Pakistanis abroad. For PakID, NADRA says
            fees are charged in rupees after currency conversion. Pay what your own application shows.
          </p>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <Callout title="If someone quotes you more">
            <p>
              An agent’s charge is separate from NADRA’s fee. If you are quoted several thousand rupees for
              an FRC, ask which part goes to NADRA. You can apply yourself with your identity number.
            </p>
          </Callout>
        </div>
      </Section>

      {/* ===================== REQUIREMENTS ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Before you apply"
          title="What do you need for an FRC?"
          subtitle="One number, and a family record that is up to date."
        />
        <Prose>
          <ul>
            <li>
              <strong>Your 13-digit identity number.</strong> NADRA accepts the number from a CNIC, NICOP, POC,
              Juvenile Card or child registration certificate (CRC, the B-form).
            </li>
            <li>
              <strong>Family members who are registered.</strong> NADRA says every member should be registered
              with it and have a 13-digit number.
            </li>
            <li>
              <strong>Details of anyone unregistered.</strong> NADRA says members who have died, and in some
              cases living members, can be included without registration. Their details are printed as you
              give them.
            </li>
          </ul>
          <p>
            Check your record before you go. A new marriage, a new child, a divorce or a death must be in
            NADRA’s system first. For a marriage, see our post on the{' '}
            <Link href="/blog/nadra-marriage-certificate-canada-spouse" className={a}>
              NADRA marriage certificate
            </Link>
            .
          </p>
        </Prose>
      </Section>

      {/* ===================== WHERE AND HOW ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Where and how"
          title="How do you apply for an FRC, online or at a NADRA centre?"
          subtitle="NADRA lists seven places to apply, and six steps at a centre."
        />
        <CompareTable
          caption="Where NADRA says you can apply for a Family Registration Certificate"
          columns={['Where', 'What it is']}
          rows={[
            { label: 'PakID mobile app', cells: ['NADRA’s official app, on your phone'] },
            { label: 'NADRA Registration Centre', cells: ['The ordinary NADRA office, also called an NRC'] },
            { label: 'NADRA Mega Centre', cells: ['NADRA’s larger centres'] },
            { label: 'e-Sahulat franchise', cells: ['NADRA’s franchise outlets'] },
            { label: 'Mobile registration van', cells: ['A NADRA van that visits an area'] },
            { label: 'Home delivery service', cells: ['Listed by NADRA among the places to apply'] },
            { label: 'Overseas counter or centre', cells: ['For Pakistanis abroad'] },
          ]}
        />
        <Prose>
          <p>At a registration centre, NADRA describes six steps:</p>
          <ol>
            <li>Take a token when you arrive.</li>
            <li>Give your fingerprints. Children give theirs too, where that applies.</li>
            <li>Children are photographed if their CRC was issued without a photograph.</li>
            <li>The officer brings up your family record. Read it carefully before you agree.</li>
            <li>Pay the fee.</li>
            <li>The FRC is printed.</li>
          </ol>
          <p>
            In the <Out href={SRC.pakid}>PakID app</Out>, NADRA says you can apply, upload documents, pay
            and track an application. It says payment methods depend on the service.
          </p>
          <p>
            People often search for a way to check an FRC or a family tree online by CNIC number. We found
            no public lookup of that kind on NADRA’s website on {CHECKED}. Be careful with any other website
            that asks for your CNIC number to show your family.
          </p>
          <p>NADRA’s helpline is 1777, and its phone number is +92 51 111 786 100.</p>
        </Prose>
      </Section>

      {/* ===================== VISAS ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="For a visa file"
          title="Which visas ask for a NADRA FRC?"
          subtitle="Mostly European visit visas. Each embassy’s own checklist has the last word."
        />
        <CompareTable
          caption="Visa applications from Pakistan whose checklists list a NADRA Family Registration Certificate"
          columns={['Visa', 'What the checklist asks for']}
          rows={[
            { label: 'Schengen visit visa', cells: ['An FRC in English'] },
            { label: 'Denmark visit visa', cells: ['An FRC in English, listed for every applicant'] },
            { label: 'Spain visit visa', cells: ['An FRC in English'] },
            { label: 'Switzerland visit visa', cells: ['An FRC in English'] },
            { label: 'Italy visit visa', cells: ['An FRC in English, with an apostille'] },
            { label: 'Turkey visit visa', cells: ['An FRC, or a marriage certificate if you married in the last 90 days'] },
          ]}
        />
        <Prose>
          <p>
            The details and sources are in our guides to the{' '}
            <Link href="/europe/schengen-visa-pakistan" className={a}>
              Schengen visa
            </Link>
            ,{' '}
            <Link href="/europe/denmark-visit-visa" className={a}>
              Denmark
            </Link>
            ,{' '}
            <Link href="/europe/spain-visit-visa-pakistan" className={a}>
              Spain
            </Link>
            ,{' '}
            <Link href="/europe/switzerland-visit-visa-pakistan" className={a}>
              Switzerland
            </Link>
            ,{' '}
            <Link href="/europe/italy-visa-pakistan" className={a}>
              Italy
            </Link>{' '}
            and{' '}
            <Link href="/visit-visa/turkey" className={a}>
              Turkey
            </Link>
            .
          </p>
          <p>
            When an embassy wants an apostille on the FRC, that comes from the Ministry of Foreign Affairs.
            Fees, timings and the address are on our page about the{' '}
            <Link href="/canada-immigration-from-pakistan/mofa-lahore" className={a}>
              MOFA office in Lahore
            </Link>
            .
          </p>
          <p>
            A work visa or an immigration file often needs a police paper too. Our guide to the{' '}
            <Link href="/canada-immigration-from-pakistan/police-certificate" className={a}>
              police character certificate
            </Link>{' '}
            says where to apply in each province.
          </p>
          <p>
            For Canada, follow the document checklist IRCC gives you. Do not pay for an FRC, a translation or
            an attestation that your own checklist does not ask for.
          </p>
        </Prose>
      </Section>

      {/* ===================== FAQ ===================== */}
      <Section tone="paper">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about the NADRA FRC?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
        <div className="mx-auto mt-10 max-w-3xl text-sm text-ink-500">
          <p>
            We are a private firm. We are not NADRA, and we do not issue certificates. If you need help with a
            visa file, see{' '}
            <Link href="/immigration-consultant-lahore" className={a}>
              our Lahore office
            </Link>
            .
          </p>
        </div>
        <div className="mx-auto mt-6 max-w-3xl">
          <ReviewedBy updated={CHECKED} />
        </div>
      </Section>

      <CTASection
        eyebrow="Preparing a visa file?"
        title="Find out which family documents your application really needs"
        subtitle="Tell us where you are applying and who is travelling. The first consultation is free, and we will say if a document is not needed."
        page="nadra-frc"
        service={SERVICE.VISIT_VISA}
        waMessage="Hi, I’d like to know which family documents I need for my visa application."
      />
    </>
  );
}
