import type { Metadata } from 'next';
import Link from 'next/link';
import { OnThisPage } from '@/components/OnThisPage';
import { CompareTable } from '@/components/CompareTable';
import { NumberTable } from '@/components/NumberTable';
import { Out, textLink as a } from '@/components/Out';
import { ReviewedBy } from '@/components/ReviewedBy';
import { PageHero, Section, SectionHeading, Callout, FAQ, CTASection, Prose, ShortAnswer } from '@/components/ui';
import { SERVICE } from '@/lib/site';
import { ABROAD_CHECKED, ITALY_FEE, SCHENGEN_FEE, SCHENGEN_SRC } from '@/lib/abroad-fees';

/**
 * Schengen visit visa from Pakistan: price, where to apply, documents, results.
 *
 * Written 16 December 2026 (batch 38). Sources read that day:
 * - European Commission, "Applying for a Schengen visa": fees, timing, where to apply;
 * - Commission Implementing Decision C(2018) 6863, Annex III: the harmonised list of
 *   supporting documents for applicants in Pakistan (copy on the Italian embassy's site);
 * - the European Commission's 2025 consulate statistics, as compiled for
 *   /blog/schengen-visa-refusals-pakistan-2025. "Approved" here is 100 minus that
 *   file's not-issued rate, so it includes visas with limited territorial validity;
 * - who handles countries without a visa office: Finland's notice of 26 May 2026, the
 *   Latvian foreign ministry's list (25 June 2026), and the Belgian, Czech and Danish
 *   embassies' own visa pages. The fingerprint rules are Visa Code Article 13, as
 *   already cited on /europe/denmark-visit-visa.
 *
 * Countries with no office here are covered by /embassies/european-embassies-in-pakistan. Refusal grounds and appeals
 * belong to the refusals article; do not repeat them here. Re-check monthly, and the
 * statistics when the 2026 file appears (May 2027).
 *
 * Batch 57 (31 December 2026) added insurance, flight reservations, the country list and
 * ETIAS. Read that day: Visa Code Articles 15 and 32 (consolidated text of 28 June 2024),
 * the EU list for Pakistan (points 1.2 and 1.3), the German embassy's tourist list and
 * insurer list, the Commission's Schengen area page, the official ETIAS site (both read
 * again on 1 January 2027), and
 * COM(2026) 682 of 1 December 2026, footnote 25 (ETIAS planned for the second quarter of
 * 2027; eu-LISA said "2027" on 4 December). RE-CHECK the ETIAS date and Cyprus monthly.
 */
export const metadata: Metadata = {
  title: 'Schengen Visa from Pakistan: Price, Where to Apply',
  description:
    'Schengen visa from Pakistan: the official price, which embassy handles each country, documents, processing time and 2025 approval shares by country.',
  alternates: { canonical: '/europe/schengen-visa-pakistan' },
};

const SRC = {
  documents: 'https://ambislamabad.esteri.it/wp-content/uploads/2026/06/Pakistan_ENG.pdf',
  italyFee:
    'https://conskarachi.esteri.it/en/servizi-consolari-e-visti/servizi-per-il-cittadino-straniero/visti/quanto-costa-un-visto-e-come-pagare/',
  finland:
    'https://finlandabroad.fi/web/pak/current-affairs/-/asset_publisher/h5w4iTUJhNne/content/suomen-islamabadin-suurlahetysto-sulkeutuu-16.6.2026/384951',
  latvia: 'https://www.mfa.gov.lv/en/diplomatic-and-consular-missions-other-schengen-member-states-issuing-visas-enter-latvia',
  belgium:
    'https://pakistan.diplomatie.belgium.be/en/travel-belgium/visa-belgium-and-grand-duchy-luxembourg/general-information-schengen-visas',
  czech: 'https://mzv.gov.cz/islamabad/en/visa_1/index.html',
  denmark: 'https://um.dk/pakistan/en/travel-and-residence/visa/',
  visaCode: 'https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02009R0810-20240628',
  insurers: 'https://pakistan.diplo.de/pk-en/service/6-health-insurances-seite-1673134',
  germanyTourist: 'https://pakistan.diplo.de/pk-en/service/3-tourist-visa-seite-1673122',
  area: 'https://home-affairs.ec.europa.eu/policies/schengen/schengen-area_en',
  visaRequired: 'https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02018R1806-20251230',
  etias: 'https://travel-europe.europa.eu/en/etias',
  etiasPlan:
    'https://home-affairs.ec.europa.eu/document/download/d918b3e6-038f-4746-994a-c01d8a9ee818_en?filename=Communication+on+the+verification+of+the+full+application+of+the+Schengen+acquis+by+Cyprus.pdf',
} as const;

/** The day the country list and ETIAS were last read. */
const ADDED = '1 January 2027';

/** Country, applications 2025, share approved 2025 and 2024. Consulates located in Pakistan. */
const RESULTS: [string, string, string, string][] = [
  ['Germany', '18,792', '75.8%', '68.4%'],
  ['Netherlands', '13,108', '46.6%', '49.0%'],
  ['Spain', '12,296', '44.5%', '44.0%'],
  ['Italy', '10,809', '60.8%', '68.3%'],
  ['France', '9,503', '62.8%', '58.3%'],
  ['Denmark', '5,539', '21.3%', '21.4%'],
  ['Belgium', '4,987', '42.6%', '38.9%'],
  ['Switzerland', '4,682', '49.8%', '65.1%'],
  ['Austria', '2,543', '26.7%', '16.5%'],
  ['Portugal', '2,300', '52.0%', '54.5%'],
  ['Hungary', '1,701', '32.8%', '46.8%'],
  ['Romania', '801', '29.7%', '51.0%'],
  ['Poland', '690', '32.3%', '29.1%'],
  ['Greece', '631', '64.0%', '31.5%'],
  ['Czech Republic', '398', '87.9%', '76.5%'],
  ['Bulgaria', '393', '53.2%', '61.1%'],
  ['Sweden', '97', '93.6%', '98.1%'],
];

const FAQS = [
  {
    q: 'Europe ka visa kitne ka hai?',
    a: `Europe ke sab 29 Schengen mulkon ke visit visa ki sarkari fee aik hi hai: €${SCHENGEN_FEE.adult}. Karachi mein Italy ke consulate ne October se December 2026 ke liye is ki fee PKR ${ITALY_FEE.shortStay.pkr} likhi thi. 6 se 11 saal ke bachon ki fee aam taur par €${SCHENGEN_FEE.child} hai.`,
  },
  {
    q: 'How much is a Schengen visa from Pakistan?',
    a: 'The fee is €90 for an adult, the same for every Schengen country. A child aged 6 to 11 normally pays €45, though Greece’s visa centre lists no fee under 12. Younger children pay nothing. Italy’s consulate in Karachi charges PKR 29,240 for €90 from October to December 2026. The visa centre’s service charge is extra.',
  },
  {
    q: 'Which Schengen country is easiest to get a visa for from Pakistan?',
    a: 'You cannot choose. You must apply to the country where you will spend the most time. Among countries with over 1,000 applications in Pakistan in 2025, Germany approved the largest share (75.8%) and Denmark the smallest (21.3%). Those shares describe past applicants, not your chances.',
  },
  {
    q: 'How much bank balance is needed for a Schengen visa from Pakistan?',
    a: 'There is no single figure. Each country sets its own guide amount, and the officer looks at your whole situation. The official list for Pakistan asks for six months of bank statements, your NTN certificate and two years of FBR tax returns.',
  },
  {
    q: 'How do I apply for a Finland visa from Pakistan now?',
    a: 'For a short visit, through the Dutch embassy. Finland closed its embassy in Islamabad on 16 June 2026 and says the Netherlands represents it for Schengen visas. For residence permits, which students need, it sends people to the VFS Global centre in Doha.',
  },
  {
    q: 'How do I apply for a Latvia visa from Pakistan?',
    a: 'For a short visit, through Germany. Latvia’s foreign ministry lists the German embassy in Islamabad for residents of Punjab and Khyber Pakhtunkhwa, and the German consulate in Karachi for Sindh and Balochistan.',
  },
  {
    q: 'Can I work or study on a Schengen visa?',
    a: 'No. It is for short visits of up to 90 days in any 180. Work and degree courses need a national long-stay visa or a residence permit from the country itself, with different rules and fees.',
  },
  {
    q: 'How early should I apply for a Schengen visa?',
    a: 'No more than six months before the trip and at least 15 days before. An appointment can take longer than that to find, so look for one as soon as your dates are clear.',
  },
];

export default function SchengenVisaPakistanPage() {
  return (
    <>
      <PageHero
        eyebrow="Europe · Schengen visit visa"
        title={
          <>
            Schengen visa from Pakistan: <span className="text-gold-300">price, the right embassy, and real approval figures</span>
          </>
        }
        subtitle={`One visa for 29 countries, for visits of up to 90 days. Official sources, checked on ${ABROAD_CHECKED}.`}
      >
        <Link href="/book-consultation" className="btn btn-gold">
          Book a free consultation <span aria-hidden="true">→</span>
        </Link>
        <Link href="/blog/schengen-visa-refusals-pakistan-2025" className="btn btn-ghost">
          If you were refused
        </Link>
      </PageHero>
      <ShortAnswer question="How do I get a Schengen visa from Pakistan?">
        Apply to the country where you will spend the most time, between six months and 15 days before you
        travel. The fee is €90, roughly PKR 26,000 to 30,000 depending on the embassy, plus the visa centre’s charge. A decision normally takes 15
        days and can take 45. In 2025, 54.1% of decisions in Pakistan were approvals.
      </ShortAnswer>
      <OnThisPage path="/europe/schengen-visa-pakistan" />

      {/* ===================== PRICE ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="The official fee"
          title="What is the Schengen visa price in Pakistan?"
          subtitle="The fee is the same for all 29 countries, whether you get one entry or several."
        />
        <CompareTable
          caption="Schengen visa fees and the rupee amounts charged by Italy in Pakistan"
          columns={['Applicant', 'Fee', 'In rupees']}
          rows={[
            { label: 'Aged 12 or over', cells: [`€${SCHENGEN_FEE.adult}`, `PKR ${ITALY_FEE.shortStay.pkr}`] },
            { label: 'Aged 6 to 11', cells: [`€${SCHENGEN_FEE.child}`, `PKR ${ITALY_FEE.shortStayChild.pkr}`] },
            { label: 'Under 6', cells: ['Free', 'Free'] },
          ]}
        />
        <Prose>
          <p>
            The euro fee comes from the <Out href={SCHENGEN_SRC.apply}>European Commission</Out>. The rupee
            amounts are what <Out href={SRC.italyFee}>Italy’s consulate in Karachi</Out> charges from October to
            December 2026. Other embassies set their own rupee amounts, so expect a small difference.
          </p>
          <p>
            Visa centres can add a service charge. Travel insurance, translations and any agent’s fee are
            separate too. The visa fee is not returned if you are refused.
          </p>
        </Prose>
      </Section>

      {/* ===================== WHERE ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="The right embassy"
          title="Which embassy do you apply to in Pakistan?"
          subtitle="The one for the country where you will stay longest. If the stays are equal, the first country you enter."
        />
        <Prose>
          <p>
            Seventeen Schengen countries decided visas at their own offices in Pakistan in 2025. Germany and
            Italy have offices in both Islamabad and Karachi; the rest are in Islamabad. The table of results
            below names them all.
          </p>
          <p>Some other countries have no visa office in Pakistan, so another one acts for them.</p>
        </Prose>
        <CompareTable
          caption="Schengen countries whose visas are handled by another country in Pakistan"
          columns={['You are visiting', 'Apply through', 'Stated by']}
          rows={[
            {
              label: 'Finland',
              cells: [
                'The Netherlands. Finland’s Islamabad embassy closed on 16 June 2026',
                <Out key="l" href={SRC.finland}>
                  Finnish foreign ministry
                </Out>,
              ],
            },
            {
              label: 'Latvia',
              cells: [
                'Germany, in Islamabad or Karachi depending on where you live',
                <Out key="l" href={SRC.latvia}>
                  Latvian foreign ministry
                </Out>,
              ],
            },
            {
              label: 'Luxembourg',
              cells: [
                'Belgium',
                <Out key="l" href={SRC.belgium}>
                  Belgian embassy
                </Out>,
              ],
            },
            {
              label: 'Slovakia',
              cells: [
                'The Czech Republic',
                <Out key="l" href={SRC.czech}>
                  Czech embassy
                </Out>,
              ],
            },
            {
              label: 'Iceland',
              cells: [
                'Denmark',
                <Out key="l" href={SRC.denmark}>
                  Danish embassy
                </Out>,
              ],
            },
          ]}
        />
        <Prose>
          <p>
            Lithuania and Estonia go through Hungary, Malta through Italy and Slovenia through Germany. Our list of{' '}
            <Link href="/embassies/european-embassies-in-pakistan" className={a}>
              European countries with no embassy in Pakistan
            </Link>{' '}
            has every one, with the official page that says so.
          </p>
          <p>
            Do not apply to a country you will not really visit because its figures look better. Officers check
            bookings, and a trip that does not match your application is a reason to refuse it.
          </p>
        </Prose>
      </Section>

      {/* ===================== DOCUMENTS ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Documents"
          title="What documents do you need for a Schengen visa from Pakistan?"
          subtitle="The EU has one official list for applicants in Pakistan. Embassies may ask for more."
        />
        <CompareTable
          caption="The EU’s list of supporting documents for Schengen visa applicants in Pakistan"
          columns={['What you must show', 'Documents']}
          rows={[
            { label: 'Who you are', cells: ['Passport, application form, photo and a copy of your CNIC'] },
            { label: 'The journey', cells: ['A return flight reservation, and bookings for travel between countries'] },
            { label: 'Where you will stay', cells: ['A booking for the whole stay, or proof of sponsorship from your host'] },
            { label: 'Your family', cells: [<>A <Link href="/canada-immigration-from-pakistan/nadra-frc" className={a}>NADRA Family Registration Certificate</Link> in English</>] },
            { label: 'Your money', cells: ['Six months of stamped bank statements, your NTN certificate and two years of FBR returns'] },
            { label: 'Your job', cells: ['Three months of payslips, the contract and a leave letter. Government staff need a No Objection Certificate'] },
            { label: 'Your business', cells: ['The company registration certificate'] },
            { label: 'Insurance', cells: ['Medical cover of at least €30,000 for the whole Schengen area'] },
          ]}
        />
        <Prose>
          <p>
            Read the <Out href={SRC.documents}>official list</Out>, then the checklist of the embassy you will
            use. Italy, for example, wants an{' '}
            <Link href="/canada-immigration-from-pakistan/mofa-lahore" className={a}>
              apostille from MOFA
            </Link>{' '}
            on Pakistani documents.
          </p>
          <p>
            You give fingerprints in person, unless you are under 12. Fingerprints from an earlier Schengen visa
            can be reused for 59 months.
          </p>
        </Prose>
      </Section>

      {/* ===================== INSURANCE ===================== */}
      <Section tone="alt">
        <SectionHeading eyebrow="Insurance" title="Do you need travel insurance for a Schengen visa from Pakistan?" />
        <Prose>
          <p>
            Yes. Travel insurance for a Schengen visa from Pakistan must cover at least €30,000 and be valid in every Schengen country for your whole stay. Without it, the
            law says the visa must be refused.
          </p>
          <ul>
            <li>It must pay for urgent medical care, emergency hospital treatment, and bringing you home for medical reasons or after a death.</li>
            <li>For a multiple-entry visa, show cover for your first trip. You sign that you know you need it for later trips.</li>
            <li>Buy it in Pakistan if you can. Someone else may buy it in your name.</li>
          </ul>
          <p>
            These are the rules in <Out href={SRC.visaCode}>Article 15 of the Visa Code</Out>. The German embassy publishes a{' '}
            <Out href={SRC.insurers}>list of insurance companies in Pakistan</Out> that meet them. That list is from March 2022, so ask the company to confirm. We found no official
            price for a policy. Each company sets its own.
          </p>
        </Prose>
      </Section>

      {/* ===================== DUMMY TICKET ===================== */}
      <Section tone="paper">
        <SectionHeading eyebrow="Flight reservation" title="Can you use a dummy ticket for a Schengen visa?" />
        <Prose>
          <p>
            Never use a fake “dummy ticket” for a Schengen visa from Pakistan; a real reservation is enough for the EU’s list. That list asks for a flight reservation, return or
            round trip. It does not ask for a paid ticket.
          </p>
        </Prose>
        <CompareTable
          caption="Which flight papers you can use for a Schengen visa application in Pakistan"
          columns={['Paper', 'Can you use it?']}
          rows={[
            { label: 'A real reservation from an airline or travel agency, in your name', cells: ['Yes. This is what the EU’s list for Pakistan asks for'] },
            { label: 'A paid ticket', cells: ['The EU’s list does not ask for one, and you could lose the money if you are refused'] },
            { label: 'A made-up or edited “dummy ticket”', cells: ['Never. If the officer has good reason to doubt that a paper is real, the law says the visa must be refused'] },
          ]}
        />
        <Prose>
          <p>
            Check the booking code on the airline’s own website before you apply. If it does not open there, do not use it. Ask how long the booking stays open, because it can lapse
            before the officer looks. That is our advice, not a rule. Some embassies ask for more than the EU does. Germany’s list wants{' '}
            <Out href={SRC.germanyTourist}>“confirmed round trip tickets”</Out>, so read the list of your embassy.
          </p>
          <p>
            The same goes for hotels. You need a real reservation for the whole stay, or proof from your host. The refusal rule is <Out href={SRC.visaCode}>Article 32 of the Visa
            Code</Out>.
          </p>
        </Prose>
      </Section>

      {/* ===================== TIME ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Timing"
          title="How long does a Schengen visa take from Pakistan?"
          subtitle="The days for a decision count from when the embassy accepts your application."
        />
        <CompareTable
          caption="Time limits for a Schengen visa application"
          columns={['Step', 'Time']}
          rows={[
            { label: 'Earliest you can apply', cells: ['6 months before the trip'] },
            { label: 'Latest you should apply', cells: ['15 days before the trip'] },
            { label: 'Normal decision', cells: ['15 days'] },
            { label: 'If your file needs a closer look', cells: ['Up to 45 days'] },
          ]}
        />
        <Prose>
          <p>
            Waiting for an appointment is not included. Denmark’s embassy already tells applicants to expect a
            decision within 45 days. Do not buy a ticket before you have the visa.
          </p>
        </Prose>
      </Section>

      {/* ===================== RESULTS ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Official figures"
          id="what-is-the-schengen-visa-ratio-from-pakistan"
          title="How did each Schengen country decide in 2025?"
          subtitle={
            <>
              Schengen offices in Pakistan approved 54.1% of the visit visas they decided in 2025. For the ratios in order, and what changed since 2024, start with our page on the{' '}
              <Link href="/europe/easiest-schengen-visa-pakistan" className={a}>
                easiest Schengen visa from Pakistan
              </Link>
              .
            </>
          }
        />
        <NumberTable
          caption="Schengen short-stay visa applications and approval shares in Pakistan by country"
          columns={['Country', 'Applications 2025', 'Approved 2025', 'Approved 2024']}
          rows={RESULTS.map(([country, count, now, before]) => ({
            label: country,
            cells: [
              count,
              <strong key="now" className="text-ink-900">
                {now}
              </strong>,
              before,
            ],
          }))}
        />
        <Prose>
          <p>
            The counts are from the <Out href={SCHENGEN_SRC.stats}>European Commission’s yearly file</Out>. The
            shares are 100 minus its refusal rate. Small numbers swing a lot, so do not read much into a share
            based on a few hundred people.
          </p>
          <p>
            The file does not say why anyone was refused. Our{' '}
            <Link href="/blog/schengen-visa-refusals-pakistan-2025" className={a}>
              article on Schengen refusals
            </Link>{' '}
            covers the legal reasons and how to appeal. For the UK, Canada, the USA and others, see the{' '}
            <Link href="/visit-visa-ratio-pakistan" className={a}>
              visit visa ratio by country
            </Link>
            . For degree courses, see our{' '}
            <Link href="/study-visa-ratio-pakistan" className={a}>
              study visa ratio page
            </Link>
            .
          </p>
        </Prose>
      </Section>

      {/* ===================== COUNTRY LIST ===================== */}
      <Section tone="alt">
        <SectionHeading eyebrow="The 29 countries" title="Which countries are in the Schengen country list?" />
        <Prose>
          <p>
            The Schengen country list has 29 countries in January 2027: 25 from the EU, plus Iceland, Liechtenstein, Norway and Switzerland. One Schengen visa from Pakistan is
            normally valid in all of them.
          </p>
        </Prose>
        <CompareTable
          caption="The Schengen country list, and European countries that are not in it"
          columns={['Group', 'Countries']}
          rows={[
            {
              label: 'EU countries in Schengen (25)',
              cells: [
                'Austria, Belgium, Bulgaria, Croatia, Czech Republic, Denmark, Estonia, Finland, France, Germany, Greece, Hungary, Italy, Latvia, Lithuania, Luxembourg, Malta, Netherlands, Poland, Portugal, Romania, Slovakia, Slovenia, Spain and Sweden',
              ],
            },
            { label: 'In Schengen but not in the EU (4)', cells: ['Iceland, Liechtenstein, Norway and Switzerland'] },
            { label: 'Not in Schengen', cells: ['The UK and Ireland have their own visas. Cyprus is in the EU, but it has not fully joined Schengen yet'] },
          ]}
        />
        <Prose>
          <p>
            The list is from the <Out href={SRC.area}>European Commission</Out>, read on {ADDED}. Bulgaria and Romania were the last to join fully, on 1 January 2025.
          </p>
        </Prose>
      </Section>

      {/* ===================== ETIAS ===================== */}
      <Section tone="paper">
        <SectionHeading eyebrow="ETIAS" title="Do Pakistanis need ETIAS to travel to Europe?" />
        <Prose>
          <p>
            No. Pakistanis need a Schengen visa, not ETIAS. ETIAS is a travel permit for people who can visit Europe without a visa, and Pakistan is on the EU’s list of
            countries that <Out href={SRC.visaRequired}>need a visa</Out>.
          </p>
          <p>
            ETIAS has not started. On {ADDED} the <Out href={SRC.etias}>official ETIAS website</Out> said it takes no applications, and that the EU will announce the date several
            months before. A <Out href={SRC.etiasPlan}>European Commission paper of 1 December 2026</Out> says the start is planned for the second quarter of 2027.
          </p>
          <p>
            If you have a visa, you will not need ETIAS as well. If you also hold a passport from a visa-free country, such as the UK, Canada or the USA, you will need it for that
            passport once it starts. Do not pay anyone for an ETIAS now.
          </p>
        </Prose>
      </Section>

      {/* ===================== COUNTRY GUIDES ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Country by country"
          title="Which guide covers the country you want?"
          subtitle="These go further than the general rules."
        />
        <Prose>
          <ul>
            <li>
              <Link href="/europe/italy-visa-pakistan" className={a}>
                Italy
              </Link>
              : visit, study, work and family visas, with rupee prices
            </li>
            <li>
              <Link href="/europe/spain-visit-visa-pakistan" className={a}>
                Spain
              </Link>
              : the price, the real visa centre and the documents
            </li>
            <li>
              <Link href="/europe/switzerland-visit-visa-pakistan" className={a}>
                Switzerland
              </Link>
              : the price, the centres and the 30-day appeal
            </li>
            <li>
              <Link href="/europe/france-visa-pakistan" className={a}>
                France
              </Link>
              : the new appointment system, the price and the money per day
            </li>
            <li>
              <Link href="/europe/netherlands-visa-pakistan" className={a}>
                Netherlands
              </Link>
              : the centres in three cities, the price and the bank balance
            </li>
            <li>
              <Link href="/europe/portugal-visa-pakistan" className={a}>
                Portugal
              </Link>
              : the appointment email, the rupee price and the closed job seeker visa
            </li>
            <li>
              <Link href="/europe/greece-visa-pakistan" className={a}>
                Greece
              </Link>
              : the visa centre that opened in June 2026, and the price
            </li>
            <li>
              <Link href="/europe/belgium-visa-pakistan" className={a}>
                Belgium and Luxembourg
              </Link>
              : one embassy for both, the service fee and the documents
            </li>
            <li>
              <Link href="/europe/sweden-visa-pakistan" className={a}>
                Sweden
              </Link>
              : the centre in Islamabad and the money to show for each day
            </li>
            <li>
              <Link href="/europe/finland-visa-pakistan" className={a}>
                Finland
              </Link>
              : how to apply through the Dutch centre now that the embassy is closed
            </li>
            <li>
              <Link href="/europe/latvia-visa-pakistan" className={a}>
                Latvia
              </Link>
              : which German office takes your file, by province
            </li>
            <li>
              <Link href="/europe/denmark-visit-visa" className={a}>
                Denmark
              </Link>
              : the online application, the host’s invitation and the appeal
            </li>
            <li>
              <Link href="/europe/germany-visa-pakistan" className={a}>
                Germany
              </Link>
              : appointments, price and documents, and the{' '}
              <Link href="/blog/germany-spouse-visa-pakistan" className={a}>
                visa for a husband or wife
              </Link>
            </li>
            <li>
              <Link href="/blog/austria-red-white-red-card" className={a}>
                Austria
              </Link>
              : the points-based work permit
            </li>
            <li>
              <Link href="/europe" className={a}>
                Europe guide
              </Link>
              : routes that have closed and offers to avoid
            </li>
          </ul>
        </Prose>
        <div className="mx-auto max-w-3xl">
          <Callout title="A Schengen visa is not a work visa">
            <p>
              Be very careful with anyone who offers you a job in Europe on a visit visa. Ask for the work
              authorisation in your name, issued by the country itself.
            </p>
          </Callout>
        </div>
      </Section>

      {/* ===================== FAQ ===================== */}
      <Section tone="paper">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about Schengen visas?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
        <div className="mx-auto mt-10 max-w-3xl">
          <ReviewedBy updated={ABROAD_CHECKED} />
        </div>
      </Section>

      <CTASection
        eyebrow="Before you book an appointment"
        title="Have your Schengen file checked"
        subtitle="Tell us where you are going, why, and whether you have been refused before. The first consultation is free."
        page="europe-schengen"
        service={SERVICE.VISIT_VISA}
        targetCountry="Europe"
        waMessage="Hi, I’d like help with a Schengen visa from Pakistan."
      />
    </>
  );
}
