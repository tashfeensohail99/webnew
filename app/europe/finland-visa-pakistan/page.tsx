import type { Metadata } from 'next';
import Link from 'next/link';
import { CompareTable } from '@/components/CompareTable';
import { MidPagePrompt } from '@/components/MidPagePrompt';
import { NumberTable } from '@/components/NumberTable';
import { OnThisPage } from '@/components/OnThisPage';
import { Out, textLink as a } from '@/components/Out';
import { OtherVisits, VisitButtons, VisitCta, VisitHelp } from '@/components/VisitGuide';
import { ReviewedBy } from '@/components/ReviewedBy';
import { PageHero, Section, SectionHeading, Callout, FAQ, Prose, ShortAnswer } from '@/components/ui';
import { SCHENGEN_FEE as F, SCHENGEN_SRC } from '@/lib/abroad-fees';
import { SCHENGEN_PK, approved } from '@/lib/schengen-pk';
import { FINLAND, STUDY_CHECKED, STUDY_SRC, last, num, share } from '@/lib/study-ratios';
import { eurInPkr } from '@/lib/visit-fees';

/**
 * Finland visa from Pakistan (batch 57, 31 December 2026).
 *
 * Read that day:
 * - Finnish foreign ministry: the closing notice (26 May 2026), “Finland does not have a
 *   mission in Pakistan”, permits through Doha, the Doha notice of 2 July 2026 (the Doha
 *   news list, in an Internet Archive copy of 1 November 2026, has nothing later), and its
 *   general visa page (€50 a day, 30-day review of decisions made by Finnish missions);
 * - finlandvisa.fi, Finland's own form site: Pakistan is not in its list of countries;
 * - the Dutch foreign ministry (netherlandsworldwide.nl): its centres in Pakistan take
 *   Finland applications; fees, waiting time, objections;
 * - VFS Global for the Netherlands in Pakistan, “also representing Finland”: the centre
 *   page, service fee €27 (PKR 8,182). An older VFS page still says PKR 7,718;
 * - Finnish statute book (finlex.fi): decree 1511/2026, permit fees for 2027; act
 *   1231/2026, new student rules from 5 April and 4 October 2027. Read in Finnish and
 *   checked against the Swedish text on 1 January 2027;
 * - VFS Global in Doha: permit centre and its €20 charge (its permit fees are still 2026's);
 * - European Commission: money per day by country, 8 June 2026.
 *
 * migri.fi showed a bot check, so the €9,600 is from an Internet Archive copy of
 * 17 September 2026. RE-READ in January 2027. The study figures are in
 * lib/study-ratios.ts (Finnish Immigration Service, read 16 December 2026).
 *
 * Ours: the rupee guide, the totals, the sums per trip and the approval shares. The firm
 * sells visit visas only, so study and work say where to apply and stop. RE-CHECK
 * MONTHLY: the Doha notice, the service fee, and the amount for students, which the
 * Finnish government sets by decree under the new act.
 */
export const metadata: Metadata = {
  title: { absolute: 'Finland Visa from Pakistan: Where to Apply, Price, Ratio' },
  description:
    'Finland visa from Pakistan: the Islamabad embassy closed on 16 June 2026. Apply at the Dutch visa centre for a visit. Price in rupees, funds and study route.',
  alternates: { canonical: '/europe/finland-visa-pakistan' },
};

const PAGE = 'finland-visa';
const CHECKED = '31 December 2026';
const D = SCHENGEN_PK.netherlands;

const FA = 'https://finlandabroad.fi/web';
const NW = 'https://www.netherlandsworldwide.nl';
const S = {
  closed: `${FA}/pak/current-affairs/-/asset_publisher/h5w4iTUJhNne/content/suomen-islamabadin-suurlahetysto-sulkeutuu-16.6.2026/384951`,
  permits: `${FA}/pak/residence-permits-to-finland`,
  honorary: `${FA}/pak/honorary-consulates`,
  visit: 'https://um.fi/visa-to-visit-finland',
  formSite: 'https://finlandvisa.fi/checklist',
  apply: `${NW}/visa-the-netherlands/schengen-visa/apply-pakistan`,
  fees: `${NW}/consular-fees/pakistan`,
  time: `${NW}/visa-the-netherlands/waiting-time-after-visa-application`,
  refused: `${NW}/visa-the-netherlands/objecting-refuse-application`,
  form: 'https://consular.mfaservices.nl/schengen-visa/short-stay?lang=en',
  vfs: 'https://visa.vfsglobal.com/pak/en/nld/',
  centre: 'https://visa.vfsglobal.com/pak/en/nld/attend-centre/islamabad',
  checklist:
    'https://visa.vfsglobal.com/one-pager/netherlands/pakistan/english/pdf/checklist-visa-application-tourism-and-visiting-family-or-friends-pakistan.pdf',
  daily: 'https://home-affairs.ec.europa.eu/document/download/9bf9a98f-3bd1-4e14-9b39-c9087a08a32f_en?filename=Reference_amounts_table.pdf',
  fees2027: 'https://www.finlex.fi/fi/lainsaadanto/saadoskokoelma/2026/1511',
  students2027: 'https://www.finlex.fi/fi/lainsaadanto/saadoskokoelma/2026/1231',
  doha: 'https://www.vfsglobal.com/one-pager/finland/qatar/residencepermit/english/index.html',
  money: 'https://web.archive.org/web/20260917025500/https://migri.fi/en/income-requirement-for-students',
} as const;

/** The Dutch visa centre's charge per application, as on its centre page. */
const SERVICE_FEE = { eur: 27, pkr: '8,182' } as const;
const DAY = 50;
const TRIPS = [7, 14, 30];
/** First residence permits, euros, 1 January to 31 December 2027: online and on paper. */
const PERMIT: [string, number, number][] = [
  ['Study', 670, 900],
  ['Work, with a labour market check', 1000, 1300],
  ['Work, without that check', 530, 550],
];
const DOHA_FEE = 20;
const STUDY_YEAR = 9600;
const euro = (n: number) => `€${n.toLocaleString('en-GB')}`;
const now = last(FINLAND);

const FAQS = [
  {
    q: 'Finland ka visa kitne ka hai?',
    a: `Finland ke visit visa ki fee €${F.adult} hai, yani ${eurInPkr(F.adult).replace('about', 'taqreeban')}. VFS centre ki service fee PKR ${SERVICE_FEE.pkr} is ke ilawa hai. 6 se 11 saal ke bachon ki visa fee €${F.child} hai. Visa na lage to fee wapas nahi milti.`,
  },
  {
    q: 'How long does a Finland visa take from Pakistan?',
    a: 'The Dutch foreign ministry says 18 to 21 calendar days on average, and up to 45 for some files. The days count from when it receives your papers. Apply up to six months before the trip.',
  },
  {
    q: 'Can an honorary consul of Finland give me a visa?',
    a: 'No. Finland says its honorary consuls and consulates cannot grant visas. In Pakistan a visit visa goes through the Dutch visa centre.',
  },
  {
    q: 'Can I go to Finland on a visit visa and apply for a residence permit there?',
    a: 'No. Finland tells you to apply for the permit before you arrive. It says a visit visa cannot be given to someone who is coming to get a permit or to wait for one. That rule covers family members too.',
  },
  {
    q: 'Can I visit Finland on a visa from another Schengen country?',
    a: 'Yes, if it is a normal Schengen visa that is still valid. You must have applied to the country where you spend the most days. If that is Finland, apply for a Finland visa.',
  },
  {
    q: 'Does Finland give a job seeker visa to people in Pakistan?',
    a: 'We found no such visa on the official pages we read. For an ordinary job, a Finnish employer must offer you the work first. Then you apply online for a residence permit and prove your identity in Doha.',
  },
];

export default function FinlandVisaPage() {
  return (
    <>
      <PageHero
        eyebrow="Finland · Visas from Pakistan"
        title={
          <>
            Finland visa from Pakistan: <span className="text-gold-300">where to apply now that the embassy is closed</span>
          </>
        }
        subtitle={`From the Finnish and Dutch governments, their visa centres and Finnish law, read on ${CHECKED}.`}
      >
        <VisitButtons page={PAGE} country="Finland" />
      </PageHero>
      <ShortAnswer question="How do you get a Finland visa from Pakistan?">
        Finland closed its embassy in Islamabad on 16 June 2026. For a visit of up to 90 days, apply at the Dutch visa centre in Islamabad, Lahore or Karachi. The fee is €
        {F.adult}, {eurInPkr(F.adult)}, plus PKR {SERVICE_FEE.pkr} for the centre. Study and work permits start online, with an identity check in Doha.
      </ShortAnswer>
      <OnThisPage path="/europe/finland-visa-pakistan" />

      <Section tone="paper">
        <SectionHeading eyebrow="The embassy" title="Is there a Finland embassy in Pakistan?" />
        <Prose>
          <p>
            No, Finland has had no embassy in Pakistan since 16 June 2026, when the one in Islamabad closed. The <Out href={S.closed}>Finnish notice</Out> splits its work
            between the Netherlands and Finland’s embassy in Doha, Qatar.
          </p>
        </Prose>
        <CompareTable
          caption="Where people in Pakistan apply for Finland since the Islamabad embassy closed"
          columns={['What you need', 'Where you go']}
          rows={[
            { label: 'A visit of up to 90 days', cells: ['The Dutch visa centre, run by VFS Global, in Islamabad, Lahore or Karachi'] },
            { label: 'A residence permit for study, work or family', cells: ['Online first, then the VFS Global centre in Doha'] },
            { label: 'Passport and other help for Finnish citizens', cells: ['The Finnish embassy in Doha'] },
          ]}
        />
        <Prose>
          <p>
            A guide that still sends you to a Finnish embassy in Islamabad is out of date. Do not send papers or money there. Finland has <Out href={S.honorary}>honorary consulates</Out> in
            Lahore and Peshawar, but they <Out href={S.visit}>cannot grant visas</Out>.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Visit visa, step by step" title="How do you apply for a Finland visit visa from Pakistan?" />
        <Prose>
          <p>
            To apply for a Finland visit visa from Pakistan, book an appointment at the Dutch visa centre and hand in your papers in person. The Dutch government{' '}
            <Out href={S.apply}>confirms</Out> that its centres in Pakistan take Finland applications.
          </p>
          <ol>
            <li>Check that Finland is your main stop. If you will spend more days in another Schengen country, apply to that one.</li>
            <li>
              Fill in the <Out href={S.form}>Dutch online form</Out> and print it. Finland’s <Out href={S.formSite}>own form site</Out> did not list Pakistan when we checked.
            </li>
            <li>
              Book with <Out href={S.vfs}>VFS Global</Out>, one appointment for each traveller, up to six months before the trip.
            </li>
            <li>Hand in the papers and passport, give fingerprints, say why you are going to Finland, and pay in cash.</li>
          </ol>
          <p>
            A decision takes 18 to 21 days <Out href={S.time}>on average</Out>, and up to 45. In late December the same page warned of longer waits. The centre addresses and hours are in our{' '}
            <Link href="/europe/netherlands-visa-pakistan" className={a}>
              Netherlands visa guide
            </Link>
            .
          </p>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <Callout title="Book it yourself">
            <p>
              The Dutch government says to book your own appointment, not through an intermediary, and that any other booking offer is a scam. That includes anyone using our
              name.
            </p>
          </Callout>
        </div>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Price" title="What is the Finland visa price in Pakistan?" />
        <Prose>
          <p>
            A Finland visit visa costs €{F.adult} in Pakistan, {eurInPkr(F.adult)}. The visa centre adds €{SERVICE_FEE.eur}, or PKR {SERVICE_FEE.pkr}, for each application.
            That makes {eurInPkr(F.adult + SERVICE_FEE.eur)} for an adult.
          </p>
        </Prose>
        <CompareTable
          caption="Finland visit visa fees for applicants in Pakistan"
          columns={['Applicant', 'Visa fee', 'With the centre’s fee']}
          rows={[
            { label: 'Aged 12 or over', cells: [`€${F.adult}`, `€${F.adult + SERVICE_FEE.eur}, ${eurInPkr(F.adult + SERVICE_FEE.eur)}`] },
            { label: 'Aged 6 to 11', cells: [`€${F.child}`, `€${F.child + SERVICE_FEE.eur}, ${eurInPkr(F.child + SERVICE_FEE.eur)}`] },
            { label: 'Under 6', cells: ['Free', `€${SERVICE_FEE.eur}, PKR ${SERVICE_FEE.pkr}`] },
          ]}
        />
        <Prose>
          <p>
            You pay in rupees at that day’s rate, so our conversions are a guide. The amounts are from the <Out href={S.fees}>Dutch fee list for Pakistan</Out> and the{' '}
            <Out href={S.centre}>centre’s page</Out>. Neither fee comes back after a refusal.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Money and papers" title="How much bank balance do you need for a Finland visa?" />
        <Prose>
          <p>
            Finland asks visitors, Pakistanis included, for at least €{DAY} for each day, {eurInPkr(DAY)}, as <Out href={S.visit}>its foreign ministry</Out> states. The{' '}
            <Out href={S.daily}>EU’s table</Out> says this comes on top of your ticket and your accommodation.
          </p>
        </Prose>
        <NumberTable
          caption="Least daily money for one person visiting Finland, by length of stay"
          columns={['Stay', 'Euros', 'Rupee guide']}
          rows={TRIPS.map((d) => ({ label: `${d} days`, cells: [euro(d * DAY), eurInPkr(d * DAY)] }))}
        />
        <Prose>
          <p>
            The sums are ours, and no balance secures a visa. The <Out href={S.checklist}>centre’s checklist</Out> asks for six months of stamped bank statements, your NTN
            certificate and two years of FBR returns. If you have a job, add three months of payslips, the contract and a leave letter.
            That list is for the Netherlands. The Dutch government <Out href={S.apply}>tells Finland applicants</Out> to check Finland’s own requirements with its embassy.
          </p>
          <p>
            It also asks for a return flight reservation, a booking for the whole stay, your{' '}
            <Link href="/canada-immigration-from-pakistan/nadra-frc" className={a}>
              FRC from NADRA
            </Link>{' '}
            and insurance of at least €30,000. If someone in Finland pays, Finland has its own <Out href={S.visit}>proof of sponsorship form</Out>. Ask the centre which one it
            wants.
          </p>
        </Prose>
      </Section>

      <MidPagePrompt />

      <Section tone="paper">
        <SectionHeading eyebrow="Official results" title="What is the Finland visa ratio for Pakistani applicants?" />
        <Prose>
          <p>
            The Finland study visa ratio for Pakistanis was {share(now)}% from January to November 2026: approvals out of all cases decided. For visit visas there is no Finland figure, only the
            Netherlands’ {approved(D.y2025)} for all its decisions in Pakistan in 2025.
          </p>
        </Prose>
        <NumberTable
          caption="Finnish study permit decisions for Pakistanis"
          columns={['Study permits', 'Approved', 'Refused', 'Expired', 'Ratio']}
          rows={FINLAND.map((r) => ({
            label: r.period,
            cells: [
              num(r.approved),
              num(r.refused),
              num(r.other ?? 0),
              <strong key="s" className="text-ink-900">
                {share(r)}%
              </strong>,
            ],
          }))}
        />
        <Prose>
          <p>
            The study counts are for first permits, from the <Out href={STUDY_SRC.finland}>Finnish Immigration Service</Out>, read on {STUDY_CHECKED}. The ratio leaves out
            the {num(now.other ?? 0)} cases that expired in 2026, against {num(FINLAND[1].other ?? 0)} in all of 2025. The file gives no reason. Read the part about Doha below
            before you apply.
          </p>
          <p>
            The visit visa figure is from the <Out href={SCHENGEN_SRC.stats}>European Commission</Out>. It was {approved(D.y2024)} in 2024. It covers every trip the Dutch
            office decided, so it is the Netherlands’ figure and not Finland’s. Both describe past applicants, not your chances.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Study and work" title="How do Pakistanis apply for a Finland study or work permit?" />
        <Prose>
          <p>
            Pakistanis apply for a Finland residence permit online, on the Enter Finland site. They must then prove their identity at the{' '}
            <Out href={S.permits}>VFS Global centre in Doha</Out> within three months. No office in Pakistan does this check.
          </p>
          <p>
            <strong>Doha is the hard part.</strong> Pakistanis have needed a Qatar visa in advance since 31 March 2026. On 2 July 2026 Finland said applicants{' '}
            <Out href={STUDY_SRC.finlandDoha}>could not travel there</Out>, because Qatar had not yet decided their visas. It said no other place was available. We found no later notice. Ask the Doha
            centre before you pay a university or for a permit.
          </p>
          <p>
            If you have already applied and will miss the three months, tell the Finnish Immigration Service. Use “Send additional information” on Enter Finland, as that notice says.
          </p>
        </Prose>
        <NumberTable
          caption="Finland first residence permit fees from 1 January 2027"
          columns={['Permit', 'Online', 'On paper', 'Online, in rupees']}
          rows={PERMIT.map(([label, online, paper]) => ({ label, cells: [euro(online), euro(paper), eurInPkr(online)] }))}
        />
        <Prose>
          <p>
            These are the <Out href={S.fees2027}>fees for 2027</Out>, in force from 1 January. The Doha centre <Out href={S.doha}>adds €{DOHA_FEE}</Out>. Its page still showed the 2026 permit fees
            when we read it. Most first permits for work need a confirmed job.
          </p>
          <p>
            Students must also show money. The immigration service asked for {euro(STUDY_YEAR)} for a year, {eurInPkr(STUDY_YEAR)}, in the student’s own account, on top of
            tuition. That is from a <Out href={S.money}>copy of its page</Out> saved on 17 September 2026, so check it again.
          </p>
          <p>
            A <Out href={S.students2027}>new Finnish law</Out> changes the student rules in 2027:
          </p>
          <ul>
            <li>
              <strong>From 5 April 2027</strong>, a husband, wife or child can usually apply only after the student has lived in Finland for a year.
              An application handed in before that date follows the old rule.
            </li>
            <li>
              <strong>From 4 October 2027</strong>, the tuition must be paid and the language level shown before the permit is given.
            </li>
          </ul>
          <p>
            We do not handle Finnish study or work permits. To compare countries, see the{' '}
            <Link href="/study-visa-ratio-pakistan" className={a}>
              study visa figures
            </Link>
            .
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Refusals" title="What can you do if your Finland visa is refused in Pakistan?" />
        <Prose>
          <p>
            If the Dutch office refuses a Finland visa in Pakistan, its decision letter says how to challenge it. The Dutch rule is an objection within{' '}
            <Out href={S.refused}>four weeks</Out> of the date on the letter.
          </p>
          <p>
            Finland’s own review costs €255 and is for decisions made by a <Out href={S.visit}>Finnish mission</Out>. Read the letter to see who decided. If your trip is
            soon, the Dutch government says a new application is the best option. Our article on{' '}
            <Link href="/blog/schengen-visa-refusals-pakistan-2025" className={a}>
              Schengen refusals
            </Link>{' '}
            explains each reason.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Our part" title="How do we help with a Finland visit visa?" subtitle="Visit visas only. You can apply without us." />
        <VisitHelp>
          <li>We do not sell appointments. You book your own with VFS Global, and we prepare the file with you.</li>
        </VisitHelp>
        <OtherVisits path="/europe/finland-visa-pakistan" />
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about the Finland visa?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
      </Section>

      <Section tone="alt" size="sm">
        <SectionHeading eyebrow="Read it at the source" title="Where does this information come from?" subtitle={`We read these on ${CHECKED}. If one has changed, follow it, not us.`} />
        <Prose>
          <ul>
            <li>
              Finnish foreign ministry: <Out href={S.closed}>embassy closed</Out> (26 May 2026), <Out href={S.permits}>residence permits from Pakistan</Out>,{' '}
              <Out href={STUDY_SRC.finlandDoha}>Doha notice</Out> (2 July 2026) and <Out href={S.visit}>visiting Finland</Out>
            </li>
            <li>
              Dutch foreign ministry: <Out href={S.apply}>applying in Pakistan</Out>, <Out href={S.fees}>fees</Out>, <Out href={S.time}>waiting time</Out> and{' '}
              <Out href={S.refused}>refusals</Out>
            </li>
            <li>
              VFS Global: the <Out href={S.vfs}>Dutch centre in Pakistan</Out>, which also represents Finland, and the <Out href={S.doha}>Finnish centre in Doha</Out>
            </li>
            <li>
              Finnish law, in Finnish: <Out href={S.fees2027}>decree 1511/2026</Out> on fees (29 December 2026) and <Out href={S.students2027}>act 1231/2026</Out> on students
              (17 December 2026)
            </li>
            <li>
              European Commission: <Out href={S.daily}>money per day by country</Out> (8 June 2026) and the <Out href={SCHENGEN_SRC.stats}>2024 and 2025 visa figures</Out>
            </li>
          </ul>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <ReviewedBy updated={CHECKED} />
        </div>
      </Section>
      <VisitCta page={PAGE} country="Finland" />
    </>
  );
}
