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
import { SCHENGEN_FEE, SCHENGEN_SRC } from '@/lib/abroad-fees';
import { SCHENGEN_PK as C, approved, byApproval, count, total, type SchengenKey, type SchengenYear } from '@/lib/schengen-pk';
import { eurInPkr } from '@/lib/visit-fees';

/**
 * Easiest Schengen visa from Pakistan: the official ratio of every country (batch 57,
 * 31 December 2026). The one owner page for "easiest" and "Schengen visa ratio" searches.
 *
 * Every figure comes from lib/schengen-pk.ts (European Commission consulate files for
 * 2024 and 2025), except Germany's multiple-entry share by office, which is GERMANY_MULTI
 * below, from the same 2025 file. Read again on 31 December 2026:
 * - European Commission, "Applying for a Schengen visa": where to apply;
 * - its quality and metadata note: "not issued" includes stopped applications, figures
 *   are by the state that processes the application, published each May;
 * - Visa Code, Articles 5, 18 and 32, consolidated version of 28 June 2024;
 * - who acts for whom: the EU list of 10 December 2026, as on
 *   /embassies/european-embassies-in-pakistan.
 *
 * Ours: the shares (issued out of issued plus not issued), the change in points, the
 * 1,000-application line for a "busy" office, and the rupee guide for the fee.
 * Re-check when the 2026 file appears, about May 2027.
 */
const CHECKED = '31 December 2026';
const PAGE = 'easiest-schengen';
const PATH = '/europe/easiest-schengen-visa-pakistan';

const SRC = {
  note: 'https://home-affairs.ec.europa.eu/document/download/b4626219-fa37-4650-8216-0c2bda466c74_en?filename=visa_statistics_-_quality_and_metadata_reporting.pdf',
  code: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02009R0810-20240628',
  euList: 'https://home-affairs.ec.europa.eu/document/download/0a7b7e97-075c-4c1a-ba13-2be7532972c1_en',
  hungary: 'https://islamabad.mfa.gov.hu/en/general-information-c',
} as const;

/** 6,665 of 7,193 uniform visas in Islamabad and 3,689 of 6,847 in Karachi, 2025. */
const GERMANY_MULTI = { islamabad: 93, karachi: 54 } as const;

const GUIDE: Partial<Record<SchengenKey, string>> = {
  belgium: '/europe/belgium-visa-pakistan',
  denmark: '/europe/denmark-visit-visa',
  france: '/europe/france-visa-pakistan',
  germany: '/europe/germany-visa-pakistan',
  greece: '/europe/greece-visa-pakistan',
  italy: '/europe/italy-visa-pakistan',
  netherlands: '/europe/netherlands-visa-pakistan',
  portugal: '/europe/portugal-visa-pakistan',
  spain: '/europe/spain-visit-visa-pakistan',
  sweden: '/europe/sweden-visa-pakistan',
  switzerland: '/europe/switzerland-visit-visa-pakistan',
};

const share = (y: SchengenYear) => Number.parseFloat(approved(y));
const refused = (y: SchengenYear) => `${(100 - share(y)).toFixed(1)}%`;
/** The change between the two printed shares, in points. */
const change = (key: SchengenKey) => share(C[key].y2025) - share(C[key].y2024);
const points = (d: number) => `${d > 0 ? '+' : '−'}${Math.abs(d).toFixed(1)}`;
/** "up from 68.4% in 2024": under half a point or so counts as the same. */
const versus2024 = (key: SchengenKey) => {
  const d = change(key);
  const word = Math.abs(d) < 0.6 ? 'almost the same as' : d > 0 ? 'up from' : 'down from';
  return `${word} ${approved(C[key].y2024)} in 2024`;
};

const BUSY = byApproval.filter((c) => c.y2025.applied > 1000);
const BY_CHANGE = [...BUSY].sort((x, y) => change(y.key) - change(x.key));

const ROSE = BY_CHANGE[0];
const FELL = BY_CHANGE[BY_CHANGE.length - 1];

const COUNTRIES: { key: SchengenKey; more: string }[] = [
  { key: 'germany', more: `It is the best share among the busy offices. Germany also had the most applications, ${count(C.germany.y2025.applied)}.` },
  { key: 'italy', more: 'The 2024 file has no figures for Italy’s consulate in Karachi, so compare the two years with care.' },
  {
    key: 'netherlands',
    more: `It had ${count(C.netherlands.y2025.applied)} applications, second only to Germany. The Dutch embassy also handles visit visas for Finland, whose embassy closed in June 2026.`,
  },
  { key: 'france', more: `That was second among the busy offices, on ${count(C.france.y2025.applied)} applications.` },
  { key: 'spain', more: `Only ${C.spain.y2025.multi}% of the visas it gave allowed more than one entry.` },
  { key: 'denmark', more: 'It is the lowest share of all 17 countries. Denmark also handles visit visas for Iceland.' },
  { key: 'belgium', more: 'The Belgian embassy also takes visit visa applications for Luxembourg.' },
  { key: 'portugal', more: `Of the visas it gave, ${C.portugal.y2025.multi}% allowed more than one entry, second only to Germany among the busy offices.` },
  { key: 'sweden', more: `That rests on only ${count(C.sweden.y2025.applied)} applications, so it tells you very little.` },
];

export const metadata: Metadata = {
  title: { absolute: 'Easiest Schengen Visa from Pakistan: Official Visa Ratios' },
  description: `In 2025 Germany approved ${approved(C.germany.y2025)} of the Schengen visas it decided in Pakistan, and Denmark ${approved(C.denmark.y2025)}. See the official ratio for all 17 countries.`,
  alternates: { canonical: PATH },
};

const FAQS = [
  {
    q: 'Which European country is easy to get a visa for from Pakistan in 2026?',
    a: `None is easy, and the newest official figures are for 2025. Among offices with over 1,000 applications, Germany approved ${approved(C.germany.y2025)}, France ${approved(C.france.y2025)} and Italy ${approved(C.italy.y2025)}. You still have to apply to the country you will really visit.`,
  },
  {
    q: 'Which Schengen country refuses the most visas in Pakistan?',
    a: `By share, Denmark. In 2025 it did not issue a visa in ${refused(C.denmark.y2025)} of its decisions in Pakistan. Austria was next with ${refused(C.austria.y2025)}, then Romania with ${refused(C.romania.y2025)}. By number, the Netherlands, with ${count(C.netherlands.y2025.refused)}. The figures include applications that were stopped before a decision.`,
  },
  {
    q: 'Is there a Schengen visa ratio for 2026 yet?',
    a: 'No. The European Commission publishes each year’s figures in May of the next year, so the 2026 figures are due about May 2027. No official 2026 ratio exists today.',
  },
  {
    q: 'What is the visa ratio of Latvia, Lithuania, Luxembourg or Malta?',
    a: 'There is no separate figure for them in Pakistan. Germany takes visit visas for Latvia, Hungary for Lithuania, Belgium for Luxembourg and Italy for Malta.',
  },
  {
    q: 'Do these ratios include study and work visas?',
    a: 'No. They cover short stays of up to 90 days only: tourism, family visits and business trips. A study or work visa is a national visa with its own rules, and this file does not count it.',
  },
  {
    q: 'Can I get a German visa and spend my trip in Italy?',
    a: 'A Schengen visa normally lets you travel in all 29 countries. But you must apply to the country where you will stay the longest. If most of your nights are in Italy, Italy is the country to apply to.',
  },
  {
    q: 'Is the visa fee lower for an easier country?',
    a: `No. Every Schengen country charges the same €${SCHENGEN_FEE.adult} for an adult, ${eurInPkr(SCHENGEN_FEE.adult)} at our rate. A child aged 6 to 11 normally pays €${SCHENGEN_FEE.child}, but a country may waive that: Greece’s centre lists no visa fee under 12. The fee is not returned if you are refused.`,
  },
  {
    q: 'Europe ka sab se asan visa kis country ka hai?',
    a: `2025 mein Germany ne Pakistan mein ${approved(C.germany.y2025)} faislon mein visa diya aur Denmark ne ${approved(C.denmark.y2025)} mein. Lekin aap apni marzi se asan mulk nahi chun sakte. Apply wahan karein jahan aap sab se zyada din rahenge. Fee €${SCHENGEN_FEE.adult} hai, yani taqreeban ${eurInPkr(SCHENGEN_FEE.adult).replace('about ', '')}.`,
  },
];

export default function EasiestSchengenVisaPage() {
  return (
    <>
      <PageHero
        eyebrow="Europe · Schengen visa ratios"
        title={
          <>
            Easiest Schengen visa from Pakistan: <span className="text-gold-300">the official ratio for all 17 countries</span>
          </>
        }
        subtitle={`Counted from the European Commission’s own files for 2024 and 2025. Rules read on ${CHECKED}.`}
      >
        <VisitButtons page={PAGE} country="Europe" />
      </PageHero>
      <ShortAnswer question="Which Schengen visa is easiest to get from Pakistan?">
        Germany approved the largest share in 2025: {approved(C.germany.y2025)} of the visit visas it decided in Pakistan, among offices with over 1,000 applications.
        France had {approved(C.france.y2025)}, Italy {approved(C.italy.y2025)} and Denmark only {approved(C.denmark.y2025)}. But you cannot choose the easiest country. You
        must apply to the one where you will spend the most time.
      </ShortAnswer>
      <OnThisPage path="/europe/easiest-schengen-visa-pakistan" />

      <Section tone="paper">
        <SectionHeading
          eyebrow="The full list"
          title="What is the Schengen visa ratio from Pakistan for each country?"
          subtitle={`Schengen offices in Pakistan approved ${approved(total('y2025'))} of the visit visas they decided in 2025, up from ${approved(total('y2024'))} in 2024. The table lists all 17 countries, highest share first.`}
        />
        <NumberTable
          caption="Schengen visa ratio from Pakistan by country: share approved in 2025 and 2024, applications, and multiple-entry share"
          columns={['Country', 'Approved 2025', 'Approved 2024', 'Applied 2025', 'Multiple entry']}
          rows={byApproval.map((c) => {
            const href = GUIDE[c.key];
            return {
              label: href ? (
                <Link href={href} className={a}>
                  {c.name}
                </Link>
              ) : (
                c.name
              ),
              cells: [
                <strong key="now" className="text-ink-900">
                  {approved(c.y2025)}
                </strong>,
                approved(c.y2024),
                count(c.y2025.applied),
                `${c.y2025.multi}%`,
              ],
            };
          })}
        />
        <Prose>
          <p>
            The counts are from the <Out href={SCHENGEN_SRC.stats}>European Commission’s yearly files</Out>. The shares are our sum: visas issued, divided by visas issued
            plus not issued. Together the 17 countries had {count(total('y2025').applied)} applications in 2025. “Multiple entry” is the share of visas given that year that
            allowed more than one trip.
          </p>
        </Prose>
        <div className="mx-auto mt-2 max-w-3xl">
          <Callout title="Do not plan a trip around a small number">
            <p>
              Sweden had only {count(C.sweden.y2025.applied)} applications in 2025, Bulgaria {count(C.bulgaria.y2025.applied)} and the Czech Republic{' '}
              {count(C.czechia.y2025.applied)}. A few families can move those shares by several points. The countries with over 1,000 applications tell you much more.
            </p>
          </Callout>
        </div>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="The rule" title="Can you choose the easiest Schengen country to apply to?" subtitle="No. From Pakistan you must apply to the Schengen country where you will spend the most time, whatever its ratio." />
        <CompareTable
          caption="Which Schengen country you apply to from Pakistan"
          columns={['Your trip', 'Apply to']}
          rows={[
            { label: 'One country', cells: ['That country'] },
            { label: 'Several countries', cells: ['The one where you will stay the longest'] },
            { label: 'Equal time in each', cells: ['The first one you will enter'] },
            { label: 'You legally live outside Pakistan, for example in the UAE', cells: ['The same country, but at its office for the place where you live'] },
            {
              label: 'A country with no visa office in Pakistan',
              cells: [
                <>
                  The country that acts for it. See the{' '}
                  <Link href="/embassies/european-embassies-in-pakistan" className={a}>
                    list of who acts for whom
                  </Link>
                </>,
              ],
            },
          ]}
        />
        <Prose>
          <p>
            This is the rule on the <Out href={SCHENGEN_SRC.apply}>European Commission’s page</Out>, and it is the same for all 29 countries. The law also counts the main
            purpose of the trip, such as a trade fair or a wedding, not only the days. If you apply to the wrong one, it must send back your papers and your fee and name the
            right country. That is Article 18 of the{' '}
            <Out href={SRC.code}>EU Visa Code</Out>.
          </p>
          <p>
            You are free to plan a real trip to any country you like. What does not work is one country on the form and hotels in another. Article 32 says a
            visa must be refused when there are reasonable doubts about your documents or what you said.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading
          eyebrow="2024 to 2025"
          title="Which Schengen countries got easier or harder for Pakistan?"
          subtitle={`Among the busy offices in Pakistan, ${ROSE.name} rose most, from ${approved(ROSE.y2024)} in 2024 to ${approved(ROSE.y2025)} in 2025. ${FELL.name} fell most, from ${approved(FELL.y2024)} to ${approved(FELL.y2025)}.`}
        />
        <NumberTable
          caption="Change in the share of Schengen visas approved in Pakistan, 2024 to 2025"
          columns={['Country', '2024', '2025', 'Change in points']}
          rows={BY_CHANGE.map((c) => ({
            label: c.name,
            cells: [
              approved(c.y2024),
              approved(c.y2025),
              <strong key="d" className="text-ink-900">
                {points(change(c.key))}
              </strong>,
            ],
          }))}
        />
        <Prose>
          <p>
            The table has the {BUSY.length} countries with over 1,000 applications in 2025, biggest rise first. Two smaller offices moved even more. Greece went from {approved(C.greece.y2024)} to {approved(C.greece.y2025)}, and Romania from {approved(C.romania.y2024)} to{' '}
            {approved(C.romania.y2025)}. Both had fewer than 1,000 applications.
          </p>
          <p>
            Two cautions. The 2024 file has no figures for Italy’s Karachi consulate. For Romania and Bulgaria we counted 2024 from the end of March, when their offices
            began to issue Schengen visas.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="More than one trip" title="Which Schengen country gives the most multiple-entry visas in Pakistan?" />
        <Prose>
          <p>
            Germany. In 2025, <strong>{C.germany.y2025.multi}%</strong> of the visit visas it gave in Pakistan allowed more than one entry. It was {GERMANY_MULTI.islamabad}% at
            the embassy in Islamabad and {GERMANY_MULTI.karachi}% at the consulate in Karachi.
          </p>
          <p>
            The Czech Republic came next with {C.czechia.y2025.multi}%, then Portugal with {C.portugal.y2025.multi}%, France with {C.france.y2025.multi}% and Italy with{' '}
            {C.italy.y2025.multi}%. Austria gave the fewest, {C.austria.y2025.multi}%, just below Switzerland at {C.switzerland.y2025.multi}%.
          </p>
          <p>
            A multiple-entry visa lets you travel again while it is valid. It does not give more days: the limit is still 90 days in any 180. First-time visitors
            should expect a single entry. The <Out href={SRC.hungary}>Hungarian embassy</Out> in Islamabad says that is its rule for them.
          </p>
        </Prose>
      </Section>

      <MidPagePrompt />

      <Section tone="paper">
        <SectionHeading
          eyebrow="Country by country"
          title="What is the visit visa ratio of Germany, Italy, Spain and other countries?"
          subtitle={`In 2025 the shares approved in Pakistan ran from ${approved(C.denmark.y2025)} for Denmark to ${approved(C.sweden.y2025)} for Sweden. No official 2026 ratio exists yet.`}
        />
        <Prose>
          {COUNTRIES.map(({ key, more }) => (
            <div key={key}>
              <h3>{C[key].name} visit visa ratio from Pakistan</h3>
              <p>
                {key === 'netherlands' ? 'The Netherlands' : C[key].name} approved <strong>{approved(C[key].y2025)}</strong> of the visit visas it decided in Pakistan in 2025, {versus2024(key)}. {more} Read our{' '}
                <Link href={GUIDE[key] ?? '/europe/schengen-visa-pakistan'} className={a}>
                  {C[key].name} visa guide
                </Link>
                .
              </p>
            </div>
          ))}
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Read it with care" title="What does a visa ratio not tell you?" />
        <Prose>
          <p>A Schengen visa ratio from Pakistan describes the people who applied in 2025. It does not tell you your own chances.</p>
          <ul>
            <li>It does not give reasons. The file does not say why anyone was refused.</li>
            <li>“Not issued” is wider than refused. It also counts files that were stopped before a decision, says the Commission’s <Out href={SRC.note}>note</Out>.</li>
            <li>It mixes everyone: business travellers with many old visas, families, and people on a first trip.</li>
            <li>It counts where people applied, not their nationality.</li>
          </ul>
          <p>
            Your file matters more than the country: your reason to travel, your money, and your reasons to come back. The{' '}
            <Link href="/europe/schengen-visa-pakistan" className={a}>
              Schengen visa guide
            </Link>{' '}
            has the official document list for Pakistan. Our article on{' '}
            <Link href="/blog/schengen-visa-refusals-pakistan-2025" className={a}>
              Schengen refusals
            </Link>{' '}
            explains the legal reasons and appeals.
          </p>
          <p>
            Thinking of Canada, the UK or Australia too? See the{' '}
            <Link href="/visit-visa-ratio-pakistan" className={a}>
              visit visa ratio for other countries
            </Link>
            .
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Our part" title="How do we help with a Schengen visit visa?" subtitle="You can apply without us. People come to us after a refusal, or when their papers are not simple." />
        <VisitHelp>
          <li>We work out which country your trip belongs to. We do not send people to a country because its ratio looks good.</li>
        </VisitHelp>
        <OtherVisits path={PATH} />
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about Schengen visa ratios?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
      </Section>

      <Section tone="paper" size="sm">
        <SectionHeading eyebrow="Read it at the source" title="Where do these visa ratios come from?" subtitle={`We read these on ${CHECKED}. If one has changed, follow it, not us.`} />
        <Prose>
          <ul>
            <li>
              European Commission: <Out href={SCHENGEN_SRC.stats}>short-stay visa statistics</Out>, the consulate files for 2025 and 2024, and the{' '}
              <Out href={SRC.note}>note on what they count</Out>
            </li>
            <li>
              European Commission: <Out href={SCHENGEN_SRC.apply}>applying for a Schengen visa</Out>, for the country to apply to and the fee
            </li>
            <li>
              EU law: the <Out href={SRC.code}>Visa Code</Out>, Articles 5, 18 and 32, version of 28 June 2024
            </li>
            <li>
              European Commission: the <Out href={SRC.euList}>list of visa offices and who acts for whom</Out>, 10 December 2026
            </li>
          </ul>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <ReviewedBy updated={CHECKED} />
        </div>
      </Section>
      <VisitCta page={PAGE} country="Europe" />
    </>
  );
}
