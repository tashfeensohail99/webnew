import type { Metadata } from 'next';
import { PageHero, Section, SectionHeading, FeatureCard, Callout, CTASection, Icon } from '@/components/ui';

/**
 * The tools hub.
 *
 * Free tools are the one thing on an immigration site people actually come back
 * to, and they qualify a lead better than any brochure page can. Every tool here
 * ends the same way: an honest band, the specific weak points, and a WhatsApp
 * message pre-filled with the person's own answers so the rep starts informed.
 *
 * Deliberately NOT a wall of twenty calculators for programmes the firm doesn't
 * file. Each tool maps to something we actually handle.
 */
export const metadata: Metadata = {
  title: 'Free Immigration Tools and Calculators',
  description:
    'Free self-assessment tools: CRS and FSW 67-point calculators, a CLB converter, a work-without-a-job-offer check and a visit-visa weak-point check. No sign-up.',
  alternates: { canonical: '/tools' },
};

const TOOLS = [
  {
    href: '/tools/processing-times',
    icon: 'clock' as const,
    kicker: 'Canada · Every country',
    title: 'Processing times by country',
    body: 'IRCC’s current times for visitor visas, super visas, study and work permits from wherever you live, and how they have changed since 2018.',
    cta: 'Check my country',
  },
  {
    href: '/tools/visa-approval-rates',
    icon: 'scale' as const,
    kicker: 'Canada · Every nationality',
    title: 'Visa approval rate by country',
    body: 'What share of applications Canada approves for your passport, worked out from IRCC’s own monthly counts since 2023.',
    cta: 'See my nationality',
  },
  {
    href: '/tools/work-permit-eligibility',
    icon: 'permit' as const,
    kicker: 'Canada · Work permit',
    title: 'Work permit without a job offer',
    body: 'Six questions on what you own, run and could fund — and an honest read on whether the owner-operator route fits you at all.',
    cta: 'Try the checker',
  },
  {
    href: '/tools/visit-visa-refusal-risk',
    icon: 'plane' as const,
    kicker: 'Canada · Visitor visa',
    title: 'Visit visa refusal-risk check',
    body: 'Finds the specific things an officer will question about your file — home ties, funds, travel history — before you pay the application fee.',
    cta: 'Find my weak points',
  },
  {
    href: '/tools/crs-calculator',
    icon: 'calculator' as const,
    kicker: 'Canada · Express Entry',
    title: 'CRS points calculator',
    body: 'Your Comprehensive Ranking System score on the grid IRCC has used since 3 November 2026, plus a simple test you can run to check any calculator — including ours.',
    cta: 'Calculate my score',
  },
  {
    href: '/tools/clb-converter',
    icon: 'chat' as const,
    kicker: 'Canada · Language',
    title: 'Language score to CLB converter',
    body: 'Turn an IELTS, CELPIP, PTE, TEF or TCF result into the benchmark levels Canada actually uses — ability by ability, since the lowest one is what gates you.',
    cta: 'Convert my scores',
  },
  {
    href: '/tools/fsw-67-calculator',
    icon: 'scale' as const,
    kicker: 'Canada · Express Entry',
    title: 'FSW 67-point eligibility test',
    body: 'The pass/fail grid that decides whether the Federal Skilled Worker class is open to you at all — which is not the same as your CRS score.',
    cta: 'Check the pass mark',
  },
];

export default function ToolsPage() {
  return (
    <>
      <PageHero
        eyebrow="Free · no sign-up"
        title={
          <>
            Canada immigration tools that tell you the truth, <span className="text-gold-300">not what you want to hear</span>
          </>
        }
        subtitle="Quick self-assessments built around the cases we actually handle. They take about a minute, they cost nothing, and they will tell you when a route isn’t for you."
      />

      <Section tone="paper">
        <SectionHeading
          eyebrow="The tools"
          title="Start with the one that matches your situation"
          subtitle="Each ends with an indicative result and the option to send it straight to us — with your answers attached, so nobody makes you repeat yourself."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TOOLS.map((t) => (
            <FeatureCard
              key={t.href}
              href={t.href}
              cta={t.cta}
              icon={<Icon name={t.icon} />}
              kicker={t.kicker}
              title={t.title}
            >
              {t.body}
            </FeatureCard>
          ))}
        </div>
      </Section>

      <Section tone="alt">
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            eyebrow="How to read a result"
            title="An indicative band, never a decision"
          />
          <div className="mt-8 space-y-4 text-ink-600 text-pretty leading-relaxed">
            <p>
              These tools ask a handful of questions. A real assessment means someone qualified
              reading your actual documents — your business records, your bank history, your refusal
              letter. No questionnaire replaces that, and ours doesn’t pretend to.
            </p>
            <p>
              What they are genuinely good for is saving you time and money: finding out in sixty
              seconds whether a route is even worth a conversation, and which parts of your file are
              weak enough to fix first.
            </p>
          </div>
          <div className="mt-8">
            <Callout title="Why we built them to say no">
              A tool that tells everyone they qualify is a lead generator, not an assessment. Ours
              will tell you when a route doesn’t fit — because a refusal on your record costs you far
              more than a lost enquiry costs us.
            </Callout>
          </div>
        </div>
      </Section>

      <CTASection
        eyebrow="Beyond the tools"
        title="When you want a real answer on your actual file"
        subtitle="The consultation is free, and you leave with a written summary of where you genuinely stand."
        page="tools-hub"
        waMessage="Hi, I’ve been using the tools on your site and I’d like to discuss my case."
      />
    </>
  );
}
