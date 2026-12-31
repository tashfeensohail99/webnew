import type { Metadata } from 'next';
import Link from 'next/link';
import { OnThisPage } from '@/components/OnThisPage';
import { CompareTable } from '@/components/CompareTable';
import { Out, textLink as a } from '@/components/Out';
import { ReviewedBy } from '@/components/ReviewedBy';
import { PageHero, Section, SectionHeading, Callout, FAQ, CTASection, Prose, ShortAnswer } from '@/components/ui';
import { SERVICE } from '@/lib/site';

/**
 * HEC degree attestation: the online system, the fee and the steps.
 *
 * Written 31 December 2026 from the Higher Education Commission's "Attestation of
 * Degrees/Diplomas/Certificates" page as read that day: the fully online, paperless
 * system on eservices.hec.gov.pk, its four stages, the seven steps of the
 * application, Rs. 3,000 per document, the general guidelines and the support lines.
 *
 * Limits: the page gives no processing time, so none is stated; it depends on the
 * university's reply. HEC's FAQs, public notices and regional office pages were not
 * read. Nothing here says what an older, paper attestation is worth today.
 *
 * Search words (Ahrefs, Pakistan, monthly): hec degree attestation 4,800, hec online
 * degree attestation system 800, hec degree attestation fee 500, hec attestation 450.
 * This one is harder to rank than the others (difficulty 31). Re-check the fee monthly.
 */
export const metadata: Metadata = {
  title: { absolute: 'HEC Degree Attestation: Fee, Online Steps, Documents (2026)' },
  description:
    'HEC degree attestation is now fully online: Rs. 3,000 for each document, no visit and no original papers. The seven steps, what HEC checks, and what it will not attest.',
  alternates: { canonical: '/canada-immigration-from-pakistan/hec-degree-attestation' },
};

const CHECKED = '31 December 2026';

const SRC = {
  hec: 'https://www.hec.gov.pk/english/services/students/DAS/Pages/Degree-Attestation.aspx',
  portal: 'https://eservices.hec.gov.pk',
  help: 'https://onlinehelp.hec.gov.pk',
} as const;

const FAQS = [
  {
    q: 'What is the HEC degree attestation fee?',
    a: 'Rs. 3,000 for each document, HEC says. A degree, a transcript, a provisional certificate and an HEC equivalence letter each count as one document. The portal works out the total from what you select.',
  },
  {
    q: 'Do I have to visit HEC to get my degree attested?',
    a: 'No. HEC says its new system is fully online and paperless, so you do not visit an HEC office or hand in original documents. You apply on eservices.hec.gov.pk at any hour.',
  },
  {
    q: 'What do I get at the end?',
    a: 'An e-Attestation Certificate. HEC tells you by SMS and email when it is issued, and you download it from your account on the HEC portal.',
  },
  {
    q: 'Does HEC still attest photocopies?',
    a: 'No. HEC says attestation of photocopies is no longer offered.',
  },
  {
    q: 'Can I get a transcript attested before my degree is issued?',
    a: 'Yes. HEC says a transcript can be attested even if the final degree has not been issued. If the transcript is incomplete, the university must state your status clearly, and you choose the matching option in the form.',
  },
  {
    q: 'Will HEC refund the fee if I choose the wrong document?',
    a: 'No. HEC says that after a wrong selection the fee is not refunded, adjusted or transferred. Check every detail before you pay.',
  },
  {
    q: 'Does HEC attest a foreign degree?',
    a: 'No. HEC says it does not attest degrees from foreign universities. It issues an equivalence letter for a foreign qualification, and attests only that letter.',
  },
  {
    q: 'How do I contact HEC about my attestation?',
    a: 'HEC gives the number 111-119-432 and the mobile number 0334 111 9432, and an online help desk at onlinehelp.hec.gov.pk.',
  },
];

export default function HecDegreeAttestationPage() {
  return (
    <>
      <PageHero
        eyebrow="From Pakistan · Document attestation"
        title={
          <>
            HEC degree attestation: <span className="text-gold-300">the fee, the online steps and what HEC checks</span>
          </>
        }
        subtitle={`What the Higher Education Commission’s own page says about its online attestation system, read on ${CHECKED}.`}
      >
        <a href={SRC.portal} rel="noopener noreferrer" target="_blank" className="btn btn-gold">
          Open HEC’s portal <span aria-hidden="true">↗</span>
        </a>
        <Link href="/canada-immigration-from-pakistan/ibcc-attestation" className="btn btn-ghost">
          IBCC for matric and FSc
        </Link>
      </PageHero>
      <ShortAnswer question="How do I get my degree attested by HEC, and what does it cost?">
        Apply online at eservices.hec.gov.pk. HEC’s system is now fully online and paperless, so there is no
        visit and no original paper to hand in. The fee is Rs. 3,000 for each document. HEC checks your
        details, your university confirms the degree, and you download an e-Attestation Certificate.
      </ShortAnswer>
      <OnThisPage path="/canada-immigration-from-pakistan/hec-degree-attestation" />

      <Section tone="paper">
        <SectionHeading
          eyebrow="The system"
          title="How does HEC degree attestation work now?"
          subtitle="Four stages, all online."
        />
        <CompareTable
          caption="The four stages of HEC’s online degree attestation system"
          columns={['Stage', 'Who does it', 'What happens']}
          rows={[
            { label: '1. Application', cells: ['You', 'Fill in the online form, upload scans and pay'] },
            { label: '2. Scrutiny', cells: ['HEC', 'Checks your details with NADRA and your documents against its rules'] },
            { label: '3. Verification', cells: ['Your university', 'Confirms the degree against its own records'] },
            { label: '4. Certificate', cells: ['HEC', 'Issues an e-Attestation Certificate to download'] },
          ]}
        />
        <Prose>
          <p>
            HEC’s <Out href={SRC.hec}>attestation page</Out> says this system replaces the earlier process.
            You can apply at any hour on <Out href={SRC.portal}>eservices.hec.gov.pk</Out>.
          </p>
          <p>
            HEC gives no processing time on that page. The third stage depends on how fast your university
            answers, so apply well before any deadline.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading
          eyebrow="Official fee"
          title="How much is the HEC degree attestation fee?"
          subtitle={`Rs. 3,000 for each document, from HEC’s page, read on ${CHECKED}.`}
        />
        <CompareTable
          caption="What counts as one document for HEC’s attestation fee of Rs. 3,000"
          columns={['Document', 'Fee']}
          rows={[
            { label: 'Degree', cells: ['Rs. 3,000'] },
            { label: 'Transcript, result card or detailed marks certificate', cells: ['Rs. 3,000'] },
            { label: 'Provisional certificate from the university’s examination office', cells: ['Rs. 3,000'] },
            { label: 'HEC equivalence letter', cells: ['Rs. 3,000'] },
          ]}
        />
        <Prose>
          <p>
            So a degree and its transcript together cost Rs. 6,000. The portal adds the fee up from the
            documents you tick.
          </p>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <Callout title="No refund for a wrong choice">
            <p>
              HEC says that if you select the wrong document or programme, the fee is not refunded, adjusted
              or moved to another application. Select only what you need and already hold.
            </p>
          </Callout>
        </div>
      </Section>

      <Section tone="paper">
        <SectionHeading
          eyebrow="Step by step"
          title="How do you apply for HEC attestation online?"
          subtitle="Seven steps in your HEC account."
        />
        <Prose>
          <ol>
            <li>
              <strong>Sign in or sign up</strong> on <Out href={SRC.portal}>eservices.hec.gov.pk</Out>, then
              choose Degree Attestation from the menu.
            </li>
            <li>
              <strong>Personal details.</strong> Your name, father’s name, date of birth and other details
              must match your CNIC and every educational document. HEC says it will not start otherwise.
            </li>
            <li>
              <strong>Degree details.</strong> Level, duration, title, campus or college, session and
              registration or roll number. Tick only the programme you want attested.
            </li>
            <li>
              <strong>Attestation details.</strong> Choose the documents: degree, transcript, provisional
              certificate or HEC equivalence letter.
            </li>
            <li>
              <strong>Upload.</strong> Clear scans of both sides of your CNIC and of each document.
            </li>
            <li>
              <strong>Verify.</strong> Read everything again and tick the undertaking.
            </li>
            <li>
              <strong>Pay through 1Bill.</strong> The portal gives a consumer number. Pay it in your banking
              app, then press Verify Payment. The application goes to HEC once the payment is confirmed.
            </li>
          </ol>
          <p>
            If HEC finds something missing, it returns the application with remarks under “Task Assigned to
            Me” in your account. Fix it and send it again.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading
          eyebrow="The rules"
          title="What will HEC not attest?"
          subtitle="Photocopies, altered documents and foreign degrees."
        />
        <CompareTable
          caption="HEC’s rules on documents it will and will not attest"
          columns={['Case', 'HEC’s rule']}
          rows={[
            { label: 'Photocopies', cells: ['No longer attested'] },
            { label: 'Overwriting, erasures or alterations', cells: ['Not attested. Get a corrected document from the university'] },
            { label: 'Foreign university degrees', cells: ['Not attested. HEC issues an equivalence letter and attests that'] },
            { label: 'Transcript without the final degree', cells: ['Can be attested'] },
            { label: 'Medical or nursing degrees', cells: ['Upload your registration with the professional council as well'] },
            { label: 'MS or MPhil programmes launched after 7 November 2013', cells: ['Need a No Objection Certificate issued by HEC'] },
            { label: 'PhD degrees', cells: ['Your name must be in the PhD Country Directory'] },
          ]}
        />
      </Section>

      <Section tone="paper">
        <SectionHeading
          eyebrow="Before and after HEC"
          title="Where does HEC fit with IBCC and MOFA?"
          subtitle="Each office attests its own level of education."
        />
        <Prose>
          <p>
            HEC attests university degrees. Matric and intermediate certificates go to IBCC instead, which
            our guide to{' '}
            <Link href="/canada-immigration-from-pakistan/ibcc-attestation" className={a}>
              IBCC offices and attestation
            </Link>{' '}
            covers.
          </p>
          <p>
            When a degree is going abroad, the Ministry of Foreign Affairs wants HEC’s attestation before it
            adds its own. Fees and timings are on our page about the{' '}
            <Link href="/canada-immigration-from-pakistan/mofa-lahore" className={a}>
              MOFA office in Lahore
            </Link>
            .
          </p>
          <p>
            For Canada, the assessment body sets its own steps, which our guide to{' '}
            <Link href="/express-entry/credential-assessment" className={a}>
              degree assessment
            </Link>{' '}
            explains. Do not pay for an attestation your own checklist does not ask for.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about HEC attestation?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
        <div className="mx-auto mt-10 max-w-3xl text-sm text-ink-500">
          <p>
            We are a private firm. We are not HEC, and we do not attest documents. HEC’s help desk is at{' '}
            <Out href={SRC.help}>onlinehelp.hec.gov.pk</Out>. If you need help with a visa file, see{' '}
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
        page="hec-degree-attestation"
        service={SERVICE.VISIT_VISA}
        waMessage="Hi, I’d like to know which documents I need attested for my application."
      />
    </>
  );
}
