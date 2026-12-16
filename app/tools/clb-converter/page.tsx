import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero, Section, SectionHeading, Callout, FAQ, CTASection, Prose, ShortAnswer } from '@/components/ui';
import { NumberTable } from '@/components/NumberTable';
import { OnThisPage } from '@/components/OnThisPage';
import { ClbConverter } from '@/components/tools/ClbConverter';
import { CLB_TABLES_VERIFIED_ON, minimumFor, type AnyTest } from '@/lib/clb';

/**
 * The CLB converter.
 *
 * The smallest tool on the site and one of the most useful, because almost every
 * Canadian immigration requirement is expressed in CLB and almost every applicant
 * holds a test score in something else. It also carries the one point people most
 * often get wrong: your LOWEST ability is what gates you, not your average.
 */
export const metadata: Metadata = {
  title: 'IELTS, CELPIP, PTE & TEF to CLB Converter',
  description:
    'Convert IELTS General Training, CELPIP, PTE Core, TEF Canada or TCF Canada scores to Canadian Language Benchmark levels, ability by ability.',
  alternates: { canonical: '/tools/clb-converter' },
};

/** One table per test, built from the numbers the converter itself uses. Each cell is the LOWEST score that reaches the level. */
const LEVELS = [10, 9, 8, 7, 6, 5, 4];
function ScoreTable({ test, name, scale }: { test: AnyTest; name: string; scale: 'CLB' | 'NCLC' }) {
  const s = (x: number) => (test === 'ielts' ? x.toFixed(1) : String(x));
  return (
    <NumberTable
      caption={`Lowest ${name} score for each ${scale} level`}
      columns={[`${scale} level`, 'Listening', 'Reading', 'Writing', 'Speaking']}
      rows={LEVELS.map((l) => ({
        label: `${l}${l === 10 ? '+' : ''}`,
        cells: (['listening', 'reading', 'writing', 'speaking'] as const).map((k) => s(minimumFor(test, k, l))),
      }))}
    />
  );
}

const FAQS = [
  {
    q: 'What is CELPIP 7 in IELTS?',
    a: 'There is no official direct conversion, because IRCC converts each test to CLB. CELPIP 7 is CLB 7 in every ability. To reach CLB 7 with IELTS General Training you need at least 6.0 in each of listening, reading, writing and speaking.',
  },
  {
    q: 'What IELTS score is CLB 9?',
    a: 'At least 8.0 in listening and 7.0 in each of reading, writing and speaking, on IELTS General Training. Missing one ability by half a band puts that ability at CLB 8 or lower.',
  },
  {
    q: 'What PTE Core score is CLB 7?',
    a: 'At least 60 in listening, 60 in reading, 69 in writing and 68 in speaking. It must be PTE Core. IRCC does not accept PTE Academic for Express Entry.',
  },
  {
    q: 'Why does everything ask for CLB instead of my test score?',
    a: 'Because Canada has to compare people who sat different tests in different languages. The Canadian Language Benchmarks are the common scale, and its French equivalent is the NCLC. Every immigration requirement is written in those levels, so your test score has to be translated before it means anything.',
  },
  {
    q: 'Which of my four numbers matters most?',
    a: 'The lowest one, almost always. Programme requirements are usually expressed as a minimum in each of the four abilities, so a strong reading score does not compensate for weak writing. If you are trying to decide what to work on before a full retake, work on your weakest ability.',
  },
  {
    q: 'I took the TEF and my certificate shows two different numbers.',
    a: 'It will. The test provider re-scored the TEF onto a scale out of 699 in 2019, but IRCC continued using the earlier scale for immigration purposes — the provider prints it as “Équivalence ancien score”. Use that one. Entering the score out of 699 will give you a badly wrong answer.',
  },
  {
    q: 'Is IELTS Academic accepted?',
    a: 'Not for Express Entry. IRCC accepts IELTS General Training. Submitting an Academic result is not a paperwork problem that gets corrected — it is a reason for refusal, so check which one you booked before you sit it.',
  },
  {
    q: 'Does a higher level always help?',
    a: 'Up to a point. The benchmarks used in immigration scoring stop counting above level 10, so a score beyond that does not add anything further. Below that, moving up a level in your weakest ability is usually the single most cost-effective thing most applicants can do.',
  },
];

export default function ClbConverterPage() {
  return (
    <>
      <PageHero
        eyebrow={`Free tool · tables checked ${CLB_TABLES_VERIFIED_ON}`}
        title={
          <>
            IELTS to CLB converter: your test score, <span className="text-gold-300">in the language Canada uses</span>
          </>
        }
        subtitle="Convert IELTS, CELPIP, PTE Core, TEF or TCF results into Canadian Language Benchmark levels — ability by ability, because that is how they are assessed."
      />

      <ShortAnswer question="How do I convert IELTS, CELPIP or PTE scores to CLB?">
        Convert each ability on its own, then look at the lowest. CELPIP is one to one: CELPIP 7 is CLB 7. For CLB 7, IELTS General Training needs 6.0 in all four
        abilities, and PTE Core needs 60 in listening and reading, 69 in writing and 68 in speaking. The tool below does it for you.
      </ShortAnswer>
      <OnThisPage path="/tools/clb-converter" />

      <Section tone="paper">
        <div className="mx-auto max-w-3xl">
          <ClbConverter />
        </div>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Table 1" title="IELTS to CLB: which band gives which level?" subtitle="IELTS General Training. Each number is the lowest band that reaches the level." />
        <ScoreTable test="ielts" name="IELTS General Training" scale="CLB" />
      </Section>
      <Section tone="alt">
        <SectionHeading eyebrow="Table 2" title="CELPIP to CLB: how do the levels match?" subtitle="CELPIP-General. The levels are the same number, ability by ability." />
        <ScoreTable test="celpip" name="CELPIP-General" scale="CLB" />
        <Prose>
          <p>
            That is why “CELPIP to IELTS” tables all go through CLB. Find your CELPIP level here, then read the same CLB row in the IELTS table above.
          </p>
        </Prose>
      </Section>
      <Section tone="paper">
        <SectionHeading eyebrow="Table 3" title="PTE Core to CLB: what score do you need?" subtitle="PTE Core, out of 90. PTE Academic is a different test, and IRCC does not accept it for Express Entry." />
        <ScoreTable test="pte" name="PTE Core" scale="CLB" />
      </Section>
      <Section tone="alt">
        <SectionHeading eyebrow="Table 4" title="TEF and TCF to NCLC: how do French scores convert?" subtitle="French results convert to NCLC, which has the same levels as CLB." />
        <h3 className="mt-10 font-serif text-2xl text-ink-900">TEF Canada</h3>
        <p className="mt-2 max-w-3xl text-ink-600">Use the “Équivalence ancien score” on your certificate, not the score out of 699.</p>
        <ScoreTable test="tef" name="TEF Canada" scale="NCLC" />
        <h3 className="mt-10 font-serif text-2xl text-ink-900">TCF Canada</h3>
        <ScoreTable test="tcf" name="TCF Canada" scale="NCLC" />
      </Section>

      <Section tone="alt">
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            eyebrow="How to read it"
            title="The lowest number is the one that counts"
            subtitle="Requirements are written as a minimum in each of the four abilities. They are not averaged."
          />
          <div className="mt-8 space-y-4 leading-relaxed text-ink-600 text-pretty">
            <p>
              This catches people out constantly. Someone reads that a programme needs a
              certain level, sees that three of their four abilities clear it comfortably,
              and assumes they are fine. The fourth one decides it.
            </p>
            <p>
              It is also why language is usually the most improvable part of an application.
              You cannot change your age and you cannot quickly change your work history,
              but retaking the full test after focusing on your weakest ability is a real, available
              option — and it is generally the cheapest thing on the list. IRCC does not accept IELTS
              One Skill Retake for Express Entry.
            </p>
          </div>
          <div className="mt-8">
            <Callout title="One scale, two languages">
              English results convert to CLB and French results to NCLC. They are the same
              framework applied to different languages, and if you have taken tests in both,
              each is converted on its own scale.
            </Callout>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/tools/crs-calculator" className="btn btn-navy">
              Use these levels in the CRS calculator
              <span aria-hidden="true">→</span>
            </Link>
            <Link href="/express-entry" className="btn btn-ghost">
              How Express Entry works
            </Link>
          </div>
        </div>
      </Section>

      <Section tone="paper">
        <div className="mx-auto max-w-3xl">
          <SectionHeading eyebrow="Questions" title="Before you rely on a level" />
          <div className="mt-10">
            <FAQ items={FAQS} />
          </div>
        </div>
      </Section>

      <CTASection
        eyebrow="A level is not a plan"
        title="Knowing your CLB is the easy part"
        subtitle="What matters is which route those levels actually open, and whether a retake would change the answer. That is worth a proper conversation."
        page="tool-clb"
        waMessage="Hi, I used the CLB converter on your site and I’d like to discuss my options."
      />
    </>
  );
}
