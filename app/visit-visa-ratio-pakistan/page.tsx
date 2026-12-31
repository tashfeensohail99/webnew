import type { Metadata } from 'next';
import Link from 'next/link';
import { CompareTable } from '@/components/CompareTable';
import { MidPagePrompt } from '@/components/MidPagePrompt';
import { NumberTable } from '@/components/NumberTable';
import { OnThisPage } from '@/components/OnThisPage';
import { Out, textLink as a } from '@/components/Out';
import { OtherVisits, VisitHelp } from '@/components/VisitGuide';
import { ReviewedBy } from '@/components/ReviewedBy';
import { WhatsAppCta } from '@/components/WhatsAppCta';
import { PageHero, Section, SectionHeading, Callout, CTASection, FAQ, Prose, ShortAnswer } from '@/components/ui';
import { SCHENGEN_SRC } from '@/lib/abroad-fees';
import { DATASET, LATEST, SO_FAR, YEARS, countries, shareOf } from '@/lib/ircc-approvals';
import { SCHENGEN_PK, approved, count, total } from '@/lib/schengen-pk';
import { SERVICE } from '@/lib/site';
import { UK_VISIT_STATS as UK, grantRate } from '@/lib/uk-visit-stats';
import { US_REFUSED, US_SRC } from '@/lib/us-visas';

/**
 * Visit visa ratio from Pakistan by country (batch 57, 31 December 2026).
 *
 * Shared figures are imported: UK (lib/uk-visit-stats.ts), USA (lib/us-visas.ts; both
 * State Department PDFs opened again on 31 December 2026), Schengen (lib/schengen-pk.ts)
 * and Canada (lib/ircc-approvals.ts). Canada searches belong to /canada-visa-ratio-pakistan
 * and the Schengen countries to /europe/easiest-schengen-visa-pakistan.
 *
 * Counted for this page from files downloaded on 31 December 2026 (src57/ratios):
 * - Ireland: Department of Justice open data, by nationality, to 31 October 2026.
 *   "Granted" includes appeals won; "refused" is the first decision.
 * - New Zealand: INZ, "Visitor visa applications decided", prepared 10 December 2026,
 *   pages 18 and 19, years from 1 July to 30 June. "Declined" includes some withdrawn files.
 * - Norway: UDI, visit visas by citizenship, first decision. It prints the visas given and
 *   the share, never the refusals. UDI compiles the count; other offices decide some.
 * - Australia: Home Affairs report BR0112 to 30 June 2026, tables 3.02 and 3.03, PDF page
 *   28. It prints the share, not the number of Pakistani decisions.
 *
 * Ours: the shares for the UK, Schengen, Ireland and New Zealand, 100 minus the US
 * refusal rate, and the rounding. Ireland, New Zealand and Norway are for information:
 * the firm has not confirmed it sells them.
 *
 * Checked again on 1 January 2027 from fresh downloads: same files, same counts. Australia's
 * 55% is one three-month period (the four before it were 34.6% to 42.5%), so say so wherever
 * it stands beside a full year. "Not given" in the first table means the report that prints
 * the ratio does not print that count.
 *
 * RE-CHECK: Ireland and New Zealand monthly; UK late February 2027; Australia when the
 * report to December 2026 appears; Schengen about May 2027; USA when FY2026 is posted.
 */
const CHECKED = '31 December 2026';
const PAGE = 'visit-visa-ratio';

const SRC = {
  ireland: 'https://data.gov.ie/dataset/visa-applications-and-decisions-year-and-nationality',
  irelandApply: 'https://www.ireland.ie/en/dfa/visas-for-ireland/',
  newZealand: 'https://www.immigration.govt.nz/assets/inz/documents/statistics/statistics-visitor-applications-decided.pdf',
  norway: 'https://www.udi.no/statistikk-og-analyse/statistikk/besoksvisum-innvilget-i-forste-instans-etter-statsborgerskap-2025/',
  norway2024: 'https://www.udi.no/statistikk-og-analyse/statistikk/besoksvisum-innvilget-i-forste-instans-etter-statsborgerskap-2024/',
  norway2026: 'https://www.udi.no/statistikk-og-analyse/statistikk/innvilgede-besoksvisum-etter-statsborgerskap-og-maned-2026/',
  australia: 'https://www.homeaffairs.gov.au/research-and-stats/files/visitor-visa-june-2026.pdf',
  schengenNote:
    'https://home-affairs.ec.europa.eu/document/download/b4626219-fa37-4650-8216-0c2bda466c74_en?filename=visa_statistics_-_quality_and_metadata_reporting.pdf',
} as const;

type Counts = { period: string; granted: number; refused: number };

const IRELAND: Counts[] = [
  { period: '2023', granted: 3509, refused: 2668 },
  { period: '2024', granted: 4112, refused: 4700 },
  { period: '2025', granted: 3625, refused: 4590 },
  { period: 'January to October 2026', granted: 3040, refused: 3711 },
];
const NEW_ZEALAND: Counts[] = [
  { period: 'July 2023 to June 2024', granted: 1740, refused: 3916 },
  { period: 'July 2024 to June 2025', granted: 1909, refused: 3952 },
  { period: 'July 2025 to June 2026', granted: 1851, refused: 5937 },
  { period: 'July to November 2026', granted: 1181, refused: 2983 },
];
/** Per cent, as UDI prints it. */
const NORWAY = { visas2025: 4635, y2025: 54, y2024: 55, visas2026: 4239 } as const;
/** Per cent, as Home Affairs prints it: Pakistan tourist stream, Pakistan sponsored family stream, all tourist visas. */
const AUSTRALIA: [string, number, number, number][] = [
  ['April to June 2025', 37.6, 52.3, 79.4],
  ['July to September 2025', 36.3, 64.8, 78.8],
  ['October to December 2025', 34.6, 65.9, 78.6],
  ['January to March 2026', 42.5, 58.3, 79.9],
  ['April to June 2026', 55.2, 66.6, 78.9],
];

const last = <T,>(rows: T[]) => rows[rows.length - 1];
const IE = last(IRELAND);
const NZ = last(NEW_ZEALAND);
const NZ_YEAR = NEW_ZEALAND[NEW_ZEALAND.length - 2];
const AU = last(AUSTRALIA);
const AU_BEFORE = AUSTRALIA[0];
/** The four periods before the newest one. */
const AU_OLDER = AUSTRALIA.slice(0, -1).map((r) => r[1]);
const auLow = Math.min(...AU_OLDER);
const auHigh = Math.max(...AU_OLDER);
const ukNow = grantRate(UK.pakistan.now);
const EU = total('y2025');
const EU_BEFORE = total('y2024');
const whole = (s: string) => Math.round(Number.parseFloat(s));
const usNow = Math.round(100 - US_REFUSED.pakistan2025);
const usBefore = Math.round(100 - US_REFUSED.pakistan2024);
const pk = countries.Pakistan;
const i = YEARS.length - 1;
const canadaVisits = count(pk.v[i] ?? 0);

export const metadata: Metadata = {
  title: 'Visit Visa Ratio from Pakistan by Country 2026',
  description: `Visit visa ratio from Pakistan, official figures: UK ${ukNow}%, Australia ${Math.round(AU[1])}%, Schengen ${whole(approved(EU))}%, USA ${usNow}%, Ireland ${grantRate(IE)}%, New Zealand ${grantRate(NZ)}%. Canada prints none.`,
  alternates: { canonical: '/visit-visa-ratio-pakistan' },
};

const Bold = ({ children }: { children: string }) => <strong className="text-ink-900">{children}</strong>;
const Label = ({ country, period }: { country: string; period: string }) => (
  <>
    {country}
    <span className="block font-normal text-ink-500">{period}</span>
  </>
);

const FAQS = [
  {
    q: 'Which country gives the most visit visas to Pakistanis?',
    a: `The UK, in the figures we found: ${count(UK.pakistan.now.granted)} visit visas in the year to September 2026. The Schengen offices in Pakistan together gave ${count(EU.issued)} in 2025, and Canada gave Pakistanis ${canadaVisits} from ${SO_FAR}. A high number mostly means that many people applied.`,
  },
  {
    q: 'Which country refuses the most visit visas from Pakistan?',
    a: `By share, Denmark, among the countries on this page: its embassy in Islamabad approved only ${approved(SCHENGEN_PK.denmark.y2025)} of its decisions in 2025. Outside Europe, New Zealand is lowest, with ${grantRate(NZ_YEAR)}% approved in the year to June 2026. By number it is the UK, with ${count(UK.pakistan.now.refused)} refusals, because far more people apply there.`,
  },
  {
    q: 'What is the visit visa ratio for Turkey or Japan from Pakistan?',
    a: 'We looked and found no official count of refusals for Pakistanis from either country, so we give no ratio. If someone quotes you one, ask which government page it comes from.',
  },
  {
    q: 'Do these ratios include work and study visas?',
    a: 'No. They are for short visits, although Ireland’s short-stay figure also includes short courses of up to 90 days. Study visas have their own figures, and they are very different.',
  },
  {
    q: 'Will a refusal from one country spoil my visa for another?',
    a: 'A refusal is not usually a ban, but many forms ask about it and you must answer truthfully. Hiding it can do more harm than the refusal. Fix the reason first, then apply for a trip you really want to make.',
  },
  {
    q: 'When do the new visa ratios come out?',
    a: 'The UK publishes every three months, next about late February 2027. The Schengen figures for 2026 are due about May 2027. Australia reports twice a year, the USA once a year, and Ireland updates its file monthly.',
  },
  {
    q: 'Pakistan se kis country ka visa asani se milta hai?',
    a: `Kisi bhi mulk ka visit visa asani se nahi milta. Sarkari figures ke mutabiq UK ne Pakistaniyon ke ${ukNow}% faislon mein visa diya, Europe (Schengen) ne ${whole(approved(EU))}%, America ne ${usNow}% aur New Zealand ne ${grantRate(NZ)}%. Yeh pehle apply karne walon ka result hai, aap ka chance nahi.`,
  },
];

export default function VisitVisaRatioPage() {
  return (
    <>
      <PageHero
        eyebrow="Official figures · Visit visas"
        title={
          <>
            Visit visa ratio from Pakistan by country: <span className="text-gold-300">what each government really counted</span>
          </>
        }
        subtitle={`Seven official results in one table, and the reason Canada has none. Read at the source on ${CHECKED}.`}
      >
        <WhatsAppCta intent={{ service: SERVICE.VISIT_VISA, page: PAGE, message: 'Hi, I’d like to ask about a visit visa.' }}>Ask about a visit visa</WhatsAppCta>
        <Link href="/europe/easiest-schengen-visa-pakistan" className="btn btn-ghost">
          Europe, country by country
        </Link>
      </PageHero>
      <ShortAnswer question="What is the visit visa ratio from Pakistan?">
        In the newest official figures, the UK approved {ukNow}% of its visit visa decisions for Pakistanis, the Schengen offices in Pakistan{' '}
        {whole(approved(EU))}%, the USA {usNow}%, Ireland {grantRate(IE)}% and New Zealand {grantRate(NZ)}%. Australia approved {Math.round(AU[1])}% of tourist visas in
        April to June 2026, but less than {Math.ceil(auHigh)}% in the year before. Canada publishes no visit visa ratio. This is not a ranking, or your own chance.
      </ShortAnswer>
      <OnThisPage path="/visit-visa-ratio-pakistan" />

      <Section tone="paper">
        <SectionHeading
          eyebrow="The full table"
          title="What is the visit visa ratio for Pakistanis in each country?"
          subtitle={`For Pakistanis, the newest official visit visa ratios run from ${grantRate(NZ)}% approved in New Zealand to ${ukNow}% in the UK and Australia.`}
        />
        <NumberTable
          caption="Visit visa ratio for Pakistanis by country, newest official period"
          columns={['Country and period', 'Approved', 'Refused', 'Ratio', 'Before']}
          rows={[
            {
              label: <Label country="UK" period="Year to September 2026" />,
              cells: [count(UK.pakistan.now.granted), count(UK.pakistan.now.refused), <Bold key="r">{`${ukNow}%`}</Bold>, `${grantRate(UK.pakistan.before)}%`],
            },
            {
              label: <Label country="Australia" period="April to June 2026, tourists" />,
              cells: ['Not given', 'Not given', <Bold key="r">{`${Math.round(AU[1])}%`}</Bold>, `${Math.round(AU_BEFORE[1])}%`],
            },
            {
              label: <Label country="Schengen (Europe)" period="Offices in Pakistan, 2025" />,
              cells: [count(EU.issued), count(EU.refused), <Bold key="r">{`${whole(approved(EU))}%`}</Bold>, `${whole(approved(EU_BEFORE))}%`],
            },
            {
              label: <Label country="Norway" period="2025" />,
              cells: [count(NORWAY.visas2025), 'Not given', <Bold key="r">{`${NORWAY.y2025}%`}</Bold>, `${NORWAY.y2024}%`],
            },
            {
              label: <Label country="USA" period="October 2024 to September 2025" />,
              cells: ['Not given', 'Not given', <Bold key="r">{`${usNow}%`}</Bold>, `${usBefore}%`],
            },
            {
              label: <Label country="Ireland" period={IE.period} />,
              cells: [count(IE.granted), count(IE.refused), <Bold key="r">{`${grantRate(IE)}%`}</Bold>, `${grantRate(IRELAND[2])}%`],
            },
            {
              label: <Label country="New Zealand" period={NZ.period} />,
              cells: [count(NZ.granted), count(NZ.refused), <Bold key="r">{`${grantRate(NZ)}%`}</Bold>, `${grantRate(NZ_YEAR)}%`],
            },
            {
              label: <Label country="Canada" period={SO_FAR} />,
              cells: [canadaVisits, 'Not given', <Bold key="r">None</Bold>, 'None'],
            },
          ]}
        />
        <Prose>
          <p>
            “Ratio” is approved out of approved plus refused, in whole numbers. “Before” is the full year before. For Australia it is the same three months of 2025. Australia
            and Norway print the share themselves, and the USA prints the share refused. The other sums are ours. “Not given” means the report with the ratio does not print
            that number.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading
          eyebrow="Easy visas"
          title="Which country visa is easy to get from Pakistan?"
          subtitle={`No visit visa is easy to get from Pakistan. Even in the UK and Australia, about ${100 - ukNow} of every 100 recent decisions were refusals.`}
        />
        <Prose>
          <p>
            In the table, the UK, Australia and Europe are about one point apart. That is too small a gap to choose a country by. Australia’s figure also covers only three
            months. In the four periods before, it was between {auLow}% and {auHigh}%.
          </p>
          <ul>
            <li>Choose the country you have a real reason to visit: family, an event, business or a holiday you can explain.</li>
            <li>Use a low ratio as a warning: expect hard questions about your money and your return to Pakistan.</li>
            <li>
              In Europe you cannot choose by ratio. You apply to the country that is your main destination, usually where you stay longest. The{' '}
              <Link href="/europe/easiest-schengen-visa-pakistan" className={a}>
                easiest Schengen visa page
              </Link>{' '}
              has all 17 countries.
            </li>
          </ul>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading
          eyebrow="UK, USA and Canada"
          title="What is the visit visa ratio for the UK, USA and Canada from Pakistan?"
          subtitle={`For Pakistanis, the UK approved ${ukNow}% in the year to September 2026 and the USA about ${usNow}% in the year to September 2025. Canada publishes no visit visa ratio.`}
        />
        <Prose>
          <h3>UK visit visa ratio</h3>
          <p>
            The UK granted {count(UK.pakistan.now.granted)} visit visas to Pakistanis and refused {count(UK.pakistan.now.refused)}. A year earlier the share was{' '}
            {grantRate(UK.pakistan.before)}%. The{' '}
            <Link href="/uk/visit-visa-pakistan" className={a}>
              UK visit visa guide
            </Link>{' '}
            has the documents and the refusal reasons.
          </p>
          <h3>USA visit visa ratio</h3>
          <p>
            The USA refused {US_REFUSED.pakistan2025}% of Pakistani visitor visa applicants from October 2024 to September 2025, up from {US_REFUSED.pakistan2024}% the year
            before. We found no newer table on {CHECKED}. See the{' '}
            <Link href="/usa/visit-visa-pakistan" className={a}>
              USA visit visa guide
            </Link>
            .
          </p>
          <h3>Canada visit visa ratio</h3>
          <p>
            IRCC, Canada’s immigration department, does not publish how many visit visa applications it decided for each country. So a ratio cannot be worked out. It says
            it approved {canadaVisits} visitor visas for Pakistanis from {SO_FAR}, against {count(pk.v[i - 1] ?? 0)} in all of {YEARS[i - 1]}.
          </p>
          <p>
            Its other counts mix visits, study, work and extensions. Of all those it finished from {SO_FAR}, {shareOf('Pakistan', LATEST)}% were approved. The rest were
            refused or withdrawn. Read the{' '}
            <Link href="/canada-visa-ratio-pakistan" className={a}>
              Canada visa ratio page
            </Link>{' '}
            before you trust any other number.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading
          eyebrow="Europe"
          title="What is the Europe visit visa ratio from Pakistan?"
          subtitle={`Schengen offices in Pakistan approved ${approved(EU)} of the visit visas they decided in 2025, up from ${approved(EU_BEFORE)} in 2024.`}
        />
        <Prose>
          <p>
            Countries differ a lot. Germany approved {approved(SCHENGEN_PK.germany.y2025)} and Denmark {approved(SCHENGEN_PK.denmark.y2025)}. The{' '}
            <Link href="/europe/easiest-schengen-visa-pakistan" className={a}>
              full Schengen list
            </Link>{' '}
            shows every office for both years.
          </p>
          <h3>Norway visit visa ratio</h3>
          <p>
            Norway approved {NORWAY.y2025}% of first applications for visit visas from Pakistani citizens in 2025, by its own count. Its immigration directorate, UDI,
            lists {count(NORWAY.visas2025)} visas given in <Out href={SRC.norway}>2025</Out>, and {count(NORWAY.visas2026)} from January to November 2026, with no share yet.
            Norway has no row for Pakistan in the European file, so it is not inside the {approved(EU)}.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading
          eyebrow="Australia"
          title="What is the Australia visit visa ratio for Pakistan?"
          subtitle={`Australia approved ${AU[1]}% of the tourist visas it decided for Pakistanis from April to June 2026, up from ${AU_BEFORE[1]}% in the same months of 2025.`}
        />
        <NumberTable
          caption="Australian visitor visa grant rates for Pakistani citizens, by three-month period"
          columns={['Period', 'Tourist', 'Sponsored family', 'Tourist, all countries']}
          rows={AUSTRALIA.map(([period, tourist, family, all]) => ({
            label: period,
            cells: [<Bold key="t">{`${tourist}%`}</Bold>, `${family}%`, `${all}%`],
          }))}
        />
        <Prose>
          <p>
            These shares are printed in the <Out href={SRC.australia}>Department of Home Affairs report</Out> to 30 June 2026. “Sponsored family” is the visit visa where
            someone in Australia, usually a relative, sponsors the visitor. The report does not say how many Pakistani files it counted. Our{' '}
            <Link href="/visit-visa/australia" className={a}>
              Australia visit visa guide
            </Link>{' '}
            has the fee and the documents.
          </p>
        </Prose>
      </Section>

      <MidPagePrompt />

      <Section tone="alt">
        <SectionHeading
          eyebrow="Ireland and New Zealand"
          title="What is the Ireland and New Zealand visit visa ratio from Pakistan?"
          subtitle={`Ireland approved ${grantRate(IE)}% of short-stay visa decisions for Pakistanis from January to October 2026. New Zealand approved ${grantRate(NZ)}% from July to November 2026.`}
        />
        <NumberTable
          caption="Short-stay visa decisions for Pakistanis in Ireland and visitor visa decisions in New Zealand"
          columns={['Country and period', 'Approved', 'Refused', 'Ratio']}
          rows={[
            ...IRELAND.map((r) => ({
              label: <Label country="Ireland" period={r.period} />,
              cells: [count(r.granted), count(r.refused), <Bold key="r">{`${grantRate(r)}%`}</Bold>],
            })),
            ...NEW_ZEALAND.map((r) => ({
              label: <Label country="New Zealand" period={r.period} />,
              cells: [count(r.granted), count(r.refused), <Bold key="r">{`${grantRate(r)}%`}</Bold>],
            })),
          ]}
        />
        <Prose>
          <p>
            For all nationalities together, New Zealand approved 89% in the year to June 2026, against {grantRate(NZ_YEAR)}% for Pakistanis.
          </p>
          <p>
            We give these figures for information. For Ireland, you apply online on the{' '}
            <Out href={SRC.irelandApply}>Irish government’s visa page</Out>. For New Zealand, apply on the{' '}
            <Out href="https://www.immigration.govt.nz/">Immigration New Zealand site</Out>.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading
          eyebrow="Read it with care"
          title="Why can you not compare these visa ratios directly?"
          subtitle="Each government counts a different group of people from Pakistan, and a different kind of “refused”. So 50% in one country is not 50% in another."
        />
        <CompareTable
          caption="What each country’s visit visa figure for Pakistan counts"
          columns={['Country', 'Who is counted', 'What to watch']}
          rows={[
            { label: 'UK', cells: ['Pakistani nationals, wherever they applied', 'Withdrawn applications are left out'] },
            { label: 'USA', cells: ['Pakistani nationals, wherever they applied', 'If you are refused and then approved in the same year, you count as approved'] },
            {
              label: 'Schengen',
              cells: [
                'Everyone who applied at an office in Pakistan',
                <>
                  The <Out href={SRC.schengenNote}>“not issued” number</Out> also holds files that were stopped before a decision
                </>,
              ],
            },
            { label: 'Australia', cells: ['Pakistani citizens', 'The tourist figure can include people already in Australia'] },
            { label: 'Ireland', cells: ['Pakistani nationals', 'Appeals that were won are added to the approved side'] },
            {
              label: 'New Zealand',
              cells: ['Holders of Pakistani passports', 'It covers every kind of visitor visa, and “declined” also includes some applications people withdrew'],
            },
            { label: 'Norway', cells: ['Pakistani citizens, first decision only', 'It prints the share, not the number refused'] },
            { label: 'Canada', cells: ['Pakistani nationals', 'Visits, study, work and extensions are mixed together, and withdrawn files are counted'] },
          ]}
        />
        <div className="mx-auto mt-10 max-w-3xl">
          <Callout title="The ratio is not your chance">
            <p>It mixes business travellers with many old visas, families and first-time visitors. Your file is decided on its own facts.</p>
          </Callout>
        </div>
      </Section>

      <Section tone="alt">
        <SectionHeading
          eyebrow="Our part"
          title="How do we help with a visit visa?"
          subtitle="You can apply without us. People in Pakistan come to us after a refusal, or when their papers are not simple."
        />
        <VisitHelp>
          <li>We do not send people to a country because its ratio looks good. The trip has to be real.</li>
        </VisitHelp>
        <OtherVisits path="/visit-visa-ratio-pakistan" />
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about visit visa ratios?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
      </Section>

      <Section tone="alt" size="sm">
        <SectionHeading eyebrow="Read it at the source" title="Where do these visit visa figures come from?" subtitle={`We read these on ${CHECKED}. If one has changed, follow it, not us.`} />
        <Prose>
          <ul>
            <li>
              UK: <Out href={UK.source}>Home Office immigration statistics</Out>, published {UK.published}
            </li>
            <li>
              USA: State Department refusal rates for B visas, <Out href={US_SRC.refusals2025}>2025</Out> and <Out href={US_SRC.refusals2024}>2024</Out>
            </li>
            <li>
              Schengen: <Out href={SCHENGEN_SRC.stats}>European Commission visa statistics</Out>, files for 2024 and 2025
            </li>
            <li>
              Norway: UDI visit visas by citizenship, <Out href={SRC.norway}>2025</Out>, <Out href={SRC.norway2024}>2024</Out> and{' '}
              <Out href={SRC.norway2026}>January to November 2026</Out>
            </li>
            <li>
              Australia: Home Affairs, <Out href={SRC.australia}>Visitor visa program report</Out> to 30 June 2026, tables 3.02 and 3.03
            </li>
            <li>
              Ireland: Department of Justice, <Out href={SRC.ireland}>visa decisions by nationality</Out>, to 31 October 2026
            </li>
            <li>
              New Zealand: Immigration New Zealand, <Out href={SRC.newZealand}>visitor visa applications decided</Out>, prepared 10 December 2026
            </li>
            <li>
              Canada: IRCC, <Out href={DATASET}>monthly open data</Out>, explained on our{' '}
              <Link href="/canada-visa-ratio-pakistan" className={a}>
                Canada page
              </Link>
            </li>
          </ul>
          <p>
            Going to study instead? See the{' '}
            <Link href="/study-visa-ratio-pakistan" className={a}>
              study visa ratio by country
            </Link>
            .
          </p>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <ReviewedBy updated={CHECKED} />
        </div>
      </Section>

      <CTASection
        eyebrow="Your file, not the average"
        title="Planning a visit abroad?"
        subtitle="Tell us where you want to go, who is paying and whether you have been refused before. We will tell you what your file needs."
        page={PAGE}
        service={SERVICE.VISIT_VISA}
        targetCountry="Not decided"
        waMessage="Hi, I read about visit visa ratios and I’d like to ask about a visit visa."
      />
    </>
  );
}
