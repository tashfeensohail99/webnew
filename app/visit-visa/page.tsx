import type { Metadata } from 'next';
import Link from 'next/link';
import { timesFor } from '@/components/ApplyFromTimes';
import { CompareTable } from '@/components/CompareTable';
import { MidPagePrompt } from '@/components/MidPagePrompt';
import { NumberTable } from '@/components/NumberTable';
import { OnThisPage } from '@/components/OnThisPage';
import { Out, textLink as a } from '@/components/Out';
import { ReviewedBy } from '@/components/ReviewedBy';
import { VisitHelp } from '@/components/VisitGuide';
import { WhatsAppCta } from '@/components/WhatsAppCta';
import { PageHero, Section, SectionHeading, Callout, FAQ, CTASection, Prose, ShortAnswer } from '@/components/ui';
import { ITALY_FEE, SCHENGEN_FEE, SCHENGEN_SRC, UK_FEE, UK_FEES_DATE, UK_SRC, UK_TIMES_DATE, gbp, gbpInPkr } from '@/lib/abroad-fees';
import { FEE, FEES_PAGE_DATE, OFFICIAL, cad, pkr } from '@/lib/official-fees';
import { SCHENGEN_PK, approved, total } from '@/lib/schengen-pk';
import { SERVICE } from '@/lib/site';
import { US_CHECKED, US_FEE, US_SRC, US_WAIT, usd, usdInPkr } from '@/lib/us-visas';
import { AUSTRALIA_FEE, GERMANY_FEE, TURKEY_FEE, VISIT_CHECKED, VISIT_SRC as S, audInPkr, eurInPkr, rs } from '@/lib/visit-fees';

/**
 * Visit visa prices from Pakistan for every country the firm sells (batch 57, 31 December 2026).
 *
 * Every fee and rupee amount is imported: lib/official-fees.ts (Canada), lib/abroad-fees.ts
 * (UK, Schengen, Italy), lib/us-visas.ts and lib/visit-fees.ts (Turkey, Australia, euros).
 * Canada's waiting time is live from lib/ircc-times.ts. Never type a fee on this page.
 * Re-check monthly with those files; a new number there changes this page by itself.
 *
 * Read again on 31 December 2026: the European Commission's visa page, the Visa Code
 * (consolidated text of 28 June 2024: Article 16 fee and receipt, Article 17 service fee),
 * IRCC's fee list, the UK fee table and times, and the Japanese embassy's visa page. The US
 * and Australian fees are from 28 December 2026: that day's pages could not be opened again
 * (US: 404; Australia: the price widget did not load). A second reader opened Turkey's fee
 * sheet (file of 20 June 2026) and its important-information page on 1 January 2027: the
 * fee is unchanged, and the page now says processing generally takes about a month at least.
 *
 * Ours, not official: the rupee guides, the family sums, the EUR 135 total, and the
 * advice on quotes. The waiting times in TIMES are words from the official pages; they are
 * not in a lib file yet. No Japanese fee is printed because no official page showed one.
 */
export const revalidate = 21600;

const CHECKED = '31 December 2026';
const PAGE = 'visit-visa';

const CANADA = FEE.visitorVisa + FEE.biometrics;
/** The Visa Code normally limits the visa centre's charge to half of the visa fee (Article 17(4)). */
const CENTRE_LIMIT = SCHENGEN_FEE.adult / 2;
/** The rupee helpers begin with "about", which has no place in a Roman Urdu sentence. */
const rupees = (guide: string) => guide.replace('about ', '');

const VISA_CODE = 'https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02009R0810-20240628';

const TIMES = {
  schengen: 'Usually 15 days, and up to 45',
  australia: 'No fixed time is given',
  uk: 'Usually 3 weeks after your fingerprints',
  turkey: 'No fixed time, but the centre says about a month at least. You can apply up to 90 days before you travel',
  japan: '6 working days at the earliest',
} as const;

export const metadata: Metadata = {
  title: { absolute: 'Visa Price in Pakistan: All Country Visit Visa Fees' },
  description: `Visa price in Pakistan for all countries: official visit visa fees for Europe (€${SCHENGEN_FEE.adult}), Canada, UK, USA, Australia and Turkey, in rupees, with waiting times.`,
  alternates: { canonical: '/visit-visa' },
};

const WA = { service: SERVICE.VISIT_VISA, page: PAGE, message: 'Hi, I’d like to ask about a visit visa.' };

/** Two adults and two children aged 6 to 11, each with their own application. */
const FAMILY = {
  schengen: 2 * SCHENGEN_FEE.adult + 2 * SCHENGEN_FEE.child,
  canada: 4 * FEE.visitorVisa + FEE.biometricsFamily,
  australia: 4 * AUSTRALIA_FEE,
  uk: 4 * UK_FEE.visit6m,
  usa: 4 * US_FEE.visitor,
} as const;
const aud = (n: number) => `AUD ${n.toLocaleString('en-GB')}`;

const FAQS = [
  {
    q: 'Sabse sasta visa kis country ka hai?',
    a: `Hamari list mein Europe (Schengen) ki sarkari fee sab se kam hai: €${SCHENGEN_FEE.adult}, yani taqreeban ${rupees(eurInPkr(SCHENGEN_FEE.adult))}. Lekin kam fee ka matlab asaan visa nahi hota. Usi mulk ke visa ke liye apply karein jahan aap ko waqai jana hai.`,
  },
  {
    q: 'Is the visa fee returned if I am refused?',
    a: 'No, not in Canada, the UK, the USA, the Schengen countries or Turkey. The fee pays for the decision, not for the visa. The UK returns it only if it has not started to process your application.',
  },
  {
    q: 'Is a work visa price the same as a visit visa price?',
    a: `No. A Canada work permit costs ${cad(FEE.workPermit + FEE.biometrics)} with biometrics, ${pkr(FEE.workPermit + FEE.biometrics)}. A UK Skilled Worker visa for up to three years is ${gbp(UK_FEE.skilledUpTo3)}, ${gbpInPkr(UK_FEE.skilledUpTo3)}, before the health surcharge. A job offer should never be for sale.`,
  },
  {
    q: 'Does paying more get you a longer visit visa?',
    a: `Only in some countries. The UK sells visit visas for 2 years at ${gbp(UK_FEE.visit2y)}, ${gbpInPkr(UK_FEE.visit2y)}, and for 5 and 10 years at higher prices. Turkey also charges more for 6 or 12 months. Canada and the Schengen countries have one fee, and the officer decides how long the visa lasts.`,
  },
  {
    q: 'Do you pay the visa fee in rupees or in foreign currency?',
    a: 'It depends on the country. Germany, Spain and Turkey take rupees in cash at the counter or visa centre. Belgium’s centre wants its visa fee in euros, in cash. Canada and Australia take card payments online in their own dollars. The US fee can be paid in Pakistan in cash at Bank Alfalah, by transfer or by card.',
  },
  {
    q: 'Why is there no price for Japan on this page?',
    a: `The Japanese embassy’s visa page did not show a fee on ${CHECKED}, and agents quote very different amounts. We do not print a number that we cannot confirm. Ask VFS Global, the embassy’s visa partner, on +92 51 843 9346 for the visa fee and its own service charge.`,
  },
  {
    q: 'How often do visa prices change?',
    a: 'They can change at any time. Italy resets its rupee amount every three months, so expect a new one in January 2027. Spain’s visa centre changed its rupee fees at the end of December 2026. Open the official page on the day you pay.',
  },
];

export default async function VisitVisaPricesPage() {
  const t = await timesFor('PK');
  return (
    <>
      <PageHero
        eyebrow="Visit visas · Prices from Pakistan"
        title={
          <>
            Visa price in Pakistan: <span className="text-gold-300">official visit visa fees for all the countries we cover</span>
          </>
        }
        subtitle={`Government fees in foreign currency and in rupees, with the waiting time for each country. Last read between ${VISIT_CHECKED} and ${CHECKED}.`}
      >
        <WhatsAppCta intent={WA}>Ask about a visit visa</WhatsAppCta>
        <Link href="/fees" className="btn btn-ghost">
          What we charge
        </Link>
      </PageHero>
      <ShortAnswer question="What is the visa price in Pakistan for each country?">
        In December 2026 a visit visa from Pakistan to Europe (Schengen) costs €{SCHENGEN_FEE.adult}, {eurInPkr(SCHENGEN_FEE.adult)}, for one adult. Canada is {cad(CANADA)} (
        {pkr(CANADA)}), Australia {aud(AUSTRALIA_FEE)} ({audInPkr(AUSTRALIA_FEE)}), the UK {gbp(UK_FEE.visit6m)} ({gbpInPkr(UK_FEE.visit6m)}) and the USA {usd(US_FEE.visitor)} (
        {usdInPkr(US_FEE.visitor)}). Turkey charges {rs(TURKEY_FEE.single3)} before GST. These are government fees only.
      </ShortAnswer>
      <OnThisPage path="/visit-visa" />

      <Section tone="paper">
        <SectionHeading
          eyebrow="The price list"
          title="What is the visit visa price in Pakistan for all countries?"
          subtitle={`For one adult from Pakistan, the official fee runs from €${SCHENGEN_FEE.adult} (${eurInPkr(SCHENGEN_FEE.adult)}) for Europe to ${rs(TURKEY_FEE.single3)} before GST for Turkey, in December 2026.`}
        />
        <CompareTable
          caption="Official visit visa fees for one adult from Pakistan, with a rupee guide, the waiting time and our guide"
          columns={['Country', 'Official fee', 'Rupee guide', 'Time', 'Our guide']}
          rows={[
            {
              label: 'Europe: Germany, Italy, France, Spain, Switzerland, Netherlands and all other Schengen countries',
              cells: [
                <strong key="f" className="text-ink-900">{`€${SCHENGEN_FEE.adult}`}</strong>,
                eurInPkr(SCHENGEN_FEE.adult),
                TIMES.schengen,
                <Link key="g" href="/europe/schengen-visa-pakistan" className={a}>
                  Schengen visa
                </Link>,
              ],
            },
            {
              label: 'Canada',
              cells: [
                <span key="f">
                  <strong className="text-ink-900">{cad(CANADA)}</strong>: {cad(FEE.visitorVisa)} for the visa and {cad(FEE.biometrics)} for biometrics
                </span>,
                pkr(CANADA),
                `${t.v} on Canada’s own tool, updated ${t.on}`,
                <Link key="g" href="/canada-visit-visa" className={a}>
                  Canada visit visa
                </Link>,
              ],
            },
            {
              label: 'Australia',
              cells: [
                <strong key="f" className="text-ink-900">
                  {aud(AUSTRALIA_FEE)}
                </strong>,
                audInPkr(AUSTRALIA_FEE),
                TIMES.australia,
                <Link key="g" href="/visit-visa/australia" className={a}>
                  Australia visit visa
                </Link>,
              ],
            },
            {
              label: 'United Kingdom, up to 6 months',
              cells: [
                <strong key="f" className="text-ink-900">
                  {gbp(UK_FEE.visit6m)}
                </strong>,
                gbpInPkr(UK_FEE.visit6m),
                TIMES.uk,
                <Link key="g" href="/uk/visit-visa-pakistan" className={a}>
                  UK visit visa
                </Link>,
              ],
            },
            {
              label: 'United States (B1/B2)',
              cells: [
                <strong key="f" className="text-ink-900">
                  {usd(US_FEE.visitor)}
                </strong>,
                usdInPkr(US_FEE.visitor),
                `The next interview in Islamabad was about ${US_WAIT.islamabadNext} away on ${US_WAIT.date}`,
                <Link key="g" href="/usa/visit-visa-pakistan" className={a}>
                  USA visit visa
                </Link>,
              ],
            },
            {
              label: 'Turkey, single entry, up to 3 months',
              cells: [
                <strong key="f" className="text-ink-900">
                  {rs(TURKEY_FEE.single3)}
                </strong>,
                'Already in rupees. GST is added',
                TIMES.turkey,
                <Link key="g" href="/visit-visa/turkey" className={a}>
                  Turkey visit visa
                </Link>,
              ],
            },
            {
              label: 'Japan',
              cells: [
                'We could not confirm it on an official page',
                'Ask VFS Global',
                TIMES.japan,
                <Link key="g" href="/visit-visa/japan" className={a}>
                  Japan visit visa
                </Link>,
              ],
            },
          ]}
        />
        <Prose>
          <p>
            The rupee guide is our own conversion at January 2027 rates, rounded to the nearest 500. For Canada we use the visa centre’s own rate of November 2026. Your bank
            or the embassy may use another rate, so expect a small difference.
          </p>
          <p>
            These are visit visa prices. For work, study and family visas, see the full lists for{' '}
            <Link href="/canada-immigration-from-pakistan/visa-fees" className={a}>
              Canada
            </Link>{' '}
            and the{' '}
            <Link href="/uk/visa-fees-pakistan" className={a}>
              UK
            </Link>
            .
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Cheapest" title="Which visa is cheapest from Pakistan?" />
        <Prose>
          <p>
            By official fee, a Schengen visa for Europe is the cheapest visit visa from Pakistan on our list: €{SCHENGEN_FEE.adult}, {eurInPkr(SCHENGEN_FEE.adult)}, in December
            2026. Canada is next at {cad(CANADA)}, {pkr(CANADA)}. Japan is not ranked, because we could not confirm its fee.
          </p>
          <p>
            Cheap does not mean easy. Schengen offices in Pakistan approved {approved(total('y2025'))} of the applications they decided in 2025. Among countries with over
            1,000 applications, the share ran from {approved(SCHENGEN_PK.denmark.y2025)} for Denmark to {approved(SCHENGEN_PK.germany.y2025)} for Germany. Those shares describe past
            applicants, not your chances. Compare the countries on our pages about the{' '}
            <Link href="/europe/easiest-schengen-visa-pakistan" className={a}>
              easiest Schengen visa from Pakistan
            </Link>{' '}
            and the{' '}
            <Link href="/visit-visa-ratio-pakistan" className={a}>
              visit visa ratio for Pakistan
            </Link>
            .
          </p>
          <p>
            Choose the country by your real trip. You lose the fee if you are refused, so the cheapest visa to the wrong country costs more than the right one.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Europe" title="What is the Europe visa price in Pakistan?" />
        <Prose>
          <p>
            The Europe visa price in Pakistan is €{SCHENGEN_FEE.adult} for an adult, {eurInPkr(SCHENGEN_FEE.adult)}, and it is the same for all 29 Schengen countries in December
            2026. A child aged 6 to 11 pays €{SCHENGEN_FEE.child}, {eurInPkr(SCHENGEN_FEE.child)}. Children under 6 pay nothing. EU law also lets a country waive the fee
            for older children, so check that country’s page.
          </p>
          <p>
            Each embassy sets its own rupee amount. Italy’s consulate in Karachi charged PKR {ITALY_FEE.shortStay.pkr} for the same €{ITALY_FEE.shortStay.eur} from October to
            December 2026. The visa centre’s charge comes on top. Our guides give the price, the place to apply and the documents:
          </p>
          <ul>
            <li>
              <Link href="/europe/germany-visa-pakistan" className={a}>
                Germany visa from Pakistan
              </Link>
            </li>
            <li>
              <Link href="/europe/italy-visa-pakistan" className={a}>
                Italy visa from Pakistan
              </Link>
            </li>
            <li>
              <Link href="/europe/france-visa-pakistan" className={a}>
                France visa from Pakistan
              </Link>
            </li>
            <li>
              <Link href="/europe/spain-visit-visa-pakistan" className={a}>
                Spain visit visa from Pakistan
              </Link>
            </li>
            <li>
              <Link href="/europe/switzerland-visit-visa-pakistan" className={a}>
                Switzerland visit visa from Pakistan
              </Link>
            </li>
            <li>
              <Link href="/europe/netherlands-visa-pakistan" className={a}>
                Netherlands visa from Pakistan
              </Link>
            </li>
            <li>
              <Link href="/europe/belgium-visa-pakistan" className={a}>
                Belgium and Luxembourg visa from Pakistan
              </Link>
            </li>
            <li>
              <Link href="/europe/portugal-visa-pakistan" className={a}>
                Portugal visa from Pakistan
              </Link>
            </li>
            <li>
              <Link href="/europe/greece-visa-pakistan" className={a}>
                Greece visa from Pakistan
              </Link>
            </li>
            <li>
              <Link href="/europe/sweden-visa-pakistan" className={a}>
                Sweden visa from Pakistan
              </Link>
            </li>
            <li>
              <Link href="/europe/finland-visa-pakistan" className={a}>
                Finland visa from Pakistan
              </Link>
            </li>
            <li>
              <Link href="/europe/latvia-visa-pakistan" className={a}>
                Latvia visa from Pakistan
              </Link>
            </li>
          </ul>
          <p>
            A visa to work, study or join family for more than 90 days has another price. Germany’s is €{GERMANY_FEE.long}, {eurInPkr(GERMANY_FEE.long)}. Italy’s is €
            {ITALY_FEE.longStay.eur}, or PKR {ITALY_FEE.longStay.pkr}, and €{ITALY_FEE.study.eur} for university study.
          </p>
        </Prose>
      </Section>

      <MidPagePrompt />

      <Section tone="alt">
        <SectionHeading
          eyebrow="Families"
          title="How much does a visit visa cost for a family of four from Pakistan?"
          subtitle={`For two parents and two children aged 6 to 11, official fees run from €${FAMILY.schengen} (${eurInPkr(FAMILY.schengen)}) for Europe to ${usd(FAMILY.usa)} (${usdInPkr(FAMILY.usa)}) for the USA, in December 2026.`}
        />
        <NumberTable
          caption="Official visit visa fees for a family of four from Pakistan, our sums"
          columns={['Country', 'One adult', 'Family of four', 'In rupees']}
          rows={[
            { label: 'Europe', cells: [`€${SCHENGEN_FEE.adult}`, `€${FAMILY.schengen}`, eurInPkr(FAMILY.schengen)] },
            { label: 'Canada', cells: [cad(CANADA), cad(FAMILY.canada), pkr(FAMILY.canada)] },
            { label: 'Australia', cells: [aud(AUSTRALIA_FEE), aud(FAMILY.australia), audInPkr(FAMILY.australia)] },
            { label: 'UK', cells: [gbp(UK_FEE.visit6m), gbp(FAMILY.uk), gbpInPkr(FAMILY.uk)] },
            { label: 'USA', cells: [usd(US_FEE.visitor), usd(FAMILY.usa), usdInPkr(FAMILY.usa)] },
          ]}
        />
        <Prose>
          <p>
            The sums are ours. In Europe a child aged 6 to 11 normally pays half. In Canada a family that applies together pays {cad(FEE.biometricsFamily)} for biometrics, not {cad(FEE.biometrics)}{' '}
            each. In Australia, the UK and the USA a child pays the same as an adult. Turkey and Japan are not in the table, because we could not confirm their price for a
            child.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading
          eyebrow="Extra costs"
          title="What does the official visa fee not include?"
          subtitle="In Pakistan the official visa fee does not include the visa centre’s service charge, insurance, translations, tickets or any agent’s fee."
        />
        <CompareTable
          caption="Costs that come on top of the official visit visa fee in Pakistan"
          columns={['Extra cost', 'Who gets the money', 'What to know']}
          rows={[
            {
              label: 'Visa centre service charge',
              cells: [
                'The company that takes your papers, such as VFS Global, Intiana or Anatolia',
                <span key="c">
                  For Europe, <Out href={VISA_CODE}>EU law</Out> normally limits it to half of the visa fee: €{CENTRE_LIMIT}, {eurInPkr(CENTRE_LIMIT)}
                </span>,
              ],
            },
            { label: 'Travel insurance', cells: ['An insurance company', 'Needed for Europe, with cover of at least €30,000. Turkey accepts only the policy that comes through its visa centre, so do not buy one elsewhere'] },
            { label: 'US “visa integrity fee”', cells: ['The US government', <span key="i">A 2025 law created it. The fee page for Pakistan did not list it on {US_CHECKED}, so check that page before you pay</span>] },
            { label: 'GST', cells: ['The tax authorities', 'Added to Turkey’s printed price'] },
            { label: 'Health checks and police certificate', cells: ['The clinic or the police', 'Australia can ask for them after you apply'] },
            { label: 'Translations, photos and courier', cells: ['Whoever does the work', 'Only pay for what the checklist asks for'] },
            {
              label: 'An agent’s or consultant’s fee',
              cells: [
                'The firm you hire',
                <span key="o">
                  Your choice. You can apply without one. Ours is on our{' '}
                  <Link href="/fees" className={a}>
                    fees page
                  </Link>
                </span>,
              ],
            },
          ]}
        />
        <Prose>
          <p>
            Put together, the visa fee and the centre’s charge for one adult to Europe should normally not pass €{SCHENGEN_FEE.adult + CENTRE_LIMIT},{' '}
            {eurInPkr(SCHENGEN_FEE.adult + CENTRE_LIMIT)} at our rate. That is our sum. Extras you choose, such as SMS alerts or a lounge, are separate.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Before you pay" title="How do you spot an inflated visa quote in Pakistan?" />
        <Prose>
          <p>
            Ask for the official fee, the visa centre’s charge and the agent’s own fee as three separate amounts. In December 2026, no fee we could confirm for a
            single short visit from Pakistan is above {rs(TURKEY_FEE.single3)} before GST for one adult. Longer visas from the UK and Turkey cost more.
          </p>
          <ol>
            <li>
              <strong>Check the official fee</strong> against the table above, then open the government’s own page.
            </li>
            <li>
              <strong>Check the centre’s charge</strong> on the centre’s website.
            </li>
            <li>
              <strong>Compare what is left.</strong> That is the agent’s fee, and it is the only part you can compare between two firms.
            </li>
          </ol>
          <p>Be careful if you hear any of these:</p>
          <ul>
            <li>One total, and no answer when you ask what is in it.</li>
            <li>
              A charge for an appointment that is free. Germany’s waiting list costs nothing, and the{' '}
              <Link href="/europe/germany-visa-pakistan" className={a}>
                embassy warns about people who sell places
              </Link>
              .
            </li>
            <li>
              A charge to speed up the decision. Canada’s fee list has no express fee for a visitor visa. The UK does sell an official priority service,{' '}
              {gbp(UK_FEE.priority)} ({gbpInPkr(UK_FEE.priority)}), but only where the application offers it.
            </li>
            <li>A higher price for “multiple entry” to Canada or Europe. The government fee is the same.</li>
            <li>A price that includes the approval. Nobody can sell that, and we cannot either.</li>
          </ul>
        </Prose>
        <div className="mx-auto max-w-3xl">
          <Callout title="Ask for the official receipt">
            <p>
              EU law says you must be given a receipt for a Schengen visa fee. Turkey’s visa centre prints one by computer. If an agent pays for you, ask for the official receipt
              in your name, not only the agent’s own bill.
            </p>
          </Callout>
        </div>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Our part" title="How do we help with a visit visa?" subtitle="You can apply without us. People come to us after a refusal, or when their papers are not simple." />
        <VisitHelp>
          <li>
            Our own charge is on our{' '}
            <Link href="/fees" className={a}>
              fees page
            </Link>
            . It is separate from every fee in the table, and you see it in writing first.
          </li>
        </VisitHelp>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about visa prices?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
      </Section>

      <Section tone="paper" size="sm">
        <SectionHeading eyebrow="Read it at the source" title="Where do these visa prices come from?" subtitle="From the government or visa centre that charges the fee. If one has changed, follow it, not us." />
        <Prose>
          <ul>
            <li>
              Europe: <Out href={SCHENGEN_SRC.apply}>European Commission</Out>, and the <Out href={VISA_CODE}>EU Visa Code</Out>, Articles 16 and 17, on fees, receipts and service
              charges. Read on {CHECKED}
            </li>
            <li>
              Canada: <Out href={OFFICIAL.fees}>IRCC fee list</Out>, dated {FEES_PAGE_DATE}, and its <Out href={OFFICIAL.times}>processing times tool</Out>, updated {t.on}
            </li>
            <li>
              United Kingdom: <Out href={UK_SRC.fees}>Home Office fees</Out> of {UK_FEES_DATE} and <Out href={UK_SRC.times}>decision times</Out> of {UK_TIMES_DATE}
            </li>
            <li>
              United States: the <Out href={US_SRC.fees}>official appointment service</Out>, read on {US_CHECKED}, and the State Department’s <Out href={US_SRC.waits}>wait times</Out>
            </li>
            <li>
              Turkey: the <Out href={S.trFees}>visa centre’s fee sheet</Out>, read again on 1 January 2027, and its <Out href={S.trRules}>rules page</Out>
            </li>
            <li>
              Australia: <Out href={S.auPrices}>Home Affairs visa prices</Out>, read on {VISIT_CHECKED}
            </li>
            <li>
              Japan: the <Out href={S.jpEmbassy}>embassy’s visa page</Out>, read on {CHECKED}
            </li>
            <li>
              Rupees: <Out href={UK_SRC.rate}>HMRC’s exchange rates for January 2027</Out>, and for Canada the rate in{' '}
              <Out href={OFFICIAL.vac}>VFS Global’s price list</Out> of 1 November 2026
            </li>
          </ul>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <ReviewedBy updated={CHECKED} />
        </div>
      </Section>
      <CTASection
        title="Planning a visit abroad?"
        subtitle="Tell us where you want to go, who is paying and whether you have been refused before. We will tell you what your file needs."
        page={PAGE}
        service={SERVICE.VISIT_VISA}
        targetCountry="Not decided"
        waMessage={WA.message}
      />
    </>
  );
}
