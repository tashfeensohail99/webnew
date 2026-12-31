import type { Metadata } from 'next';
import Link from 'next/link';
import { OnThisPage } from '@/components/OnThisPage';
import { CompareTable } from '@/components/CompareTable';
import { Out, textLink as a } from '@/components/Out';
import { ReviewedBy } from '@/components/ReviewedBy';
import { PageHero, Section, SectionHeading, Callout, FAQ, CTASection, Prose, ShortAnswer } from '@/components/ui';
import { SERVICE } from '@/lib/site';

/**
 * The German Embassy in Islamabad and the Consulate General in Karachi: addresses,
 * opening hours, phones, and which office serves which province.
 *
 * Written 31 December 2026 from pakistan.diplo.de as read that day:
 * - the embassy page: address, postal box, consular district, summer and winter
 *   opening hours, passport office hours, phone, the visa email, and the rule that
 *   appointments are made online only;
 * - the Karachi consulate page: address, district, office hours, visa and consular
 *   section hours, passport collection, the telephone hours for visa questions, and
 *   which visas are booked or applied for where.
 *
 * Limits: both pages still showed their 2026 holiday lists on 31 December 2026, so
 * no holiday table is printed; add 2027 when the missions publish it. Fees, waiting
 * lists and documents are on /europe/germany-visa-pakistan (another session's page)
 * and are not repeated here. The emergency numbers are for German nationals only and
 * are left out, because the missions say visa calls to them are not answered.
 *
 * Search words (Ahrefs, Pakistan, monthly): german embassy islamabad 600, german
 * consulate karachi 500.
 */
export const metadata: Metadata = {
  title: { absolute: 'German Embassy Islamabad and Consulate Karachi: Timings' },
  description:
    'German Embassy in Islamabad (Diplomatic Enclave, Ramna 5) and Consulate General in Karachi (Clifton): opening hours, phone numbers, visa email and which office serves your province.',
  alternates: { canonical: '/embassies/german-embassy-islamabad' },
};

const CHECKED = '31 December 2026';

const SRC = {
  embassy: 'https://pakistan.diplo.de/pk-en/vertretungen/botschaft',
  karachi: 'https://pakistan.diplo.de/pk-en/vertretungen/generalkonsulat1',
} as const;

const FAQS = [
  {
    q: 'Where is the German embassy in Islamabad?',
    a: 'At Ramna 5, Diplomatic Enclave, Islamabad. Its postal address is P.O. Box 1027, Islamabad. The phone number is +92 51 2007 100, which the embassy says is not for visa enquiries.',
  },
  {
    q: 'What are the German embassy timings in Islamabad?',
    a: 'From 1 October to 30 April: Monday to Thursday, 8:00 am to 1:00 pm and 1:30 to 4:30 pm, and Friday, 8:00 am to 1:30 pm. From 1 May to 30 September it closes earlier in the afternoon. The passport office opens Monday to Thursday, 8:00 am to 12:00 noon.',
  },
  {
    q: 'Where is the German consulate in Karachi?',
    a: 'At 92-A/7, Block 5, Clifton, Karachi. Its visa and consular section opens Monday to Friday, 8:00 am to 12:30 pm. The phone numbers are +92 21 3587 3782, 3583 9936 and 3583 9603.',
  },
  {
    q: 'Which German office handles my visa: Islamabad or Karachi?',
    a: 'It depends on where you live. The embassy in Islamabad covers Punjab, Khyber Pakhtunkhwa, Gilgit-Baltistan and Azad Jammu and Kashmir. The consulate general in Karachi covers Sindh and Balochistan.',
  },
  {
    q: 'Can I call the German embassy about my visa?',
    a: 'No. The embassy asks you to write to visainfo@isla.diplo.de, and says it does not answer questions about the status of an application. The Karachi consulate answers visa questions by phone only on Tuesday and Thursday, 10:00 am to 12:00 noon.',
  },
  {
    q: 'How do I get an appointment at the German embassy?',
    a: 'Online only. The embassy says appointments for attestations, visas and passports cannot be made by phone or email, and that such requests go unanswered.',
  },
  {
    q: 'When do I collect my passport from the German consulate in Karachi?',
    a: 'Monday to Thursday, 1:30 to 2:30 pm. Missing documents go in the mailbox at the barrier, with your application number written on them.',
  },
];

export default function GermanEmbassyIslamabadPage() {
  return (
    <>
      <PageHero
        eyebrow="Embassies in Pakistan · Germany"
        title={
          <>
            German embassy in Islamabad and consulate in Karachi: <span className="text-gold-300">address, timings and visa contact</span>
          </>
        }
        subtitle={`From the German missions’ own website, read on ${CHECKED}. We are a private firm, not the embassy.`}
      >
        <a href={SRC.embassy} rel="noopener noreferrer" target="_blank" className="btn btn-gold">
          Open the embassy’s page <span aria-hidden="true">↗</span>
        </a>
        <Link href="/europe/germany-visa-pakistan" className="btn btn-ghost">
          Germany visa guide
        </Link>
      </PageHero>
      <ShortAnswer question="Where are the German embassy and consulate in Pakistan, and which one do I use?">
        The German Embassy is at Ramna 5, Diplomatic Enclave, Islamabad, and the Consulate General is at
        92-A/7, Block 5, Clifton, Karachi. People in Sindh and Balochistan use Karachi. Everyone else uses
        Islamabad. Appointments are made online only, and visa questions go by email, not by phone.
      </ShortAnswer>
      <OnThisPage path="/embassies/german-embassy-islamabad" />

      <Section tone="paper">
        <SectionHeading
          eyebrow="Which office"
          title="Which German office serves your province?"
          subtitle="Where you live decides it, not which city is easier to reach."
        />
        <CompareTable
          caption="The consular districts of the German Embassy in Islamabad and the German Consulate General in Karachi"
          columns={['Office', 'Address', 'Serves']}
          rows={[
            { label: 'Embassy, Islamabad', cells: ['Ramna 5, Diplomatic Enclave. P.O. Box 1027', 'Punjab, Khyber Pakhtunkhwa and the former tribal areas, Gilgit-Baltistan, Azad Jammu and Kashmir'] },
            { label: 'Consulate General, Karachi', cells: ['92-A/7, Block 5, Clifton', 'Sindh and Balochistan'] },
          ]}
        />
        <Prose>
          <p>
            So an applicant in Lahore uses <Out href={SRC.embassy}>the embassy in Islamabad</Out>, and one in
            Hyderabad or Quetta uses <Out href={SRC.karachi}>the consulate general in Karachi</Out>.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading
          eyebrow="Islamabad"
          title="When is the German embassy in Islamabad open?"
          subtitle="The hours change between summer and winter."
        />
        <CompareTable
          caption="Opening hours of the German Embassy in Islamabad in winter and summer"
          columns={['Days', '1 October to 30 April', '1 May to 30 September']}
          rows={[
            { label: 'Monday to Wednesday', cells: ['8:00 am to 1:00 pm, 1:30 to 4:30 pm', '8:00 am to 1:00 pm, 1:30 to 3:00 pm'] },
            { label: 'Thursday', cells: ['8:00 am to 1:00 pm, 1:30 to 4:30 pm', '8:00 am to 1:00 pm, 1:30 to 4:00 pm'] },
            { label: 'Friday', cells: ['8:00 am to 1:30 pm', '8:00 am to 1:30 pm'] },
            { label: 'Passport office', cells: ['Monday to Thursday, 8:00 am to 12:00 noon', 'Monday to Thursday, 8:00 am to 12:00 noon'] },
          ]}
        />
        <Prose>
          <p>
            The embassy’s phone number is +92 51 2007 100, and the embassy says it is not for visa enquiries.
            For a visa question it gives one address, visainfo@isla.diplo.de, and says questions about the
            status of an application are not answered.
          </p>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <Callout title="Appointments are online only">
            <p>
              The embassy says appointments for attestations, visas and passports can only be made online,
              and that requests by phone or email stay unanswered. So a phone call will not get you a slot.
            </p>
          </Callout>
        </div>
      </Section>

      <Section tone="paper">
        <SectionHeading
          eyebrow="Karachi"
          title="When is the German consulate in Karachi open?"
          subtitle="Different counters keep different hours."
        />
        <CompareTable
          caption="Opening hours of the German Consulate General in Karachi by counter"
          columns={['What', 'When']}
          rows={[
            { label: 'Office hours', cells: ['Monday to Thursday, 7:30 am to 3:15 pm. Friday, 7:30 am to 1:30 pm'] },
            { label: 'Visa and consular section', cells: ['Monday to Friday, 8:00 am to 12:30 pm'] },
            { label: 'Passport collection', cells: ['Monday to Thursday, 1:30 to 2:30 pm'] },
            { label: 'Visa questions by phone', cells: ['Tuesday and Thursday only, 10:00 am to 12:00 noon'] },
            { label: 'Missing documents', cells: ['The mailbox at the barrier only. Write your application number on them'] },
            { label: 'Phone', cells: ['+92 21 3587 3782, 3583 9936 and 3583 9603'] },
          ]}
        />
        <Prose>
          <p>
            The consulate says Schengen, family reunion and research visa appointments are booked through
            its own appointment link. Student, employment, training and jobseeker visas are applied for
            online on Germany’s Consular Services Portal.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading
          eyebrow="Visas"
          title="How do you apply for a Germany visa at the embassy or consulate?"
          subtitle="Through a waiting list for a visit, and online for study and work."
        />
        <Prose>
          <p>
            Fees in rupees, how the waiting lists work, the documents and the approval figures are in our{' '}
            <Link href="/europe/germany-visa-pakistan" className={a}>
              Germany visa guide
            </Link>
            . For a spouse, see our post on the{' '}
            <Link href="/blog/germany-spouse-visa-pakistan" className={a}>
              Germany spouse visa
            </Link>
            .
          </p>
          <p>
            Both missions close on German and Pakistani public holidays and list the dates on their pages. On{' '}
            {CHECKED} those lists still showed 2026, so check the embassy’s page for 2027 before you
            travel.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about the German embassy?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
        <div className="mx-auto mt-10 max-w-3xl text-sm text-ink-500">
          <p>
            We are a private firm. We are not the German Embassy and cannot answer for it. Other embassies:{' '}
            <Link href="/embassies/us-embassy-islamabad" className={a}>
              US embassy
            </Link>
            ,{' '}
            <Link href="/embassies/japan-embassy-islamabad" className={a}>
              Japan embassy
            </Link>{' '}
            and{' '}
            <Link href="/embassies/saudi-embassy-islamabad" className={a}>
              Saudi embassy
            </Link>
            .
          </p>
        </div>
        <div className="mx-auto mt-6 max-w-3xl">
          <ReviewedBy updated={CHECKED} />
        </div>
      </Section>

      <CTASection
        eyebrow="Planning a trip to Germany?"
        title="Have your Germany visa file checked before your appointment"
        subtitle="You wait for an appointment, so it pays to arrive with the right papers. The first consultation is free."
        page="german-embassy-islamabad"
        service={SERVICE.VISIT_VISA}
        waMessage="Hi, I’d like to know which documents I need for a Germany visa."
      />
    </>
  );
}
