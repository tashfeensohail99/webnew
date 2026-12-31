import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero, Section, SectionHeading, FeatureCard, Callout, FAQ, CTASection, Icon, type IconName, ShortAnswer } from '@/components/ui';
import { CompareTable } from '@/components/CompareTable';
import { ReviewedBy } from '@/components/ReviewedBy';
import { SERVICE } from '@/lib/site';

/**
 * C11 spoke: refusals.
 *
 * Each reason below is one of the rules a C11 officer applies — the
 * Regulations (R200, R205(a)) and IRCC's own C11 instructions — not a
 * statistic and not a summary of court cases. We name no decisions: we could
 * not read them at source, and a case cited wrongly is worse than none.
 *
 * The Federal Court periods and the misrepresentation period are set by statute
 * and printed with their section of the Act. Anything that moves stays on the
 * pages this one links to.
 */
export const metadata: Metadata = {
  title: 'C11 or C10 Work Permit Refused: What to Do',
  description:
    'C11 or C10 work permit refused, or an extension refused? What each reason means, the evidence that answers it, and how long you have to act.',
  alternates: { canonical: '/work-permit-canada/refusals' },
};

const PAGE = 'work-permit-canada-refusals';

const IRCC_C11 =
  'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/publications-manuals/operational-bulletins-manuals/temporary-residents/foreign-workers/exemption-codes/entrepreneurs-self-employed-seeking-only-temp-residence-r205-c11.html';

/** IRCC's own pages for R182 (restoration) and R186(u) (working while an extension is decided), read 28 December 2026. */
const R182 = 'https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/restore.html';
const R186 = 'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/publications-manuals/operational-bulletins-manuals/temporary-residents/visitors/implied-status-extending-stay.html';

/** The rules a C11 decision turns on, and how each one fails. */
const REASONS: { icon: IconName; kicker: string; title: string; body: string }[] = [
  {
    icon: 'star',
    kicker: 'R205(a)',
    title: 'No significant benefit shown',
    body: 'The core test. The officer was not persuaded your business will benefit Canadians — through jobs, market expansion, innovation, exports or keeping Canadians in work. A business that only competes with established ones in a crowded market is IRCC’s own example of one that may not qualify.',
  },
  {
    icon: 'doc',
    kicker: 'The plan',
    title: 'A market report, not a start-up plan',
    body: 'IRCC asks whether the plan sets out concrete steps or is simply a detailed market analysis. Plans fall here when they describe an industry but not the business — no location, no suppliers, no hiring timeline, costs that do not add up.',
  },
  {
    icon: 'calculator',
    kicker: 'Money',
    title: 'Funds not shown, not separate, or not traced',
    body: 'Three different failures: not enough to live on for the stay, business money mixed with personal support money, or no proof of where the money you will invest came from.',
  },
  {
    icon: 'plane',
    kicker: 'R200(1)(b)',
    title: 'Not satisfied you will leave',
    body: 'C11 is for owners seeking only temporary residence. A year-round business with no plan to step back from managing it, or a file that reads as a move rather than a stay, fails here.',
  },
  {
    icon: 'user',
    kicker: 'R200(3)(a)',
    title: 'Not shown you can do the work',
    body: 'The officer must refuse if there are reasonable grounds to believe you cannot perform the work. For an owner that means running this business — IRCC weighs your skills, experience and language ability against it.',
  },
  {
    icon: 'scale',
    kicker: 'Control',
    title: 'Less than 51% — or control not proven',
    body: 'C11 is only for owners who control at least 51% of the business. Below that, IRCC treats you as an employee, and a different permit applies. Ownership on paper has to match the documents behind it.',
  },
];

const AFTER: { href: string; title: string; body: string; cta: string }[] = [
  {
    href: '/refusals/gcms-notes',
    title: 'Read the officer’s notes',
    body: 'The letter names a ground. The decision note that now comes with most refusals says what the officer actually found — usually the difference between fixing the right thing and the wrong one.',
    cta: 'How officer notes work',
  },
  {
    href: '/refusals/re-applying',
    title: 'Re-apply with the weakness fixed',
    body: 'Often the right move, but only once you can say in one sentence what went wrong — and the new file answers it.',
    cta: 'When re-applying makes sense',
  },
  {
    href: '/refusals/reconsideration',
    title: 'Ask IRCC to look again',
    body: 'A narrow route for a clear mistake, such as a document the officer overlooked. Not a second chance to argue the same file.',
    cta: 'When reconsideration can work',
  },
  {
    href: '/refusals/judicial-review',
    title: 'Challenge it in Federal Court',
    body: 'For an unreasonable or unfair decision. The Act allows 15 days for a matter arising in Canada and 60 days for one arising outside Canada, after the day you are notified — decide quickly.',
    cta: 'How judicial review works',
  },
];

const FAQS = [
  {
    q: 'Can I re-apply after a C11 refusal?',
    a: 'IRCC states that if an application is refused you can apply again at any time unless your decision letter says otherwise — so read your own letter first. The exception that matters is misrepresentation: a finding makes you inadmissible for five years under section 40 of the Act, and re-applying during it makes things worse.',
  },
  {
    q: 'Will showing more money fix a C11 refusal?',
    a: 'Only if money was the problem. More funds do not answer a finding that the business brings no significant benefit, or that the plan is not credible. And a large new deposit with no history behind it can raise the question of where it came from — which is a funds problem of its own.',
  },
  {
    q: 'My refusal letter just ticks boxes. How do I know the real reason?',
    a: 'Refusal letters are built from standard grounds, and one ground can cover several different findings. Since 29 July 2025 IRCC has sent an officer decision note with most work permit refusals, so look for it first. If your refusal is older, no note came, or you need the fuller record, you can generally request the notes on your file yourself; our page on the officer’s notes explains how.',
  },
  {
    q: 'Is judicial review worth it for a C11 refusal?',
    a: 'Sometimes. The Federal Court does not re-decide your application or grant a permit; it asks whether the officer’s decision was reasonable and fair. If it was not, the usual result is that a different officer decides the file again. A consultant cannot run it for you, a Canadian lawyer is strongly advised, and the filing deadline is short: 15 days for a matter arising in Canada and 60 days for one arising outside Canada, under section 72 of the Act.',
  },
  {
    q: 'Should I switch to a different route instead?',
    a: 'Possibly. If you intend to settle in Canada, IRCC’s C11 instructions say applicants seeking permanent residence should be assessed under other categories, such as provincial business candidates. The Start-Up Visa, which those instructions also name, stopped taking new applications on 31 December 2025. A refusal is a good moment to ask whether C11 was ever the right fit.',
  },
];

export default function C11RefusalsPage() {
  return (
    <>
      <PageHero
        eyebrow="C11 work permit · Refusals"
        title={
          <>
            Why C11 work permits are refused —{' '}
            <span className="text-gold-300">and what each reason means.</span>
          </>
        }
        subtitle="A C11 decision turns on six rules. Knowing which one your application failed decides whether you re-apply, ask IRCC to look again, go to court — or change route."
      >
        <Link href="/book-consultation" className="btn btn-gold">
          Have your refusal read
          <span aria-hidden="true">→</span>
        </Link>
        <Link href="/work-permit-canada/business-plan" className="btn btn-ghost">
          What a C11 plan needs
        </Link>
      </PageHero>
      <ShortAnswer question="Why are C11 work permits refused?">
        A C11 decision turns on six rules: significant benefit to Canada, a credible start-up plan,
        separate and traceable funds, an intention to leave, ability to do the work, and control of
        at least 51% of the business. The letter names the ground. The officer’s notes usually show
        what was actually found.
      </ShortAnswer>

      {/* ===================== THE REASONS ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="The grounds"
          title="What are the reasons a C11 work permit is refused?"
          id="the-six-rules-a-c11-decision-turns-on"
          subtitle={
            <>
              From the Immigration and Refugee Protection Regulations and IRCC’s{' '}
              <a href={IRCC_C11} rel="noopener noreferrer" target="_blank" className="font-semibold text-accent-500 link-underline">
                instructions to officers for C11
              </a>
              . Your letter may cite more than one.
            </>
          }
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((r) => (
            <FeatureCard key={r.title} icon={<Icon name={r.icon} />} kicker={r.kicker} title={r.title}>
              {r.body}
            </FeatureCard>
          ))}
        </div>
        <div className="mx-auto mt-12 max-w-3xl">
          <Callout title="The serious one: a document IRCC doubts">
            A concern that a document is not genuine, or that something material was left out, is a
            different order of problem from a weak plan — it can lead to a finding of
            misrepresentation, which makes you inadmissible for five years under{' '}
            <a
              href="https://laws-lois.justice.gc.ca/eng/acts/i-2.5/section-40.html"
              className="font-semibold text-accent-500 link-underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              section 40 of the Act
            </a>
            .{' '}
            <Link href="/refusals/misrepresentation" className="font-semibold text-accent-500 link-underline">
              Read about misrepresentation
            </Link>{' '}
            before you file anything else.
          </Callout>
        </div>
      </Section>

      {/* ===================== WHAT ANSWERS EACH REASON ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Fixing it"
          title="What evidence answers each C11 refusal reason?"
          subtitle="The right-hand column is our advice, not IRCC’s wording. Start with the reason in your own letter."
        />
        <CompareTable
          caption="C11 refusal reasons and the evidence that can answer each one"
          columns={['The reason', 'What the officer doubted', 'What can answer it']}
          rows={[
            { label: 'No significant benefit', cells: ['That Canadians gain anything from this business', 'Hiring plans with dates, local suppliers or contracts, and proof of a gap in that town or industry'] },
            { label: 'Weak business plan', cells: ['That the business will really start', 'A location, quotes, a hiring timeline and costs that add up, not a market report'] },
            { label: 'Funds', cells: ['That the money is enough, yours and separate', 'Statements that show the history, sale or business papers behind large deposits, and living money kept apart'] },
            { label: 'You may not leave', cells: ['That the stay is temporary', 'What you will return to, and who will run the business when you step back'] },
            { label: 'Ability to do the work', cells: ['That you can run this business', 'Tax records and papers from your own business, and experience in the same field'] },
            { label: 'Ownership', cells: ['That you control at least 51%', 'Share register, agreements and company records that all agree'] },
          ]}
        />
      </Section>

      {/* ===================== C10 AND EXTENSIONS ===================== */}
      <Section tone="paper">
        <SectionHeading eyebrow="C10" title="Was it a C10 work permit that was refused?" />
        <div className="mx-auto mt-8 max-w-3xl space-y-4 text-ink-600 text-pretty">
          <p>
            C10 uses the same benefit test, but it is for an employee, not an owner. The officer looks at the employer’s job offer, whether your duties and experience
            match the benefit, and whether the good reaches beyond you and the employer. Text copied from IRCC’s website does not count as evidence.
          </p>
          <p>
            So the employer usually has to help fix a C10 refusal. Our{' '}
            <Link href="/work-permit-canada/c10" className="font-semibold text-accent-500 link-underline">
              C10 work permit guide
            </Link>{' '}
            lists what officers check. If you own the business, the right code may be{' '}
            <Link href="/work-permit-canada" className="font-semibold text-accent-500 link-underline">
              C11
            </Link>{' '}
            instead.
          </p>
        </div>
      </Section>
      <Section tone="alt">
        <SectionHeading eyebrow="Extensions" title="What if your C11 extension was refused in Canada?" />
        <div className="mx-auto mt-8 max-w-3xl space-y-4 text-ink-600 text-pretty">
          <p>
            <strong className="text-ink-900">Act the same day, because the time limits are short.</strong> If you applied in time and your old permit has since expired, you could work only{' '}
            <a href={R186} rel="noopener noreferrer" target="_blank" className="font-semibold text-accent-500 link-underline">
              until the decision was made
            </a>
            . Stop working once you are refused.
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>For a decision made in Canada, the Act allows 15 days to ask the Federal Court for judicial review.</li>
            <li>
              A worker who has lost status can ask to have it restored{' '}
              <a href={R182} rel="noopener noreferrer" target="_blank" className="font-semibold text-accent-500 link-underline">
                within 90 days
              </a>
              , if they still meet the first requirements of their stay and broke no other condition.
            </li>
            <li>The two limits run side by side. Asking for one does not stop the clock on the other.</li>
          </ul>
          <p>
            An extension is judged on what the business has actually done. Payroll, tax filings, contracts and accounts since you arrived carry more weight than a new
            plan. That is our advice, not a rule.
          </p>
        </div>
      </Section>

      {/* ===================== WHAT NEXT ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="After a refusal"
          title="What can you do after a C11 refusal?"
          id="four-ways-forward-after-a-c11-refusal"
          subtitle="Which one fits depends on which rule your application failed — and on whether the officer got it wrong or the file was weak."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {AFTER.map((a) => (
            <FeatureCard key={a.href} title={a.title} href={a.href} cta={a.cta}>
              {a.body}
            </FeatureCard>
          ))}
        </div>
        <CompareTable
          caption="Options after a C11 work permit refusal"
          columns={['Option', 'When it fits', 'What to know']}
          rows={[
            { label: 'Read the officer’s notes', cells: ['Straight away, alongside any other step', 'A decision note now comes with most refusals. A court deadline keeps running while you wait for anything more'] },
            { label: 'Re-apply', cells: ['You can say in one sentence what went wrong, and the new file answers it', 'IRCC lets you apply again at any time unless your letter says otherwise'] },
            { label: 'Reconsideration', cells: ['The officer made a clear mistake, such as overlooking a document', 'It is not a second chance to argue the same file'] },
            { label: 'Judicial review', cells: ['The decision was unreasonable or unfair', 'The Act allows 15 days for a matter arising in Canada and 60 days for one arising outside, after the day you are notified'] },
          ]}
        />
        <p className="mx-auto mt-10 max-w-3xl text-center text-ink-600 text-pretty">
          Applying again means waiting again. See{' '}
          <Link href="/work-permit-canada/processing-time" className="font-semibold text-accent-500 link-underline">
            how long a C11 or C10 takes now
          </Link>
          , what it costs, and the official refusal figures that exist.
        </p>
        <p className="mx-auto mt-4 max-w-3xl text-center text-ink-600 text-pretty">
          If your real goal is to settle in Canada, see{' '}
          <Link href="/business-immigration" className="font-semibold text-accent-500 link-underline">
            which business routes are still open
          </Link>
          .
        </p>
      </Section>

      {/* ===================== FAQ ===================== */}
      <Section tone="alt">
        <SectionHeading eyebrow="Straight answers" title="C11 refusal questions" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
        <div className="mx-auto mt-10 max-w-3xl">
          <ReviewedBy updated="October 2026" />
        </div>
      </Section>

      <CTASection
        eyebrow="Before you re-apply"
        title="Find out which rule your C11 failed"
        subtitle="Send us the refusal letter, your business plan and anything that came with the decision. We’ll tell you what the refusal does and doesn’t establish, and which way forward makes sense. No one can guarantee an outcome, and we won’t."
        page={PAGE}
        service={SERVICE.JR_RESUBMISSION}
        waMessage="Hi, my C11 work permit was refused and I’d like to understand why before I re-apply."
      />
    </>
  );
}
