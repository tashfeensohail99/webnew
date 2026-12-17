import type { Metadata } from 'next';
import Link from 'next/link';
import { OnThisPage } from '@/components/OnThisPage';
import { CompareTable } from '@/components/CompareTable';
import { ReviewedBy } from '@/components/ReviewedBy';
import { PageHero, Section, SectionHeading, FAQ, CTASection, Prose, ShortAnswer } from '@/components/ui';
import { timesFor } from '@/components/ApplyFromTimes';
import { CHECKLIST, GulfFees, GulfPapers, Out } from '@/components/ApplyFromGulf';
import { OFFICIAL } from '@/lib/official-fees';
import { SERVICE } from '@/lib/site';

/**
 * Canada visas from Qatar, Kuwait, Oman and Bahrain, on one page: each has a single
 * visa centre and too little search demand for a page of its own. The UAE and Saudi
 * Arabia have theirs. Read 16 December 2026: VFS Global's Canada pages for the four
 * countries and IRCC's police certificate pages (Qatar 2025-09-22, Kuwait 2020-10-27,
 * Oman 2023-09-14, Bahrain undated). Times are live from IRCC's tool.
 */
export const revalidate = 21600;
export const metadata: Metadata = {
  title: 'Canada Visa from Qatar, Kuwait, Oman, Bahrain',
  description:
    'Applying for a Canada visa from Doha, Kuwait City, Muscat or Manama: current processing times side by side, visa centres, papers and police certificates.',
  alternates: { canonical: '/canada-visa-from-gulf' },
};

const PC = 'https://www.canada.ca/en/immigration-refugees-citizenship/services/application/medical-police/police-certificates/how/';
const vfs = (c: string) => `https://visa.vfsglobal.com/${c}/en/can/attend-centre`;
const a = 'font-semibold text-accent-500 link-underline';

export default async function FromGulfPage() {
  const [qa, kw, om, bh] = await Promise.all(['QA', 'KW', 'OM', 'BH'].map(timesFor));
  const faqs = [
    {
      q: 'How long does a Canada visit visa take from Qatar?',
      a: `IRCC showed ${qa.v} for visitor visas applied for from Qatar, updated ${qa.on}. From Kuwait it showed ${kw.v}, from Oman ${om.v} and from Bahrain ${bh.v}. None of these is a guarantee.`,
    },
    {
      q: 'Can I give biometrics in another Gulf country?',
      a: 'The simplest choice is the centre where you live. Ask the visa centre and check entry rules before you travel to another country for an appointment, because you must be allowed to enter it.',
    },
    {
      q: 'Do I need a police certificate for a visit visa?',
      a: 'Usually not. It is mainly for permanent residence. IRCC can ask for one in other cases, for example if you declare a criminal record.',
    },
    {
      q: 'I was in Qatar on a visitor status before I got my residence. Does it matter?',
      a: 'Yes, for a police certificate. Qatar issues one only to residents with an ID card. IRCC asks for a written explanation with your visitor dates, and a copy of the passport page with your entry stamp.',
    },
    {
      q: 'Is the Canada visa fee different in the Gulf?',
      a: 'No. IRCC charges the same fee everywhere: C$100 for a visit visa and C$85 for biometrics for one person, on its list of 16 December 2026.',
    },
  ];
  return (
    <>
      <PageHero
        eyebrow="Applying from the Gulf"
        title={
          <>
            Canada visa from Qatar, Kuwait, Oman and Bahrain, <span className="text-gold-300">side by side</span>
          </>
        }
        subtitle={`Current waiting times, the visa centre in each country, and how each one issues a police certificate. IRCC’s latest update: ${qa.on}.`}
      >
        <Link href="/book-consultation" className="btn btn-gold">
          Book a free consultation <span aria-hidden="true">→</span>
        </Link>
        <Link href="/canada-visit-visa" className="btn btn-ghost">
          The full visit visa guide
        </Link>
      </PageHero>
      <ShortAnswer question="How do I apply for a Canada visa from Qatar, Kuwait, Oman or Bahrain?">
        Apply online to IRCC, pay the fee, then give your fingerprints and photo at the Canada visa centre in Doha, Kuwait City, Muscat or Manama. A visit visa costs
        C$185 for one person with biometrics. On {qa.on}, IRCC showed {qa.v} from Qatar, {kw.v} from Kuwait, {om.v} from Oman and {bh.v} from Bahrain.
      </ShortAnswer>
      <OnThisPage path="/canada-visa-from-gulf" />

      <Section tone="paper">
        <SectionHeading
          eyebrow="Processing times"
          title="How long does a Canada visa take from each country?"
          subtitle={`From IRCC’s tool, updated ${qa.on}. Not a maximum or a guarantee.`}
        />
        <CompareTable
          caption="IRCC processing times for applications from Qatar, Kuwait, Oman and Bahrain"
          columns={['Applying from', 'Visit visa', 'Study permit', 'Work permit']}
          rows={[qa, kw, om, bh].map((t) => ({ label: t.name, cells: [<strong key="v" className="text-ink-900">{t.v}</strong>, t.t, t.w] }))}
        />
        <Prose>
          <p>
            “No time shown” means IRCC has not decided enough recent applications from there to give one. How each time has changed since 2018 is in our{' '}
            <Link href="/tools/processing-times" className={a}>
              processing times tool
            </Link>
            .
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading
          eyebrow="Where to go"
          title="Where is the Canada visa centre in each country?"
          subtitle="One centre each, run by VFS Global. Hours as shown on 16 December 2026."
        />
        <CompareTable
          caption="Canada visa application centres in Qatar, Kuwait, Oman and Bahrain"
          columns={['Centre', 'Days', 'Hours']}
          rows={(
            [
              ['Doha, Qatar', 'qat', '09:00 to 17:00'],
              ['Kuwait City, Kuwait', 'kwt', '09:00 to 16:00'],
              ['Muscat, Oman', 'omn', '08:00 to 16:00'],
              ['Manama, Bahrain', 'bhr', '08:00 to 16:00'],
            ] as [string, string, string][]
          ).map(([l, c, h]) => ({ label: <Out href={vfs(c)}>{l}</Out>, cells: ['Sunday to Thursday', h] }))}
        />
        <Prose>
          <p>
            Wait for IRCC’s biometrics letter before you book. Booking is free, and you have 30 days from getting the letter. The centre collects your papers. It
            does not decide your case.
          </p>
        </Prose>
      </Section>

      <GulfPapers residence="Gulf residence permit" />
      <GulfFees />

      <Section tone="paper">
        <SectionHeading
          eyebrow="For PR"
          title="How do you get a police certificate in each country?"
          subtitle="From IRCC’s page for each country. The big difference is whether you need a letter from Canada first."
        />
        <CompareTable
          caption="Police certificates in Qatar, Kuwait, Oman and Bahrain"
          columns={['Country', 'Letter from Canada first?', 'How to apply']}
          rows={[
            { label: <Out href={`${PC}qatar.html`}>Qatar</Out>, cells: ['No', 'Online through the Metrash portal, or in person. Through Metrash, the certificate goes to IRCC by email.'] },
            { label: <Out href={`${PC}kuwait.html`}>Kuwait</Out>, cells: ['Yes', 'In person, or through someone with your power of attorney. Bring the letter, a 4 × 6 cm photo, and passport and ID copies.'] },
            { label: <Out href={`${PC}oman.html`}>Oman</Out>, cells: ['Yes', 'In person, through someone with your power of attorney, or through an Omani embassy.'] },
            { label: <Out href={`${PC}bahrain.html`}>Bahrain</Out>, cells: ['Yes', 'In person at the Criminal Investigation Directorate, with its form, fingerprints, three photos and your residence permits.'] },
          ]}
        />
        <Prose>
          <p>
            Where a letter is needed, IRCC sends it after you file your PR application. You will usually need a Pakistani certificate as well, and{' '}
            <Link href="/canada-immigration-from-pakistan/police-certificate" className={a}>
              you can get that through the embassy
            </Link>
            .
          </p>
          <p>
            Living in a bigger neighbour? See our guides for{' '}
            <Link href="/canada-visa-from-uae" className={a}>
              the UAE
            </Link>{' '}
            and{' '}
            <Link href="/canada-visa-from-saudi-arabia" className={a}>
              Saudi Arabia
            </Link>
            .
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Straight answers" title="What else do people in these countries ask?" />
        <div className="mt-10">
          <FAQ items={faqs} />
        </div>
        <Prose>
          <p className="text-sm">
            Sources, read on 16 December 2026: <Out href={OFFICIAL.times}>IRCC processing times</Out>, <Out href={OFFICIAL.fees}>IRCC fee list</Out>,{' '}
            <Out href={CHECKLIST}>IMM 5853</Out>, and the VFS Global and IRCC pages linked in the tables.
          </p>
        </Prose>
        <div className="mx-auto mt-6 max-w-3xl">
          <ReviewedBy updated="16 December 2026" />
        </div>
      </Section>

      <CTASection
        eyebrow="You do not need to fly home"
        title="Talk to us from Doha, Kuwait City, Muscat or Manama"
        subtitle="We work with clients in the Gulf remotely. Tell us where you live, your job and what you want to do in Canada. The first consultation is free."
        page="canada-visa-gulf"
        service={SERVICE.VISIT_VISA}
        targetCountry="Canada"
        waMessage="Hi, I live in the Gulf and I’d like help with a Canada visa."
      />
    </>
  );
}
