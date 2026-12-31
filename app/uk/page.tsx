import type { Metadata } from 'next';
import Link from 'next/link';
import {
  PageHero,
  Section,
  SectionHeading,
  FeatureCard,
  Callout,
  FAQ,
  CTASection,
  Icon,
} from '@/components/ui';
import { CompareTable } from '@/components/CompareTable';
import { Out } from '@/components/Out';
import { WhatsAppCta } from '@/components/WhatsAppCta';
import { ReviewedBy } from '@/components/ReviewedBy';
import { SERVICE } from '@/lib/site';

/**
 * The UK page's job is to kill two myths that are sold hard in Pakistan:
 * "self-sponsorship" as though it were a visa category, and the Expansion Worker
 * route as though it led to settlement. Both cost people real money.
 *
 * Only gov.uk-verified figures appear here (see lib/facts.ts). The £34,830 PhD
 * rate, £30,960 new-entrant rate and £25,000 floor are all in circulation, all
 * contradicted between sources, and none are stated on this page — copying a
 * competitor's numbers inherits their errors and their liability.
 *
 * Settlement section, skill-level card and settlement FAQ rewritten 31 December 2026
 * (batch 57) from Statement of Changes HC 791 (10 December 2026) and its explanatory
 * memorandum: SW 21.1 to 21.4, SW 23A.3 and SW 19.2(e) for the years, the salary and the
 * one chance; paragraphs 5.21 to 5.26 and Appendix Temporary Shortage List for the lists.
 * The £25,000 there is the salary for settling, not the entry floor mentioned above.
 * Second read on 1 January 2027 against the text of the rules: SW 21.2 and 21.3 (all
 * five years in the listed jobs), SW 23A.2 (the salary when you apply), SW 23A.5 (care
 * workers' earnings over 12 months), SW 22A.1 (B2 English), SW 29.1A (no family for new
 * workers in shortage list jobs). Applying 28 days early is from GOV.UK's settlement page.
 * Re-check after 27 January 2027, when the rules and GOV.UK's guides are updated.
 */
export const metadata: Metadata = {
  title: 'UK Visas from Pakistan',
  description:
    'The £41,700 reality of the UK Skilled Worker route, why "self-sponsorship" is not a visa, and why Expansion Worker doesn’t lead to settlement.',
  alternates: { canonical: '/uk' },
};

const PAGE = 'uk';

const SRC = {
  changes:
    'https://www.gov.uk/government/publications/statement-of-changes-to-the-immigration-rules-hc-791-10-december-2026/statement-of-changes-to-the-immigration-rules-hc-791-10-december-2026-accessible',
  memorandum:
    'https://www.gov.uk/government/publications/statement-of-changes-to-the-immigration-rules-hc-791-10-december-2026/explanatory-memorandum-to-the-statement-of-changes-in-immigration-rules-hc-791-10-december-2026-accessible',
  ilr: 'https://www.gov.uk/indefinite-leave-to-remain-tier-2-t2-skilled-worker-visa',
  plan: 'https://www.gov.uk/government/consultations/earned-settlement',
  rules: 'https://www.gov.uk/guidance/immigration-rules/immigration-rules-appendix-skilled-worker',
  family: 'https://www.gov.uk/skilled-worker-visa/your-partner-and-children',
} as const;

const SKILLED_WORKER = [
  {
    kicker: 'The salary floor',
    title: '£41,700 — or higher',
    body:
      'The salary must usually be at least £41,700, or the going rate for that occupation, whichever is HIGHER. Only some people may be paid less, such as staff in health and education jobs on national pay scales.',
  },
  {
    kicker: 'The skill level',
    title: 'Degree-level jobs, with few exceptions',
    body:
      'The job must normally be at degree level (RQF 6). Around 180 occupations were removed from the route on 22 July 2025. A short list of trades and technical jobs stays open until 31 July 2028.',
  },
  {
    kicker: 'The sponsor',
    title: 'A genuine vacancy',
    body:
      'You need a licensed UK sponsor with a real, genuine vacancy. Not a favour, not a paper job that has to survive Home Office scrutiny.',
  },
];

const FAQ_ITEMS = [
  {
    q: 'Is “self-sponsorship” a UK visa?',
    a: (
      <>
        No. There is no such category — it isn’t on the UK government’s list of visas. What people
        mean by it is setting up a UK company, getting it licensed as a sponsor, and having it
        sponsor you on a Skilled Worker visa. That is real, but it does not escape any of the Skilled
        Worker rules: the same £41,700, the same degree-level requirement, and a genuine vacancy.
      </>
    ),
  },
  {
    q: 'Does the Expansion Worker route lead to settlement?',
    a: (
      <>
        No. It is for sending someone to set up a UK branch of an existing overseas business. It is
        capped at two years and does not lead to indefinite leave to remain. If your goal is to
        settle in the UK, this is not the door — despite how it is routinely mis-sold in Pakistan.
      </>
    ),
  },
  {
    q: 'Is UK settlement now 10 years instead of 5?',
    a: 'For Skilled Workers, yes, from 27 January 2027. Statement of Changes HC 791 of 10 December 2026 makes 10 years the normal period. Five years stays possible if you are paid at least £50,271, in listed degree-level health and education jobs, and for some care, health and education workers who applied before 12 May 2025. An application to settle made before 27 January 2027 follows the old rule.',
  },
  {
    q: 'My UK visit visa was refused — is it worth reapplying?',
    a: (
      <>
        It depends on the ground. Your refusal letter names a specific reason, and that reason tells
        you whether reapplying is worth it or whether you are about to waste another fee. Send us the
        letter and we’ll tell you honestly which it is.
      </>
    ),
  },
  {
    q: 'Can you guarantee me a UK visa?',
    a: (
      <>
        No — and neither can anyone else. Your visa is decided by a visa officer. What we can do is
        tell you honestly whether a route is real, whether your case is strong, and whether it is
        worth applying at all before you pay a fee.
      </>
    ),
  },
];

export default function UkPage() {
  return (
    <>
      <PageHero
        eyebrow="United Kingdom · from Pakistan"
        title={
          <>
            UK visas from Pakistan —{' '}
            <span className="text-gold-300">the honest version.</span>
          </>
        }
        subtitle="The UK got substantially harder in 2025. Two of the routes most heavily advertised in Pakistan don’t work the way they’re being sold."
      >
        <Link href="/book-consultation" className="btn btn-gold">
          Talk to a lawyer — free
          <span aria-hidden="true">→</span>
        </Link>
        <WhatsAppCta
          variant="ghost"
          intent={{
            service: SERVICE.VISIT_VISA,
            page: PAGE,
            targetCountry: 'United Kingdom',
            message: 'Hi, I’d like to ask about a UK visa from Pakistan.',
          }}
        >
          Ask about the UK
        </WhatsAppCta>
      </PageHero>

      {/* ===================== SKILLED WORKER REALITY ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="The main work route"
          title="The Skilled Worker reality check"
          subtitle="This is the main UK work route, and the numbers are the numbers."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SKILLED_WORKER.map((s) => (
            <FeatureCard
              key={s.title}
              icon={<Icon name="building" />}
              kicker={s.kicker}
              title={s.title}
            >
              {s.body}
            </FeatureCard>
          ))}
        </div>
        <div className="mt-8">
          <Callout title="If the offer is below these thresholds, you’re the one at risk">
            If someone is offering you a UK job below those thresholds, one of you is going to have a
            problem — and it will be you.
          </Callout>
        </div>
      </Section>

      {/* ========================= THE TWO MYTHS ========================= */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="What’s being mis-sold"
          title="Two myths that cost people real money"
          subtitle="Both are advertised hard in Pakistan. Neither works the way it is described."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <FeatureCard
            icon={<Icon name="shield" />}
            kicker="Myth 1"
            title="“Self-sponsorship” is not a UK visa"
          >
            <p>
              There is no such category. Look at the UK government’s list of visas — it isn’t there.
            </p>
            <p className="mt-4">
              What people mean by it is: set up a UK company, get it licensed as a sponsor, and have
              it sponsor you on a Skilled Worker visa. That is a real thing. But it does not escape
              any of the rules above — the same £41,700, the same degree-level requirement, and a
              genuine vacancy that survives Home Office scrutiny.
            </p>
            <p className="mt-4">
              It is sold in Pakistan as a shortcut around the salary rules. It is the opposite: the
              same rules, plus you now also have to run a real company.
            </p>
          </FeatureCard>

          <FeatureCard
            icon={<Icon name="scale" />}
            kicker="Myth 2"
            title="The Expansion Worker route does not lead to settlement"
          >
            <p>
              It is for sending someone to set up a UK branch of an existing overseas business. It is
              capped at two years and it does not lead to indefinite leave to remain.
            </p>
            <p className="mt-4">
              It is routinely mis-sold in Pakistan as a settlement route. It isn’t one. If your goal
              is to settle in the UK, this is not the door.
            </p>
          </FeatureCard>
        </div>
      </Section>

      {/* ==================== 10-YEAR SETTLEMENT RULE ==================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Settlement (ILR)"
          id="uk-settlement-is-moving-from-5-years-to-10"
          title="UK ILR new rules: 10 years for Skilled Workers from 27 January 2027"
          subtitle="In November it was a plan. Since 10 December 2026 it is a change to the Immigration Rules, with a start date."
        />
        <div className="mt-10 max-w-3xl space-y-4 text-ink-600 text-pretty">
          <p>
            From 27 January 2027, a Skilled Worker from Pakistan will{' '}
            <strong className="text-ink-900">normally need 10 years in the UK before applying to settle, instead of 5</strong>.
            Settlement is also called indefinite leave to remain, or ILR. The change is in{' '}
            <Out href={SRC.changes}>Statement of Changes HC 791</Out>, published on 10 December 2026. It covers people already in
            the UK, and people on a Health and Care Worker visa.
          </p>
        </div>
        <CompareTable
          caption="Years a Skilled Worker needs in the UK before settlement, from 27 January 2027"
          columns={['Who', 'Years', 'Main conditions']}
          rows={[
            { label: 'Most Skilled Workers', cells: ['10', 'The other settlement requirements still apply'] },
            {
              label: 'Paid at least £50,271 a year by the sponsor when they apply to settle',
              cells: ['5', 'And at least the going rate for the job. One chance only'],
            },
            {
              label: 'Degree-level health and education jobs on the Home Office’s national pay scale list',
              cells: ['5', 'All 5 years as a Skilled Worker in these jobs. At least £25,000 a year, and the going rate'],
            },
            {
              label: 'Care workers, and some lower-skilled health and education staff',
              cells: [
                '5',
                'All 5 years in these jobs, including a visa applied for before 12 May 2025. At least £25,000 a year, and the going rate. Care workers must also have earned £25,000 in the last 12 months. One chance only',
              ],
            },
          ]}
        />
        <div className="mt-8 max-w-3xl space-y-4 text-ink-600 text-pretty">
          <p>
            An application to settle made before 27 January 2027 is decided under the old rule. You can apply from 28 days before
            you complete 5 years. So someone who completes them on 20 February 2027, for example, can still apply in time.
            GOV.UK’s own{' '}
            <Out href={SRC.ilr}>settlement page</Out> still said 5 years when we read it on 31 December 2026.
          </p>
          <p>
            <strong className="text-ink-900">“One chance” is strict, in the two rows that say so.</strong> You must apply within
            28 days of completing 5 years. There is one exception. If you complete them on a visa you already held on 27 January
            2027, or completed them before that date, you can apply until that visa ends.
          </p>
          <p>
            If you miss the window, or are refused after applying on or after 27 January 2027, you cannot try again on those 5
            years. Care workers and others in the last row would then need another 5. Anyone else would need 10, or a later rule
            under the wider plan. The <Out href={SRC.memorandum}>Home Office’s explanation</Out> sets this out in paragraphs 5.11
            to 5.13. Get advice on your own case before you apply.
          </p>
          <p>
            One more date applies to every row. If you apply to settle on or after 26 March 2027, you must also show{' '}
            <Out href={SRC.rules}>English at level B2</Out> in speaking and listening, unless you are exempt.
          </p>
          <p>
            This first step covers the Skilled Worker route. The government says the rest of its{' '}
            <Out href={SRC.plan}>earned settlement plan</Out> will come in through later rule changes from 2027, so check
            again before you plan around another route.
          </p>
          <p>
            <strong className="text-ink-900">The Immigration Salary List has closed too.</strong> It let some shortage jobs pay
            less, and it ended on 31 December 2026. A new Temporary Shortage List keeps the route open to some jobs below degree
            level, such as welders, electricians and carpenters, until 31 July 2028. Both changes apply to certificates of
            sponsorship issued from 1 January 2027. If you go from Pakistan for one of these jobs, you{' '}
            <Out href={SRC.family}>cannot bring your husband, wife or children</Out>.
          </p>
          <p>
            If someone sells you a UK job with “settlement in 5 years”, ask which row of this table you would be in.
          </p>
        </div>
      </Section>

      {/* ======================= WHAT WE HELP WITH ======================= */}
      <Section tone="alt">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <SectionHeading
            eyebrow="Where we can help"
            title="Visitor visas, and refusals"
            subtitle="The two UK cases we take on — and the one that most often gets people to reapply blind."
          />
          <div className="space-y-4 text-ink-600 text-pretty">
            <p>
              If your UK visit visa was refused, the letter names a ground — and that ground tells you
              whether reapplying is worth it or whether you are about to waste another fee.
            </p>
            <p>Send it to us and we’ll tell you honestly which one it is.</p>
            <p>
              Applying for the first time? Our{' '}
              <Link href="/uk/visit-visa-pakistan" className="font-semibold text-accent-500 link-underline">
                UK visit visa guide for Pakistan
              </Link>{' '}
              has the documents, the bank statement question, the visa centres and the latest approval figures. Already
              applied? See{' '}
              <Link href="/uk/visa-tracking-pakistan" className="font-semibold text-accent-500 link-underline">
                UK visa tracking from Pakistan
              </Link>
              .
            </p>
            <p>
              How the genuine visitor test works, with the official refusal figures for Pakistan, is in{' '}
              <Link href="/blog/uk-visit-visa-refused-pakistan" className="font-semibold text-accent-500 link-underline">
                UK visit visa refused from Pakistan
              </Link>
              . What each visa costs in pounds and rupees is on{' '}
              <Link href="/uk/visa-fees-pakistan" className="font-semibold text-accent-500 link-underline">
                UK visa fees from Pakistan
              </Link>
              . Approved with no sticker in your passport? Read{' '}
              <Link href="/blog/uk-evisa-pakistan" className="font-semibold text-accent-500 link-underline">
                the UK eVisa from Pakistan
              </Link>
              . Heard that the UK is stopping visas for Pakistanis? Read{' '}
              <Link href="/blog/uk-visa-brake-pakistan" className="font-semibold text-accent-500 link-underline">
                is Pakistan on the UK visa brake list
              </Link>
              .
            </p>
            <WhatsAppCta
              intent={{
                service: SERVICE.VISIT_VISA,
                page: PAGE,
                targetCountry: 'United Kingdom',
                message: 'Hi, my UK visit visa was refused and I’d like it reviewed.',
              }}
            >
              Send us your refusal
            </WhatsAppCta>
          </div>
        </div>
        <div className="mt-12">
          <ReviewedBy updated="31 December 2026" />
        </div>
      </Section>

      {/* ============================== FAQ ============================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Straight answers"
          title="UK questions, answered honestly"
          subtitle="The questions we get asked most about UK routes from Pakistan."
        />
        <div className="mt-12">
          <FAQ items={FAQ_ITEMS} />
        </div>
      </Section>

      <CTASection
        eyebrow="Been quoted a UK route?"
        title="Send us what you were told"
        subtitle="Send us what you were told and what you were quoted. We’ll tell you whether it is real."
        page={PAGE}
        waMessage="Hi, I’d like to ask about a UK visa from Pakistan."
      />
    </>
  );
}
