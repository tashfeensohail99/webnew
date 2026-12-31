import type { Metadata } from 'next';
import Link from 'next/link';
import { OnThisPage } from '@/components/OnThisPage';
import { CompareTable } from '@/components/CompareTable';
import { Out, textLink as a } from '@/components/Out';
import { ReviewedBy } from '@/components/ReviewedBy';
import { PageHero, Section, SectionHeading, Callout, FAQ, CTASection, Prose, ShortAnswer } from '@/components/ui';
import { SERVICE } from '@/lib/site';

/**
 * The US Embassy in Islamabad and the consulates in Karachi and Lahore: addresses,
 * hours, phones, and where visa interviews happen.
 *
 * Written 31 December 2026 from pk.usembassy.gov as read that day:
 * - Contact Us: the three addresses, phones, Monday to Friday 8:00 to 4:30, the
 *   Diplomatic Shuttle rule for the Consular Section in Islamabad, and the emergency
 *   lines, which are for US citizens;
 * - Nonimmigrant Visas: visa units in Islamabad and Karachi only; in-person
 *   interviews for nearly everyone since 11 August 2025; booking, fees and passport
 *   delivery run by a third-party company through ustraveldocs.com; the fee receipt
 *   is valid 365 days; most administrative processing ends within 60 days.
 *
 * Limits: the contact page prints hours for American Citizen Services. It does not
 * print separate visa-window hours, because visa visits are by appointment. The
 * shuttle fare is "a small fee", with no amount. Visa fees, documents and the 2026
 * rule changes are on /usa/visit-visa-pakistan and are not repeated here. The jobs
 * page was not read; the page only says it exists.
 *
 * Search words (Ahrefs, Pakistan, monthly): us embassy islamabad 700, us embassy
 * islamabad jobs 600, islamabad embassy 600.
 */
export const metadata: Metadata = {
  title: { absolute: 'US Embassy Islamabad: Address, Timings, Visa Interviews' },
  description:
    'US Embassy in Islamabad: Diplomatic Enclave, Ramna 5, open Monday to Friday, 8 am to 4:30 pm. Phone numbers, the shuttle you must take, the Karachi and Lahore consulates and visa interviews.',
  alternates: { canonical: '/embassies/us-embassy-islamabad' },
};

const CHECKED = '31 December 2026';

const SRC = {
  contact: 'https://pk.usembassy.gov/contact/',
  niv: 'https://pk.usembassy.gov/nonimmigrant-visas/',
  jobs: 'https://pk.usembassy.gov/jobs/',
  docs: 'https://www.ustraveldocs.com',
} as const;

const FAQS = [
  {
    q: 'Where is the US embassy in Islamabad?',
    a: 'In the Diplomatic Enclave, Ramna 5, Islamabad. The phone numbers are +92 51 201 4000 and +92 51 201 5000. Visitors to the Consular Section must take the Diplomatic Shuttle from Third Avenue, near Quaid-e-Azam University Road, G-5.',
  },
  {
    q: 'What are the US embassy timings in Islamabad?',
    a: 'Monday to Friday, 8:00 am to 4:30 pm, according to the embassy’s contact page. The consulates in Karachi and Lahore list the same hours. A visa interview is by appointment, at the time on your booking.',
  },
  {
    q: 'Can I have my US visa interview in Lahore?',
    a: 'No. The embassy says its nonimmigrant visa units are at the embassy in Islamabad and the consulate general in Karachi. The Lahore consulate is listed for services to US citizens.',
  },
  {
    q: 'How do I book a US visa appointment in Pakistan?',
    a: 'Online, through the USTravelDocs website. The embassy says a third-party company handles interview booking, information, fee collection and passport delivery. You fill in the DS-160 form, pay the fee and then choose a date.',
  },
  {
    q: 'Does everyone need an interview now?',
    a: 'Nearly everyone. The embassy says that since 11 August 2025 all nonimmigrant visa applicants in Pakistan, including children under 14 and people over 79, generally need an interview in person. Some B1/B2 renewals are excepted.',
  },
  {
    q: 'How long is my US visa fee receipt valid?',
    a: 'For 365 days from the date of the receipt. The embassy says you must book an interview, or send an interview waiver application, within that time.',
  },
  {
    q: 'Where can I find US embassy jobs in Islamabad?',
    a: 'On the jobs page of the embassy’s own website, pk.usembassy.gov/jobs. Apply only through that page.',
  },
];

export default function UsEmbassyIslamabadPage() {
  return (
    <>
      <PageHero
        eyebrow="Embassies in Pakistan · United States"
        title={
          <>
            US embassy in Islamabad: <span className="text-gold-300">address, timings, consulates and visa interviews</span>
          </>
        }
        subtitle={`From the US Embassy in Pakistan’s own website, read on ${CHECKED}. We are a private firm, not the embassy.`}
      >
        <a href={SRC.contact} rel="noopener noreferrer" target="_blank" className="btn btn-gold">
          Open the embassy’s contact page <span aria-hidden="true">↗</span>
        </a>
        <Link href="/usa/visit-visa-pakistan" className="btn btn-ghost">
          USA visit visa guide
        </Link>
      </PageHero>
      <ShortAnswer question="Where is the US embassy in Islamabad, and where are visa interviews held?">
        The US Embassy is in the Diplomatic Enclave, Ramna 5, Islamabad, phone +92 51 201 4000. It opens
        Monday to Friday, 8:00 am to 4:30 pm, and visitors reach the Consular Section by the Diplomatic
        Shuttle. Visa interviews are held in Islamabad and at the consulate general in Karachi, booked
        online.
      </ShortAnswer>
      <OnThisPage path="/embassies/us-embassy-islamabad" />

      <Section tone="paper">
        <SectionHeading
          eyebrow="Addresses and hours"
          title="Where are the US embassy and consulates in Pakistan?"
          subtitle="One embassy and two consulates general. All three list the same hours."
        />
        <CompareTable
          caption="Addresses, phone numbers and hours of the US Embassy in Islamabad and the US consulates general in Karachi and Lahore"
          columns={['Office', 'Address', 'Phone', 'Hours']}
          rows={[
            { label: 'Embassy, Islamabad', cells: ['American Embassy, Diplomatic Enclave, Ramna 5', '+92 51 201 4000 or 201 5000', 'Monday to Friday, 8:00 am to 4:30 pm'] },
            { label: 'Consulate General, Karachi', cells: ['Plot 3, 4, 5, New TPX Area, Mai Kolachi Road', '+92 21 3527 5000', 'Monday to Friday, 8:00 am to 4:30 pm'] },
            { label: 'Consulate General, Lahore', cells: ['50, Shahrah-e-Abdul Hameed Bin Badees (Old Empress Road), near Shimla Hill', '+92 42 3603 4000', 'Monday to Friday, 8:00 am to 4:30 pm'] },
          ]}
        />
        <Prose>
          <p>
            These are on the embassy’s <Out href={SRC.contact}>contact page</Out>, under its services for US
            citizens. The emergency lines on that page are for American citizens, not for visa questions.
          </p>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <Callout title="You cannot walk or drive up to the Consular Section in Islamabad">
            <p>
              The embassy says you must take the Diplomatic Shuttle. Its stop is on Third Avenue, near
              Quaid-e-Azam University Road, G-5, and the shuttle charges a small fee. Carry identification,
              and allow time for the ride before your appointment.
            </p>
          </Callout>
        </div>
      </Section>

      <Section tone="alt">
        <SectionHeading
          eyebrow="Visa interviews"
          title="Where do you go for a US visa interview in Pakistan?"
          subtitle="Islamabad or Karachi, at the time you booked online."
        />
        <CompareTable
          caption="How US nonimmigrant visa applications work in Pakistan, according to the US Embassy"
          columns={['Step', 'What the embassy says']}
          rows={[
            { label: 'Where', cells: ['The visa units are at the embassy in Islamabad and the consulate general in Karachi'] },
            { label: 'Booking', cells: ['Online through USTravelDocs. A third-party company handles booking, fees and passport delivery'] },
            { label: 'Interview', cells: ['In person for nearly all applicants since 11 August 2025, including children and the elderly'] },
            { label: 'Fee receipt', cells: ['Valid for 365 days. Book within that time'] },
            { label: 'Karachi arrival', cells: ['Reach the consulate 15 minutes before your appointment'] },
            { label: 'After the interview', cells: ['Some files need administrative processing. Most are resolved within 60 days'] },
          ]}
        />
        <Prose>
          <p>
            This comes from the embassy’s <Out href={SRC.niv}>nonimmigrant visa page</Out>. You start on{' '}
            <Out href={SRC.docs}>USTravelDocs</Out>: fill in the DS-160 form, pay the fee and book the
            interview.
          </p>
          <p>
            The embassy says it has no fixed list of supporting documents for most applicants. The fee in
            rupees, the papers that help and the rules that changed in 2026 are in our{' '}
            <Link href="/usa/visit-visa-pakistan" className={a}>
              USA visit visa guide
            </Link>
            .
          </p>
          <p>
            One exception to the interview rule: a B1/B2 applicant whose last full-validity visa was issued
            at 18 or older, and who renews within 12 months of its expiry, may qualify for a waiver.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading
          eyebrow="Lahore"
          title="What does the US consulate in Lahore do?"
          subtitle="It is listed for services to US citizens, not for visa interviews."
        />
        <Prose>
          <p>
            The embassy’s visa page names two visa units, in Islamabad and Karachi. So people in Lahore and
            the rest of Punjab travel to one of those for an interview. The Lahore consulate general, on Old
            Empress Road near Shimla Hill, appears on the contact page with the offices that serve American
            citizens.
          </p>
          <p>
            If you were handed a refusal slip at the interview, our post on the{' '}
            <Link href="/blog/us-visa-221g-islamabad" className={a}>
              221(g) slip in Islamabad
            </Link>{' '}
            explains what it means.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about the US embassy?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
        <div className="mx-auto mt-10 max-w-3xl text-sm text-ink-500">
          <p>
            We are a private firm. We are not the US Embassy and cannot answer for it. Jobs are listed on the{' '}
            <Out href={SRC.jobs}>embassy’s jobs page</Out>. Other embassies:{' '}
            <Link href="/embassies/german-embassy-islamabad" className={a}>
              German embassy
            </Link>
            ,{' '}
            <Link href="/embassies/japan-embassy-islamabad" className={a}>
              Japan embassy
            </Link>{' '}
            and{' '}
            <Link href="/embassies/uae-embassy-islamabad" className={a}>
              UAE embassy
            </Link>
            .
          </p>
        </div>
        <div className="mx-auto mt-6 max-w-3xl">
          <ReviewedBy updated={CHECKED} />
        </div>
      </Section>

      <CTASection
        eyebrow="Planning a trip to the United States?"
        title="Have your US visit visa file checked before the interview"
        subtitle="Nearly every applicant is interviewed in person. Arrive knowing what you will be asked. The first consultation is free."
        page="us-embassy-islamabad"
        service={SERVICE.VISIT_VISA}
        waMessage="Hi, I’d like help with a USA visit visa application."
      />
    </>
  );
}
