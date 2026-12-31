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
 * Not confirmed on an official page we could open, so said to be unconfirmed: Lithuania,
 * Estonia, Norway, Malta, Slovenia, Croatia, Liechtenstein. Refusal grounds and appeals
 * belong to the refusals article; do not repeat them here. Re-check monthly, and the
 * statistics when the 2026 file appears (May 2027).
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
} as const;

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
    q: 'How much is a Schengen visa from Pakistan?',
    a: 'The fee is €90 for an adult and €45 for a child aged 6 to 11, the same for every Schengen country. Younger children pay nothing. Italy’s consulate in Karachi charges PKR 29,240 for €90 from October to December 2026. The visa centre’s service charge is extra.',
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
    a: 'For a short visit, through the Dutch embassy. Finland closed its embassy in Islamabad on 16 June 2026 and says the Netherlands represents it for Schengen visas. For residence permits, which students need, it sends people to the Finnish embassy in Doha.',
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
        travel. The fee is €90, about PKR 29,000, plus the visa centre’s charge. A decision normally takes 15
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
            We could not confirm the current arrangement for Lithuania, Estonia, Norway, Malta, Slovenia, Croatia
            or Liechtenstein on an official page. Ask that country’s foreign ministry before you pay anyone.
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
          title="What is the Schengen visa ratio from Pakistan?"
          subtitle="The share of decisions that were approvals at each country’s offices in Pakistan."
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
            covers the legal reasons and how to appeal. For degree courses, see our{' '}
            <Link href="/study-visa-ratio-pakistan" className={a}>
              study visa ratio page
            </Link>
            .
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
