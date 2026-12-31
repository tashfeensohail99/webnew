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
 * IBCC: its offices in Lahore, Islamabad, Karachi and three other cities, and how it
 * attests matric and intermediate certificates.
 *
 * Written 31 December 2026 from ibcc.edu.pk as read that day: Contact Us (six
 * offices), About Us, the attestation introduction, rules, requirements and
 * submission modes, and the attestation, express-service and general FAQs.
 *
 * IBCC contradicts itself in three places, and the page says so each time:
 * - courier applications: "fifteen (15) working days" on the submission page, "10
 *   working days" in the attestation FAQs;
 * - express service: Islamabad and Lahore on the submission page, "Islamabad only at
 *   the moment" in the express FAQs;
 * - express hours: 5:00 to 9:00 pm on the submission page; 6:00 to 11:00 pm in summer
 *   and 5:00 to 9:00 pm in winter in the FAQs.
 *
 * Limits: IBCC publishes no ordinary office hours on the pages read, and only one
 * standard fee line (PKR 1,200 for each original certificate or marks sheet). The
 * standard fee for a photocopy is not printed. The equivalence pages were not read:
 * the page only says IBCC does it and links there.
 *
 * Search words (Ahrefs, Pakistan, monthly): ibcc 15,000, ibcc lahore 7,100, ibcc
 * islamabad 5,700, ibcc challan form 900, ibcc karachi 800, ibcc stands for 450.
 * Re-check the fees monthly.
 */
export const metadata: Metadata = {
  title: { absolute: 'IBCC Lahore, Islamabad, Karachi: Offices and Attestation Fee' },
  description:
    'IBCC offices in Lahore, Islamabad and Karachi with addresses and phone numbers. Attestation fee PKR 1,200 a document, express service, documents required and how to apply online.',
  alternates: { canonical: '/canada-immigration-from-pakistan/ibcc-attestation' },
};

const CHECKED = '31 December 2026';

const SRC = {
  contact: 'https://ibcc.edu.pk/contact-us/',
  rules: 'https://ibcc.edu.pk/attestation/rules-for-attestation/',
  requirements: 'https://ibcc.edu.pk/attestation/requirements-for-attestation/',
  modes: 'https://ibcc.edu.pk/attestation/submission-modes/',
  faqs: 'https://ibcc.edu.pk/faq-new/attestation-faqs/',
  express: 'https://ibcc.edu.pk/faq-new/express-service-faqs/',
  portal: 'https://attest.ibcc.edu.pk',
  equivalence: 'https://ibcc.edu.pk/equivalence-intro/',
} as const;

const FAQS = [
  {
    q: 'What does IBCC stand for?',
    a: 'Inter Boards Coordination Commission. It was set up in 1972 as the Inter Boards Committee of Chairmen and was reconstituted under the IBCC Act in April 2023. It attests matric and intermediate certificates and decides what foreign school qualifications are equal to in Pakistan.',
  },
  {
    q: 'Where is the IBCC office in Lahore?',
    a: 'At Queen Plaza, 13-A Durand Road, Lahore 54000. The phone number is +92 42 99200172 and the email is lahore@ibcc.edu.pk. IBCC says its Lahore office attests diplomas, certificates and marks sheets.',
  },
  {
    q: 'Where is the IBCC head office in Islamabad?',
    a: 'At Plot No. 25, Street No. 38, Sector G-10/4, Islamabad 44000. The phone number is +92 51 111 114 222 and the email is islamabad@ibcc.edu.pk.',
  },
  {
    q: 'What is the IBCC attestation fee?',
    a: 'IBCC’s questions page gives PKR 1,200 for each original certificate or marks sheet with the standard service. The express service costs Rs. 3,000 for each original and Rs. 1,500 for each photocopy. We read these on 31 December 2026.',
  },
  {
    q: 'How long does IBCC attestation take?',
    a: 'With an appointment, IBCC says documents come back the same day. The express service returns them within an hour. By courier, one IBCC page says 15 working days and another says 10.',
  },
  {
    q: 'Can someone else go to IBCC for me?',
    a: 'Only a blood relative, who must carry proof of the relationship. IBCC says you need not come yourself, and that you can also use an approved courier.',
  },
  {
    q: 'Does IBCC attest university degrees?',
    a: 'No. IBCC says it does not attest Bachelor’s, Master’s or higher degrees. The Higher Education Commission attests those.',
  },
  {
    q: 'Does IBCC attestation expire?',
    a: 'No. IBCC says its attestation is valid for life unless the issuing board cancels the document or the attestation. Attestations now carry a QR code that anyone can check.',
  },
  {
    q: 'Can I get a laminated certificate attested?',
    a: 'Not while it is laminated. IBCC asks you to remove the lamination or plastic coating before you submit the document.',
  },
  {
    q: 'Will IBCC seal documents for WES or ICAS?',
    a: 'Yes. IBCC says it seals attested photocopies for foreign evaluation agencies such as WES and ICAS on request, for a small extra fee, and hands the envelope to you to send on.',
  },
  {
    q: 'Do I pay again if IBCC raises an objection?',
    a: 'No. IBCC says the fee is paid once. When you fix what was missing, the documents are processed under the same application number.',
  },
];

export default function IbccAttestationPage() {
  return (
    <>
      <PageHero
        eyebrow="From Pakistan · Document attestation"
        title={
          <>
            IBCC offices and attestation: <span className="text-gold-300">Lahore, Islamabad, Karachi, fees and how to apply</span>
          </>
        }
        subtitle={`Addresses, fees and rules from the Inter Boards Coordination Commission’s own website, read on ${CHECKED}. Where its pages disagree, we say so.`}
      >
        <a href={SRC.portal} rel="noopener noreferrer" target="_blank" className="btn btn-gold">
          Open IBCC’s attestation portal <span aria-hidden="true">↗</span>
        </a>
        <Link href="/canada-immigration-from-pakistan/hec-degree-attestation" className="btn btn-ghost">
          HEC degree attestation
        </Link>
      </PageHero>
      <ShortAnswer question="What is IBCC, and where are its offices?">
        IBCC is the Inter Boards Coordination Commission, which attests matric and intermediate
        certificates. Its head office is in G-10/4, Islamabad, and its Lahore office is at Queen Plaza, 13-A
        Durand Road. You apply online first, then visit, use a courier or pay for the express service.
        Standard attestation costs PKR 1,200 for each original document.
      </ShortAnswer>
      <OnThisPage path="/canada-immigration-from-pakistan/ibcc-attestation" />

      {/* ===================== OFFICES ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Offices"
          title="Where are the IBCC offices in Lahore, Islamabad and Karachi?"
          subtitle="One head office and five regional offices. IBCC says all of them attest documents."
        />
        <CompareTable
          caption="Addresses, phone numbers and emails of IBCC’s head office and regional offices"
          columns={['Office', 'Address', 'Phone and email']}
          rows={[
            { label: 'Islamabad (head office)', cells: ['Plot No. 25, Street No. 38, Sector G-10/4, Islamabad 44000', '+92 51 111 114 222, islamabad@ibcc.edu.pk'] },
            { label: 'Lahore', cells: ['Queen Plaza, 13-A Durand Road, Lahore 54000', '+92 42 99200172, lahore@ibcc.edu.pk'] },
            { label: 'Karachi', cells: ['Plot No. ST-2, National Stadium Road, Karachi 74200', '+92 21 99230583, karachi@ibcc.edu.pk'] },
            { label: 'Peshawar', cells: ['69/C Sahibzada Abdul Qayyum Road, University Town, opposite the Woman and Children Hospital', '+92 91 9216088, peshawar@ibcc.edu.pk'] },
            { label: 'Bahawalpur', cells: ['D-5/5, Aziz Bhatti Road, Model Town-A', '+92 62 9255601, bahawalpur@ibcc.edu.pk'] },
            { label: 'Quetta', cells: ['Akhtar Plaza, Spiny Road, near the Regional Blood Centre', '+92 81 2873633, quetta@ibcc.edu.pk'] },
          ]}
        />
        <Prose>
          <p>
            These are on IBCC’s <Out href={SRC.contact}>contact page</Out>. The pages we read give no ordinary
            opening hours, only the hours of the evening express service below. Morning visits are by
            appointment, so your booking tells you when to come.
          </p>
        </Prose>
      </Section>

      {/* ===================== WHAT IT ATTESTS ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="What it does"
          title="Which documents does IBCC attest?"
          subtitle="School and college certificates. University degrees go to HEC."
        />
        <CompareTable
          caption="Which documents IBCC attests and which it does not"
          columns={['Document', 'IBCC attests it?']}
          rows={[
            { label: 'Matric (SSC) and intermediate (HSSC) certificates and marks sheets', cells: ['Yes, if issued by a recognised board'] },
            { label: 'Diplomas from a Board of Technical Education', cells: ['Yes'] },
            { label: 'Madrassah sanads (Sanwia Aama and Khasa)', cells: ['Yes, with verification in a sealed envelope'] },
            { label: 'School leaving certificates', cells: ['Classes 1 to 8 only'] },
            { label: 'Foreign school qualifications, such as O and A levels', cells: ['Yes, once IBCC has given them an equivalence'] },
            { label: 'Certificates from private institutions', cells: ['No'] },
            { label: 'Bachelor’s, Master’s and higher degrees', cells: ['No. The Higher Education Commission does'] },
          ]}
        />
        <Prose>
          <p>
            For a university degree, see our guide to{' '}
            <Link href="/canada-immigration-from-pakistan/hec-degree-attestation" className={a}>
              HEC degree attestation
            </Link>
            . IBCC also decides what a foreign school qualification is equal to in Pakistan. That is a
            separate service, explained on <Out href={SRC.equivalence}>IBCC’s equivalence pages</Out>.
          </p>
        </Prose>
      </Section>

      {/* ===================== FEES ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Official fees"
          title="How much is the IBCC attestation fee?"
          subtitle={`Pakistani rupees for each document, from IBCC’s questions pages, read on ${CHECKED}.`}
        />
        <NumberTable
          caption="IBCC attestation fee per document in Pakistani rupees, standard and express service"
          columns={['Document', 'Standard', 'Express']}
          rows={[
            { label: 'Original certificate or marks sheet', cells: ['1,200', '3,000'] },
            { label: 'Photocopy', cells: ['Not printed', '1,500'] },
          ]}
        />
        <Prose>
          <p>
            The standard fee is in IBCC’s <Out href={SRC.faqs}>attestation questions</Out>, and the express fee
            in its <Out href={SRC.express}>express service questions</Out>. IBCC prints no standard fee for
            a photocopy, so pay what your own challan shows.
          </p>
          <p>
            You pay through 1Bill in a mobile banking app, Easypaisa or JazzCash, or at United Bank with the
            challan. People with a disability CNIC from NADRA can apply for a fee exemption.
          </p>
          <p>
            An agent’s charge is separate. If you are quoted much more than this, ask which part goes to
            IBCC.
          </p>
        </Prose>
      </Section>

      {/* ===================== HOW ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Step by step"
          title="How do you apply for IBCC attestation?"
          subtitle="Board verification first, then the online form, then one of three ways to hand in the papers."
        />
        <Prose>
          <ol>
            <li>
              Ask the board that issued your certificate to verify it. IBCC says it attests only documents
              the board has verified, and that the verification should show in IBCC’s portal.
            </li>
            <li>
              Fill in the form on <Out href={SRC.portal}>IBCC’s attestation portal</Out> and choose an
              appointment, courier or express.
            </li>
            <li>Pay the fee and keep the challan or the online receipt.</li>
            <li>Remove any lamination or plastic cover from the documents.</li>
            <li>Bring or send the papers listed below.</li>
          </ol>
        </Prose>
        <CompareTable
          caption="The three ways to submit documents to IBCC for attestation"
          columns={['Way', 'How it works', 'Time']}
          rows={[
            { label: 'Appointment, in the morning', cells: ['Pick an office and a free date in the portal, then go on that day', 'Same day'] },
            { label: 'Courier', cells: ['Send the papers by Pakistan Post, Leopards, M&P or TCS', '15 working days on one IBCC page, 10 on another'] },
            { label: 'Express, in the evening', cells: ['Choose walk-in express and a date, then go in the evening', 'Within an hour'] },
          ]}
        />
        <div className="mx-auto mt-10 max-w-3xl">
          <Callout title="IBCC’s pages disagree about the express service">
            <p>
              Its <Out href={SRC.modes}>submission page</Out> says express runs in Islamabad and Lahore,
              from 5:00 to 9:00 pm. Its express questions say Islamabad only, Monday to Friday, from 6:00 to
              11:00 pm in summer and 5:00 to 9:00 pm in winter. Call the Lahore office on +92 42 99200172
              before you go there in the evening.
            </p>
          </Callout>
        </div>
      </Section>

      {/* ===================== DOCUMENTS ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="What to bring"
          title="Which documents are required for IBCC attestation?"
          subtitle="For a matric or intermediate certificate, a diploma or a marks sheet."
        />
        <Prose>
          <ul>
            <li>The printed application form from IBCC’s portal.</li>
            <li>The original certificate, diploma or marks sheet, and one copy for IBCC’s record.</li>
            <li>The photocopies you want attested, if any.</li>
            <li>The paid challan, or a printout of the online receipt.</li>
            <li>Photocopies of the student’s CNIC and the father’s CNIC.</li>
            <li>For an intermediate certificate, a copy of the matric certificate.</li>
          </ul>
          <p>
            IBCC’s <Out href={SRC.requirements}>requirements page</Out> has separate lists for school leaving
            certificates and madrassah sanads. Its <Out href={SRC.rules}>rules</Out> add three points worth
            knowing:
          </p>
          <ul>
            <li>A photocopy can be attested without the original, if the board has verified the document.</li>
            <li>Documents attested before 2010 need fresh verification from the board.</li>
            <li>A certificate found to be fake is kept and not returned.</li>
          </ul>
        </Prose>
      </Section>

      {/* ===================== NEXT ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="After IBCC"
          title="What comes after IBCC attestation for a visa or study abroad?"
          subtitle="Often the Ministry of Foreign Affairs. It depends on who asked for the document."
        />
        <Prose>
          <p>
            IBCC says whether you need its attestation at all depends on the country and the institution.
            When a document is going abroad, Pakistan’s Ministry of Foreign Affairs wants IBCC’s
            stamp on a matric or intermediate certificate before it adds its own. Fees and timings are on
            our page about the{' '}
            <Link href="/canada-immigration-from-pakistan/mofa-lahore" className={a}>
              MOFA office in Lahore
            </Link>
            .
          </p>
          <p>
            For Canada, the body that assesses your education sets its own steps. Our guide to{' '}
            <Link href="/express-entry/credential-assessment" className={a}>
              degree assessment
            </Link>{' '}
            explains them. Do not pay for an attestation your own checklist does not ask for.
          </p>
        </Prose>
      </Section>

      {/* ===================== FAQ ===================== */}
      <Section tone="paper">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about IBCC?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
        <div className="mx-auto mt-10 max-w-3xl text-sm text-ink-500">
          <p>
            We are a private firm. We are not IBCC, and we do not attest documents. If you need help with a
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
        eyebrow="Preparing a visa or study file?"
        title="Find out which documents your application really needs"
        subtitle="Tell us where you are applying and what you were told to get attested. The first consultation is free, and we will say if a step is not needed."
        page="ibcc-attestation"
        service={SERVICE.VISIT_VISA}
        waMessage="Hi, I’d like to know which documents I need attested for my application."
      />
    </>
  );
}
