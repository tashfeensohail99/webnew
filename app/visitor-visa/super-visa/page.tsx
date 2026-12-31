import type { Metadata } from 'next';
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
  ShortAnswer,
} from '@/components/ui';
import { NumberTable } from '@/components/NumberTable';
import { Out } from '@/components/Out';
import { ReviewedBy } from '@/components/ReviewedBy';
import { currentTimes, history, say, IRCC_TIMES_PAGE, type Row } from '@/lib/ircc-times';
import { FEE, OFFICIAL, cad, pkr } from '@/lib/official-fees';
import { SERVICE } from '@/lib/site';

/**
 * The super visa. Batch 57 (31 December 2026) added the live processing time, IRCC's
 * income table, the insurance minimum and the fee, which the page used to leave out.
 *
 * The time is read from IRCC's file by lib/ircc-times.ts and is never typed. The fee is in
 * lib/official-fees.ts. Everything else was read on 31 December 2026 on the pages in SRC.
 *
 * INCOME is IRCC's table, marked "Updated July 29, 2025" on a page dated 6 July 2026. It
 * equals Statistics Canada's before-tax cut-offs for 2023, cities of 500,000 or more.
 * Statistics Canada has since published 2024 (table 11-10-0241-01, file of 29 April 2026:
 * 31,264 / 38,922 / 47,851 / 58,096 / 65,892 / 74,315 / 82,739), and the 2026 Instructions
 * point to the most recent edition. RE-CHECK IRCC'S TABLE MONTHLY: it is due to change.
 *
 * Ours, not IRCC's: the 75% column (our sum, rounded up) and the advice to aim for the
 * newer amount.
 *
 * Checked 1 January 2027 against the same pages plus "Who can apply" (2026-07-06): the
 * parents must be outside Canada when they apply, the host must be 18 and live in Canada,
 * and parents who add their own income must prove that it continues while they are away.
 */
export const revalidate = 21600;

export const metadata: Metadata = {
  title: 'Super Visa Canada: Processing Time and Income',
  description:
    'Super visa processing time from Pakistan, read live from IRCC’s own file, the income requirement (LICO) by family size, the insurance rule, fee and steps.',
  alternates: { canonical: '/visitor-visa/super-visa' },
};

const PAGE = 'visitor-visa-super-visa';
const CHECKED = '31 December 2026';
const IRCC = 'https://www.canada.ca/en/immigration-refugees-citizenship';
const SRC = {
  main: `${IRCC}/services/visit-canada/parent-grandparent-super-visa.html`,
  who: `${IRCC}/services/visit-canada/parent-grandparent-super-visa/eligibility.html`,
  income: `${IRCC}/services/visit-canada/parent-grandparent-super-visa/forms-documents/host-financial-support.html`,
  documents: `${IRCC}/services/visit-canada/parent-grandparent-super-visa/forms-documents.html`,
  stay: `${IRCC}/services/visit-canada/parent-grandparent-super-visa/length-stay-canada.html`,
  checklist: `${IRCC}/services/application/application-forms-guides/imm5484.html`,
  instructions: `${IRCC}/corporate/mandate/policies-operational-instructions-agreements/ministerial-instructions/other-goals/mi91-super-visa-2026.html`,
  notice: `${IRCC}/news/notices/changes-parents-grandparents-super-visa-income-requirement-calculated.html`,
  approvals: `${IRCC}/corporate/transparency/committees/cimm-may-04-2026/comprehensive-data-package.html`,
  calculated: 'https://ircc.canada.ca/english/helpcentre/answer.asp?qnum=068&top=3',
  lico: 'https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1110024101',
} as const;

/** People counted, and the minimum yearly income in Canadian dollars. */
const INCOME: [string, number][] = [
  ['1', 30526],
  ['2', 38002],
  ['3', 46720],
  ['4', 56724],
  ['5', 64336],
  ['6', 72560],
  ['7', 80784],
];
const INCOME_EXTRA = 8224;
const LICO_2024_SIX = 74315;
const one = FEE.visitorVisa + FEE.biometrics;
const couple = 2 * FEE.visitorVisa + FEE.biometricsFamily;

const full = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const at = (iso: string) => new Date(`${iso}T00:00:00Z`);

/* The four moving parts of a Super Visa file. */
const PARTS = [
  {
    icon: 'user' as const,
    kicker: 'The inviter',
    title: 'A child or grandchild in Canada',
    body: 'The invitation must come from your own child or grandchild, aged 18 or over and living in Canada, who is a Canadian citizen, permanent resident or registered Indian. A cousin, a nephew, a family friend — none of those can invite you on this visa.',
  },
  {
    icon: 'calculator' as const,
    kicker: 'The income test',
    title: 'A promise of support, backed by income',
    body: 'Your host writes a letter of invitation promising financial support, backed by proof their household income reaches a set minimum for a household of your combined size. The usual proof is a Canada Revenue Agency notice of assessment; IRCC accepts other income documents only under its second option, when that notice is unavailable.',
  },
  {
    icon: 'shield' as const,
    kicker: 'The insurance',
    title: 'Private medical insurance',
    body: 'You must hold private health insurance covering healthcare, hospitalisation and repatriation, with at least C$100,000 of emergency cover, valid for at least one year from the date you enter. Those were IRCC’s figures on 31 December 2026.',
  },
  {
    icon: 'doc' as const,
    kicker: 'The medical',
    title: 'An immigration medical exam',
    body: 'Because the stay is long, an immigration medical exam by an IRCC-approved panel physician is required — not the optional step it can be on a short visitor visa.',
  },
];

const STEPS = [
  {
    title: 'Check the inviter first',
    body: 'Everything hangs on your child or grandchild in Canada — their status, their household size, and whether the income actually reaches the threshold. We start there, because if it doesn’t, nothing else matters yet.',
  },
  {
    title: 'Assemble the host’s side',
    body: 'The invitation letter with its promise of financial support, proof of status in Canada, and income evidence, which is normally the Canada Revenue Agency notice of assessment.',
  },
  {
    title: 'Buy compliant insurance',
    body: 'A policy that meets IRCC’s coverage terms and is issued by an insurer IRCC accepts. Many cheap policies fail on an exclusion or a coverage gap, which is a refusal reason on its own.',
  },
  {
    title: 'Build the applicant’s side',
    body: 'Passport, ties to Pakistan, travel and refusal history, and the honest purpose of the visit. This is still a temporary-resident application, and an officer still has to believe you will leave.',
  },
  {
    title: 'Medical and biometrics',
    body: 'The panel-physician exam and biometrics are scheduled around the filing. We tell you the sequence so nothing expires while something else is pending.',
  },
  {
    title: 'File and wait',
    body: 'Your parents must be outside Canada when they apply. IRCC decides. Its current time from Pakistan is on this page, but it describes past files and is not a promise. Anyone quoting you a fixed date is guessing, and we won’t.',
  },
];

const FAQS = [
  {
    q: 'How is this different from a normal visitor visa?',
    a: 'Two ways that matter. A normal visitor visa is open to anyone with a genuine reason to visit, and the stay authorised at the border is short — measured in months. A Super Visa is only for parents and grandparents of Canadian citizens and permanent residents, and it authorises a continuous stay measured in years per entry, extendable from inside Canada. In exchange, it asks for things an ordinary visitor visa does not: an income-backed promise of support from your host, private medical insurance, and an immigration medical exam.',
  },
  {
    q: 'How long can my parents stay, and how long is the visa valid?',
    a: 'Each entry allows a stay of up to five years, a period set by section 29(3) of the Immigration and Refugee Protection Act. IRCC says the visa allows many entries for up to 10 years. From inside Canada, your parents can ask to extend a stay for up to two more years.',
  },
  {
    q: 'How much income does my child in Canada need to show?',
    a: `It depends on the size of the household once your parents are counted in it. On IRCC’s table, a couple with two children who invite both parents count as six people and need ${cad(72560)} a year. An unmarried son or daughter with no children who invites one parent counts as two and needs ${cad(38002)}. We check the current rule against your host’s actual tax records.`,
  },
  {
    q: 'What changed in the super visa income rules in 2026?',
    a: 'Since 31 March 2026 there are two ways to pass. Your host can use either of the last two tax years, not only the last one. Or a host who reaches at least 75% of the minimum can add the visiting parents’ own income, such as a pension or rent, to cover the rest. The parents must prove that this income will continue while they are in Canada.',
  },
  {
    q: 'How much does a super visa cost?',
    a: `The government fee is ${cad(one)} for one parent, ${pkr(one)}: ${cad(FEE.visitorVisa)} for the visa and ${cad(FEE.biometrics)} for fingerprints and a photo. Two parents who apply together pay ${cad(couple)}, ${pkr(couple)}. The medical exam and the insurance are extra.`,
  },
  {
    q: 'What insurance does a super visa need?',
    a: 'Private health insurance with at least C$100,000 of emergency cover, valid for at least one year from the date of entry. It must cover health care, hospital stays and repatriation. IRCC accepts a policy paid in full, or in instalments with a deposit. It does not accept a quote.',
  },
  {
    q: 'What is the super visa approval rate?',
    a: 'IRCC gives one for all countries together. It approved 76% of the super visas it decided in January and February 2026, against 79% in the same months of 2025. We found no rate for Pakistan alone. It describes past applicants, not your parents’ chances.',
  },
  {
    q: 'Can we buy the insurance in Pakistan?',
    a: 'Only if the insurer passes IRCC’s test. It must be a Canadian company, or a foreign one that is on the list of Canada’s regulator, OSFI, and issued the policy while doing insurance business in Canada. A broker or a claims company is not the insurer. For a foreign policy, find the insurer’s own name on that list before you pay.',
  },
  {
    q: 'Does a Super Visa lead to permanent residence?',
    a: 'No. It is visitor status, for a long time. Your parents cannot work on it, and it does not accumulate toward permanent residence or citizenship. If permanent residence is the goal, sponsorship is the route designed for it — though selection and approval there are IRCC’s decision too. The Super Visa does not turn into permanent residence.',
  },
  {
    q: 'We were refused a visitor visa before. Is a Super Visa still possible?',
    a: (
      <>
        Possible, but the earlier refusal has to be dealt with rather than ignored. We ask what the
        refusal letter actually said, and whether the reason behind it has changed. If it hasn’t, we
        will tell you that before you spend money on insurance and a medical.{' '}
        <Link href="/canada-visa-refused" className="font-semibold text-accent-500 link-underline">
          More on refused Canadian visas
        </Link>
        .
      </>
    ),
  },
  {
    q: 'Can you guarantee the visa?',
    a: (
      <>
        No. An IRCC officer decides your application, and no consultant in Pakistan can overrule that.
        What we can do is tell you honestly whether the file is strong and fix what is weak before it
        is filed.{' '}
        <Link href="/no-guarantee-policy" className="font-semibold text-accent-500 link-underline">
          Read our no-guarantee policy
        </Link>
        .
      </>
    ),
  },
];

export default async function SuperVisaPage() {
  const now = await currentTimes();
  const on = full.format(at(now.updated));
  const row = (c: string) => now.rows.find((x) => x[0] === c) as Row;
  const wait = say(row('PK')[3], 'day');
  const past = (d: string) => history.countries.PK.s[history.dates.indexOf(d)];

  return (
    <>
      <PageHero
        eyebrow="Canada · Visitor visa"
        title={
          <>
            The Super Visa for{' '}
            <span className="text-gold-300">parents and grandparents</span>
          </>
        }
        subtitle={
          <>
            A long-stay visitor visa for the parents and grandparents of Canadians and permanent
            residents. It is built for long stays with family — not permanent residence — and it is
            your child or grandchild in Canada, not you, who has to qualify first.
          </>
        }
      >
        <Link href="/book-consultation" className="btn btn-gold">
          Talk through a Super Visa — free
          <span aria-hidden="true">→</span>
        </Link>
      </PageHero>
      <ShortAnswer question="How long does a super visa take from Pakistan, and what income does it need?">
        Canada’s immigration department, IRCC, showed {wait} for a super visa from Pakistan on {on}. The child or grandchild in Canada must also meet a minimum income, from {cad(38002)} for a
        household counted as two people to {cad(72560)} for six. Your parents need medical insurance and a medical exam. Each stay can last up to five years.
      </ShortAnswer>
      <OnThisPage path="/visitor-visa/super-visa" />

      {/* ===================== WHAT IT IS ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="The route, plainly"
          id="what-a-super-visa-actually-is"
          title="What is a super visa for Canada?"
          subtitle="A visitor visa with a longer horizon — and a heavier set of conditions attached to it."
        />
        <div className="mt-8 max-w-3xl">
          <Prose>
            <p>
              A super visa is a Canadian visitor visa for parents and grandparents, and it lets them stay for up
              to five years at a time. They must be <Out href={SRC.who}>outside Canada when they apply</Out>.
            </p>
            <p>
              An{' '}
              <Link href="/canada-visit-visa" className="font-semibold text-accent-500 link-underline">
                ordinary visit visa
              </Link>{' '}
              lets you come to Canada for a short trip. The stay authorised
              when you land is measured in months, and each time you want longer you are back in front
              of the system asking for it.
            </p>
            <p>
              The Super Visa is narrower and longer. It is open only to the parents and grandparents
              of Canadian citizens, permanent residents and registered Indians (First Nations people in Canada, not
              citizens of India), and it authorises a continuous stay
              measured in years per entry, on a visa valid for years beyond that, with the option to
              extend from inside Canada. For a family that wants a grandparent present for a
              grandchild’s childhood rather than for a wedding, that is the whole difference.
            </p>
            <p>
              What it is not is a path to staying. It is visitor status. Your parents cannot work on
              it, it does not accumulate toward permanent residence, and it does not convert into
              anything. It also carries conditions an ordinary visitor visa does not — an
              income-backed promise of support from the inviting child, private medical insurance, and an
              immigration medical exam.
            </p>
            <p>
              With parent sponsorship paused since 15 July 2026, the choice between the two is set out
              in{' '}
              <Link href="/blog/parents-to-canada-pgp-paused-2026" className="font-semibold text-accent-500 link-underline">
                bringing parents to Canada while the program is paused
              </Link>
              .
            </p>
            <p>
              The five-year stay per entry is set in the Act. The other numbers are set by IRCC and have
              been revised more than once in recent years, so the ones on this page carry their dates.{' '}
              <Out href={SRC.main}>IRCC publishes the current figures</Out> and we check them against your
              file rather than against memory.
            </p>
          </Prose>
        </div>
      </Section>

      {/* ===================== PROCESSING TIME (live) ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Waiting time"
          title="What is the super visa processing time from Pakistan?"
          subtitle={`From IRCC’s own file, updated ${on}. The figures change here when IRCC changes them.`}
        />
        <p className="mt-8 max-w-3xl text-ink-600 text-pretty">
          The super visa processing time from Pakistan was <strong className="text-ink-900">{wait}</strong> on {on}. <Out href={SRC.calculated}>IRCC works it out</Out> from how long
          80% of recent complete applications took, so one in five took longer.
        </p>
        <NumberTable
          caption="IRCC processing times for a super visa and a visitor visa, by the country people apply from"
          columns={['Applying from', 'Super visa', 'Visit visa']}
          rows={['PK', 'IN', 'AE', 'SA'].map((c) => {
            const x = row(c);
            return { label: x[1], cells: [<strong key="s" className="text-ink-900">{say(x[3], 'day')}</strong>, say(x[2], 'day')] };
          })}
        />
        <div className="mt-8 max-w-3xl space-y-4 text-ink-600 text-pretty">
          <p>
            The time moves a lot. For Pakistan, IRCC showed {past('2025-03-12')} days in March 2025, {past('2026-07-07')} in July 2026 and {past('2026-09-22')} in
            September 2026. It leaves out the days your parents take to give fingerprints.
          </p>
          <p>
            What counts is where your parents live and apply from. Look up any other country in our{' '}
            <Link href="/tools/processing-times" className="font-semibold text-accent-500 link-underline">
              processing times tool
            </Link>
            , or on <Out href={IRCC_TIMES_PAGE}>IRCC’s own page</Out>. Nobody can pay to make it faster.
          </p>
        </div>
      </Section>

      {/* ===================== INCOME ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="The income test"
          title="What is the super visa income requirement (LICO)?"
          subtitle={`IRCC’s table, marked “Updated July 29, 2025”. It was still the one on its page on ${CHECKED}.`}
        />
        <p className="mt-8 max-w-3xl text-ink-600 text-pretty">
          Canada’s super visa income requirement is <strong className="text-ink-900">{cad(72560)}</strong> a year for a household counted as six people, and {cad(38002)}{' '}
          for two. The child or grandchild in Canada has to show it, and a husband or wife who co-signs can add to it. The visiting parents are counted in the household.
        </p>
        <NumberTable
          caption="Minimum yearly income for a super visa host, by the number of people counted"
          columns={['People counted', 'Minimum income', '75% of it']}
          rows={[
            ...INCOME.map(([people, amount]) => ({
              label: people,
              cells: [<strong key="m" className="text-ink-900">{cad(amount)}</strong>, cad(Math.ceil(amount * 0.75))],
            })),
            { label: 'Each person above 7', cells: [`add ${cad(INCOME_EXTRA)}`, `add ${cad(INCOME_EXTRA * 0.75)}`] },
          ]}
        />
        <Prose>
          <p>
            <strong>Who is counted.</strong> Your child or grandchild, their husband or wife, their dependent children, and each parent they invite. Add anyone they
            still support from an earlier sponsorship or super visa. IRCC’s own example: one child, a spouse, two children and two invited parents make six.
          </p>
          <p>
            Dependent children count whoever has custody of them. The smallest real case is two people, one host and one parent. The 75% column is our own sum,
            rounded up.
          </p>
          <p>
            <strong>Two ways to pass, since 31 March 2026:</strong>
          </p>
          <ul>
            <li>The host reached the full amount in either of the last two tax years; or</li>
            <li>the host reached at least 75% of it in the last tax year, and the visiting parents’ own income covers the rest.</li>
          </ul>
          <p>
            The second way helps parents in Pakistan who have a pension, a salary or rent. <Out href={SRC.checklist}>IRCC’s checklist</Out> asks for at least two
            papers, such as a pension statement, an employer’s letter, a year of bank statements or a rental contract. Your parents must also{' '}
            <Out href={SRC.income}>prove the income will continue</Out> while they are in Canada, so a salary that stops when they travel does not help.
          </p>
          <p>
            Apart from the visiting parents, only the host’s husband, wife or partner can add income. They sign the invitation letter too, and must be a citizen,
            permanent resident or registered Indian. A brother or sister in Canada cannot co-sign.
          </p>
          <p>
            <strong>What LICO means.</strong> LICO is the low income cut-off, an amount Statistics Canada publishes every year. The{' '}
            <Out href={SRC.instructions}>2026 Instructions</Out> use the before-tax figure for cities of 500,000 people or more.
          </p>
        </Prose>
        <div className="mx-auto max-w-3xl">
          <Callout title="Aim a little higher than the table">
            <p>
              The amounts on IRCC’s page match Statistics Canada’s figures for 2023, to within a dollar. <Out href={SRC.lico}>Its 2024 figures</Out> are already out and about 2% higher:{' '}
              {cad(LICO_2024_SIX)} for six people. The Instructions refer to the most recent edition, so IRCC’s table may change. If the host is close to the
              line, plan for the higher amount.
            </p>
          </Callout>
        </div>
      </Section>

      {/* ===================== THE FOUR PARTS ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="What the file has to prove"
          id="four-requirements-and-who-carries-each-one"
          title="What are the four super visa requirements?"
          subtitle="A host in Canada, a minimum income, private medical insurance and a medical exam. The first two sit with your child or grandchild, which often surprises applicants."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PARTS.map((p) => (
            <FeatureCard key={p.title} icon={<Icon name={p.icon} />} kicker={p.kicker} title={p.title}>
              {p.body}
            </FeatureCard>
          ))}
        </div>

        <div className="mt-10 max-w-3xl">
          <Prose>
            <p>
              The promise of support is worth understanding properly, because families read it as paperwork
              and it is not. Your child in Canada is putting their name to a promise that they will
              support you financially while you are there, and IRCC tests that promise against their
              filed income for a household counted as if you were already living in it. Adding two
              parents to a household of four changes the number that has to be met, and it is a
              common place for a Super Visa file to fall over.
            </p>
            <p>
              The insurance is the second. The requirement is not simply “have travel insurance”. The
              policy has to cover healthcare, hospitalisation and repatriation, for at least C$100,000 of
              emergency cover. It has to run for at least one year from the date of entry, and come from an
              insurer IRCC accepts.
            </p>
            <p>
              That last point has changed: policies from outside Canada can now
              qualify, but only where the insurer is authorised in the particular way IRCC specifies.
              A cheap policy that fails that test costs you the application. The coverage amount, the
              minimum period and the insurer test are all on IRCC’s{' '}
              <Out href={SRC.documents}>documents page</Out>, and we check a policy against it before you
              pay a premium.
            </p>
          </Prose>
        </div>
      </Section>

      {/* ===================== HOW IT WORKS ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="How it works"
          title="From first conversation to a decision"
          subtitle="The order matters. We check the inviter before anyone books a medical or buys a policy."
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
      </Section>

      {/* ===================== SUPER VISA VS SPONSORSHIP ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="The real decision"
          title="Super Visa or sponsorship for permanent residence?"
          subtitle="Most families are choosing between these two. They are not competing versions of the same thing."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="card p-8 sm:p-10">
            <p className="eyebrow">Super Visa</p>
            <h3 className="mt-4 font-serif text-2xl text-balance">Long visits, available now</h3>
            <div className="mt-4 space-y-3 text-ink-600 text-pretty">
              <p>
                You can apply whenever you are ready — there is no intake window and no lottery. The
                status is temporary: visitor, no work, no route to citizenship, and private insurance
                to be maintained for as long as your parents keep coming.
              </p>
              <p>
                It suits families who want presence rather than permanence, or who need something in
                place while they wait for a sponsorship opportunity.
              </p>
            </div>
          </div>
          <div className="card p-8 sm:p-10">
            <p className="eyebrow">Parents and Grandparents sponsorship</p>
            <h3 className="mt-4 font-serif text-2xl text-balance">Permanent residence, currently paused</h3>
            <div className="mt-4 space-y-3 text-ink-600 text-pretty">
              <p>
                This gives permanent residence, with provincial health coverage, the right to work,
                and eventual eligibility for citizenship. As of 8 November 2026 IRCC has paused it,
                with no new interest forms or invitations until further notice. Even when it runs you
                cannot simply decide to apply, and the sponsor signs a support undertaking that runs
                for many years.
              </p>
              <p>
                It suits families whose goal is that the parents live in Canada, not visit it — and
                whose sponsor can meet a sustained income requirement.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 max-w-3xl">
          <Prose>
            <p>
              With sponsorship paused, the Super Visa is the route available now. If sponsorship
              reopens, the two can be used together rather than chosen between: submit interest when
              IRCC accepts it, while your parents visit on a Super Visa. The two are separate applications, each
              assessed on its own merits by IRCC — and being in Canada as a visitor does not create a
              right to stay if the sponsorship does not come through.
            </p>
            <p>
              If you want to talk this through against your own household — who the sponsor would be,
              what their income looks like, whether your parents want to move or to visit — that is
              exactly what a consultation is for.{' '}
              <Link href="/book-consultation" className="font-semibold text-accent-500 link-underline">
                Book one here
              </Link>
              .
            </p>
          </Prose>
        </div>
      </Section>

      {/* ===================== WHO IT DOESN'T SUIT ===================== */}
      <Section tone="paper">
        <SectionHeading eyebrow="Straight talk" title="Who should not pursue a Super Visa" />
        <div className="mt-8">
          <Callout title="We will tell you this on the call rather than take your money">
            <p>
              If the goal is for your parents to settle in Canada permanently, this is the wrong
              route — it does not lead there, and years on a Super Visa build nothing toward it. If
              your child in Canada cannot meet the income requirement for a household that includes
              your parents, even with a co-signing spouse or your parents’ own income, the application fails on
              that alone, and buying insurance first is money thrown away.
            </p>
            <p>
              If you are looking for a way for a parent to work in Canada, this visa
              forbids it. And if the person inviting you is a sibling, an uncle, a cousin or a family
              friend rather than your own child or grandchild, you are not eligible at all — no matter
              how the relationship is described on the{' '}
              <Link href="/visitor-visa/invitation-letter" className="font-semibold text-accent-500 link-underline">invitation letter</Link>.
            </p>
          </Callout>
        </div>
      </Section>

      {/* ===================== FAQ ===================== */}
      <Section tone="alt">
        <SectionHeading eyebrow="Straight answers" title="Questions families ask about the super visa" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
      </Section>

      {/* ===================== SOURCES ===================== */}
      <Section tone="paper" size="sm">
        <SectionHeading
          eyebrow="Read it at the source"
          title="Where do these super visa figures come from?"
          subtitle={`We read these on ${CHECKED}. If one has changed, follow it, not us.`}
        />
        <Prose>
          <ul>
            <li>
              IRCC: <Out href={SRC.main}>super visa for parents and grandparents</Out> (16 November 2026), <Out href={SRC.who}>who can apply</Out> (6 July 2026),{' '}
              <Out href={SRC.income}>proof of financial support</Out> (6
              July 2026), <Out href={SRC.documents}>forms and documents</Out> (30 July 2026) and <Out href={SRC.stay}>how long you can stay</Out> (7 December 2026)
            </li>
            <li>
              IRCC: <Out href={SRC.notice}>notice on the income rules</Out> (20 March 2026), <Out href={SRC.instructions}>Ministerial Instructions 91</Out> (in force 31
              March 2026) and the <Out href={SRC.checklist}>document checklist, IMM 5484</Out> (May 2026)
            </li>
            <li>
              IRCC: <Out href={IRCC_TIMES_PAGE}>processing times</Out>, <Out href={OFFICIAL.fees}>fee list</Out> (16 December 2026) and the{' '}
              <Out href={SRC.approvals}>data package of 4 May 2026</Out>, for approval rates
            </li>
            <li>
              Statistics Canada: <Out href={SRC.lico}>low income cut-offs, table 11-10-0241-01</Out>
            </li>
          </ul>
        </Prose>
        <div className="mx-auto max-w-3xl">
          <ReviewedBy updated={CHECKED} />
        </div>
      </Section>

      <CTASection
        eyebrow="Bring your parents over"
        title="Talk through what your family would need to show"
        subtitle="Tell us who is in Canada, what their household looks like, and what your parents actually want — a long visit or a move. We’ll tell you honestly which route fits, and if neither does, we’ll say that too."
        page={PAGE}
        service={SERVICE.VISIT_VISA}
        waMessage="Hi, I’d like to apply for a Super Visa for my parents. My child/I am in Canada."
      />
    </>
  );
}
