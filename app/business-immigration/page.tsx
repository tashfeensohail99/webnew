import type { Metadata } from 'next';
import { MidPagePrompt } from '@/components/MidPagePrompt';
import { OnThisPage } from '@/components/OnThisPage';
import Link from 'next/link';
import {
  PageHero,
  Section,
  SectionHeading,
  FeatureCard,
  Callout,
  FAQ,
  CTASection,
  Prose,
  Icon,
} from '@/components/ui';
import { CompareTable } from '@/components/CompareTable';
import { NumberTable } from '@/components/NumberTable';
import { Out, textLink as a } from '@/components/Out';
import { ReviewedBy } from '@/components/ReviewedBy';
import { FEE, cad, pkr } from '@/lib/official-fees';

/**
 * Business and investment immigration.
 *
 * Two jobs. First, say plainly that the federal Start-Up Visa and the federal
 * Self-Employed Persons Program are not open to new applicants — because a great
 * deal of marketing is still selling both. Second, correct the belief that money
 * buys Canadian residence. It does not. What is left is provincial entrepreneur
 * streams, which require you to move and actually operate a business, and
 * business-owner work permits, which are temporary and are not permanent
 * residence.
 *
 * Status and numbers change, so most of the page links to IRCC or the province.
 *
 * The exception is the top of the page, added 31 December 2026 (batch 57) for people who
 * search "Canada business visa", "investor visa" and "entrepreneur visa". Its statuses and
 * figures (the table, MINIMUMS and the Quebec list) were read on each government's own site
 * that day and are dated on the page. RE-CHECK MONTHLY. Alberta, New Brunswick, Prince
 * Edward Island and Yukon could not be re-read that day, and the page says so.
 *
 * Every status and amount was read again at the source on 1 January 2027, and matched. The
 * amounts for Quebec’s start-up stream (QUEBEC_STARTUP) were added that day.
 */
export const metadata: Metadata = {
  title: 'Canada Business Visa from Pakistan: What Is Open',
  description:
    'What a Canada business visa, investor visa or entrepreneur visa really is, which programs are open, paused or closed, and what each province asks for.',
  alternates: { canonical: '/business-immigration' },
};

const PAGE = 'business-immigration';

const READ = '31 December 2026';

const SRC = {
  visitor: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/business/visitors-events-conferences.html',
  startUp: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/start-visa.html',
  selfEmployed: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/self-employed.html',
  oldInvestor:
    'https://www.canada.ca/en/immigration-refugees-citizenship/news/notices/notice-termination-backlog-applications-federal-immigrant-investor-program-federal-entrepreneur-program.html',
  ontario: 'https://www.ontario.ca/page/ontario-immigrant-nominee-program-oinp',
  saskatchewan: 'https://www.saskatchewan.ca/government/news-and-media/2025/march/27/government-announces-end-to-temporary-sinp-pause',
  bc: 'https://www.welcomebc.ca/immigrate-to-b-c/for-entrepreneurs-and-businesses',
  bcInvites: 'https://www.welcomebc.ca/immigrate-to-b-c/about-the-bc-provincial-nominee-program/invitations-to-apply',
  manitoba: 'https://immigratemanitoba.com/mpnp/bis/ep/eligibility/',
  novaScotia: 'https://liveinnovascotia.com/entrepreneur',
  newfoundland:
    'https://www.gov.nl.ca/immigration/immigrating-to-newfoundland-and-labrador/provincial-nominee-program/entrepreneurs/international-entrepreneur/eligibility-criteria/',
  nwt: 'https://www.immigratenwt.ca/business-stream',
  quebecInvestor: 'https://www.quebec.ca/en/immigration/permanent/immigrate-business/investors/conditions',
  quebecInvestorApply: 'https://www.quebec.ca/en/immigration/permanent/immigrate-business/investors/applying',
  quebecEntrepreneur: 'https://www.quebec.ca/en/immigration/permanent/immigrate-business/entrepreneurs',
  quebecEntrepreneurApply: 'https://www.quebec.ca/en/immigration/permanent/immigrate-business/entrepreneurs/start-acquire-business/applying',
  quebecStartUp: 'https://www.quebec.ca/en/immigration/permanent/immigrate-business/entrepreneurs/start-acquire-business/conditions',
} as const;

/** The lowest own investment and net worth each stream accepts, in Canadian dollars. */
const MINIMUMS: [string, number, number][] = [
  ['British Columbia, Base', 200_000, 600_000],
  ['British Columbia, Regional', 100_000, 300_000],
  ['Manitoba, in Winnipeg', 250_000, 500_000],
  ['Manitoba, elsewhere', 150_000, 500_000],
  ['Nova Scotia, in Halifax', 150_000, 600_000],
  ['Nova Scotia, elsewhere', 100_000, 400_000],
  ['Newfoundland and Labrador', 200_000, 600_000],
  ['Northwest Territories, in Yellowknife', 200_000, 500_000],
  ['Northwest Territories, elsewhere', 100_000, 250_000],
];

/** Quebec’s fee for reviewing an investor application, from 1 January 2027. */
const QUEBEC_FEE = 18_816;

/** Quebec’s start-up stream, for someone starting a new business there. Read 1 January 2027. */
const QUEBEC_STARTUP = { worth: 600_000, montreal: 300_000, elsewhere: 150_000 };

const LANDSCAPE = [
  {
    icon: 'doc' as const,
    kicker: 'Federal · closed to new applicants',
    title: 'Start-Up Visa',
    body: 'IRCC has closed the Start-Up Visa to new applications. Files already in the system continue to be processed, and transitional arrangements have applied to some earlier commitment-certificate holders. Read the notice on the IRCC page before anyone quotes you a fee.',
  },
  {
    icon: 'doc' as const,
    kicker: 'Federal · paused',
    title: 'Self-Employed Persons',
    body: 'The federal route for self-employed people in cultural activities and athletics is paused while IRCC works through a long-standing backlog. Check the IRCC page for its current status before anyone quotes you a fee for it.',
  },
  {
    icon: 'building' as const,
    kicker: 'Provincial',
    title: 'Provincial entrepreneur streams',
    body: 'Provinces run their own entrepreneur or business streams. Which exist, and what each requires, is set by the province and changes — but they share a premise: you move to that province and personally run the business.',
  },
  {
    icon: 'permit' as const,
    kicker: 'Temporary',
    title: 'Work permits for business owners',
    body: 'Owners who will actively run a Canadian business generally come through the ordinary work-permit system, either with a labour market assessment or under the significant-benefit exemption known as the C11. Whichever applies, it is a temporary permit — not permanent residence.',
    href: '/work-permit-canada',
    cta: 'The C11 work permit, explained',
  },
] as { icon: 'doc' | 'building' | 'permit'; kicker: string; title: string; body: string; href?: string; cta?: string }[];

const STEPS = [
  {
    title: 'Establish what you actually want',
    body: 'Permanent residence, or the ability to run a business in Canada now? Those are different problems with different routes, and conflating them is where most money is wasted.',
  },
  {
    title: 'Pick the province before the programme',
    body: 'Business immigration is largely provincial. The sensible order is to decide where you would genuinely live and trade, then read that province’s stream — not to shop for the easiest-sounding criteria and reverse-engineer a location you have no intention of living in.',
  },
  {
    title: 'Test yourself against that stream in kind',
    body: 'Net worth, investment level, ownership share, sector restrictions, location within the province, language, management experience and whether the business must be new or may be a purchase. Every one of these varies by province and is published by that province.',
  },
  {
    title: 'Build a business plan that survives scrutiny',
    body: 'Not a template. A plan with a market you can evidence, costs that add up, and a role for you that a reviewer can believe. Where funds came from will be examined in detail — this is usually the heaviest documentary burden in the file.',
  },
  {
    title: 'Exploratory visit and the business performance agreement',
    body: 'Some provinces expect a visit, and several require you to sign an agreement committing to specific things: capital deployed, jobs created, your active involvement, and a timeframe. Whether either applies, and on what terms, is published by the province.',
  },
  {
    title: 'Operate the business, then seek nomination',
    body: 'Several entrepreneur streams are built this way: you arrive on a temporary work permit, run the business, meet the agreement, and only then are you considered for nomination. Where that is the design, residence is the end of the process, not the start — confirm the order on the provincial page.',
  },
];

const FAQS = [
  {
    q: 'Can I still apply for Canada’s Start-Up Visa?',
    a: 'Not as a new applicant. IRCC has closed the Start-Up Visa to new applications. Files already in the system are still being processed, and people with a valid 2025 commitment certificate had until 30 June 2026 to apply. That date has passed. IRCC has signalled a replacement pilot, but until something is actually published there is nothing to apply to. Anyone offering to file a new Start-Up Visa application for you now, or to sell you a designated-organisation introduction for one, is selling something that does not exist.',
  },
  {
    q: 'What about the Self-Employed Persons Program?',
    a: 'It is not taking new applications and remains paused. It was in any case a narrow route for people with significant experience in cultural activities or athletics who intend to be self-employed in that field in Canada — never a general route for business owners, despite how it is often marketed. Read the current status on the IRCC page rather than from an agent.',
  },
  {
    q: 'How much do I need to invest to get Canadian permanent residence?',
    a: 'That question has no answer because the premise is wrong. No federal programme gives residence for a sum of money. Provincial entrepreneur streams do set minimum investment and net-worth levels, but meeting them entitles you to nothing on its own — you still have to move, operate the business, employ people, and meet the terms you signed before a nomination is considered. Quebec’s Investor Program is the only one we found that is built on a passive investment, and it also requires spoken French and a stay in Quebec. Anyone quoting you a simple price for Canadian residence is describing a product Canada does not sell.',
  },
  {
    q: 'Can I invest passively and let someone else run the business?',
    a: 'Not on these routes. Provincial entrepreneur streams are built around active, ongoing, day-to-day management by you, and the work-permit routes for business owners rest on the same principle. Silent partnerships, nominee arrangements and buy-a-share schemes are precisely what the streams are designed to exclude, and presenting one as active management is misrepresentation. The exception is Quebec’s Investor Program, where a financial firm invests the money for you, but you must speak French, prove lawful funds and complete a stay in Quebec.',
  },
  {
    q: 'Is an “owner-operator” work permit a route to permanent residence?',
    a: 'First, a correction: “owner-operator” is not the name of a programme. There is no dedicated owner-operator stream — a business owner applies through the ordinary work-permit framework, with a labour market assessment or under an exemption, and IRCC publishes which categories exist and what each requires. Second, whichever route applies, it is a temporary work permit, not residence, and it does not convert on its own. What it can do is put you in Canada lawfully, running a real business, generating Canadian management experience and a trading record — which may support a later provincial entrepreneur application on its own merits. Self-employed time in Canada does not count toward the Canadian Experience Class. Treat it as a first step that might lead somewhere, not as residence in instalments.',
  },
  {
    q: 'Which province is easiest for entrepreneurs?',
    a: 'We will not answer that, because the criteria change and because choosing a province you do not intend to live in is a bad plan that also reads badly. The better question is where your sector, your capital and your family situation actually fit. Each province publishes its own current requirements and those are the figures to rely on.',
  },
  {
    q: 'How much are the fees and the minimum investment?',
    a: `There is no single figure. A C11 work permit has no set minimum investment. Outside Quebec, the provincial and territorial streams we read on ${READ} ask for an investment of C$100,000 to C$250,000, depending on where the business is. Provinces revise these amounts and set their own fees, so read them at the source on the day you need them.`,
  },
  {
    q: 'Can you guarantee a nomination or a permit?',
    a: 'No, and no one honestly can. Provincial nomination and federal permit decisions are made by governments, not by us. We publish a no-guarantee policy for that reason. What we can do is tell you before you spend money whether your capital, your experience and your willingness to relocate make this realistic.',
  },
];

export default function BusinessImmigrationPage() {
  return (
    <>
      <PageHero
        eyebrow="Canada · Business and investment immigration"
        title={
          <>
            Business immigration to Canada:{' '}
            <span className="text-gold-300">money does not buy residence</span>
          </>
        }
        subtitle={
          <>
            The federal Start-Up Visa is closed to new applicants and the federal Self-Employed
            Persons Program is paused. What remains is whichever provincial entrepreneur streams are
            still open, Quebec’s own programs, and work permits for people who own and run a business. Almost all of
            them require you to move to Canada and actually operate it. Confirm the current status of any route on the IRCC page before
            you pay anyone.
          </>
        }
      >
        <Link href="/book-consultation" className="btn btn-gold">
          Talk through your business — free
          <span aria-hidden="true">→</span>
        </Link>
      </PageHero>
      <OnThisPage path="/business-immigration" />

      {/* ===================== WHICH "BUSINESS VISA" ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Start here"
          title="What is a Canada business visa, and what are the requirements?"
          subtitle="It is a name people use for several different things. Find yours in the table."
        />
        <Prose>
          <p>
            There is no single Canada business visa. Pakistanis use the name for a short business trip, for a work
            permit to run a company, and for permanent residence programs, some of them closed.
          </p>
        </Prose>
        <CompareTable
          caption="What people mean by a Canada business visa, and the status of each"
          columns={['Name', 'What it is', `Status on ${READ}`, 'Can it lead to PR?']}
          rows={[
            {
              label: 'Business visitor visa',
              cells: [
                'A visitor visa for meetings, trade fairs or taking orders, for under six months',
                <>Open. See <Out key="s" href={SRC.visitor}>the official rules</Out></>,
                'No',
              ],
            },
            {
              label: 'C11 work permit',
              cells: [
                'A work permit, normally up to 18 months, to run a business you control',
                <>Open. See <Link key="c" href="/work-permit-canada" className={a}>what a C11 needs</Link></>,
                'No, it is temporary',
              ],
            },
            {
              label: 'Provincial entrepreneur streams',
              cells: [
                'You move, start or buy a business and run it under an agreement. The province may then nominate you',
                <>
                  Listed by <Out key="bc" href={SRC.bc}>British Columbia</Out>, <Out key="mb" href={SRC.manitoba}>Manitoba</Out>,{' '}
                  <Out key="ns" href={SRC.novaScotia}>Nova Scotia</Out>, <Out key="nl" href={SRC.newfoundland}>Newfoundland and Labrador</Out> and the{' '}
                  <Out key="nt" href={SRC.nwt}>Northwest Territories</Out>. Closed in <Out key="on" href={SRC.ontario}>Ontario</Out> and{' '}
                  <Out key="sk" href={SRC.saskatchewan}>Saskatchewan</Out>
                </>,
                'Yes, if you are nominated',
              ],
            },
            {
              label: 'Quebec Investor Program',
              cells: [
                'A large investment made through a financial firm, with spoken French and a stay in Quebec',
                <Out key="q" href={SRC.quebecInvestorApply}>Taking applications</Out>,
                'Yes, if Quebec selects you',
              ],
            },
            {
              label: 'Quebec Entrepreneur Program',
              cells: ['You start, buy or take over a business in Quebec', <Out key="q" href={SRC.quebecEntrepreneurApply}>Taking applications</Out>, 'Yes, if Quebec selects you'],
            },
            {
              label: 'Start-Up Visa',
              cells: [
                'A federal program for founders of innovative businesses',
                <><Out key="s" href={SRC.startUp}>Paused</Out>. The last date, only for people with a 2025 commitment, was 30 June 2026</>,
                'Not for new applicants',
              ],
            },
            {
              label: 'Self-Employed Persons Program',
              cells: ['A federal program for cultural and sports work only', <Out key="s" href={SRC.selfEmployed}>Paused</Out>, 'Not for new applicants'],
            },
            {
              label: 'Federal Immigrant Investor and Entrepreneur Programs',
              cells: ['The old federal investor and entrepreneur visas', <Out key="s" href={SRC.oldInvestor}>Ended in June 2014</Out>, 'No'],
            },
          ]}
        />
        <Prose>
          <p>
            Alberta, New Brunswick, Prince Edward Island and Yukon have nominee programs of their own. We could not
            re-check their business pages on {READ}, so read them before you plan.
          </p>
          <p>
            <strong>For a short business trip from Pakistan</strong>, Canada’s immigration department asks you to show that:
          </p>
          <ul>
            <li>you will stay for less than six months and will not join the Canadian labour market;</li>
            <li>your main business and your income are outside Canada;</li>
            <li>you have enough money for the trip and plan to go home;</li>
            <li>you have papers behind it, such as an invitation letter from the Canadian company.</li>
          </ul>
          <p>
            It is an ordinary visitor visa, so the fee is {cad(FEE.visitorVisa)} plus {cad(FEE.biometrics)} for
            fingerprints, {pkr(FEE.visitorVisa + FEE.biometrics)} in all. Our guides cover{' '}
            <Link href="/visitor-visa/business-visitor" className={a}>
              what a business visitor may do
            </Link>{' '}
            and{' '}
            <Link href="/canada-visit-visa" className={a}>
              how to apply for a visit visa
            </Link>
            .
          </p>
        </Prose>
      </Section>

      {/* ===================== INVESTOR AND ENTREPRENEUR ===================== */}
      <Section tone="alt">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading eyebrow="Investors" title="Is there a Canada investor visa?" />
            <div className="mt-6 space-y-4 text-ink-600 text-pretty leading-relaxed">
              <p>
                Canada has no federal investor visa now. It <Out href={SRC.oldInvestor}>ended the old one</Out> in June
                2014, so nobody can apply for it from Pakistan, Dubai or anywhere else.
              </p>
              <p>
                Quebec runs its own <Out href={SRC.quebecInvestor}>Investor Program</Out>, and it was taking applications
                on {READ}. It asks for:
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>a net worth of at least C$2 million, with proof of how you earned it lawfully;</li>
                <li>C$1 million invested for five years, paid back without interest, and a separate C$200,000 contribution;</li>
                <li>two years of management experience in the last five;</li>
                <li>spoken French at level 7 on Quebec’s scale, proved by a recognised test or diploma;</li>
                <li>a diploma equal to at least Quebec’s secondary school level, and an attestation on Quebec’s values;</li>
                <li>
                  a stay of at least 12 months in Quebec within two years of getting the work permit. You must spend at
                  least six of those months there yourself. Your husband or wife can complete the rest.
                </li>
              </ul>
              <p>
                <Out href={SRC.quebecInvestorApply}>Quebec’s fee</Out> is {cad(QUEBEC_FEE)} from 1 January 2027,{' '}
                {pkr(QUEBEC_FEE)}, and it is not refunded if you are refused. Check the French first.
              </p>
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="Entrepreneurs" title="Is there a Canada entrepreneur visa?" />
            <div className="mt-6 space-y-4 text-ink-600 text-pretty leading-relaxed">
              <p>
                Canada has no visa called an “entrepreneur visa”. A Pakistani who wants to run a business there has two
                main paths, and both start with a work permit:
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  the{' '}
                  <Link href="/work-permit-canada" className={a}>
                    C11 work permit
                  </Link>
                  , which is temporary and needs at least 51% control of the business;
                </li>
                <li>
                  a provincial entrepreneur stream, where you may be nominated for permanent residence after you have run
                  the business.
                </li>
              </ul>
              <p>
                Most provincial streams are by invitation. Meeting the minimum does not get you invited: British Columbia{' '}
                <Out href={SRC.bcInvites}>invited 6 people</Out> to its Base stream on 15 December 2026.
              </p>
              <p>
                Quebec’s <Out href={SRC.quebecEntrepreneur}>Entrepreneur Program</Out> is separate. All three of its
                streams ask for spoken French at level 7 as well.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <SectionHeading eyebrow="How much money" title="What is the minimum investment for a Canada business visa?" />
          <p className="mt-6 max-w-3xl text-ink-600 text-pretty">
            Canada sets no minimum investment for a C11 work permit. Outside Quebec, the provincial and territorial
            streams we read on {READ} ask for an investment of C$100,000 to C$250,000 and a net worth of C$250,000 to
            C$600,000.
          </p>
          <NumberTable
            caption="Minimum investment and net worth for provincial and territorial entrepreneur streams, in Canadian dollars"
            columns={['Stream', 'Your investment', 'Net worth']}
            rows={MINIMUMS.map(([stream, invest, worth]) => ({ label: stream, cells: [cad(invest), cad(worth)] }))}
          />
          <p className="mt-6 max-w-3xl text-ink-600 text-pretty">
            These are the lowest amounts a province will look at, not a price for residence. Each stream also tests your
            business experience and your English or French. Newfoundland and Labrador counts only assets you can
            transfer to Canada. Manitoba changed its investment rules on 15 December 2026, so read the province’s own
            page, linked in the first table, before you plan.
          </p>
          <p className="mt-4 max-w-3xl text-ink-600 text-pretty">
            Quebec sets its own amounts. To <Out href={SRC.quebecStartUp}>start a new business there</Out>, you need a net
            worth of {cad(QUEBEC_STARTUP.worth)}. You must also spend {cad(QUEBEC_STARTUP.montreal)} on the business in the
            Montreal area, or {cad(QUEBEC_STARTUP.elsewhere)} elsewhere.
          </p>
        </div>
      </Section>

      {/* ===================== THE CLOSURE ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Say the difficult thing first"
          title="The Start-Up Visa is closed to new applicants"
        />
        <Prose>
          <p>
            IRCC has closed the Start-Up Visa to new applications. Files already in the system
            continue to be processed. People with a valid 2025 commitment certificate had until 30 June
            2026 to apply, and that date has passed. For a new applicant, there is no application to
            submit.
          </p>
          <p>
            This matters because the Start-Up Visa was, for years, heavily marketed in Pakistan, and a
            good deal of that marketing has not stopped. If someone
            is currently offering to introduce you to a designated organisation, arrange a letter of
            support, or file a Start-Up Visa application on your behalf, they are describing a
            transaction that cannot happen. The correct response is to stop, not to ask the price.
          </p>
          <p>
            IRCC has signalled that a replacement entrepreneur pilot is intended. We will not
            speculate about what it might require, when it might open, or whether it will open at
            all. If and when it does, the terms will be on the IRCC site before they are on ours.
          </p>
          <p>
            If you are a founder with an innovative, scalable business and Europe is an option,
            Denmark still runs a residence permit for founders. It has its own tests, including an
            expert panel that scores the business, and a yearly limit of 75 permits. We explain it in{' '}
            <Link href="/europe/denmark-startup-visa" className="font-semibold text-accent-500 link-underline">
              Start-up Denmark from Pakistan
            </Link>
            .
          </p>
        </Prose>

        <div className="mt-10">
          <Callout title="The federal Self-Employed Persons Program is also not open">
            <p>
              The federal route for self-employed people in cultural activities and athletics is not
              accepting new applications and remains paused while IRCC works through a backlog. It
              was never a general business-owner route in any case, though it has often been sold as
              one.
            </p>
            <p>
              Both of these statuses are published by IRCC and both can change. Before you pay anyone
              anything for either route, open the government page yourself and read the notice at the
              top of it.
            </p>
          </Callout>
        </div>
      </Section>

      {/* ===================== THE LANDSCAPE ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="The landscape as it stands"
          title="What is closed, what is paused, what is open"
          subtitle="Two of the four routes people ask us about are not currently accepting applications. Knowing which is which saves most of the money that gets lost here."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {LANDSCAPE.map((l) => (
            <FeatureCard key={l.title} icon={<Icon name={l.icon} />} kicker={l.kicker} title={l.title} href={l.href} cta={l.cta}>
              {l.body}
            </FeatureCard>
          ))}
        </div>
      </Section>

      {/* ===================== INVESTMENT MYTH ===================== */}
      <Section tone="paper">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="The central misunderstanding"
              title="Canada does not sell residence"
            />
            <Prose>
              <p>
                Some countries operate schemes where a qualifying investment produces residence more
                or less directly. Canada, at the federal level, does not. There is no Canadian
                programme in which you transfer a sum of money, wait, and receive status.
              </p>
              <p>
                What exists instead are provincial entrepreneur streams, and they are conditional
                almost all the way through. You commit capital, you relocate, you establish or buy a
                business, you manage it yourself, you employ Canadians, you meet the terms of a signed
                agreement — and only then is a nomination considered. The investment is a requirement,
                not the mechanism.
              </p>
              <p>
                Quebec’s Investor Program, described above, is the one exception where someone else invests your money
                for you. Even there, money is not enough without French, proof of lawful funds and a stay in Quebec.
              </p>
              <p>
                This is why the honest version of the conversation is often uncomfortable. Many people
                who arrive with capital and a good business record are not looking to emigrate and run
                a shop in a small Canadian city. If that is you, the business routes are probably not
                your routes, and it is better to hear that in the first hour than after the fees.
              </p>
            </Prose>
          </div>

          <div>
            <SectionHeading
              eyebrow="What provinces actually test"
              title="What provincial entrepreneur streams usually require"
              subtitle="These appear, in some form, in almost every provincial entrepreneur stream. The levels differ; the categories are stable."
            />
            <ul className="mt-6 space-y-4">
              {[
                ['Verifiable personal net worth', 'Not just a balance today — a documented, lawful history of how the money was accumulated.'],
                ['Traceable source of funds', 'Usually the heaviest part of the file. Gifts, informal lending and undocumented cash are a frequent cause of refusal.'],
                ['Business ownership and control', 'A meaningful ownership share and genuine decision-making authority, not a passive stake.'],
                ['Active day-to-day management', 'You, in the province, running the business. Remote ownership does not satisfy these streams.'],
                ['Jobs for Canadians', 'Most streams expect the business to create or maintain employment for citizens and permanent residents.'],
                ['Prior management experience', 'A track record of owning or senior-managing a business, evidenced rather than asserted.'],
                ['Language ability', 'A tested level in English or French, because you are expected to run a business in the local market.'],
              ].map(([term, def]) => (
                <li key={term} className="flex gap-4">
                  <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold-500 text-ink-950">
                    <Icon name="check" className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-serif text-lg text-ink-900">{term}</p>
                    <p className="mt-1 text-ink-600 text-pretty">{def}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* ===================== THE SEQUENCE ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="How a provincial entrepreneur file runs"
          title="The sequence, and where residence actually sits in it"
          subtitle="Note where nomination falls. In most provinces you arrive first, operate the business, and are nominated afterwards — not before."
        />
        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className="card flex flex-col p-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-500 font-serif text-lg font-medium text-ink-950">
                {i + 1}
              </span>
              <h3 className="mt-5 font-serif text-xl text-ink-900">{s.title}</h3>
              <p className="mt-2 flex-1 text-ink-600 text-pretty">{s.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12">
          <Prose>
          <p>
            Each province publishes its own criteria, and they diverge sharply — in sector rules,
            required location within the province, capital levels and whether you may buy an existing
            business. Individual streams also open, close, pause and are replaced, so treat the
            provincial government page as the only reliable statement of what exists today. Two
            examples, as of {READ}: Ontario says all its streams are closed except the
            Workforce Priority stream, which is built around job offers rather than business owners,
            and Saskatchewan permanently closed its Entrepreneur and Farm pathways on 27 March 2025.
          </p>
          <p>
            Start from the provincial page for the place you would genuinely live:{' '}
            <Link href="/pnp/ontario" className="font-semibold text-accent-500 link-underline">
              Ontario
            </Link>
            ,{' '}
            <Link href="/pnp/british-columbia" className="font-semibold text-accent-500 link-underline">
              British Columbia
            </Link>
            ,{' '}
            <Link href="/pnp/alberta" className="font-semibold text-accent-500 link-underline">
              Alberta
            </Link>
            ,{' '}
            <Link href="/pnp/saskatchewan" className="font-semibold text-accent-500 link-underline">
              Saskatchewan
            </Link>
            ,{' '}
            <Link href="/pnp/manitoba" className="font-semibold text-accent-500 link-underline">
              Manitoba
            </Link>
            ,{' '}
            <Link href="/pnp/nova-scotia" className="font-semibold text-accent-500 link-underline">
              Nova Scotia
            </Link>
            ,{' '}
            <Link href="/pnp/new-brunswick" className="font-semibold text-accent-500 link-underline">
              New Brunswick
            </Link>
            ,{' '}
            <Link
              href="/pnp/prince-edward-island"
              className="font-semibold text-accent-500 link-underline"
            >
              Prince Edward Island
            </Link>{' '}
            and{' '}
            <Link
              href="/pnp/newfoundland-labrador"
              className="font-semibold text-accent-500 link-underline"
            >
              Newfoundland and Labrador
            </Link>
            . Quebec runs its own system entirely, outside the federal-provincial nominee framework —
            see{' '}
            <Link href="/quebec-immigration" className="font-semibold text-accent-500 link-underline">
              Quebec immigration
            </Link>
            . The{' '}
            <Link href="/pnp" className="font-semibold text-accent-500 link-underline">
              PNP overview
            </Link>{' '}
            explains how nomination fits together with the federal side.
          </p>
          </Prose>
        </div>
      </Section>

      {/* ===================== OWNER-OPERATOR ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="The temporary route"
          title="Work permits for people who own the business"
        />
        <Prose>
          <p>
            If your aim is to be in Canada running a business now, rather than to obtain residence
            first, this is the route usually being described when someone says “owner-operator”. Be
            aware that “owner-operator” is not the name of a programme. There is no dedicated
            owner-operator immigration stream; there was once a distinct facilitated treatment for
            owner-operators within the labour market assessment process, and it was withdrawn.
          </p>
          <p>
            A
            business owner today applies through the ordinary work-permit framework — either with a
            labour market assessment, or under one of the exemptions, most commonly the one for work
            that brings a significant benefit to Canada. Which applies depends on the facts, and the
            categories and their conditions are published by IRCC.
          </p>
          <p>
            Two things about it are consistently misrepresented. First, it is a temporary permit. It
            is not permanent residence and it does not become permanent residence by the passage of
            time. What it can do is establish you in Canada with a real, trading, documented business
            — which may later support a provincial entrepreneur application on its own merits.
            Self-employed time in Canada does not count toward the Canadian Experience Class.
          </p>
          <p>
            Second, the business has to be real. Officers assess whether the enterprise is genuine and
            viable, whether you actually control and run it, and what benefit it brings to Canada.
            Buying a dormant company to generate paperwork is a well-recognised pattern, it is
            expensive, and it risks a misrepresentation finding. We list{' '}
            <Link href="/work-permit-canada/refusals" className="font-semibold text-accent-500 link-underline">
              why C11 applications are refused
            </Link>{' '}
            on a separate page.
          </p>
          <p>
            If you would work for a Canadian employer and not own the business, one code to look at is the{' '}
            <Link href="/work-permit-canada/c10" className="font-semibold text-accent-500 link-underline">
              C10 work permit
            </Link>
            .
          </p>
          <p>
            The work-permit mechanics — including which permits require a Labour Market Impact
            Assessment and which do not — are set out on{' '}
            <Link
              href="/work-permits"
              className="font-semibold text-accent-500 link-underline"
            >
              our Canadian work permit page
            </Link>
            , with the two mechanisms explained at{' '}
            <Link
              href="/work-permits/lmia"
              className="font-semibold text-accent-500 link-underline"
            >
              LMIA-based permits
            </Link>{' '}
            and{' '}
            <Link
              href="/work-permits/lmia-exempt"
              className="font-semibold text-accent-500 link-underline"
            >
              LMIA-exempt permits
            </Link>
            . If you already run a business abroad and want to open or staff a Canadian arm of it, an{' '}
            <Link
              href="/work-permits/intra-company-transfer"
              className="font-semibold text-accent-500 link-underline"
            >
              intra-company transfer
            </Link>{' '}
            is often the more accurate description of what you are trying to do.
          </p>
        </Prose>
      </Section>

      <MidPagePrompt kind="general" />

      {/* ===================== WHAT GOES WRONG ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="What commonly goes wrong"
          title="Where business immigration files from Pakistan fail"
        />
        <Prose>
          <p>
            <strong>Paying for a closed programme.</strong> The Start-Up Visa is still being sold. So,
            in places, is the Self-Employed Persons Program. Check the government page for the notice
            at the top before any money moves.
          </p>
          <p>
            <strong>Source of funds that cannot be traced.</strong> A frequent reason business files
            fail. Property sold informally, business income kept outside the banking
            system, large family transfers with no paper behind them. The money may be entirely
            legitimate and still be undocumentable, and undocumentable is treated as unproven.
          </p>
          <p>
            <strong>A business plan bought off a shelf.</strong> Reviewers see the same templates
            repeatedly. A plan describing a market you have not researched, with costs that do not
            reconcile, signals that you do not intend to run the business.
          </p>
          <p>
            <strong>No intention to actually move.</strong> Streams are provincial and residence in
            that province is the point. Selecting a province purely because its criteria look lighter,
            while planning to live somewhere else, is visible in the file and undermines it.
          </p>
          <p>
            <strong>Treating the work permit as residence.</strong> People accept an owner-operator
            structure believing permanent residence follows automatically. It does not. Understand
            what you are buying before you commit capital to it.
          </p>
          <p>
            <strong>Nominee and silent-partner structures.</strong> Arrangements where you hold a
            share on paper while someone else runs the business are the exact thing these streams
            exclude. Presenting one as genuine ownership is misrepresentation, which carries a bar on
            future applications — see{' '}
            <Link
              href="/refusals/misrepresentation"
              className="font-semibold text-accent-500 link-underline"
            >
              what a misrepresentation finding means
            </Link>
            .
          </p>
        </Prose>
      </Section>

      {/* ===================== WHO IT DOES NOT SUIT ===================== */}
      <Section tone="paper">
        <SectionHeading eyebrow="Being honest about fit" title="Who business immigration does not suit" />
        <div className="mt-8">
          <Callout title="If you are not going to move and run the business, this is not your route">
            <p>
              Business immigration does not suit passive investors, people who want status while
              keeping their life and enterprise in Pakistan, or anyone whose plan depends on someone
              else operating the Canadian business. Apart from Quebec’s Investor Program, every open route
              here is built on personal, active management in a specific province.
            </p>
            <p>
              It also tends not to suit people whose wealth is real but cannot be documented to a
              government standard, people whose management experience is family-business seniority
              without records behind it, and people who are unwilling to spend an initial period in
              Canada on a temporary permit before any nomination is considered.
            </p>
            <p>
              And it is very often the wrong question. Many of the people who come to us asking about
              investment routes turn out to be better served by a skilled route:{' '}
              <Link href="/express-entry" className="font-semibold text-accent-500 link-underline">
                Express Entry
              </Link>{' '}
              if their profession and education fit, or a{' '}
              <Link href="/pnp" className="font-semibold text-accent-500 link-underline">
                provincial nominee
              </Link>{' '}
              stream if a specific province needs what they do. Those routes are usually far less
              demanding of capital, though they carry no more certainty of an outcome than any other.
              You can test the skilled side yourself with our{' '}
              <Link
                href="/tools/crs-calculator"
                className="font-semibold text-accent-500 link-underline"
              >
                CRS calculator
              </Link>
              .
            </p>
            <p>
              We would rather tell you on the first call that this does not fit than take a fee for a
              file that was never going to work. Nomination and permit decisions belong to governments,
              not to us, which is why we publish a{' '}
              <Link
                href="/no-guarantee-policy"
                className="font-semibold text-accent-500 link-underline"
              >
                no-guarantee policy
              </Link>{' '}
              and an open{' '}
              <Link href="/fees" className="font-semibold text-accent-500 link-underline">
                fee schedule
              </Link>
              .
            </p>
          </Callout>
        </div>
      </Section>

      {/* ===================== SOURCES ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Where the current details live"
          title="Programme status, thresholds and fees"
        />
        <Prose>
          <p>
            Programme status changes — that is the whole lesson of this area. Investment minimums,
            net-worth thresholds, deposit requirements, sector rules, processing times, cut-off dates
            and government fees are set by each province and by IRCC and are revised. The few figures at
            the top of this page were read on {READ}. We publish no others here, because a figure
            that is correct on the day it is written becomes a liability on a page you read a year later.
          </p>
          <p>
            IRCC publishes the current federal position, including its{' '}
            <a
              href="https://www.canada.ca/en/immigration-refugees-citizenship/news/notices/immigration-measures-entrepreneurs.html"
              className="font-semibold text-accent-500 link-underline"
              rel="noopener noreferrer"
              target="_blank"
            >
              notice on immigration measures for entrepreneurs
            </a>{' '}
            and the status notices for the{' '}
            <a
              href="https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/start-visa.html"
              className="font-semibold text-accent-500 link-underline"
              rel="noopener noreferrer"
              target="_blank"
            >
              Start-Up Visa
            </a>{' '}
            and the{' '}
            <a
              href="https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/self-employed.html"
              className="font-semibold text-accent-500 link-underline"
              rel="noopener noreferrer"
              target="_blank"
            >
              Self-Employed Persons Program
            </a>
            . Which work-permit categories exist for business owners, and the conditions attached to
            each, are set out in the{' '}
            <a
              href="https://www.canada.ca/en/immigration-refugees-citizenship/corporate/publications-manuals/operational-bulletins-manuals/temporary-residents/foreign-workers.html"
              className="font-semibold text-accent-500 link-underline"
              rel="noopener noreferrer"
              target="_blank"
            >
              IRCC program delivery instructions for foreign workers
            </a>
            .
          </p>
          <p>
            Each provincial entrepreneur stream — including whether it currently exists and is open
            — is published by that province’s own immigration authority, and the underlying legal
            framework sits in the{' '}
            <a
              href="https://laws-lois.justice.gc.ca/eng/regulations/SOR-2002-227/"
              className="font-semibold text-accent-500 link-underline"
              rel="noopener noreferrer"
              target="_blank"
            >
              Immigration and Refugee Protection Regulations
            </a>
            . Read the figures at the source, on the day you need them.
          </p>
        </Prose>
      </Section>

      {/* ===================== FAQ ===================== */}
      <Section tone="paper">
        <SectionHeading eyebrow="Straight answers" title="Questions about business immigration" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
        <div className="mx-auto mt-10 max-w-3xl">
          <ReviewedBy updated="July 2026" />
        </div>
      </Section>

      <CTASection
        eyebrow="Before you commit capital"
        title="Find out whether a business route is even the right question"
        subtitle="Tell us what you own, what you have run, whether your funds can be documented, and whether you would genuinely relocate. We will tell you honestly whether this fits — and if it does not, which route might."
        page={PAGE}
        waMessage="Hi, I’d like to understand whether a Canadian business or entrepreneur route is realistic in my situation."
      />
    </>
  );
}
