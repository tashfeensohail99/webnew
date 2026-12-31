import Link from 'next/link';
import { ITALY_FEE } from '@/lib/abroad-fees';

/**
 * Published 23 November 2026, approved by the owner on 23 November 2026. Every
 * figure is set in law or in the ministries' official operating instructions:
 * the DPCM of 2 October 2025 on 2026–2028 entry flows (GU Serie Generale n. 240
 * of 15 October 2025), arts 5–8, read in the Gazzetta Ufficiale issue PDF; and
 * the joint circular no. 7185 of 1 October 2026 (Interior, Labour, Agriculture,
 * Tourism), read as the PDF linked from the Ministry of Labour's page of the same
 * day. Who applies, the confirmation and contract deadlines, the six-month
 * validity and the fraud rules are from art. 22 of Legislative Decree 286/1998
 * on Normattiva (text in force from 4 June 2026). The Pakistan risk rule is art. 3
 * of Decree-Law 145/2024 on Normattiva (text in force from 11 December 2024).
 *
 * Embassy of Italy in Islamabad pages read on 23 November 2026: the work-visa
 * checklist (updated 4 June 2026), "Dove chiedere un visto" (updated 16 June
 * 2026, which still lists Multan and Faisalabad), and the notices of 25 July,
 * 4 September and 7 September 2026. No processing time is printed. The
 * Interior Ministry's own news page returned 403 and was not used.
 *
 * Updated 16 December 2026, after Search Console showed people searching for "open
 * date" rather than "click day" and the pre-filling section had gone out of date.
 * Re-read that day: the Ministry of Labour's notice and the Interior Ministry's
 * notice on the ALI portal. The notice says employers log in with SPID or CIE, that
 * the 9 to 13 December reopening was only for forms already started, and that new
 * forms can be filled in and sent from the day after each click day until 31
 * December 2027. The dates and places have not changed.
 *
 * Updated 31 December 2026 (batch 57), because people also search "paper open date",
 * "decreto flussi 2027" and "price", and other sites give 13 January as the first day.
 * Read that day: DPCM arts 5 to 8 on gazzettaufficiale.it (art. 8 sets 9:00 on 12
 * January, 9, 16 and 18 February); circular 7185 as a PDF on the Trento province's own
 * site; art. 2(2) of DL 145/2024 on Normattiva (text in force from 2 December 2025) for
 * the home-care route outside the quotas; the Karachi consulate's fee page; MOFA's fee
 * page; and the embassy's list of checklists (still 4 June 2026). 12 January is the
 * click day; 13 January is the first day for forms not pre-filled, from the Interior
 * Ministry's ALI notice as saved on 16 December. The portal said "service temporarily
 * unavailable" on 31 December, and lavoro.gov.it refused reading (403). The portal
 * listed the home-care form outside the quotas from 1 January 2026.
 * Ours: 9:00 in Italy is 13:00 in Pakistan (four hours apart in winter), and 10, 17 and
 * 19 February, worked out from "the day after each click day". The rupee fee is for
 * October to December 2026 and changes in January 2027: update ITALY_FEE and the
 * quarter named here. European work visas are guide only: never say we file them.
 *
 * Our own reading, not a source's words: "do not let it lapse" on the six-month
 * validity, and the closing reading that anyone selling a "quota" is selling what
 * only an employer in Italy can apply for. Re-check when the 2028 circular
 * appears, and whether the Foreign Ministry decree under art. 3 of DL 145/2024
 * has been published.
 */
const a = 'font-semibold';

const MINLAVORO = 'https://www.lavoro.gov.it/priorita/pagine/decreto-flussi-2027-pubblicata-la-circolare-con-le-indicazioni-operative';
const CIRCOLARE = 'https://www.lavoro.gov.it/documenti-e-norme/normativa/CC-7185-del-01102026';
const DPCM = 'https://www.gazzettaufficiale.it/eli/id/2025/10/15/25A05656/sg';
const DL145_HOME = 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2024-10-11;145~art2';
const FEES = 'https://conskarachi.esteri.it/en/servizi-consolari-e-visti/servizi-per-il-cittadino-straniero/visti/quanto-costa-un-visto-e-come-pagare/';
const MOFA_FEES = 'https://attestation.mofa.gov.pk/fees';
const ART22 = 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:1998-07-25;286~art22';
const DL145 = 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2024-10-11;145~art3';
const ALI = 'https://portaleservizi.dlci.interno.it/AliSportello/ali/home.htm';
const CHECKLIST = 'https://ambislamabad.esteri.it/wp-content/uploads/2026/06/MI06_VISTO-PER-LAVORO-SUBORDINATO_ITA_Islamabad.rev_.pdf';
const WHERE = 'https://ambislamabad.esteri.it/it/servizi-consolari-e-visti/servizi-per-il-cittadino-straniero/visti/dove-chiedere-un-visto/';
const BOOKING = 'https://ambislamabad.esteri.it/it/news/dall_ambasciata/2026/07/want-to-apply-for-an-italian-visa-heres-how-to-book-an-appointment/';
const CENTRES = 'https://ambislamabad.esteri.it/it/news/dall_ambasciata/2026/09/avviso-pubblico-8/';
const NOTICE = 'https://ambislamabad.esteri.it/it/news/dall_ambasciata/2026/09/avviso-pubblico-9/';

/** The quarter ITALY_FEE belongs to. */
const FEE_QUARTER = 'October to December 2026';

/** Click day, the first day for a form that was not pre-filled, the work, the places. */
const CLICK_DAYS: [string, string, string, string][] = [
  ['12 January 2027', '13 January', 'Seasonal work in agriculture (form C-Stag agricolo)', '89,000 seasonal places, shared with tourism; 47,000 go first to requests filed through named farmers’ organisations'],
  ['9 February 2027', '10 February', 'Seasonal work in tourism (form C-Stag turistico)', 'The same 89,000; 14,000 go first to requests filed through national employers’ organisations'],
  ['16 February 2027', '17 February', 'Non-seasonal work in the sectors the DPCM lists (form B2020)', 'Part of 76,200 non-seasonal places; 25,000 are reserved for listed countries, Pakistan among them'],
  ['18 February 2027', '19 February', 'Non-seasonal home care, “assistenza familiare” (form A-bis)', '14,000, counted within the 76,200'],
  ['No separate day in the circular', 'Not given', 'Self-employment', '650'],
];

const DOCUMENTS: string[] = [
  'the visa application form and a recent photo;',
  'proof that you live in the embassy’s consular district: a residence certificate and a copy of your CNIC;',
  'your passport, meeting the checklist’s validity rule, and a flight booking;',
  'the nulla osta and the contract document, both issued by the immigration desk in Italy;',
  'a copy of the employer’s ID, plus a Chamber of Commerce extract for a company, or the latest tax certificate or return and a family certificate for an individual;',
  'a police character certificate from the Pakistani authorities, with an apostille;',
  'health insurance, if the contract does not cover it and your flight stops in the Schengen area.',
];

export default function ItalyClickDays2027Pakistan() {
  return (
    <>
      <p>
        <strong>
          Italy’s work visa opens for 2027 on 12 January for farm work, 9 February for tourism, 16
          February for most other listed jobs and 18 February for home care.
        </strong>{' '}
        These are called “click days”. Only an employer in Italy can apply, not the worker. The visa fee is
        €{ITALY_FEE.longStay.eur}, which was PKR {ITALY_FEE.longStay.pkr} for {FEE_QUARTER}. The last date is
        31 December 2027, or earlier if the places run out. Pakistan is among the countries with reserved places. We read the
        decree again on 31 December 2026.
      </p>

      <h2>When does the Italy work visa open in 2027?</h2>
      <p>
        For workers from Pakistan, Italy’s 2027 work visa opens on four days: 12 January, 9 February, 16
        February and 18 February. The dates are set in law by the{' '}
        <a href={DPCM} rel="noopener noreferrer" target="_blank" className={a}>
          Decree of the President of the Council of Ministers (DPCM) of 2 October 2025
        </a>
        , which Italians call the Decreto Flussi. It covers 2026 to 2028 and was published in the Gazzetta
        Ufficiale on 15 October 2025. The{' '}
        <a href={CIRCOLARE} rel="noopener noreferrer" target="_blank" className={a}>
          joint circular no. 7185 of 1 October 2026
        </a>{' '}
        confirms the 2027 dates and gives the forms.
      </p>
      <div role="region" aria-label="Italy’s 2027 click days, the work each covers and its places, from the DPCM of 2 October 2025 and the joint circular of 1 October 2026" tabIndex={0} className="not-prose overflow-x-auto rounded-2xl border border-rule bg-paper">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Italy’s 2027 click days, the work each covers and its places, from the DPCM of 2 October 2025 and the joint circular of 1 October 2026</caption>
          <thead className="border-b border-rule text-xs uppercase tracking-[0.12em] text-ink-500">
            <tr>
              <th scope="col" className="px-3 py-3 font-semibold sm:px-4">Click day, from 9:00 Italian time</th>
              <th scope="col" className="px-3 py-3 font-semibold sm:px-4">New forms from</th>
              <th scope="col" className="px-3 py-3 font-semibold sm:px-4">Work it covers</th>
              <th scope="col" className="px-3 py-3 font-semibold sm:px-4">2027 places</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-rule">
            {CLICK_DAYS.map(([day, newForms, work, places]) => (
              <tr key={day}>
                <th scope="row" className="whitespace-nowrap px-3 py-3 font-medium text-ink-900 sm:px-4">{day}</th>
                <td className="whitespace-nowrap px-3 py-3 sm:px-4">{newForms}</td>
                <td className="px-3 py-3 sm:px-4">{work}</td>
                <td className="px-3 py-3 sm:px-4">{places}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Each window stays open until 31 December 2027, but only while places remain. That is the last date
        for every type of work in the table. Requests still
        without a place six months after that date lapse, and so does a nulla osta not followed by a
        visa. Of the 650 self-employment places, 500 are for named groups such as investors, company
        officers and founders of innovative start-ups.
      </p>

      <h2>Is the Italy paper open date 12 or 13 January 2027?</h2>
      <p>
        The Italy paper open date for 2027 is 12 January for farm work, the “agriculture visa”. It opens at
        9:00 in Italy, which is 1:00 pm in Pakistan. That is the click day set by the decree. You may also see
        13 January. Both dates are real, but they are for different forms:
      </p>
      <ul>
        <li>
          <strong>12 January:</strong> the employer sends a farm-work form that was filled in earlier and
          saved as “da inviare”, which means ready to send;
        </li>
        <li>
          <strong>13 January:</strong> an employer with no saved form can fill in a new one and send it, if
          places are left.
        </li>
      </ul>
      <p>
        The other jobs work the same way, so new forms start on 10, 17 and 19 February. This rule is in the
        Interior Ministry’s notice on its{' '}
        <a href={ALI} rel="noopener noreferrer" target="_blank" className={a}>
          ALI portal
        </a>
        , which we read on 16 December 2026.
      </p>

      <h2>Can you apply online for an Italy work visa from Pakistan?</h2>
      <p>
        No, a worker in Pakistan cannot apply online for an Italy work visa. The online request is the
        employer’s, for farm and seasonal work too. Italy’s portal asks the employer to log in with SPID or
        CIE, Italy’s own digital identity. Anyone in Pakistan who offers to “fill in the form” for you is not
        filling in this one.
      </p>
      <p>
        Under{' '}
        <a href={ART22} rel="noopener noreferrer" target="_blank" className={a}>
          article 22 of Italy’s immigration law
        </a>{' '}
        (Legislative Decree 286/1998), an employer in Italy hiring someone who lives abroad sends the
        request online. It goes to the immigration desk, the Sportello unico per l’immigrazione, in
        the employer’s province.
      </p>
      <p>
        The request names the worker. It must include papers on the worker’s housing and a proposed
        contract, with the employer’s promise to pay the return journey. Before filing, the employer must
        check with the local job centre that no worker already in Italy is available.
      </p>
      <p>
        Employers can file directly or through an employers’ organisation, an authorised professional
        such as a labour consultant, or a registered Italian staffing agency. The law gives no filing role
        to the worker, or to anyone acting for the worker. A nulla osta therefore belongs to one employer’s
        request for one named person.
      </p>

      <h2>How many places does the Decreto Flussi 2027 have, and is Pakistan on the list?</h2>
      <p>
        The Decreto Flussi 2027 allows 165,850 work entries to Italy, and Pakistan is on its list. That is
        76,200 for non-seasonal jobs, 89,000 for seasonal jobs and 650 for self-employment. The 76,200 include
        14,000 places for home care. These are ceilings, not promises of a job.
      </p>
      <p>
        Within the non-seasonal places, article 6(2)(a) reserves 25,000, shared among citizens of a named
        list of countries that cooperate with Italy on migration. Pakistan is on that list, with Bangladesh, India,
        Sri Lanka and others. Another 26,000 are for countries whose agreements come into force during 2026
        to 2028.
      </p>
      <p>
        Under article 7, seasonal places are open only to citizens of the countries on those two lists.
        Because Pakistan is on the first, Pakistani workers can be hired for seasonal jobs as well. The
        joint circular adds Kenya to the countries of origin from 2027.
      </p>

      <h2>Is anything open now, and what if the employer missed it?</h2>
      <p>
        For Pakistani workers, nothing in the Italian quotas opens before 12 January 2027. Employers could
        prepare their forms on the ALI portal from 23 October to 7 December 2026. From 9 to 13 December they
        could only finish forms already started. Both periods are over.
      </p>
      <p>
        A finished form does not send itself. The employer still has to send it on the click day, from 9:00
        Italian time. An employer who missed all this can start a new form the day after, but places may
        already be taken by then. The{' '}
        <a href={MINLAVORO} rel="noopener noreferrer" target="_blank" className={a}>
          Ministry of Labour’s notice of 1 October 2026
        </a>{' '}
        sets out the same click days.
      </p>
      <p>
        One home-care route sits outside the quotas, and we found no click day for it. It is for looking
        after a very old person, a person with a disability or a child up to six.{' '}
        <a href={DL145_HOME} rel="noopener noreferrer" target="_blank" className={a}>
          Article 2 of Decree-Law 145/2024
        </a>{' '}
        allows up to 10,000 requests a year from 2026 to 2028. The employer in Italy must file through a
        registered staffing agency or a domestic employers’ association.
      </p>
      <p>
        If someone in Pakistan says your Italian application is already in, ask for the employer’s name and
        proof that the form was saved as “da inviare”. No nulla osta from the 2027 places can exist before the
        click day for that work.
      </p>

      <h2>What is the Italy work visa price in Pakistan?</h2>
      <p>
        Italy’s official work visa fee is €{ITALY_FEE.longStay.eur}, which was PKR {ITALY_FEE.longStay.pkr} in
        Pakistan for {FEE_QUARTER}. The{' '}
        <a href={FEES} rel="noopener noreferrer" target="_blank" className={a}>
          Italian consulate in Karachi
        </a>{' '}
        says fees change every three months, so expect a new rupee amount from January 2027.
      </p>
      <p>
        You pay it at the visa centre when you hand in your application, and that comes only after the nulla
        osta. Apostilles, translations and your flight are extra. An apostille costs PKR 3,000 for a personal
        document, says the{' '}
        <a href={MOFA_FEES} rel="noopener noreferrer" target="_blank" className={a}>
          Ministry of Foreign Affairs
        </a>
        . Anyone in Pakistan asking for a large sum for an “Italy paper” is not charging an official fee.
      </p>

      <h2>Italy ka paper kab khulega 2027?</h2>
      <p>
        Italy ka paper 2027 mein char tareekhon ko khulega. Kheti ke kaam ke liye 12 January, hotel aur
        tourism ke liye 9 February, list ke zyada tar baqi kaamon ke liye 16 February, aur ghar mein dekh
        bhaal ke kaam (home care) ke liye 18 February. Darkhwast sirf Italy ka employer de sakta hai,
        worker khud nahi. Visa ki sarkari fee €{ITALY_FEE.longStay.eur} hai, jo December 2026 tak Rs.{' '}
        {ITALY_FEE.longStay.pkr} thi.
      </p>

      <h2>What do you do at the Italian Embassy in Islamabad?</h2>
      <p>
        Once the nulla osta is issued, you apply in Pakistan for Italy’s long-stay (type D) work visa. A nulla
        osta is valid for no more than six months from issue, so do not let it lapse. This article is a guide
        only: you apply at the embassy’s visa centre, named below. The other visa types are in our{' '}
        <Link href="/europe/italy-visa-pakistan" className={a}>
          Italy visa guide
        </Link>
        . This is a national visa, separate
        from the short-stay Schengen visa covered in{' '}
        <Link href="/blog/schengen-visa-refusals-pakistan-2025" className={a}>
          Schengen visa refusals in Pakistan
        </Link>
        .
      </p>
      <p>
        The embassy’s{' '}
        <a href={CHECKLIST} rel="noopener noreferrer" target="_blank" className={a}>
          work-visa checklist
        </a>
        , updated 4 June 2026, asks for:
      </p>
      <ul>
        {DOCUMENTS.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>
      <p>
        Pakistani documents need an{' '}
        <Link href="/canada-immigration-from-pakistan/mofa-lahore" className={a}>
          apostille from MOFA
        </Link>
        , and papers must be in English or translated into Italian. The embassy accepts them for six months
        from the date of issue. Our guide to the{' '}
        <Link href="/canada-immigration-from-pakistan/police-certificate" className={a}>
          police character certificate
        </Link>{' '}
        has the police fee and time in each province that publishes them. The embassy takes applications only from people who live permanently in its district. Its{' '}
        <a href={WHERE} rel="noopener noreferrer" target="_blank" className={a}>
          where-to-apply page
        </a>{' '}
        sends residents of the Consulate General in Karachi’s district, with centres in Karachi and Quetta,
        to the consulate.
      </p>
      <p>
        You book through the embassy’s outsourced visa centres. Its{' '}
        <a href={BOOKING} rel="noopener noreferrer" target="_blank" className={a}>
          notice of 25 July 2026
        </a>{' '}
        says a waiting list is in place for work visas because of high demand. Since 6 September 2026,
        booking and the waiting list are only at the Islamabad and Lahore centres, says its{' '}
        <a href={CENTRES} rel="noopener noreferrer" target="_blank" className={a}>
          notice of 4 September
        </a>
        .
      </p>
      <p>
        After the visa checks, the employer has 15 days to confirm the request to the immigration desk.
        Without that confirmation, the request counts as refused and the nulla osta is revoked; with it,
        the consulate issues the visa. Within 15 days of your arrival, you and the employer sign the
        contract of residence, which the employer sends on for your residence permit.
      </p>

      <h2>What warnings have Italian authorities given?</h2>
      <p>
        The embassy says it knows of intermediaries and agencies that illegally offer visa appointments for
        money. Its words are plain: “Visa appointments should never be purchased.” It asks you to report any
        such offer to the embassy straight away.
      </p>
      <p>
        Pakistan has been singled out for checks before.{' '}
        <a href={DL145} rel="noopener noreferrer" target="_blank" className={a}>
          Article 3 of Decree-Law 145 of 11 October 2024
        </a>{' '}
        covers countries with a high risk of applications using forged documents. Until 31 December 2025,
        pending a Foreign Ministry decree naming them, it applied to Bangladesh, Pakistan and Sri Lanka.
      </p>
      <p>
        For those workers, a nulla osta could be issued only after the National Labour Inspectorate had
        checked the requirements. Those already issued, without a visa yet, were suspended until the
        immigration desk confirmed the checks. The embassy’s{' '}
        <a href={NOTICE} rel="noopener noreferrer" target="_blank" className={a}>
          notice of 7 September 2026
        </a>{' '}
        says applicants archived over a suspension can book again once the desk reactivates their nulla
        osta.
      </p>
      <p>
        Article 22 adds that a nulla osta is refused, or revoked, if documents were obtained by fraud or
        forged. Anyone selling you a “quota” or a click-day slot is selling something only an employer in
        Italy can apply for. Other European offers that are no longer real are listed in our{' '}
        <Link href="/europe" className={a}>
          Europe and Schengen guide
        </Link>
        .
      </p>
      <p>
        Austria runs a points-based work permit; see{' '}
        <Link href="/blog/austria-red-white-red-card" className={a}>
          Austria’s Red-White-Red Card from Pakistan
        </Link>
        . For visits, refusals and the rest of Europe, read{' '}
        <Link href="/europe" className={a}>
          Europe and Schengen from Pakistan
        </Link>
        .
      </p>
    </>
  );
}
