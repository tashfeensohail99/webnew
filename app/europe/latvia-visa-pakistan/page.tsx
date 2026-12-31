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
import { SCHENGEN_SRC } from '@/lib/abroad-fees';
import { approved, total } from '@/lib/schengen-pk';
import { EU_GRANTS, STUDY_SRC } from '@/lib/study-ratios';
import { GERMANY_RESULT as R, GERMANY_SRC as DE, eurInPkr } from '@/lib/visit-fees';

/**
 * Latvia visa from Pakistan (batch 57, 31 December 2026).
 *
 * Read that day:
 * - Latvian foreign ministry (mfa.gov.lv): who issues visas for Latvia in each country
 *   (25 June 2026), fees (2 January 2025), documents and money (30 December 2026), times
 *   (16 September 2026), the entry declaration (19 May 2026) and the list of embassies;
 * - Cabinet Regulation 725 (likumi.lv): Annex 2 puts Pakistan under the embassy in the
 *   UAE for long-stay visas. In force until 1 December 2027;
 * - eta.gov.lv, the declaration itself: it names Schengen visas issued by other countries;
 * - Latvian migration office (pmlp.gov.lv): employment, invitations, fees, subsistence;
 * - the embassy in Abu Dhabi. Its site has been down for a move since 26 October 2026, so
 *   its student steps are from Internet Archive copies of 4 and 17 September 2026 (the
 *   pages themselves say 17 November 2023 and 3 June 2024). RE-READ when the site is back.
 *   It splits long stays: permit requests at the embassy in person, D visas at VFS Global
 *   in the UAE, whose checklists ask for a UAE residence permit;
 * - the EU's list of visa offices (10 December 2026): Latvia is DE in Islamabad and Karachi;
 * - Germany's facts are in lib/visit-fees.ts and on /europe/germany-visa-pakistan. None of
 *   Germany's visa pages mentions Latvia, and the page says so;
 * - European Commission: money per day by country, 8 June 2026 (Germany €45). It still
 *   shows Latvia's old monthly wage, €700; the ministry's own page says €820;
 * - Eurostat: study authorisations (lib/study-ratios.ts) and first permits for work,
 *   migr_resfirst, updated 23 November 2026. Grants only: never turn them into a ratio.
 *
 * Ours: the rupee guide, the sums per trip and the advice to plan on Germany's daily
 * amount, and twelve months of the student minimum. The firm sells visit visas only, so
 * work and study say where to apply and stop.
 * RE-CHECK MONTHLY: the ministry's list, its fees page and the embassy's site.
 */
export const metadata: Metadata = {
  title: { absolute: 'Latvia Visa from Pakistan: Embassy, Price, Work Visa' },
  description:
    'Latvia visa from Pakistan: there is no Latvian embassy here, so Germany takes visit visas. The €90 price in rupees, bank balance, work and study routes.',
  alternates: { canonical: '/europe/latvia-visa-pakistan' },
};

const PAGE = 'latvia-visa';
const CHECKED = '31 December 2026';

const MFA = 'https://www.mfa.gov.lv/en';
const OCMA = 'https://www.pmlp.gov.lv/en';
const S = {
  who: `${MFA}/diplomatic-and-consular-missions-other-schengen-member-states-issuing-visas-enter-latvia`,
  applying: `${MFA}/applying-visa`,
  fees: `${MFA}/visa-application-fees`,
  documents: `${MFA}/documents-required-apply-visa`,
  times: `${MFA}/processing-visa-applications-and-prior-consultation`,
  consultation: `${MFA}/prior-consultation-0`,
  declaration: `${MFA}/electronic-travel-declaration`,
  embassies: `${MFA}/latvias-embassies-and-consulates`,
  sitesDown: `${MFA}/article/websites-latvian-embassies-and-missions-temporarily-unavailable`,
  law725:
    'https://likumi.lv/ta/en/en/id/214846-regulations-regarding-the-territorial-competence-of-diplomatic-and-consular-missions-of-the-republic-of-latvia-for-requesting-visas',
  eta: 'https://eta.gov.lv/en/',
  employment: `${OCMA}/employment-foreigners`,
  workVisa: `${OCMA}/visa-right-employment`,
  invitation: `${OCMA}/approval-letter-invitation`,
  employer: `${OCMA}/employer-invites-foreigner`,
  permitFee: `${OCMA}/state-fee-issuing-residence-permit`,
  money: `${OCMA}/necessary-subsistence-0`,
  uaeStudy:
    'https://web.archive.org/web/20260917025456/https://www2.mfa.gov.lv/en/uae/consular-information/how-to-apply-for-a-residence-permit-and-a-long-term-visa-for-studies-in-latvia',
  uaeEntry: 'https://web.archive.org/web/20260904165157/https://www2.mfa.gov.lv/en/uae/consular-information/entry-in-latvia-aae-eng',
  uaeBook: 'https://pieraksts.mfa.gov.lv/en/uited-arab-emirates',
  vfsUae: 'https://visa.vfsglobal.com/one-pager/Latvia/UAE/english/',
  euList: 'https://home-affairs.ec.europa.eu/document/download/0a7b7e97-075c-4c1a-ba13-2be7532972c1_en',
  daily: 'https://home-affairs.ec.europa.eu/document/download/9bf9a98f-3bd1-4e14-9b39-c9087a08a32f_en?filename=Reference_amounts_table.pdf',
  workPermits: 'https://ec.europa.eu/eurostat/databrowser/view/migr_resfirst/default/table?lang=en',
} as const;

/** Euros. Latvia's foreign ministry, and the migration office for the residence permit. */
const FEE = { visit: 90, child: 45, long: 90, permit: 160 } as const;
/** Euros a person must have for each day, as set by Latvia and by Germany. */
const DAY = { latvia: 14, germany: 45 } as const;
const MONTHLY = 820;
const AVERAGE_PAY = 1815;
const TRIPS = [7, 14, 30];
/** First residence permits for work given to Pakistanis. Eurostat, grants only. */
const WORK = { y2025: 93, y2024: 29 } as const;
const [, STUDY_2024, STUDY_2025] = EU_GRANTS.find(([country]) => country === 'Latvia')!;

const FAQS = [
  {
    q: 'Latvia ka visa kitne ka hai?',
    a: `Latvia ke visit visa ki fee €${FEE.visit} hai, yani ${eurInPkr(FEE.visit).replace('about', 'taqreeban')}. 6 se 11 saal ke bachon ki fee €${FEE.child} hai. Pakistan mein Latvia ki embassy nahi hai, is liye visit visa ki darkhwast Germany ke daftar mein jama hoti hai.`,
  },
  {
    q: 'How long does a Latvia visa take from Pakistan?',
    a: 'A visit visa usually takes about 14 days after you apply at the German office, and the legal limit is 45 days. The wait for the appointment is extra. A long-stay visa for work or study takes 15 days once all the papers are in, or up to 60 if they need more checks.',
  },
  {
    q: 'Is there a VFS centre for Latvia in Pakistan?',
    a: 'We found none on an official page. Latvia’s foreign ministry sends visitors from Pakistan to the German embassy in Islamabad and the German consulate in Karachi, and both take applications themselves.',
  },
  {
    q: 'Can I visit other countries on a Latvia visa?',
    a: 'Yes, if it is a normal Schengen visa. It covers all 29 Schengen countries for up to 90 days in any 180. Latvia must still be your main stop when you apply.',
  },
  {
    q: 'Can I go to Latvia on a visit visa and then get a work visa?',
    a: 'No. The Latvian migration office says a visa with the right to work must be obtained before you enter Latvia, at a Latvian embassy. A visit visa does not let you take a job.',
  },
  {
    q: 'I live in Dubai or Abu Dhabi. Where do I apply for a Latvia visa?',
    a: 'For a trip of up to 90 days, at Latvia’s visa centre there, run by VFS Global, and not in Pakistan. You need a valid UAE residence permit. Someone in the UAE on a visit visa must apply for a trip like this from their home country.',
  },
];

export default function LatviaVisaPage() {
  return (
    <>
      <PageHero
        eyebrow="Latvia · Visas from Pakistan"
        title={
          <>
            Latvia visa from Pakistan: <span className="text-gold-300">which embassy, what it costs, and the work and study routes</span>
          </>
        }
        subtitle={`From the Latvian foreign ministry, Latvia’s migration office and the German embassy, read on ${CHECKED}.`}
      >
        <VisitButtons page={PAGE} country="Latvia" />
      </PageHero>
      <ShortAnswer question="How do you get a Latvia visa from Pakistan?">
        Latvia has no embassy in Pakistan. For a visit of up to 90 days you apply at Germany’s office in Islamabad or Karachi, depending on your province. The fee is €
        {FEE.visit}, {eurInPkr(FEE.visit)}. For work or study of over 90 days, you apply in the United Arab Emirates, not in Pakistan.
      </ShortAnswer>
      <OnThisPage path="/europe/latvia-visa-pakistan" />

      <Section tone="paper">
        <SectionHeading eyebrow="Where to apply" title="Is there a Latvia embassy in Pakistan?" />
        <Prose>
          <p>
            No, Latvia has no embassy in Pakistan, so Germany’s offices in Islamabad and Karachi take visit visa applications for it. That is on the{' '}
            <Out href={S.who}>Latvian foreign ministry’s list</Out>, updated on 25 June 2026. The <Out href={S.euList}>EU’s list of visa
            offices</Out>, dated 10 December 2026, says the same.
          </p>
        </Prose>
        <CompareTable
          caption="Where people in Pakistan apply for a Latvia visa"
          columns={['Your trip', 'You live in', 'Apply to']}
          rows={[
            { label: 'Visit, up to 90 days', cells: ['Punjab or Khyber Pakhtunkhwa', 'German embassy, Islamabad'] },
            { label: 'Visit, up to 90 days', cells: ['Sindh or Balochistan', 'German consulate, Karachi'] },
            { label: 'Residence permit for work or study', cells: ['Anywhere in Pakistan', 'Latvian embassy, Abu Dhabi, in person'] },
            { label: 'Long-stay (D) visa, over 90 days', cells: ['Anywhere in Pakistan', 'Latvia’s visa centre in the UAE, run by VFS Global'] },
          ]}
        />
        <Prose>
          <p>
            Latvia’s list does not name Islamabad city or Azad Jammu and Kashmir. Germany’s own page puts both under its Islamabad embassy.
          </p>
          <p>
            Germany cannot help with the last two rows. The ministry <Out href={S.applying}>says</Out> other countries’ embassies never issue long-stay visas for Latvia.{' '}
            <Out href={S.law725}>Latvian law</Out> puts Pakistan under the embassy in the United Arab Emirates for those.
          </p>
          <p>
            The split between embassy and centre is from the embassy’s <Out href={S.uaeEntry}>own page</Out>, in a copy saved on 4 September 2026. The{' '}
            <Out href={S.vfsUae}>centre’s checklists</Out> ask for a UAE residence permit. If you live in Pakistan, email the embassy before you travel.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Visit visa, step by step" title="How do you apply for a Latvia visit visa from Pakistan?" />
        <Prose>
          <p>To apply for a Latvia visit visa from Pakistan, join Germany’s free waiting list. You then hand in your papers in person on the date it sends you.</p>
          <ol>
            <li>Check that Latvia is your main stop. If you will spend more days in another Schengen country, apply to that one.</li>
            <li>
              Register once for each traveller, on the <Out href={DE.bookIslamabad}>Islamabad list</Out> or the <Out href={DE.bookKarachi}>Karachi list</Out>. Islamabad
              gives out dates about three weeks before the interview.
            </li>
            <li>
              Fill in the visa form and put your papers in Germany’s order. They are listed in our{' '}
              <Link href="/europe/germany-visa-pakistan" className={a}>
                Germany visa guide
              </Link>
              .
            </li>
            <li>Go in person, give fingerprints and pay in rupees, in cash.</li>
          </ol>
          <p>
            Apply up to six months before the trip. Latvia also puts Pakistan on its <Out href={S.consultation}>list for a deeper check</Out>, so leave more than 15 days.
          </p>
          <p>
            Germany’s visa pages did not mention Latvia when we read them. Ask the embassy or consulate how to show a Latvia trip on the form before you register.
          </p>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <Callout title="After the visa: Latvia’s 48-hour form">
            <p>
              A Pakistani whose Schengen visa was not issued by Latvia must send an online <Out href={S.eta}>Electronic Travel Declaration</Out> at least 48 hours before
              entering. The rules do not mention visas that Germany issues for Latvia. As we read them, you should send it. Fill it in yourself. Someone else may do it only for a child or a
              person who cannot legally act. A missing or false form can bring a penalty.
            </p>
          </Callout>
        </div>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Price" title="What is the Latvia visa price in Pakistan?" />
        <Prose>
          <p>
            A Latvia visit visa costs €{FEE.visit} in Pakistan, {eurInPkr(FEE.visit)}, and children aged 6 to 11 pay half. Under 6 it is free. A long-stay visa is also €
            {FEE.long}.
          </p>
        </Prose>
        <CompareTable
          caption="Latvia visa and residence permit fees, with a rupee guide"
          columns={['What you apply for', 'Fee', 'Rupee guide']}
          rows={[
            { label: 'Visit visa, aged 12 or over', cells: [`€${FEE.visit}`, eurInPkr(FEE.visit)] },
            { label: 'Visit visa, aged 6 to 11', cells: [`€${FEE.child}`, eurInPkr(FEE.child)] },
            { label: 'Long-stay visa, aged 12 or over', cells: [`€${FEE.long}`, eurInPkr(FEE.long)] },
            { label: 'Temporary residence permit, checked within 30 days', cells: [`€${FEE.permit}`, eurInPkr(FEE.permit)] },
          ]}
        />
        <Prose>
          <p>
            The rupee column is our own conversion at the January 2027 rate. The visa fees are from the <Out href={S.fees}>foreign ministry</Out> and the permit fee from the{' '}
            <Out href={S.permitFee}>migration office</Out>. The embassy in Abu Dhabi adds its own charge for taking a permit application.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Money and papers" title="How much bank balance do you need for a Latvia visa?" />
        <Prose>
          <p>
            Latvia asks every visitor, Pakistanis included, for at least €{DAY.latvia} a day, {eurInPkr(DAY.latvia)}, for a stay of up to 30 days. For longer, it is at least €
            {MONTHLY}, {eurInPkr(MONTHLY)}. The <Out href={S.documents}>ministry’s page</Out> was updated on 30 December 2026.
          </p>
        </Prose>
        <NumberTable
          caption="Least money for one person visiting Latvia, by Latvia’s daily amount and by Germany’s"
          columns={['Stay', `Latvia, €${DAY.latvia} a day`, `Germany, €${DAY.germany} a day`]}
          rows={TRIPS.map((d) => ({
            label: `${d} days`,
            cells: [
              `€${d * DAY.latvia}, ${eurInPkr(d * DAY.latvia)}`,
              <strong key="g" className="text-ink-900">
                €{(d * DAY.germany).toLocaleString('en-GB')}, {eurInPkr(d * DAY.germany)}
              </strong>,
            ],
          }))}
        />
        <Prose>
          <p>
            Our suggestion is to plan on the higher column, because a German office reads your file. Germany’s €{DAY.germany} is in the <Out href={S.daily}>EU’s table</Out>{' '}
            of daily amounts. The flight is extra. No balance secures a visa.
          </p>
          <p>
            The German embassy asks for six months of bank statements, three months of salary slips, a hotel booking and a return flight reservation. Your{' '}
            <Link href="/canada-immigration-from-pakistan/nadra-frc" className={a}>
              FRC from NADRA
            </Link>{' '}
            and insurance of at least €30,000 are on the list too. Declare any old refusal.
          </p>
        </Prose>
      </Section>

      <MidPagePrompt />

      <Section tone="paper">
        <SectionHeading eyebrow="Official results" title="What is the Latvia visa ratio for Pakistani applicants?" />
        <Prose>
          <p>
            There is no official Latvia visa ratio for Pakistan, because German offices decide those visit visas. In 2025 they approved {R.all.y2025} of all the short-stay visas
            they decided in Pakistan.
          </p>
        </Prose>
        <NumberTable
          caption="Short-stay visas approved at the German offices in Pakistan, for every destination together"
          columns={['German office', '2025', '2024']}
          rows={[
            { label: 'Islamabad', cells: [R.islamabad.y2025, R.islamabad.y2024] },
            { label: 'Karachi', cells: [R.karachi.y2025, R.karachi.y2024] },
            { label: 'Both together', cells: [<strong key="n" className="text-ink-900">{R.all.y2025}</strong>, R.all.y2024] },
          ]}
        />
        <Prose>
          <p>
            These are Germany’s figures, not Latvia’s. The <Out href={SCHENGEN_SRC.stats}>European Commission’s file</Out> does not say how many were for Latvia. All Schengen
            offices in Pakistan together approved {approved(total('y2025'))} in 2025. The shares describe past applicants, not your chances.
          </p>
          <p>
            For longer stays, only approvals are counted. Latvia gave Pakistanis {STUDY_2025} <Out href={STUDY_SRC.eurostat}>study permits</Out> in 2025 and {STUDY_2024} in 2024. It
            gave {WORK.y2025} first <Out href={S.workPermits}>permits for work</Out> in 2025, up from {WORK.y2024}. Refusals are not in those tables, so no approval ratio can come from them.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Work" title="How can a Pakistani get a Latvia work visa?" />
        <Prose>
          <p>
            To get a Latvia work visa, a Pakistani first needs a Latvian employer whose invitation has been approved in Latvia. Only then do you apply, in the United Arab
            Emirates.
          </p>
          <ol>
            <li>
              The employer lists the job with Latvia’s State Employment Agency. It must stay open for <Out href={S.employment}>at least 10 working days</Out>.
            </li>
            <li>
              The employer files the invitation with the migration office, called OCMA, and pays its fee. OCMA <Out href={S.invitation}>decides within five working days</Out>{' '}
              once the papers are complete, or 10 if it checks further.
            </li>
            <li>
              You apply for a <Out href={S.workVisa}>work visa</Out>, which lasts up to one year, at the visa centre. A longer job needs a residence permit, and that request goes
              to the embassy.
            </li>
          </ol>
          <p>
            Most jobs need an attested education certificate or <Out href={S.employer}>proof of three years’ experience</Out>. The pay must be at least the average for that
            sector, or the minimum its employers and unions agreed. In better-paid sectors the floor is <Out href={S.money}>€{AVERAGE_PAY.toLocaleString('en-GB')} a month</Out>, {eurInPkr(AVERAGE_PAY)}, since 1 April 2026.
          </p>
          <p>
            So the visa never comes before the employer. If someone offers a Latvia work visa with no named employer and no approved invitation, that is not how the official
            process works. We do not handle work visas for Latvia.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Study" title="How do Pakistani students apply for a Latvia study visa?" />
        <Prose>
          <p>
            Pakistani students apply for a residence permit in person at the Latvian embassy in Abu Dhabi, after a Latvian university has filed their invitation. The long-stay
            visa comes after the permit is approved, and those papers go to the visa centre.
          </p>
          <ul>
            <li>
              <strong>Bring:</strong> the invitation number, study contract, past certificates, police certificate, proof of where you will live and proof of money.
            </li>
            <li>
              <strong>Attest first:</strong> Pakistani public documents need an{' '}
              <Link href="/canada-immigration-from-pakistan/mofa-lahore" className={a}>
                apostille from MOFA
              </Link>
              . The embassy does not attest them.
            </li>
            <li>
              <strong>Travel:</strong> you need a valid UAE visa to attend. There is also an interview.
            </li>
            <li>
              <strong>Money:</strong> Latvia’s <Out href={S.money}>general minimum</Out> has been €{MONTHLY} a month since 1 April 2026. In 2024 the embassy asked students for €8,400, twelve
              months at the €700 rate of the time. Twelve months is now €{(MONTHLY * 12).toLocaleString('en-GB')}, {eurInPkr(MONTHLY * 12)}, by our sum. Ask the embassy to confirm it.
            </li>
          </ul>
          <p>
            These steps are from the embassy’s own <Out href={S.uaeStudy}>student page</Out>, dated 3 June 2024, in a copy saved on 17 September 2026. The embassy’s site has been{' '}
            <Out href={S.sitesDown}>down for a move</Out> since October. Confirm by email at consulate.uae@mfa.gov.lv before you book travel. Appointments are on the{' '}
            <Out href={S.uaeBook}>ministry’s booking page</Out>.
          </p>
          <p>
            We do not handle study visas for Latvia. To compare countries, see the{' '}
            <Link href="/study-visa-ratio-pakistan" className={a}>
              study visa figures
            </Link>
            .
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Our part" title="How do we help with a Latvia visit visa?" subtitle="Visit visas only. You can apply without us." />
        <VisitHelp>
          <li>We do not sell appointments. You register on Germany’s free list yourself, and we prepare the file while you wait.</li>
        </VisitHelp>
        <OtherVisits path="/europe/latvia-visa-pakistan" />
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about the Latvia visa?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
      </Section>

      <Section tone="alt" size="sm">
        <SectionHeading eyebrow="Read it at the source" title="Where does this information come from?" subtitle={`We read these on ${CHECKED}. If one has changed, follow it, not us.`} />
        <Prose>
          <ul>
            <li>
              Latvian foreign ministry: <Out href={S.who}>who issues visas for Latvia</Out> (25 June 2026), <Out href={S.fees}>fees</Out> (2 January 2025),{' '}
              <Out href={S.documents}>documents and money</Out> (30 December 2026), <Out href={S.times}>times</Out> (16 September 2026),{' '}
              <Out href={S.declaration}>travel declaration</Out> (19 May 2026) and <Out href={S.embassies}>embassies</Out>
            </li>
            <li>
              Latvian law: <Out href={S.law725}>Regulation 725</Out> on which embassy covers which country
            </li>
            <li>
              Latvian migration office: <Out href={S.employment}>employing foreigners</Out> (19 February 2026), <Out href={S.permitFee}>permit fees</Out> (18 March 2026) and{' '}
              <Out href={S.money}>minimum income</Out> (23 December 2026)
            </li>
            <li>
              Latvian embassy in Abu Dhabi, saved copies: <Out href={S.uaeStudy}>study</Out> and <Out href={S.uaeEntry}>who can apply there</Out>. For people living in the UAE:
              its <Out href={S.vfsUae}>visa centre</Out>, run by VFS Global
            </li>
            <li>
              German missions in Pakistan: <Out href={DE.short}>short-stay visas</Out> and <Out href={DE.general}>fees and times</Out>
            </li>
            <li>
              European Union: <Out href={S.euList}>visa offices and who acts for whom</Out> (10 December 2026), <Out href={S.daily}>money per day</Out> (8 June 2026), <Out href={SCHENGEN_SRC.stats}>visa figures</Out> and{' '}
              <Out href={S.workPermits}>first permits</Out> (23 November 2026)
            </li>
          </ul>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <ReviewedBy updated={CHECKED} />
        </div>
      </Section>
      <VisitCta page={PAGE} country="Latvia" />
    </>
  );
}
