import type { Metadata } from 'next';
import Link from 'next/link';
import { OnThisPage } from '@/components/OnThisPage';
import { CompareTable } from '@/components/CompareTable';
import { ReviewedBy } from '@/components/ReviewedBy';
import { PageHero, Section, SectionHeading, FAQ, CTASection, Prose, ShortAnswer } from '@/components/ui';
import { ApplyFromTimes, timesFor } from '@/components/ApplyFromTimes';
import { CHECKLIST, GulfFees, GulfPapers, Out } from '@/components/ApplyFromGulf';
import { OFFICIAL } from '@/lib/official-fees';
import { SERVICE } from '@/lib/site';

/**
 * Canada visas for people living in the UAE, written for Pakistanis there.
 * Read 16 December 2026: VFS Global's Canada pages for the UAE (centres, hours, charges
 * from 1 November 2026), IRCC's UAE police certificate page (2020-10-27), the Abu Dhabi
 * checklist IMM 5853 (April 2026), and IRCC's study approval rates by residence
 * (24 March 2022). Times are live from IRCC's tool.
 */
export const revalidate = 21600;
export const metadata: Metadata = {
  title: 'Canada Visa from Dubai and the UAE',
  description:
    'How to apply for a Canada visit, study or work visa from Dubai or Abu Dhabi as a UAE resident: current processing time, fees in AED, centres and papers.',
  alternates: { canonical: '/canada-visa-from-uae' },
};

const VFS = 'https://visa.vfsglobal.com/are/en/can/attend-centre';
const CHARGES = 'https://visa.vfsglobal.com/are/en/can/service-charges';
const POLICE =
  'https://www.canada.ca/en/immigration-refugees-citizenship/services/application/medical-police/police-certificates/how/united-arab-emirates.html';
const STUDY =
  'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/transparency/committees/cimm-mar-24-2022/student-approval-rates.html';
const a = 'font-semibold text-accent-500 link-underline';

export default async function FromUaePage() {
  const t = await timesFor('AE');
  const pk = await timesFor('PK');
  const faqs = [
    {
      q: 'How long does a Canada visit visa take from Dubai?',
      a: `IRCC showed ${t.v} for visitor visas applied for from the UAE, updated ${t.on}. From Pakistan it showed ${pk.v}. The time covers the whole UAE, not Dubai alone, and it is not a guarantee.`,
    },
    {
      q: 'Can a Pakistani living in the UAE apply from Dubai?',
      a: 'Yes. You apply online from where you live, then give your fingerprints and photo at the centre in Dubai or Abu Dhabi. You do not need to fly to Pakistan for that.',
    },
    {
      q: 'Is it easier to get a Canada visa from Dubai than from Pakistan?',
      a: 'There is no official figure for visit visas by place of application. For new study permits in 2021, IRCC approved 62% of UAE residents, of all nationalities, against 37% of residents of Pakistan. That reflects who applies from each place. Your own job, funds and ties still decide your case.',
    },
    {
      q: 'How much does a Canada visit visa cost in dirhams?',
      a: 'C$185 for one person: C$100 for the visa and C$85 for biometrics, on IRCC’s fee list of 16 December 2026. That is about AED 500. Courier, photos and any agent’s fee are extra.',
    },
    {
      q: 'Does the premium lounge at the centre make the visa faster?',
      a: 'No. It is a paid comfort service at the visa centre. The centre plays no part in the decision, which an IRCC officer makes.',
    },
    {
      q: 'Do I need a UAE police certificate?',
      a: 'For permanent residence, yes. IRCC also asks for one if you declare a criminal record on a work or study permit application. One certificate from any emirate is enough for the UAE. You will usually need one from Pakistan as well.',
    },
  ];
  return (
    <>
      <PageHero
        eyebrow="Applying from the Gulf · UAE"
        title={
          <>
            Canada visa from Dubai and the UAE, <span className="text-gold-300">for residents</span>
          </>
        }
        subtitle={`Current waiting time, fees in dirhams, the two visa centres, and what Pakistanis in the UAE need to show. IRCC’s latest update: ${t.on}.`}
      >
        <Link href="/book-consultation" className="btn btn-gold">
          Book a free consultation <span aria-hidden="true">→</span>
        </Link>
        <Link href="/canada-visit-visa" className="btn btn-ghost">
          The full visit visa guide
        </Link>
      </PageHero>
      <ShortAnswer question="How do I apply for a Canada visa from Dubai?">
        Apply online to IRCC, pay the fee, then give your fingerprints and photo at the Canada visa centre in Dubai or Abu Dhabi. One visit visa costs C$185 with
        biometrics, about AED 500. On {t.on}, IRCC showed {t.v} for visitor visas from the UAE.
      </ShortAnswer>
      <OnThisPage path="/canada-visa-from-uae" />

      <Section tone="paper">
        <SectionHeading eyebrow="Processing times" title="How long does a Canada visa take from the UAE?" />
        <ApplyFromTimes code="AE" short="the UAE" />
      </Section>

      <GulfFees
        currency="AED"
        extra={
          <p>
            The centres charge for extras. On the <Out href={CHARGES}>UAE price list</Out> from 1 November 2026, a one-way courier is AED 28.25, a photo AED 42 and
            text updates AED 8.
          </p>
        }
      />

      <GulfPapers residence="UAE residence visa" />

      <Section tone="alt">
        <SectionHeading
          eyebrow="Where to go"
          title="Where are the Canada visa centres in the UAE?"
          subtitle="There are two, run by VFS Global. Hours as shown on 16 December 2026."
        />
        <CompareTable
          caption="Canada visa application centres in the UAE"
          columns={['Centre', 'Days', 'Hours']}
          rows={[
            { label: 'Dubai, Wafi Mall, Level 1, Umm Hurair 2', cells: ['Monday to Friday', '08:00 to 16:00; Friday closed 12:00 to 14:00'] },
            { label: 'Abu Dhabi', cells: ['Monday to Friday', '08:00 to 16:00; Friday closed 12:00 to 14:00'] },
          ]}
        />
        <Prose>
          <p>
            Wait for IRCC’s biometrics letter, then book on the <Out href={VFS}>centres’ website</Out>. Booking is free, and you have 30 days from getting the
            letter. Fingerprints given for a visit, study or work application last 10 years.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="For PR" title="How do you get a UAE police certificate for Canada?" />
        <Prose>
          <p>
            <Out href={POLICE}>IRCC’s page</Out> names a Police Clearance, Criminal Clearance or Good Conduct Certificate. You can apply:
          </p>
          <ul>
            <li>at the police department in your emirate, in person or through someone holding your power of attorney;</li>
            <li>online through Dubai Police;</li>
            <li>at a UAE embassy, if you have already left.</li>
          </ul>
          <p>
            One certificate from any emirate covers the whole UAE. For the second one, from Pakistan, see{' '}
            <Link href="/canada-immigration-from-pakistan/police-certificate" className={a}>
              how to get a Pakistani police certificate from abroad
            </Link>
            .
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Choose your route" title="Which Canada route fits you from the UAE?" />
        <Prose>
          <ul>
            <li>
              Visiting family or touring:{' '}
              <Link href="/canada-visit-visa" className={a}>
                visit visa
              </Link>
              . Parents of Canadians can look at the{' '}
              <Link href="/visitor-visa/super-visa" className={a}>
                super visa
              </Link>
              .
            </li>
            <li>
              Settling with a degree and experience:{' '}
              <Link href="/express-entry" className={a}>
                Express Entry
              </Link>
              . Skilled work in the UAE can count as foreign experience.
            </li>
            <li>
              Running a business:{' '}
              <Link href="/work-permit-canada" className={a}>
                C11 work permit
              </Link>
              .
            </li>
            <li>
              Offered a job for a fee: read about{' '}
              <Link href="/blog/fake-canada-job-offers-2026" className={a}>
                fake job offers
              </Link>{' '}
              first.
            </li>
          </ul>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Straight answers" title="What else do UAE residents ask?" />
        <div className="mt-10">
          <FAQ items={faqs} />
        </div>
        <Prose>
          <p className="text-sm">
            Sources, read on 16 December 2026: <Out href={OFFICIAL.times}>IRCC processing times</Out>, <Out href={OFFICIAL.fees}>IRCC fee list</Out>,{' '}
            <Out href={CHECKLIST}>IMM 5853</Out>, <Out href={VFS}>VFS Global UAE</Out>, <Out href={POLICE}>IRCC police certificates</Out> and{' '}
            <Out href={STUDY}>IRCC study approval rates</Out>.
          </p>
        </Prose>
        <div className="mx-auto mt-6 max-w-3xl">
          <ReviewedBy updated="16 December 2026" />
        </div>
      </Section>

      <CTASection
        eyebrow="You do not need to fly home"
        title="Talk to us from Dubai or Abu Dhabi"
        subtitle="We work with clients in the UAE remotely. Tell us your job, your residence status and what you want to do in Canada. The first consultation is free."
        page="canada-visa-uae"
        service={SERVICE.VISIT_VISA}
        targetCountry="Canada"
        waMessage="Hi, I live in the UAE and I’d like help with a Canada visa."
      />
    </>
  );
}
