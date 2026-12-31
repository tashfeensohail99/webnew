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
 * The Foreign Office (MOFA) liaison office in Lahore, and how attestation works.
 *
 * Written 16 December 2026 from MOFA's own pages as read that day:
 * - the SOPs for Attestation of Documents (May 2026, a scanned PDF on mofa.gov.pk,
 *   file dated 19 August 2026): section 1.5 gives the Lahore address, phone and
 *   email, and hours for Islamabad only; 1.6 and 2.1 say what needs a visit;
 *   sections 3 to 6 say which authority signs each document first;
 * - the notices of 27 July and 12 October 2026 on the consular services page;
 * - attestation.mofa.gov.pk: fee structure, application procedure, couriers,
 *   attestable documents and the destination directory;
 * - the notice that the Lahore office moved on 1 February 2024.
 *
 * MOFA contradicts itself in four places, and the page says so each time: Gulberg
 * II or III; the Lahore phone number; whether you must still visit; and the UAE,
 * listed twice with different answers. Never smooth these over.
 *
 * Hours corrected 19 December 2026. The page used to say MOFA publishes none for
 * Lahore. Its consular services page does: "MOFA and Camp Offices will remain
 * open for consular services", Monday to Friday, 8:30 am to 4:30 pm. The SOPs give
 * 8:00 to 4:00 for the Islamabad hall, so both are printed. The weekend closure on
 * that page sits under its Ramadan token times: say "weekdays only", no more.
 * Re-check monthly, with the post /blog/mofa-online-attestation.
 *
 * Search wording, 30 December 2026. Search Console for December: 3,101 impressions at
 * position 9 and 7 clicks. People search "foreign office lahore", "mofa lahore timing
 * saturday", "contact number", "helpline", "location" and "camp office", so the title,
 * the first table and four new questions now use those words. The consular page was
 * read again that day: hours unchanged; its Ramadan token times (Monday to Thursday
 * 9:00 to 12:00, Friday 9:00 to 11:00, Saturday and Sunday closed) and its queries line,
 * 051-90569524, are new on this page. Fees and the rules PDF were not re-read.
 */
export const metadata: Metadata = {
  // Absolute: the brand suffix would push the words people search past what Google shows.
  title: { absolute: 'MOFA Lahore (Foreign Office): Address, Timings, Phone Number' },
  description:
    'MOFA Lahore, the Foreign Office camp office: 43-N, Gulberg III. Open Monday to Friday, 8:30 am to 4:30 pm. Phone numbers, attestation fees and what still needs a visit.',
  alternates: { canonical: '/canada-immigration-from-pakistan/mofa-lahore' },
};

/** The day the fees and the rules were read. */
const CHECKED = '16 December 2026';
/** The day the hours and contact lines were last read on MOFA's consular page. */
const HOURS_CHECKED = '30 December 2026';
const MAP = 'https://www.google.com/maps/search/?api=1&query=Ministry+of+Foreign+Affairs+Liaison+Office+43-N+Gulberg+III+Lahore';

const SRC = {
  sop: 'https://mofa.gov.pk/storage/files/1/6a8535a9aff29.pdf',
  consular: 'https://mofa.gov.pk/tabs/consular-service-attestation-of-documents',
  portal: 'https://portal-attestation.mofa.gov.pk',
  fees: 'https://attestation.mofa.gov.pk/fees',
  how: 'https://attestation.mofa.gov.pk/how-it-works',
  couriers: 'https://attestation.mofa.gov.pk/authorized-courier-companies',
  countries: 'https://attestation.mofa.gov.pk/countries',
  documents: 'https://attestation.mofa.gov.pk/list-of-public-documents',
  move: 'https://mofa.gov.pk/press-releases/important-notice-regarding-mofa-liaison-office-lahore',
  contact: 'https://www.mofa.gov.pk/contact-us',
  verifyApostille: 'https://attestation.mofa.gov.pk/verify-apostille',
  verifyGeneral: 'https://attestation.mofa.gov.pk/verify-general',
} as const;

const FAQS = [
  {
    q: 'What are the MOFA Lahore office timings?',
    a: 'Monday to Friday, 8:30 am to 4:30 pm. MOFA’s consular page gives these hours for its main office and its camp offices, and Lahore is one of them. It lists weekdays only. MOFA’s May 2026 rules give 8:00 am to 4:00 pm for the hall in Islamabad, so call 042-99268247 before you travel.',
  },
  {
    q: 'Is the MOFA Lahore office open on Saturday or Sunday?',
    a: 'MOFA lists no weekend hours. Its consular page gives Monday to Friday, 8:30 am to 4:30 pm, and its Ramadan token times show Saturday and Sunday as closed. Friday is a working day with the same hours. In Ramadan, tokens are issued from 9:00 to 11:00 on Fridays and 9:00 to 12:00 from Monday to Thursday.',
  },
  {
    q: 'What is the MOFA Lahore contact number?',
    a: 'MOFA’s attestation rules give 042-99268247 and 042-99268248 for the Lahore office, and its contact page gives 042-37824023. For questions about consular services, MOFA lists 051-90569524 in Islamabad, and a WhatsApp help desk on +92 307 1339682. The Lahore office’s email is campofficelahore@mofa.gov.pk.',
  },
  {
    q: 'Is the Foreign Office in Lahore the same as MOFA?',
    a: 'Yes. MOFA is the Ministry of Foreign Affairs, which many people call the Foreign Office. Its Lahore branch is officially the Foreign Affairs Liaison Office, also known as the MOFA camp office. It is one office, at 43-N, Gulberg III.',
  },
  {
    q: 'Can I go to MOFA Lahore without an appointment?',
    a: 'Apply online first. MOFA says apostille requests that were not submitted on its portal are not accepted, and that you should visit only after your application is approved for further processing. Since 12 October 2026 most general attestations end with a certificate by email, with no visit.',
  },
  {
    q: 'How do I get MOFA attestation in Lahore?',
    a: 'First get the document signed by its own authority, such as HEC for a degree or IBCC for a matric certificate. Then apply on MOFA’s portal, choose Lahore as your office, wait for approval and pay the challan. MOFA emails the certificate, or asks you to come to 43-N, Gulberg III.',
  },
  {
    q: 'How much is the MOFA attestation fee in Pakistan?',
    a: 'For general attestation, MOFA’s fee page shows PKR 10 for a personal, educational or experience document and PKR 60 for a legal or commercial one. An apostille costs PKR 3,000, or PKR 4,500 for a legal document and PKR 12,000 for a commercial one. These are per document, read on 16 December 2026.',
  },
  {
    q: 'Can someone else take my documents to MOFA?',
    a: 'Yes, for general documents. MOFA lets a blood relative go for you if they can prove the relationship. If you live abroad and want to send anyone else, they need an authority letter attested by the Pakistani embassy there. Powers of attorney and affidavits need the person who signed them.',
  },
  {
    q: 'Can I get a degree attested by MOFA without HEC?',
    a: 'No. MOFA’s rules say university degrees must first be attested by the Higher Education Commission. Matric and intermediate certificates must first go through the Inter Board Committee of Chairmen, IBCC.',
  },
  {
    q: 'Which documents does MOFA refuse to attest?',
    a: 'Its list of non-attestable documents includes domicile certificates, photographs, invitation letters, visa notes, land registry and sale papers, and applications of any kind.',
  },
  {
    q: 'Does a MOFA attestation expire?',
    a: 'Not for permanent records. MOFA says its attestation of birth certificates, Nikah Namas, educational certificates, death certificates and NADRA documents always remains valid. The office abroad that receives the document may still want a recent one.',
  },
  {
    q: 'Is an attestation from Lahore accepted like one from Islamabad?',
    a: 'Yes. MOFA says documents attested by its Lahore, Karachi, Peshawar and Quetta offices are treated the same as those attested in Islamabad and do not need to be attested again.',
  },
];

export default function MofaLahorePage() {
  return (
    <>
      <PageHero
        eyebrow="From Pakistan · Document attestation"
        title={
          <>
            MOFA Lahore office: <span className="text-gold-300">address, timings, contact numbers and fees</span>
          </>
        }
        subtitle={`The Foreign Office’s camp office in Gulberg: where it is, when it opens and when you can skip the visit. From the Ministry of Foreign Affairs’ own pages. Where those pages disagree, we say so.`}
      >
        <a href={SRC.portal} rel="noopener noreferrer" target="_blank" className="btn btn-gold">
          Open MOFA’s portal <span aria-hidden="true">↗</span>
        </a>
        <Link href="/blog/mofa-online-attestation" className="btn btn-ghost">
          How online attestation works
        </Link>
      </PageHero>
      <ShortAnswer question="Where is the MOFA office in Lahore, and do I still need to go?">
        MOFA’s Lahore liaison office, often called the Foreign Office, is at 43-N, Gulberg III, phone
        042-99268247. It opens Monday to Friday, 8:30 am to 4:30 pm. Since 12 October 2026 you can apply
        online for general attestation and apostille, and MOFA says most people no longer need to visit.
        Powers of attorney, affidavits, divorce certificates and commercial documents are the exceptions.
      </ShortAnswer>
      <OnThisPage path="/canada-immigration-from-pakistan/mofa-lahore" />

      {/* ===================== ADDRESS ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Address and hours"
          title="Where is the MOFA Lahore office, and when is it open?"
          subtitle="Its full name is the Foreign Affairs Liaison Office, Lahore. People also call it the Foreign Office, the MOFA camp office or the attestation building."
        />
        <CompareTable
          caption="Address, timings and contact numbers for the MOFA office in Lahore"
          columns={['Detail', 'What MOFA publishes']}
          rows={[
            { label: 'Address', cells: ['43-N, Gulberg III, Lahore'] },
            { label: 'Phone', cells: ['042-99268247 and 042-99268248'] },
            { label: 'Email', cells: ['campofficelahore@mofa.gov.pk'] },
            { label: 'Timings', cells: ['Monday to Friday, 8:30 am to 4:30 pm, on MOFA’s consular page. Its May 2026 rules give 8:00 am to 4:00 pm for the Islamabad hall, so call before you travel'] },
            { label: 'Saturday and Sunday', cells: ['No hours listed. MOFA’s Ramadan token times show both days as closed'] },
            { label: 'Ramadan token times', cells: ['Monday to Thursday, 9:00 to 12:00. Friday, 9:00 to 11:00'] },
            { label: 'Helpline for consular questions', cells: ['051-90569524 in Islamabad, Monday to Friday, 8:30 am to 4:30 pm'] },
            { label: 'MOFA’s WhatsApp help desk', cells: ['+92 307 1339682, run by the Consular Section'] },
          ]}
        />
        <Prose>
          <p>
            <Out href={MAP}>Find 43-N, Gulberg III on Google Maps</Out>. We read the hours and the contact lines
            again on {HOURS_CHECKED}.
          </p>
          <p>
            The address, phone and email come from MOFA’s <Out href={SRC.sop}>attestation rules of May 2026</Out>, and
            the hours from its <Out href={SRC.consular}>consular services page</Out>. Its general{' '}
            <Out href={SRC.contact}>contact page</Out> gives the same building but says Gulberg II, with a
            different number, 042-37824023. If one line does not answer, try the other.
          </p>
          <p>
            The office <Out href={SRC.move}>moved to this address</Out> on 1 February 2024. A guide that sends
            you somewhere else in Lahore is out of date.
          </p>
          <p>
            MOFA announces sudden closures on its <Out href={SRC.consular}>consular services page</Out>. The
            Islamabad hall closed for several days in November 2026, for example. Check that page on the
            morning you plan to go.
          </p>
        </Prose>
      </Section>

      {/* ===================== VISIT OR ONLINE ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Online or in person"
          title="Do you still need to visit MOFA in Lahore?"
          subtitle="For most documents, no. It depends on the document."
        />
        <CompareTable
          caption="Which documents can be attested by MOFA online or by courier and which need a visit"
          columns={['Document', 'Online or courier', 'Visit in person']}
          rows={[
            { label: 'Degrees, certificates and transcripts', cells: ['Yes', 'Only if MOFA asks'] },
            { label: 'Nikah Nama, birth and death certificates', cells: ['Yes', 'Only if MOFA asks'] },
            { label: 'Police certificate, experience letter', cells: ['Yes', 'Only if MOFA asks'] },
            { label: 'Power of attorney', cells: ['Not by courier', 'Yes, the person who signs it'] },
            { label: 'Affidavit', cells: ['Not by courier', 'Yes, the person who signs it'] },
            { label: 'Divorce certificate', cells: ['Not by courier', 'Yes, one of the two spouses'] },
            { label: 'Commercial documents', cells: ['Not by courier', 'Yes'] },
          ]}
        />
        <Prose>
          <p>
            Since 12 October 2026, MOFA in Islamabad and its offices in Lahore, Karachi, Peshawar, Quetta and
            Gujrat issue an e-certificate by email. MOFA says you need not visit “except in exceptional
            cases”. Apostille requests have needed online registration first since 27 July 2026.
          </p>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <Callout title="MOFA’s own pages do not fully agree">
            <p>
              The October notice says the certificate arrives by email. The portal’s{' '}
              <Out href={SRC.how}>step-by-step page</Out> still says you book an appointment, hand in your
              originals and collect them after one to three hours. Follow what your own application tells
              you, and keep the originals ready.
            </p>
          </Callout>
        </div>
      </Section>

      {/* ===================== FEES ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Official fees"
          title="How much does MOFA attestation cost?"
          subtitle={`Pakistani rupees for each document, from MOFA’s fee page, read on ${CHECKED}.`}
        />
        <NumberTable
          caption="MOFA attestation fees per document in Pakistani rupees"
          columns={['Document', 'General attestation', 'Apostille']}
          rows={[
            { label: 'Personal', cells: ['10', '3,000'] },
            { label: 'Educational', cells: ['10', '3,000'] },
            { label: 'Experience certificate', cells: ['10', '3,000'] },
            { label: 'Legal', cells: ['60', '4,500'] },
            { label: 'Commercial', cells: ['60', '12,000'] },
          ]}
        />
        <Prose>
          <p>
            The <Out href={SRC.fees}>fee page</Out> says your payment slip, the challan, appears only after an
            officer has approved your documents and you have booked. So nobody can pay a MOFA fee for you
            before approval.
          </p>
          <p>
            MOFA’s rules describe the general attestation charge as a revenue stamp, not a fee, and list
            PKR 25 for some documents such as HEC-attested degrees. Pay what your own challan shows.
          </p>
          <p>
            A courier’s charge, an agent’s fee and the cost of HEC, IBCC or a translation are all separate. If
            someone quotes thousands of rupees for a general attestation, ask which part goes to MOFA.
          </p>
        </Prose>
      </Section>

      {/* ===================== STEPS ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Step by step"
          title="How do you apply for MOFA attestation online?"
          subtitle="One account covers both general attestation and apostille."
        />
        <Prose>
          <ol>
            <li>
              Check that the right authority has already signed the document. The next section lists who.
            </li>
            <li>
              Create an account on <Out href={SRC.portal}>MOFA’s portal</Out>, confirm your email and upload
              both sides of your CNIC.
            </li>
            <li>Choose general attestation or apostille, and add your documents. One application can hold several.</li>
            <li>Wait for an officer to review them. MOFA writes by email if something is missing.</li>
            <li>After approval, follow the portal’s next step and pay the challan online, by Easypaisa or through a bank.</li>
            <li>Receive the e-certificate by email, or attend if your application asks you to.</li>
          </ol>
          <p>
            Prefer not to apply yourself? MOFA names five <Out href={SRC.couriers}>authorised couriers</Out>:
            TCS, Gerry’s International, Leopards, Excellent Courier Services (ECS) and M&amp;P. They charge their
            own fee on top of MOFA’s.
          </p>
        </Prose>
      </Section>

      {/* ===================== BEFORE MOFA ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Before MOFA"
          title="Who must sign your document before MOFA will attest it?"
          subtitle="MOFA confirms another authority’s signature. If that signature is missing, MOFA refers the document back."
        />
        <CompareTable
          caption="What MOFA needs on each document before it will attest it"
          columns={['Document', 'What MOFA wants first']}
          rows={[
            { label: 'University degree', cells: [<Link key="h" href="/canada-immigration-from-pakistan/hec-degree-attestation" className={a}>Attestation by HEC</Link>] },
            { label: 'Matric or intermediate certificate', cells: [<Link key="i" href="/canada-immigration-from-pakistan/ibcc-attestation" className={a}>Attestation by IBCC</Link>] },
            { label: 'Technical or trade certificate', cells: ['The technical board, then NAVTTC'] },
            {
              label: 'Nikah Nama',
              cells: ['The registrar’s signature and stamp, the Marriage Registration Certificate, and the wife’s CNIC in her husband’s name or a NADRA family certificate'],
            },
            { label: 'Birth certificate', cells: ['The Union Council secretary’s signature. A hospital certificate needs the medical superintendent’s'] },
            { label: 'Unmarried certificate', cells: ['The Union Council’s letterhead, signed and stamped by its secretary'] },
            { label: 'Police character certificate', cells: ['Issued by the District Police Officer'] },
            { label: 'Driving licence', cells: ['The original, with a No Objection Certificate from the licensing authority'] },
            { label: 'Experience letter', cells: ['Letterhead, with the HR head’s name, signature and stamp. Some trades also need a professional body'] },
            { label: 'Power of attorney for use abroad', cells: ['Stamp paper, photographs and attestation by the District Registrar'] },
          ]}
        />
        <Prose>
          <p>
            MOFA attests documents in Urdu or English only. A translation must carry the English on the same
            page. Bring your original CNIC, and a photocopy of it and of every document.
          </p>
          <p>
            The full list is in MOFA’s <Out href={SRC.sop}>rules</Out> and on its{' '}
            <Out href={SRC.documents}>list of attestable documents</Out>.
          </p>
        </Prose>
      </Section>

      {/* ===================== COUNTRY ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Choose the right one"
          title="Do you need an apostille or general attestation?"
          subtitle="It depends on the country that will receive the document."
        />
        <CompareTable
          caption="Whether MOFA lists a country as taking a Pakistani apostille or general attestation"
          columns={['MOFA’s directory says', 'Countries']}
          rows={[
            {
              label: 'Apostille',
              cells: ['Canada, United Kingdom, United States, Australia, New Zealand, Ireland, Italy, Spain, France, Portugal, Belgium, Sweden, Latvia, Saudi Arabia, Oman, Bahrain, Türkiye, China, Japan'],
            },
            {
              label: 'General attestation',
              cells: ['Germany, Netherlands, Austria, Denmark, Finland, Greece, Poland, Qatar, Kuwait, Malaysia'],
            },
          ]}
        />
        <Prose>
          <p>
            MOFA’s <Out href={SRC.countries}>directory</Out> lists the UAE twice, once under each answer. Ask
            the UAE embassy or whoever wants the document before you pay for an apostille.
          </p>
          <p>
            With general attestation, the country’s embassy may have to legalise the document too. The{' '}
            <Link href="/embassies/uae-embassy-islamabad" className={a}>
              UAE embassy in Islamabad
            </Link>{' '}
            does this online, after MOFA. Either way, the office that receives it has the last word.
          </p>
          <p>
            To test a document someone gives you, use MOFA’s free checks for an{' '}
            <Out href={SRC.verifyApostille}>apostille</Out> or a{' '}
            <Out href={SRC.verifyGeneral}>general attestation</Out>.
          </p>
        </Prose>
      </Section>

      {/* ===================== CANADA ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="For a Canadian application"
          title="Does Canada ask for MOFA attestation?"
          subtitle="Usually not. Pay for it only if your checklist or the receiving office asks."
        />
        <Prose>
          <p>
            IRCC gives each applicant a document checklist. Follow that list, not a general rule you heard. For
            a degree, the Canadian assessment body sets its own steps, which our guide to{' '}
            <Link href="/express-entry/credential-assessment" className={a}>
              degree assessment
            </Link>{' '}
            explains.
          </p>
          <p>
            Two other Pakistani documents matter more in most Canadian files: the{' '}
            <Link href="/canada-immigration-from-pakistan/police-certificate" className={a}>
              police certificate
            </Link>{' '}
            and, for a spouse, the{' '}
            <Link href="/blog/nadra-marriage-certificate-canada-spouse" className={a}>
              NADRA marriage certificate
            </Link>
            .
          </p>
          <p>
            A visa checklist may also ask for a family certificate. Our guide to the{' '}
            <Link href="/canada-immigration-from-pakistan/nadra-frc" className={a}>
              NADRA FRC
            </Link>{' '}
            covers its fee and types.
          </p>
          <p>
            Italy is different. Its embassy wants Pakistani documents to carry an apostille, as our{' '}
            <Link href="/europe/italy-visa-pakistan" className={a}>
              Italy visa guide
            </Link>{' '}
            explains.
          </p>
        </Prose>
      </Section>

      {/* ===================== FAQ ===================== */}
      <Section tone="alt">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about MOFA attestation?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
        <div className="mx-auto mt-10 max-w-3xl text-sm text-ink-500">
          <p>
            We are a private firm. We are not MOFA, and we do not attest documents. If you need help with a visa file, see{' '}
            <Link href="/immigration-consultant-lahore" className={a}>
              our Lahore office
            </Link>
            .
          </p>
        </div>
        <div className="mx-auto mt-6 max-w-3xl">
          <ReviewedBy updated={HOURS_CHECKED} />
        </div>
      </Section>

      <CTASection
        eyebrow="Preparing a visa file?"
        title="Find out which documents your application really needs"
        subtitle="Tell us where you are applying and what you were told to get attested. The first consultation is free, and we will say if a step is not needed."
        page="mofa-lahore"
        service={SERVICE.VISIT_VISA}
        waMessage="Hi, I’d like to know which documents I need attested for my visa application."
      />
    </>
  );
}
