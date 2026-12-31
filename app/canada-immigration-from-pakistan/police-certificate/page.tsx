import type { Metadata } from 'next';
import Link from 'next/link';
import { CompareTable } from '@/components/CompareTable';
import { MidPagePrompt } from '@/components/MidPagePrompt';
import { NumberTable } from '@/components/NumberTable';
import { OnThisPage } from '@/components/OnThisPage';
import { Out, textLink as a } from '@/components/Out';
import { ReviewedBy } from '@/components/ReviewedBy';
import { PageHero, Section, SectionHeading, Callout, FAQ, CTASection, Prose, ShortAnswer } from '@/components/ui';
import { gbpInPkr } from '@/lib/abroad-fees';
import { pkr } from '@/lib/official-fees';

/**
 * The police character certificate: for anyone in Pakistan, then for Canada.
 *
 * Until batch 57 this page was only about Canada. On 31 December 2026 it was rebuilt
 * for everyone who needs the certificate, because 5,200 people a month in Pakistan
 * search "police character certificate" (Ahrefs). The Canada section is kept whole and
 * the old section ids still work.
 *
 * Read on 31 December 2026:
 * - Punjab Police Khidmat Markaz: services page (PKR 350, 3 working days, courier), home
 *   page (43 centres, 36 districts), tracking and verification forms. Lahore Police's own
 *   page gives the same fee;
 * - Islamabad Police: character certificate page (PKR 1,000, 3 working days, online form,
 *   tracking, 11 centres). The federal Asaan Khidmat catalogue on nitb.gov.pk agrees;
 * - Balochistan Police Mobile Khidmat Markaz: services page and home page;
 * - Khyber Pakhtunkhwa Police: instructions page. It prints no fee and no time;
 * - National Police Bureau: CPCC page and its April 2026 document list;
 * - High Court of Sindh, C.P. No. D-421 of 2026, heard 21 May 2026;
 * - MOFA fee and document lists; Italy's embassy checklist (ME06, 4 June 2026);
 * - the Pakistani missions in London, Toronto and Milan;
 * - IRCC: canada.ca refuses scripted reading, so the Pakistan page was read through
 *   WebFetch (again on 1 January 2027) and an Internet Archive copy of 21 August 2026; the
 *   "when" page is a copy of 29 September 2026 and the "how" page one of 14 December 2026.
 *
 * Sindh: prvs.sindhpolice.gov.pk and sindhpolice.gov.pk gave a server error (521) all
 * that evening. The words about its online request and tracking come from an Internet
 * Archive copy of 15 January 2026. No Sindh fee, time or document list was found.
 *
 * Punjab fee: every police page we opened says PKR 350, last read 1 January 2027, but the
 * same page carries very old licence fees, and news reports of 2023, 2024 and 2025 say 500.
 * So the page gives 350 as "listed" and tells people to bring more. Settle it by phone.
 *
 * Not used, because only news reports carry them: PKR 2,000 or 3,000 fees and a Police
 * Sahulat Markaz app in Khyber Pakhtunkhwa, and a launch date for a national online
 * system. If a police site confirms one, add it.
 *
 * Ours: the rupee guides for London and Toronto, and "ask at the counter before you pay".
 * Re-check monthly: the Punjab fee, the Sindh site and the National Police Bureau page.
 */
export const metadata: Metadata = {
  // Absolute: the brand suffix would push the words people search past what Google shows.
  title: { absolute: 'Police Character Certificate: Apply Online, Fee and Tracking' },
  description:
    'Police character certificate in Pakistan: Punjab Police lists PKR 350, Islamabad PKR 1,000, both 3 working days. Documents, online forms and tracking.',
  alternates: { canonical: '/canada-immigration-from-pakistan/police-certificate' },
};

const PAGE = 'pakistan-police-certificate';
const CHECKED = '31 December 2026';

const SRC = {
  punjab: 'https://pkm.punjab.gov.pk/public/app/our_services?id=a',
  punjabCentres: 'https://pkm.punjab.gov.pk/public/app/khidmat_markaz',
  punjabTrack: 'https://pkm.punjab.gov.pk/public/app/track',
  punjabVerify: 'https://pkm.punjab.gov.pk/public/app/verification',
  punjabGlobal: 'https://punjabpolice.gov.pk/PKM_Global',
  punjabApps: 'https://punjabpolice.gov.pk/Punjab-Police-Mobile-Apps',
  islamabad: 'https://islamabadpolice.gov.pk/services/character-certificate',
  sindh: 'https://prvs.sindhpolice.gov.pk/',
  sindhCopy: 'https://web.archive.org/web/20260115083510/https://prvs.sindhpolice.gov.pk/',
  kp: 'https://www.kppolice.gov.pk/detail.php?pid=52',
  balochistan: 'https://pkm.balochistanpolice.gov.pk/public/app/our_services?id=a',
  balochistanTrack: 'https://pkm.balochistanpolice.gov.pk/public/app/track',
  npb: 'https://npb.gov.pk/cpcc/',
  npbDocs: 'https://npb.gov.pk/wp-content/uploads/2026/04/Documents-Required-for-NPB-Police-Clearance-Certificate.pdf',
  court: 'https://caselaw.shc.gov.pk/caselaw/view-file/MzE4NDMzY2Ztcy1kYzgz',
  london: 'https://phclondon.org/consular-services/policecertificate/',
  toronto: 'https://www.pakconsulate.ca/police-character-certificate',
  milan: 'https://mofa.gov.pk/milan-police-character-certificate',
  mofaFees: 'https://attestation.mofa.gov.pk/fees',
  mofaDocs: 'https://attestation.mofa.gov.pk/list-of-public-documents',
  italy: 'https://ambislamabad.esteri.it/wp-content/uploads/2026/06/ME06_National-Visa-Type-D-for-Employment-Subordinate-Work.pdf',
  ircc: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/application/medical-police/police-certificates/how/pakistan.html',
  irccWhen: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/application/medical-police/police-certificates/when.html',
  irccHow: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/application/medical-police/police-certificates/how.html',
} as const;

const FAQS = [
  {
    q: 'Police character certificate kaise banta hai?',
    a: 'Punjab mein kisi bhi Police Khidmat Markaz par jayen. Asal CNIC, passport, dono ki copy aur affidavit (halaf nama) saath le jayen. Police ki website par fee Rs. 350 likhi hai, lekin kuch khabron mein Rs. 500 batayi gayi hai. Certificate 3 working days mein banta hai. Islamabad mein fee Rs. 1,000 hai. Sindh mein online darkhwast di jati hai.',
  },
  {
    q: 'How long is a police character certificate valid?',
    a: 'The office that receives it decides. Islamabad Police says it is generally valid for 6 months to 1 year. Italy’s embassy accepts Pakistani documents for six months from the date of issue. Canada wants the certificate from the country you live in now to be no more than 6 months old when you apply.',
  },
  {
    q: 'What is the difference between a character certificate and a police verification?',
    a: 'Punjab Police says the character certificate is for travel, jobs abroad and immigration. A general police verification is for jobs inside Pakistan and for household staff. Its listed fee is PKR 150 in Punjab.',
  },
  {
    q: 'Do I need a Pakistani police certificate for a Canadian visit visa?',
    a: 'Usually not. IRCC requires police certificates for permanent residence. For temporary residence it generally asks only if you have a criminal record, or if a programme’s checklist says so. International Experience Canada is one that usually does. Check the checklist for your exact application.',
  },
  {
    q: 'I live in the Gulf. Which police certificates do I need for Canada?',
    a: 'Usually two at least: one from Pakistan, and one from the Gulf country you live in now. IRCC asks for a certificate from every country where you have spent 6 months or more in a row since age 18.',
  },
  {
    q: 'What if I can’t get a police certificate for Canada?',
    a: 'IRCC asks for proof that you requested one from the correct authorities, with a letter explaining what you did to get it. It may not accept this, so start early rather than rely on it.',
  },
];

export default function PakistanPoliceCertificatePage() {
  return (
    <>
      <PageHero
        eyebrow="From Pakistan · Police certificate"
        title={
          <>
            Police character certificate in Pakistan: <span className="text-gold-300">where to apply, the fee and tracking</span>
          </>
        }
        subtitle={`For any visa, job or immigration file. Taken from the police services’ own pages, read on ${CHECKED}. It is also called a police clearance certificate.`}
      >
        <a href="#where-to-apply-province-by-province" className="btn btn-gold">
          Find your province <span aria-hidden="true">↓</span>
        </a>
        <a href="#permanent-residence-yes-visits-usually-not" className="btn btn-ghost">
          I need it for Canada
        </a>
      </PageHero>
      <ShortAnswer question="How do I get a police character certificate in Pakistan?">
        In Punjab and Islamabad, apply at a Police Khidmat Markaz. The listed fee is PKR 350 in Punjab and PKR 1,000 in Islamabad, and it takes 3 working days. Bring your
        CNIC, passport and usually an affidavit. Sindh takes requests online, and Khyber Pakhtunkhwa uses the district police. Pakistanis abroad use an embassy or a blood
        relative.
      </ShortAnswer>
      <OnThisPage path="/canada-immigration-from-pakistan/police-certificate" />

      {/* ===================== WHERE ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Province by province"
          title="Where do I apply for a police character certificate in Pakistan?"
          id="where-to-apply-province-by-province"
          subtitle="In Pakistan you apply to the police of the province where you have lived, not to one national office. The names link to each official page."
        />
        <CompareTable
          caption="Where to apply for a police character certificate in each province of Pakistan and in Islamabad"
          columns={['You lived in', 'Where to apply', 'Online form or tracking']}
          rows={[
            {
              label: <Out href={SRC.punjab}>Punjab</Out>,
              cells: ['Any Police Khidmat Markaz (PKM). Punjab has 43 in 36 districts, and any of them can take a request for any Punjab district', <Out key="t" href={SRC.punjabTrack}>Online tracking</Out>],
            },
            {
              label: <Out href={SRC.islamabad}>Islamabad</Out>,
              cells: ['An Islamabad Police Khidmat Markaz. Eleven places take requests, and those in F-6 and the Diplomatic Enclave are open 24 hours', 'Online form and tracking, on the same page'],
            },
            {
              label: <Out href={SRC.sindh}>Sindh</Out>,
              cells: [
                'Sindh Police’s online Record Verification System. Police Facilitation Centres also enter requests in it',
                <span key="s">
                  Online request and tracking, on a <Out href={SRC.sindhCopy}>January 2026 copy</Out>. The site itself did not open for us on {CHECKED}
                </span>,
              ],
            },
            {
              label: <Out href={SRC.kp}>Khyber Pakhtunkhwa</Out>,
              cells: ['The police in the district on your CNIC. You collect it in person from the police’s PAL office, after signature and fingerprints', 'Not confirmed. The official page describes no online form'],
            },
            {
              label: <Out href={SRC.balochistan}>Balochistan</Out>,
              cells: ['A Police Mobile Khidmat Markaz van in Quetta. The site lists two vans and one district', <Out key="t" href={SRC.balochistanTrack}>Online tracking</Out>],
            },
          ]}
        />
        <div className="mt-8 max-w-3xl space-y-4 text-ink-600 text-pretty">
          <p>
            Someone now in Lahore who used to live in Rawalpindi can apply in Lahore. Punjab Police has a <Out href={SRC.punjabCentres}>list of centres</Out> with addresses.
          </p>
          <p>
            Khyber Pakhtunkhwa includes the former FATA agencies: Khyber, Mohmand, Bajaur, Orakzai, Kurram, and North and South Waziristan. Canada’s immigration
            department, IRCC, says you may need to visit the Senior Superintendent of Police (SSP) there.
          </p>
          <p>
            Foreign citizens who lived in Pakistan apply at the SSP’s Police Security Branch in their district, says IRCC, or at a Pakistani embassy after leaving.
          </p>
        </div>
      </Section>

      {/* ===================== FEE AND TIME ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Fee and time"
          title="What is the police character certificate fee, and how long does it take?"
          subtitle="In Pakistan the fee listed by the police is PKR 350 in Punjab and Quetta and PKR 1,000 in Islamabad, and all three say 3 working days."
        />
        <NumberTable
          caption="Police character certificate fee and time by police service, in Pakistani rupees, read on 31 December 2026"
          columns={['Police service', 'Listed fee (PKR)', 'Time']}
          rows={[
            { label: 'Punjab', cells: ['350', '3 working days'] },
            { label: 'Islamabad', cells: ['1,000', '3 working days'] },
            { label: 'Balochistan (Quetta)', cells: ['350', '3 working days'] },
            { label: 'Sindh', cells: ['Not confirmed', 'Not confirmed'] },
            { label: 'Khyber Pakhtunkhwa', cells: ['Not confirmed', 'Not confirmed'] },
          ]}
        />
        <p className="mt-8 max-w-3xl text-ink-600 text-pretty">
          <strong className="text-ink-900">In Punjab, bring more than PKR 350.</strong> Punjab Police’s own page says PKR 350, but news reports from 2023 to 2025 say PKR 500. We
          could not confirm that on a police page. Ask at the counter before you pay, and take a receipt.
        </p>
        <p className="mt-4 max-w-3xl text-ink-600 text-pretty">
          You pay at the counter. Punjab and Balochistan then send the certificate by courier. Sindh and Khyber Pakhtunkhwa have no fee or time on the official pages we could
          read.
        </p>
      </Section>

      {/* ===================== DOCUMENTS ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="What to bring"
          title="Which documents do I need for a police character certificate?"
          subtitle="Take your original CNIC, your passport and copies of both. Most police services in Pakistan also ask for an affidavit."
        />
        <CompareTable
          caption="Documents each police service in Pakistan asks for with a character certificate application"
          columns={['Police service', 'Documents on its page']}
          rows={[
            { label: 'Punjab and Balochistan', cells: ['Original CNIC or B-Form and passport, copies of both, and an affidavit'] },
            {
              label: 'Islamabad',
              cells: ['Original CNIC or B-Form and passport, and proof that you live there, such as a rent agreement. An affidavit if your CNIC does not show an Islamabad address'],
            },
            {
              label: 'Khyber Pakhtunkhwa',
              cells: ['An affidavit on stamp paper, attested by an Oath Commissioner, with a CNIC copy and two recent photos. Officers of your local police station and the circle DSP confirm your record on the back of it'],
            },
            { label: 'Sindh', cells: ['Not confirmed. We could not open the official page, and we found no official list'] },
          ]}
        />
        <p className="mt-8 max-w-3xl text-ink-600 text-pretty">
          If you have had several addresses, Khyber Pakhtunkhwa Police wants your record checked at every police station concerned.
        </p>
      </Section>

      {/* ===================== ONLINE AND TRACKING ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Online"
          title="Can I apply online and track my police character certificate?"
          subtitle="Partly. In Pakistan, Islamabad and Sindh have an online request form, while Punjab’s services page describes a visit to a centre."
        />
        <ul className="mt-8 max-w-3xl space-y-4 text-ink-600 text-pretty">
          <li>
            <strong className="text-ink-900">Islamabad.</strong> The <Out href={SRC.islamabad}>online form</Out> asks for your CNIC, passport, places of stay, a photo and an
            image of your fingerprints. You track with the application ID it gives you and your CNIC number.
          </li>
          <li>
            <strong className="text-ink-900">Punjab.</strong> To <Out href={SRC.punjabTrack}>track</Out>, enter your district, CNIC and passport numbers and the country you
            are going to. The Punjab Police Pakistan app, on its <Out href={SRC.punjabApps}>apps page</Out>, also lists the character certificate.
          </li>
          <li>
            <strong className="text-ink-900">Checking a certificate is real.</strong> Punjab’s <Out href={SRC.punjabVerify}>verification page</Out> also asks for the PKM number
            and the date of issue.
          </li>
        </ul>
        <p className="mt-8 max-w-3xl text-ink-600 text-pretty">
          You may have read about one national online system. We could not confirm on a government website that it is open.
        </p>
      </Section>

      <MidPagePrompt />

      {/* ===================== ABROAD ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Overseas Pakistanis"
          title="How do I get a Pakistani police certificate from the Gulf or abroad?"
          id="from-the-gulf-or-anywhere-else"
          subtitle="Pakistanis abroad apply at the nearest Pakistani embassy or consulate, or send an authority letter to a blood relative in Pakistan. Each mission has its own rules."
        />
        <CompareTable
          caption="How three Pakistani missions abroad handle police character certificates"
          columns={['Mission', 'Who can apply there', 'Fee and time']}
          rows={[
            {
              label: <Out href={SRC.london}>High Commission, London</Out>,
              cells: [
                'People from Punjab, Islamabad, Balochistan, Gilgit-Baltistan and Azad Jammu and Kashmir. Sindh and Khyber Pakhtunkhwa: through a relative in Pakistan',
                `£18.50, ${gbpInPkr(18.5)}. About 3 to 4 weeks`,
              ],
            },
            {
              label: <Out href={SRC.toronto}>Consulate General, Toronto</Out>,
              cells: [
                'The same areas, online at the consulate. Sindh and Khyber Pakhtunkhwa: a paper form, or a relative in Pakistan',
                `C$50, ${pkr(50)}. About 2 weeks online, or around 3 months on paper`,
              ],
            },
            { label: <Out href={SRC.milan}>Consulate General, Milan</Out>, cells: ['Permanent residents of Punjab only', 'No fee given. About 2 weeks'] },
          ]}
        />
        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          <div className="space-y-4 text-ink-600 text-pretty">
            <p>
              <strong className="text-ink-900">In the Gulf.</strong> Punjab Police says its <Out href={SRC.punjabGlobal}>overseas portal</Out> works through Pakistani
              embassies in about 40 countries. We could not confirm the steps at the missions in Saudi Arabia and the UAE, so call yours before you go.
            </p>
            <p>
              <strong className="text-ink-900">What to bring.</strong> Your original CNIC or NICOP and your passport. For Canada, IRCC also lists the completed form, three
              passport-size photographs and the fee. It wants certified copies of your identity card and of every passport page that shows your legal stay.
            </p>
          </div>
          <Callout title="If a relative in Pakistan applies for you">
            <p>
              Punjab and Balochistan accept a parent, brother or sister with your authority letter and photograph. The embassy stamps the letter, or two respectable people who know you attest it. It
              should say how long you have been abroad.
            </p>
            <p>
              Islamabad also wants your photo, an affidavit on your stay abroad and a copy of the passport page with your last exit stamp. Khyber Pakhtunkhwa wants the
              relative’s CNIC copy and the date you last left Pakistan.
            </p>
            <p>
              For Canada, IRCC adds an affidavit on Rs 20 judicial stamp paper saying the relative will receive the certificate. Its <Out href={SRC.ircc}>Pakistan page</Out> has
              samples.
            </p>
          </Callout>
        </div>
      </Section>

      {/* ===================== OLD CASES ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Old cases"
          title="Does an old FIR or court case show on a police character certificate?"
          subtitle="It should not if you were acquitted. The High Court of Sindh ruled in 2026 that a Pakistani police certificate must leave out cases that ended in acquittal."
        />
        <div className="mt-8 max-w-3xl space-y-4 text-ink-600 text-pretty">
          <p>
            In <Out href={SRC.court}>that case</Out>, heard on 21 May 2026, a man acquitted in 2024 still had the old FIR printed on his certificate. The court ordered a new
            one without it. It said such notes go against the Constitution, unless a law requires them.
          </p>
          <p>
            If this happened to you, take the court’s acquittal order to the police office. The ruling is about Sindh, and we do not know how other police services treat the
            same case.
          </p>
          <p>
            A visa form may still ask if you were ever arrested or charged. <strong className="text-ink-900">Answer it truthfully</strong>, even when your certificate is clean.
          </p>
        </div>
      </Section>

      {/* ===================== NPB, MOFA ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Extra steps"
          title="Do I need a National Police Bureau certificate or a MOFA attestation?"
          subtitle="The National Police Bureau in Islamabad issues its certificate for Spain only. MOFA, Pakistan’s foreign ministry, is needed only when the office abroad asks for it."
        />
        <CompareTable
          caption="Extra steps after a Pakistani police character certificate, by the country that will receive it"
          columns={['You will use it for', 'Extra step', 'Official fee']}
          rows={[
            {
              label: 'Spain',
              cells: [
                <span key="s">
                  A computerised certificate from the <Out href={SRC.npb}>National Police Bureau</Out>, built on your district certificate. You send papers through TCS or Gerry’s
                </span>,
                'PKR 1,000, plus PKR 550 or PKR 850 for the courier service',
              ],
            },
            {
              label: 'An Italian work visa',
              cells: [<span key="i">An apostille from MOFA, says the <Out href={SRC.italy}>embassy’s checklist</Out></span>, 'PKR 3,000'],
            },
            { label: 'Canada', cells: ['None named on IRCC’s Pakistan page', 'None'] },
          ]}
        />
        <p className="mt-8 max-w-3xl text-ink-600 text-pretty">
          MOFA lists the police clearance certificate as a personal document: PKR 3,000 for an apostille, or PKR 10 for a general attestation. The London and Toronto missions
          want MOFA’s attestation on a certificate your relative collected in Pakistan. Our page on the{' '}
          <Link href="/canada-immigration-from-pakistan/mofa-lahore" className={a}>
            MOFA office in Lahore
          </Link>{' '}
          shows which one MOFA lists for each country. Do not pay for either unless your checklist asks.
        </p>
      </Section>

      {/* ===================== CANADA ===================== */}
      <Section tone="alt">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Permanent residence or a visit" title="Do I need a police certificate for Canada?" id="permanent-residence-yes-visits-usually-not" />
            <div className="mt-6 space-y-4 text-ink-600 text-pretty">
              <p>
                From Pakistan, you need a police certificate for <strong className="text-ink-900">permanent residence</strong> in Canada, and usually not for a visit. IRCC asks
                for one from you and, depending on the programme, from family members aged 18 or older.
              </p>
              <p>
                For <strong className="text-ink-900">temporary residence</strong>, which means visiting, studying or working, it generally asks only if you have a criminal
                record, or where a programme’s checklist requires one.
              </p>
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="6 months or more since 18" title="Which countries need a certificate, and how recent must it be?" id="every-country-of-6-months-or-more-since-18" />
            <div className="mt-6 space-y-4 text-ink-600 text-pretty">
              <p>Canada wants one from Pakistan and from every other country where you spent 6 months or more in a row since turning 18.</p>
              <p>
                In Express Entry the window is short. IRCC gives 60 days to submit police certificates and advises starting as soon as you are in the pool. See{' '}
                <Out href={SRC.irccWhen}>IRCC: when to get a police certificate</Out>.
              </p>
            </div>
          </div>
        </div>
        <CompareTable
          caption="Police certificates for a Canadian application from Pakistan: which countries need one and how recent it must be"
          columns={['Country', 'Certificate needed?', 'Must be issued']}
          rows={[
            {
              label: 'Where you live now, in Pakistan or a Gulf country',
              cells: ['Yes, if you have spent 6 months or more in a row there since turning 18', 'No more than 6 months before you submit your application'],
            },
            {
              label: 'Pakistan, if you now live in the Gulf',
              cells: ['Yes, if you spent 6 months or more in a row there since turning 18', 'After your last such stay in Pakistan'],
            },
            {
              label: 'Any other country',
              cells: ['Yes, if you spent 6 months or more in a row there since turning 18', 'After your last such stay there'],
            },
            { label: 'Time before 18, and time in Canada', cells: ['No', 'Not needed'] },
          ]}
        />
        <div className="mt-16">
          <SectionHeading eyebrow="Before you file" title="What goes wrong with police certificates for Canada?" id="four-things-that-catch-people-out" />
          <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {[
              ['Issued too early', 'If you live in Pakistan, a Pakistani certificate more than 6 months old on the day you submit is out of date. Time the request to your application.'],
              ['Police fingerprints are not biometrics', 'Fingerprints for the certificate are separate from the biometrics IRCC needs. You give those at a visa application centre.'],
              ['The High Commission can’t help', 'IRCC says the Canadian High Commission in Islamabad cannot help you get a police certificate. It comes from Pakistani authorities only.'],
              ['Not in English or French', 'Send the original with a translation from a certified translator.'],
            ].map(([t, d]) => (
              <div key={t} className="border-l-2 border-gold-500/60 pl-5">
                <dt className="font-serif text-xl">{t}</dt>
                <dd className="mt-1.5 text-ink-600 text-pretty">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
        <p className="mt-12 max-w-3xl text-ink-600 text-pretty">
          Next steps from Pakistan:{' '}
          <Link href="/canada-immigration-from-pakistan/medical-exam" className={a}>
            the immigration medical exam
          </Link>
          ,{' '}
          <Link href="/canada-immigration-from-pakistan/biometrics" className={a}>
            giving biometrics
          </Link>{' '}
          and{' '}
          <Link href="/canada-immigration-from-pakistan" className={a}>
            all the paperwork for Canada
          </Link>
          .
        </p>
      </Section>

      {/* ===================== FAQ ===================== */}
      <Section tone="paper">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about police certificates?" id="police-certificate-questions" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
      </Section>

      {/* ===================== SOURCES ===================== */}
      <Section tone="alt" size="sm">
        <SectionHeading eyebrow="Read it at the source" title="Where does this information come from?" subtitle={`We read these on ${CHECKED}. If one has changed, follow it, not us.`} />
        <Prose>
          <ul>
            <li>
              Police: <Out href={SRC.punjab}>Punjab</Out>, <Out href={SRC.islamabad}>Islamabad</Out>, <Out href={SRC.kp}>Khyber Pakhtunkhwa</Out>,{' '}
              <Out href={SRC.balochistan}>Balochistan</Out>, and <Out href={SRC.sindhCopy}>Sindh</Out> from a copy of 15 January 2026
            </li>
            <li>
              National Police Bureau: <Out href={SRC.npb}>certificate for Spain</Out> and its <Out href={SRC.npbDocs}>document list</Out> of April 2026
            </li>
            <li>
              High Court of Sindh: <Out href={SRC.court}>petition D-421 of 2026</Out>, heard on 21 May 2026
            </li>
            <li>
              Pakistani missions: <Out href={SRC.london}>London</Out>, <Out href={SRC.toronto}>Toronto</Out> and <Out href={SRC.milan}>Milan</Out>
            </li>
            <li>
              Ministry of Foreign Affairs: <Out href={SRC.mofaFees}>fees</Out> and <Out href={SRC.mofaDocs}>documents it attests</Out>
            </li>
            <li>
              Canada: IRCC’s page for <Out href={SRC.ircc}>Pakistan</Out>, and copies from 29 September and 14 December 2026 of its pages on{' '}
              <Out href={SRC.irccWhen}>when</Out> and <Out href={SRC.irccHow}>how</Out> to get a certificate
            </li>
          </ul>
          <p>We are a private firm, not the police. We do not issue certificates, and you do not need an agent to apply for one.</p>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <ReviewedBy updated={CHECKED} />
        </div>
      </Section>

      <CTASection
        eyebrow="Getting your file together"
        title="Have your documents checked before you submit"
        subtitle="Bring your police certificate, passport and the rest of your file. We will tell you what is missing, what is out of date, and what an officer is likely to ask about."
        page={PAGE}
        waMessage="Hi, I need help with my police certificate and the other documents for my application."
      />
    </>
  );
}
