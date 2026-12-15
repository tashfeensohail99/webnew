import Link from 'next/link';

/**
 * Drafted 15 December 2026 at the owner's request. Every fact is from an official
 * page read on 15 December 2026:
 * - PEBC: New Certification Pathway for IPGs; International Graduates; Document
 *   Evaluation (general information, and applying); Application for Part I and
 *   Part II; Examination Dates and Fees.
 * - NAPRA's Pharmacists' Gateway Canada: enrolment, bridging programs, PEBC
 *   Certificate of Qualification, language requirements.
 * - Ontario College of Pharmacists: international pharmacy graduate pathway,
 *   education, language proficiency, legal status in Canada.
 * - IRCC: ECA page; Category-based selection (page details 2026-11-18), full
 *   occupation table; round #441's Ministerial Instructions; the rounds data.
 * - WelcomeBC: BC PNP (last updated 17 June 2026). Alberta: Dedicated Health Care
 *   Pathway (searched in full; it does not name pharmacists).
 * - Pharmacy Council of Pakistan: FAQs. Punjab Pharmacy Council: good standing page.
 * pebc.ca blocks scripts, so it was read in a browser.
 *
 * Figures printed: NOC codes; the 2026 healthcare rounds (IRCC's official data);
 * PEBC's own validity rules, attempt limit and exam calendar, each dated. No fees,
 * processing times or test scores.
 *
 * Our own readings, marked in the text: that foreign-ministry attestation stamps
 * could cause a rejection; which steps can be done from Pakistan; asking OCP how
 * its page changes in January. Re-check the category list and rounds monthly.
 */
const a = 'font-semibold';

const PEBC_NEW = 'https://pebc.ca/pharmacists/new_pathway';
const PEBC_IPG = 'https://pebc.ca/pharmacists/certification-pathway/international-graduates/';
const PEBC_GENERAL = 'https://pebc.ca/pharmacists/document-evaluation/general-information/';
const PEBC_APPLY = 'https://pebc.ca/pharmacists/document-evaluation/applying-for-document-evaluation/';
const PEBC_EXAM = 'https://pebc.ca/pharmacists/qualifying-examination/application-for-part-i-and-ii/';
const PEBC_DATES = 'https://pebc.ca/general-informations/examination-dates-and-fees/';
const GATEWAY_ENROL = 'https://www.pharmacistsgatewaycanada.ca/before-you-start/enrol-as-a-candidate/';
const GATEWAY_BRIDGING = 'https://www.pharmacistsgatewaycanada.ca/before-you-start/bridging-programs/';
const GATEWAY_PEBC = 'https://www.pharmacistsgatewaycanada.ca/before-you-start/pebc-certificate-of-qualification/';
const OCP_IPG = 'https://ocpinfo.com/applicants/register-as-a-pharmacist/international-pharmacy-graduate/';
const OCP_EDU = 'https://ocpinfo.com/applicants/registration-requirements/education/';
const OCP_STATUS = 'https://ocpinfo.com/applicants/registration-requirements/canadian-citizenship-or-legal-status-in-canada/';
const IRCC_ECA = 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/education-assessment.html';
const CATEGORY = 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/rounds-invitations/category-based-selection.html';
const MI_441 = 'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/mandate/policies-operational-instructions-agreements/ministerial-instructions/express-entry-rounds/invitations.html?q=441';
const IRCC_VISA = 'https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/entry-requirements-country.html';
const BC_PNP = 'https://www.welcomebc.ca/immigrate-to-b-c/about-the-bc-provincial-nominee-program/the-bc-provincial-nominee-program';
const ALBERTA = 'https://www.alberta.ca/dedicated-health-care-pathway';
const PCP_FAQ = 'https://pcpisb.gov.pk/faqs';
const PUNJAB = 'https://punjabpharmacycouncil.com/index_files/Page1527.htm';

const th = 'px-3 py-3 font-semibold sm:px-4';
const td = 'px-3 py-3 align-top sm:px-4';

/** Step, who runs it, whether it can be done from Pakistan (our reading of each page). */
const STEPS: [string, string, string][] = [
  ['Enrol in Pharmacists’ Gateway Canada', 'NAPRA', 'Yes, online'],
  ['Document Evaluation', 'PEBC', 'Yes. Your university and council send papers direct'],
  ['Qualifying Examination, Part I (MCQ)', 'PEBC', 'Possibly, by remote proctoring. Confirm first'],
  ['Qualifying Examination, Part II (OSCE)', 'PEBC', 'No. In person, in a Canadian city'],
  ['Bridging, practical training, law exam', 'The province', 'Not in full. Ontario interns need legal status in Canada'],
];

/** 2027 sittings from PEBC's calendar: sitting, Part I dates, Part II date, application deadline. */
const SITTINGS: [string, string, string, string][] = [
  ['February', '10 to 25 February', '21 February', 'Closed on 19 November 2026'],
  ['May', '12 to 31 May', '30 May', '18 February 2027'],
  ['July', '12 to 23 July', 'None', '13 May 2027'],
  ['November', '1 to 12 November', '6 November', '5 August 2027'],
];

export default function PakistaniPharmacistsCanada() {
  return (
    <>
      <p>
        <strong>
          From January 2027, a pharmacist trained in Pakistan no longer has to pass the Pharmacist
          Evaluating Examination to be certified in Canada.
        </strong>{' '}
        After your documents are approved, you go straight to Part I of the Qualifying Examination. You
        still need a provincial licence to practise, and permanent residence is a separate application
        to IRCC.
      </p>

      <h2>What changes for foreign-trained pharmacists in January 2027?</h2>
      <p>
        The Pharmacy Examining Board of Canada (PEBC) certifies pharmacists nationally. Its{' '}
        <a href={PEBC_NEW} rel="noopener noreferrer" target="_blank" className={a}>
          notice on the new pathway
        </a>{' '}
        says the October 2026 Evaluating Examination was the last one.
      </p>
      <ul>
        <li>
          <strong>If you never passed it:</strong> you need a valid Document Evaluation, then Part I
          (multiple choice). You must pass Part I before you can apply for Part II, the practical exam.
        </li>
        <li>
          <strong>If you failed it, even four times:</strong> PEBC says you can continue under the new
          pathway.
        </li>
        <li>
          <strong>If you already passed it:</strong> nothing changes. You can take the two parts in
          either order.
        </li>
      </ul>
      <p>
        Two limits matter. You get up to four attempts at each part. PEBC also{' '}
        <a href={PEBC_IPG} rel="noopener noreferrer" target="_blank" className={a}>
          requires
        </a>{' '}
        both parts to be passed within three years of each other.
      </p>

      <h2>Which steps can you do from Pakistan?</h2>
      <p>
        More than many people expect, but not all of them. The last column is our reading of each body’s
        page on 15 December 2026.
      </p>
      <div role="region" aria-label="Steps to a Canadian pharmacist licence and whether each can be done from Pakistan" tabIndex={0} className="not-prose overflow-x-auto rounded-2xl border border-rule bg-paper">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Steps to a Canadian pharmacist licence and whether each can be done from Pakistan</caption>
          <thead className="border-b border-rule text-xs uppercase tracking-[0.12em] text-ink-500">
            <tr>
              <th scope="col" className={th}>Step</th>
              <th scope="col" className={th}>Run by</th>
              <th scope="col" className={th}>From Pakistan?</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-rule">
            {STEPS.map(([step, body, from]) => (
              <tr key={step}>
                <th scope="row" className={`${td} font-medium text-ink-900`}>{step}</th>
                <td className={td}>{body}</td>
                <td className={td}>{from}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        <a href={GATEWAY_ENROL} rel="noopener noreferrer" target="_blank" className={a}>
          Gateway enrolment
        </a>{' '}
        comes first everywhere except Quebec, because PEBC needs the ID number it gives you. For Part I,
        PEBC{' '}
        <a href={PEBC_EXAM} rel="noopener noreferrer" target="_blank" className={a}>
          lets you choose
        </a>{' '}
        a Prometric test centre or an exam at home by remote proctoring. Its page does not name Pakistan,
        so ask PEBC before you pay.
      </p>
      <p>
        Part II is{' '}
        <a href={GATEWAY_PEBC} rel="noopener noreferrer" target="_blank" className={a}>
          in person only
        </a>
        . Pakistani citizens need a{' '}
        <a href={IRCC_VISA} rel="noopener noreferrer" target="_blank" className={a}>
          visa
        </a>{' '}
        to travel for it; see our{' '}
        <Link href="/canada-visit-visa" className={a}>
          visitor visa guide
        </Link>
        .
      </p>

      <h2>Which documents must come from Pakistan?</h2>
      <p>
        PEBC’s{' '}
        <a href={PEBC_GENERAL} rel="noopener noreferrer" target="_blank" className={a}>
          minimum
        </a>{' '}
        is a professional undergraduate pharmacy degree that leads to a licence where you studied. Two
        papers must reach it directly from the issuing body, never through you:
      </p>
      <ul>
        <li>
          <strong>Your transcript,</strong> from your university. It must list every course and grade.
        </li>
        <li>
          <strong>A licensing statement,</strong> from each authority that has licensed you. It must say
          whether you are in good standing. A registration certificate is not accepted in its place.
        </li>
      </ul>
      <p>
        In Pakistan, ask your provincial council. The Pharmacy Council of Pakistan{' '}
        <a href={PCP_FAQ} rel="noopener noreferrer" target="_blank" className={a}>
          says
        </a>{' '}
        provincial councils, not the central one, issue pharmacist licences and Good Standing
        Certificates. Punjab’s council{' '}
        <a href={PUNJAB} rel="noopener noreferrer" target="_blank" className={a}>
          lists its documents
        </a>
        , and accepts scanned requests by email from applicants living abroad.
      </p>
      <p>
        Be careful with stamps. PEBC{' '}
        <a href={PEBC_APPLY} rel="noopener noreferrer" target="_blank" className={a}>
          rejects
        </a>{' '}
        transcripts and licensing statements that carry another organisation’s stamps or signatures. Our
        reading: do not have these two papers attested by HEC, the foreign ministry or anyone else
        first. Each must also be issued within one month of reaching PEBC.
      </p>
      <p>
        If you have never been licensed, PEBC asks for a sworn statutory declaration saying so.
      </p>

      <h2>When are the 2027 exams?</h2>
      <p>
        These are the sittings on{' '}
        <a href={PEBC_DATES} rel="noopener noreferrer" target="_blank" className={a}>
          PEBC’s calendar
        </a>{' '}
        as read on 15 December 2026. Part I runs on set days within each window.
      </p>
      <div role="region" aria-label="PEBC Pharmacist Qualifying Examination sittings in 2027, as read on 15 December 2026" tabIndex={0} className="not-prose overflow-x-auto rounded-2xl border border-rule bg-paper">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">PEBC Pharmacist Qualifying Examination sittings in 2027, as read on 15 December 2026</caption>
          <thead className="border-b border-rule text-xs uppercase tracking-[0.12em] text-ink-500">
            <tr>
              <th scope="col" className={th}>2027 sitting</th>
              <th scope="col" className={th}>Part I window</th>
              <th scope="col" className={th}>Part II</th>
              <th scope="col" className={th}>Apply by</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-rule">
            {SITTINGS.map(([s, p1, p2, by]) => (
              <tr key={s}>
                <th scope="row" className={`${td} font-medium text-ink-900`}>{s}</th>
                <td className={td}>{p1}</td>
                <td className={td}>{p2}</td>
                <td className={td}>{by}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Your Document Evaluation must be finished before you can apply, so do not plan around a deadline
        until your papers have arrived. The evaluation is valid for five years. It stops expiring once you
        pass Part I.
      </p>

      <h2>What does the province add after PEBC?</h2>
      <p>
        PEBC says its certificate does not guarantee a provincial licence, and tells candidates to check
        their province’s rules before paying for anything. A bridging program is{' '}
        <a href={GATEWAY_BRIDGING} rel="noopener noreferrer" target="_blank" className={a}>
          mandatory
        </a>{' '}
        in Alberta, British Columbia, Ontario and Quebec.
      </p>
      <p>
        Ontario shows why the first attempt matters. Its college{' '}
        <a href={OCP_EDU} rel="noopener noreferrer" target="_blank" className={a}>
          waives the bridging program
        </a>{' '}
        for graduates who pass both parts of the Qualifying Examination the first time. Everyone also
        needs an{' '}
        <a href={OCP_IPG} rel="noopener noreferrer" target="_blank" className={a}>
          ethics and law exam
        </a>
        , a practice assessment and proof of English or French.
      </p>
      <p>
        On 15 December 2026 Ontario’s page still described the old Evaluating Examination step. Ask the
        college how it will treat the new pathway. It also{' '}
        <a href={OCP_STATUS} rel="noopener noreferrer" target="_blank" className={a}>
          warns
        </a>{' '}
        that graduates of the University of Toronto bridging program cannot get a post-graduation work
        permit from it.
      </p>

      <h2>How does permanent residence work for a pharmacist?</h2>
      <p>
        For Express Entry, the order of steps is different from most jobs. If pharmacist (NOC 31120) is
        your main occupation and you need a licence for it, IRCC{' '}
        <a href={IRCC_ECA} rel="noopener noreferrer" target="_blank" className={a}>
          requires
        </a>{' '}
        your degree assessment to come from PEBC. A WES report will not do.
      </p>
      <p>
        PEBC offers that report only after it approves your Document Evaluation. So the same papers open
        both the licence and the immigration file. Work that needs no licence, such as some industry
        jobs, can use another designated body. Our{' '}
        <Link href="/express-entry/credential-assessment" className={a}>
          credential assessment guide
        </Link>{' '}
        covers those.
      </p>
      <p>
        Pharmacists are on IRCC’s{' '}
        <a href={CATEGORY} rel="noopener noreferrer" target="_blank" className={a}>
          healthcare list
        </a>
        , as are pharmacy technicians (32124) and pharmacy assistants (33103). IRCC held three healthcare
        rounds in 2026, the latest on 4 September. That round{' '}
        <a href={MI_441} rel="noopener noreferrer" target="_blank" className={a}>
          invited 3,500 people
        </a>
        , with a lowest score of 475.
      </p>
      <p>
        It asked for at least one year of full-time work, or the part-time equivalent, in a listed job
        within three years. It also came before IRCC changed its points on 3 November, and a past round
        promises nothing about the next. See{' '}
        <Link href="/express-entry/category-based-draws" className={a}>
          how category-based draws work
        </Link>
        .
      </p>
      <p>
        Among the provinces,{' '}
        <a href={BC_PNP} rel="noopener noreferrer" target="_blank" className={a}>
          British Columbia
        </a>{' '}
        lists pharmacists for its Health Authority stream, which needs a job offer from a health
        authority there. Alberta’s{' '}
        <a href={ALBERTA} rel="noopener noreferrer" target="_blank" className={a}>
          Dedicated Health Care Pathway
        </a>{' '}
        does not name them.
      </p>

      <h2>Is there a shortage of pharmacists in Canada?</h2>
      <p>
        Not everywhere. PEBC itself warns there is{' '}
        <a href={PEBC_APPLY} rel="noopener noreferrer" target="_blank" className={a}>
          no shortage in urban centres
        </a>{' '}
        and tells applicants to check Canada’s Job Bank for the region they want. Do that before you
        choose a province.
      </p>
      <p>
        If you are starting now, enrol in the Gateway, then ask your university and provincial council how
        they send papers abroad. Read our{' '}
        <Link href="/express-entry/credential-assessment" className={a}>
          credential assessment guide
        </Link>{' '}
        before you pay for any other degree report. Nurses and doctors follow different routes, covered in{' '}
        <Link href="/blog/pakistani-nurses-canada" className={a}>
          Pakistani nurses
        </Link>{' '}
        and{' '}
        <Link href="/blog/pakistani-doctors-canada" className={a}>
          Pakistani doctors
        </Link>
        .
      </p>
    </>
  );
}
