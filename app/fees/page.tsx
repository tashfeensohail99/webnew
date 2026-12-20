import type { Metadata } from 'next';
import Link from 'next/link';
import {
  PageHero,
  Section,
  SectionHeading,
  FeatureCard,
  Callout,
  Icon,
} from '@/components/ui';
import { WhatsAppCta } from '@/components/WhatsAppCta';
import { OFFER, offerIsOn } from '@/lib/offer';

/**
 * Cost is the first thing people search and the last thing this market answers.
 * Competitors hide it behind "contact us for a quote" because a number invites
 * comparison — which is exactly why publishing one is worth doing.
 *
 * The structure matters more than the figures: separating OUR fee from the
 * GOVERNMENT's fee is the single most useful thing on the page. Most people who
 * feel cheated by an agent were never told which part of their money the agent
 * kept, and a firm that itemises is making a claim the reader can check against
 * the government's own published fees.
 */
/** Re-read every six hours, so the offer column goes away without a new release. */
export const revalidate = 21600;

export const metadata: Metadata = {
  // Absolute: "Our Fees" told a searcher nothing, and the brand suffix would
  // push the descriptive version past the ~60 characters Google shows.
  title: { absolute: 'Immigration Fees in Pakistan: What Tashfeen Charges' },
  description:
    'Our fee for a visit visa, a C11 or C10 work permit and a judicial review, how you pay it, and which part of the cost goes to the government instead.',
  alternates: { canonical: '/fees' },
};

/**
 * The firm's official fees: the approved prices in the CRM (owner, 14 December 2026; the UK
 * and USA visit visa at the Canada price, 20 December 2026). Zara quotes the same ones, so
 * change both together. For one person applying alone. They replaced a table of what clients
 * had paid up to July 2026, which no longer matched.
 */
const FEE_ROWS: [string, number, string][] = [
  ['Visit visa (Canada, UK or USA)', 1000, '/canada-visit-visa'],
  ['Judicial review (Canada refusal)', 2000, '/refusals/judicial-review'],
  ['C10 work permit (Canada)', 10000, '/blog/c10-visa-canada'],
  ['C11 work permit (Canada, own business)', 20000, '/work-permit-canada'],
];
const fee = (n: number) => `CAD ${n.toLocaleString('en-US')}`;

const NO_CHARGE: [string, string][] = [
  [
    'We don’t take a percentage of your investment.',
    'If a route involves you investing money, that money is yours and goes into your business. Anyone taking a cut of it has an interest in the size of the investment, not in whether it’s right for you.',
  ],
  [
    'We don’t take money before you sign.',
    'First you get the fee in writing, in your agreement. You pay the first stage when you sign it, not before.',
  ],
];

export default function FeesPage() {
  const offer = offerIsOn();
  return (
    <>
      <PageHero
        eyebrow="Fees, in the open"
        title="What this actually costs"
        subtitle="Many firms won’t put a number on a page. Here’s ours, and — more importantly — here’s which part of your money we keep and which part goes to a government."
      >
        <Link href="/book-consultation" className="btn btn-gold">
          Ask what your case would cost
          <span aria-hidden="true">→</span>
        </Link>
        <WhatsAppCta
          variant="ghost"
          intent={{
            service: 'GENERAL',
            page: 'fees',
            message: 'Hi, I’d like to ask what my case would cost.',
          }}
        >
          Ask about fees
        </WhatsAppCta>
      </PageHero>

      {/* ===================== THE ONE REAL NUMBER ===================== */}
      <Section tone="paper">
        <div className="mx-auto max-w-3xl">
          <Callout title="The consultation costs nothing">
            <p>
              We used to charge PKR 5,000 for it. The reasoning was sound — a firm that earns nothing
              until you sign has every reason to tell you that you qualify — but it also put a price
              on the question itself. So the fee is gone, and what replaces it is written down
              instead of paid for: a summary of where you stand, before money is discussed.
            </p>
            <p className="mt-5">
              <Link href="/book-consultation" className="font-semibold text-accent-500 link-underline">
                What happens in a consultation →
              </Link>
            </p>
          </Callout>
        </div>
      </Section>

      {/* ========================= TWO POCKETS ========================= */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Where your money goes"
          title="Two different pockets"
          subtitle="Every immigration case involves at least two payments, and confusing them is how people get hurt."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          <FeatureCard icon={<Icon name="building" />} kicker="Paid to us" title="Our professional fee">
            <p>
              What you pay us for the work — assessing, building and filing your case. This is the
              part we keep, and the part you should compare between firms.
            </p>
          </FeatureCard>
          <FeatureCard icon={<Icon name="scale" />} kicker="Paid to a government" title="Government fees">
            <p>
              Paid to IRCC, the Home Office, a consulate — not to us. These are published by those
              governments and you can look them up yourself. We pass them through at cost.
            </p>
          </FeatureCard>
        </div>
        <div className="mx-auto mt-10 max-w-3xl">
          <Callout>
            <p>
              If a firm quotes you one lump sum and won’t break it down,{' '}
              <strong className="text-ink-900">you don’t know what you’re paying them.</strong> Ask.
            </p>
          </Callout>
        </div>
      </Section>

      {/* ========================= OUR FEES ========================= */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Our professional fee"
          title="What we charge"
          subtitle="For one person applying alone. Government fees are on top, and are paid to the government, not to us."
        />
        <div className="mt-12 overflow-x-auto rounded-2xl border border-rule bg-paper shadow-soft">
          <table className="w-full text-left text-[0.95rem] sm:text-base">
            <thead>
              <tr className="border-b border-rule bg-paper-alt text-sm">
                <th className="px-3 py-3.5 sm:p-4 font-semibold text-ink-900">Service</th>
                <th className="px-3 py-3.5 sm:p-4 font-semibold text-ink-900">Our fee</th>
                {offer ? <th className="px-3 py-3.5 sm:p-4 font-semibold text-ink-900">Code {OFFER.code}</th> : null}
              </tr>
            </thead>
            <tbody className="text-ink-600">
              {FEE_ROWS.map(([svc, amount, href]) => (
                <tr key={svc} className="border-b border-rule last:border-0">
                  <td className="px-3 py-3.5 sm:p-4 font-medium text-ink-900">
                    <Link href={href} className="text-accent-500 link-underline">
                      {svc}
                    </Link>
                  </td>
                  <td className="whitespace-nowrap px-3 py-3.5 sm:p-4 tabular-nums">{fee(amount)}</td>
                  {offer ? (
                    <td className="whitespace-nowrap px-3 py-3.5 sm:p-4 font-semibold tabular-nums text-ink-900">
                      {fee((amount * (100 - OFFER.percent)) / 100)}
                    </td>
                  ) : null}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {offer ? (
          <p className="mt-5 max-w-3xl text-ink-600 text-pretty">
            The {OFFER.name} is for new agreements signed by {OFFER.lastDayText}.{' '}
            <Link href={OFFER.termsPath} className="font-semibold text-accent-500 link-underline">
              Offer terms
            </Link>
          </p>
        ) : null}
        <div className="mx-auto mt-10 max-w-3xl">
          <Callout title="How you pay">
            <p>
              You pay in stages. The first is due when you sign the agreement, and the last when the
              application is approved. If you pay in rupees, we confirm the amount at that day’s rate.
            </p>
            <p className="mt-4">
              For a family, a group or a service that is not in the table, the fee depends on the case.
              Ask us, and we will tell you before you decide.
            </p>
          </Callout>
        </div>
      </Section>

      {/* ======================= HOW WE DON'T CHARGE ======================= */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="The incentives we refuse"
          title="How we don’t charge"
          subtitle="How a firm structures its fee tells you what it’s optimising for. Here’s what we’ve deliberately ruled out — and why."
        />
        <div className="mx-auto mt-12 grid max-w-4xl gap-6 sm:grid-cols-2">
          {NO_CHARGE.map(([term, def]) => (
            <FeatureCard key={term} icon={<Icon name="shield" />} title={term}>
              <p>{def}</p>
            </FeatureCard>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-3xl text-center text-lg text-ink-600 text-pretty">
          And the obvious one, which we’ll say again here:{' '}
          <Link href="/no-guarantee-policy" className="font-semibold text-accent-500 link-underline">
            no fee buys you a visa
          </Link>
          . It buys you the work, done properly.
        </p>
      </Section>

      {/* ============================= CTA ============================= */}
      <section className="relative overflow-hidden bg-hero text-white">
        <div className="relative mx-auto max-w-3xl px-4 py-20 text-center sm:py-24">
          <p className="eyebrow eyebrow--light justify-center">Start with a conversation</p>
          <h2 className="mt-5 font-serif text-3xl leading-tight text-balance sm:text-4xl">
            Ask what your case would cost
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-ink-200 text-pretty">
            Tell us your situation and we’ll tell you the fee — and what the government will charge
            you on top.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <WhatsAppCta
              variant="ghost"
              intent={{
                service: 'GENERAL',
                page: 'fees',
                message: 'Hi, I’d like to ask what my case would cost.',
              }}
            >
              Ask about fees
            </WhatsAppCta>
            <Link href="/book-consultation" className="btn btn-gold">
              Ask what your case would cost
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
