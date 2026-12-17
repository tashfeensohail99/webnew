import type { Metadata } from 'next';
import Link from 'next/link';
import { OnThisPage } from '@/components/OnThisPage';
import { CompareTable } from '@/components/CompareTable';
import { ReviewedBy } from '@/components/ReviewedBy';
import { PageHero, Section, SectionHeading, Callout, FAQ, CTASection, Prose, ShortAnswer } from '@/components/ui';
import { ApplyFromTimes, timesFor } from '@/components/ApplyFromTimes';
import { CHECKLIST, GulfFees, GulfPapers, Out } from '@/components/ApplyFromGulf';
import { OFFICIAL } from '@/lib/official-fees';
import { SERVICE } from '@/lib/site';

/**
 * Canada visas for people living in Saudi Arabia, written for Pakistanis there.
 * Read 16 December 2026: VFS Global's Canada pages for Saudi Arabia (centres, hours,
 * charges from 1 November 2026), IRCC's Saudi police certificate page, the Abu Dhabi
 * checklist IMM 5853 (April 2026) and IRCC's study approval rates by residence
 * (24 March 2022). Times are live from IRCC's tool.
 */
export const revalidate = 21600;
export const metadata: Metadata = {
  title: 'Canada Visa from Saudi Arabia for Residents',
  description:
    'Canada visit, study and work visas from Riyadh, Jeddah or Al Khobar: current processing time, fees in SAR, iqama, papers and the police certificate rule.',
  alternates: { canonical: '/canada-visa-from-saudi-arabia' },
};

const VFS = 'https://visa.vfsglobal.com/sau/en/can/attend-centre';
const CHARGES = 'https://visa.vfsglobal.com/sau/en/can/service-charges';
const POLICE =
  'https://www.canada.ca/en/immigration-refugees-citizenship/services/application/medical-police/police-certificates/how/saudi-arabia.html';
const STUDY =
  'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/transparency/committees/cimm-mar-24-2022/student-approval-rates.html';
const a = 'font-semibold text-accent-500 link-underline';

export default async function FromSaudiPage() {
  const t = await timesFor('SA');
  const pk = await timesFor('PK');
  const faqs = [
    {
      q: 'How long does a Canada visit visa take from Saudi Arabia for Pakistanis?',
      a: `IRCC showed ${t.v} for visitor visas applied for from Saudi Arabia, updated ${t.on}, against ${pk.v} from Pakistan. It is one time for everyone applying from Saudi Arabia, whatever their nationality, and it is not a guarantee.`,
    },
    {
      q: 'Can I apply with an iqama?',
      a: 'Yes. You apply online from where you live and give your fingerprints in Riyadh, Jeddah or Al Khobar. Include a copy of your residence permit, because it shows you live there legally.',
    },
    {
      q: 'How much is a Canada visa in Saudi riyals?',
      a: 'A visit visa costs C$185 for one person with biometrics, on IRCC’s fee list of 16 December 2026. That is about SAR 510. Courier, photos and any agent’s fee are extra.',
    },
    {
      q: 'Should I get my Saudi police certificate before I apply for PR?',
      a: 'No. IRCC says you do not need it when you first apply. Once your file is active, it tells you how to get a letter for the Saudi police. Without that letter the police will not process your request in person.',
    },
    {
      q: 'I came back to Pakistan. Can I still get the Saudi certificate?',
      a: 'Usually not, and IRCC does not require it. Its page says that without current legal residence in Saudi Arabia, you do not have to provide a Saudi certificate. If you are asked for one, write that certificates are only available to people who have current legal residence status.',
    },
    {
      q: 'Is the approval rate better from Saudi Arabia?',
      a: 'There is no official rate for visit visas by place of application. For new study permits in 2021, IRCC approved 54% of residents of Saudi Arabia, of all nationalities, against 37% of residents of Pakistan. Your own file still decides your case.',
    },
  ];
  return (
    <>
      <PageHero
        eyebrow="Applying from the Gulf · Saudi Arabia"
        title={
          <>
            Canada visa from Saudi Arabia, <span className="text-gold-300">for iqama holders</span>
          </>
        }
        subtitle={`Current waiting time, fees in riyals, the three visa centres, and the police certificate rule that surprises people. IRCC’s latest update: ${t.on}.`}
      >
        <Link href="/book-consultation" className="btn btn-gold">
          Book a free consultation <span aria-hidden="true">→</span>
        </Link>
        <Link href="/canada-visit-visa" className="btn btn-ghost">
          The full visit visa guide
        </Link>
      </PageHero>
      <ShortAnswer question="How do I apply for a Canada visa from Saudi Arabia?">
        Apply online to IRCC, pay the fee, then give your fingerprints and photo at the Canada visa centre in Riyadh, Jeddah or Al Khobar. A visit visa costs C$185
        with biometrics, about SAR 510. On {t.on}, IRCC showed {t.v} for visitor visas from Saudi Arabia.
      </ShortAnswer>
      <OnThisPage path="/canada-visa-from-saudi-arabia" />

      <Section tone="paper">
        <SectionHeading eyebrow="Processing times" title="How long does a Canada visa take from Saudi Arabia?" />
        <ApplyFromTimes code="SA" short="Saudi Arabia" />
      </Section>

      <GulfFees
        currency="SAR"
        extra={
          <p>
            The centres charge for extras. On the <Out href={CHARGES}>Saudi price list</Out> from 1 November 2026, a one-way courier is SAR 45, a two-way courier SAR
            85 and a photo SAR 18.
          </p>
        }
      />

      <GulfPapers residence="iqama (residence permit)" />

      <Section tone="alt">
        <SectionHeading
          eyebrow="Where to go"
          title="Where are the Canada visa centres in Saudi Arabia?"
          subtitle="There are three, run by VFS Global. Hours as shown on 16 December 2026."
        />
        <CompareTable
          caption="Canada visa application centres in Saudi Arabia"
          columns={['Centre', 'Days', 'Hours']}
          rows={['Riyadh', 'Jeddah', 'Al Khobar'].map((c) => ({ label: c, cells: ['Sunday to Thursday', '08:00 to 16:30'] }))}
        />
        <Prose>
          <p>
            Book on the <Out href={VFS}>centres’ website</Out> once IRCC sends your biometrics letter. Booking is free, and you have 30 days from getting the letter.
            If you live far from all three, ask for the appointment early and plan the travel day.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="For PR" title="How does the Saudi police certificate work?" />
        <Prose>
          <p>
            Saudi Arabia is different from most countries. <Out href={POLICE}>IRCC says</Out> you do not send the certificate with your first PR application. The steps
            are:
          </p>
          <ol>
            <li>IRCC opens your file and sends you a request letter.</li>
            <li>You send that letter and your file number to IRCC’s Riyadh office through its web form.</li>
            <li>The Riyadh office sends you a facilitation letter for the police.</li>
            <li>You go in person to the Criminal Evidence Division with the letter, your passport or iqama, and a 4 × 6 cm photo.</li>
          </ol>
          <p>
            Employers can also request it through the Amen and Absher portals. You will usually need a certificate from Pakistan too:{' '}
            <Link href="/canada-immigration-from-pakistan/police-certificate" className={a}>
              here is how to get one from abroad
            </Link>
            .
          </p>
        </Prose>
        <div className="mx-auto mt-8 max-w-3xl">
          <Callout title="Already left Saudi Arabia on a final exit?">
            <p>
              IRCC says it may not be possible to get the certificate then, and that you do not have to provide one without current legal residence. If asked, write:
              “I cannot provide a police certificate for the time I spent in Saudi Arabia because certificates are only available to people who have current legal
              residence status.”
            </p>
          </Callout>
        </div>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Choose your route" title="Which Canada route fits you from Saudi Arabia?" />
        <Prose>
          <ul>
            <li>
              Visiting family:{' '}
              <Link href="/canada-visit-visa" className={a}>
                visit visa
              </Link>
              , or the{' '}
              <Link href="/visitor-visa/super-visa" className={a}>
                super visa
              </Link>{' '}
              for parents and grandparents.
            </li>
            <li>
              Nurses, doctors and engineers working in the Kingdom: see our guides for{' '}
              <Link href="/blog/pakistani-nurses-canada" className={a}>
                nurses
              </Link>
              ,{' '}
              <Link href="/blog/pakistani-doctors-canada" className={a}>
                doctors
              </Link>{' '}
              and{' '}
              <Link href="/blog/pakistani-engineers-canada" className={a}>
                engineers
              </Link>
              .
            </li>
            <li>
              Settling through points:{' '}
              <Link href="/express-entry" className={a}>
                Express Entry
              </Link>
              .
            </li>
            <li>
              Business owners:{' '}
              <Link href="/work-permit-canada" className={a}>
                C11 work permit
              </Link>
              .
            </li>
          </ul>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Straight answers" title="What else do people in Saudi Arabia ask?" />
        <div className="mt-10">
          <FAQ items={faqs} />
        </div>
        <Prose>
          <p className="text-sm">
            Sources, read on 16 December 2026: <Out href={OFFICIAL.times}>IRCC processing times</Out>, <Out href={OFFICIAL.fees}>IRCC fee list</Out>,{' '}
            <Out href={CHECKLIST}>IMM 5853</Out>, <Out href={VFS}>VFS Global Saudi Arabia</Out>, <Out href={POLICE}>IRCC police certificates</Out> and{' '}
            <Out href={STUDY}>IRCC study approval rates</Out>.
          </p>
        </Prose>
        <div className="mx-auto mt-6 max-w-3xl">
          <ReviewedBy updated="16 December 2026" />
        </div>
      </Section>

      <CTASection
        eyebrow="You do not need to fly home"
        title="Talk to us from Riyadh, Jeddah or Dammam"
        subtitle="We work with clients in Saudi Arabia remotely. Tell us your job, your iqama status and what you want to do in Canada. The first consultation is free."
        page="canada-visa-saudi"
        service={SERVICE.VISIT_VISA}
        targetCountry="Canada"
        waMessage="Hi, I live in Saudi Arabia and I’d like help with a Canada visa."
      />
    </>
  );
}
