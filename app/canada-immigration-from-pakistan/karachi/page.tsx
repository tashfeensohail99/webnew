import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { OnThisPage } from '@/components/OnThisPage';
import { CompareTable } from '@/components/CompareTable';
import { ReviewedBy } from '@/components/ReviewedBy';
import { PageHero, Section, SectionHeading, Callout, FAQ, CTASection, Prose, ShortAnswer } from '@/components/ui';

/**
 * Applying to Canada from Karachi: where each step happens in the city.
 *
 * The firm has NO office in Karachi and says so near the top (owner's rule of
 * 9 November 2026: served remotely, never imply an office). Centre address and hours:
 * VFS Global's Karachi page, read 16 December 2026. Police, medical, tests and MOFA
 * facts restate our own guides, each with its official source.
 */
export const metadata: Metadata = {
  title: 'Canada Immigration from Karachi: Where to Go',
  description:
    'Canada visa and immigration steps in Karachi: the visa centre’s address and hours, Sindh police certificate, medical exam, tests, and checking a consultant.',
  alternates: { canonical: '/canada-immigration-from-pakistan/karachi' },
};

const VFS = 'https://visa.vfsglobal.com/pak/en/can/attend-centre/karachi';
const SINDH = 'https://prvs.sindhpolice.gov.pk/';
const PANEL = 'https://secure.cic.gc.ca/PanelPhysicianMedecinDesigne/en/Home';
const a = 'font-semibold text-accent-500 link-underline';
const Out = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} rel="noopener noreferrer" target="_blank" className={a}>
    {children}
  </a>
);

const FAQS = [
  {
    q: 'Where is the Canada visa centre in Karachi?',
    a: 'At Bahria Complex IV, 4th Floor, Main Chaudhary Khaliq uz Zaman Road, Gizri, Clifton. On 16 December 2026 VFS Global showed it open Monday to Friday, 09:00 to 17:00. Check the day before you go, because holidays change.',
  },
  {
    q: 'Do you have an office in Karachi?',
    a: 'No. Our offices in Pakistan are in Lahore and Islamabad. We work with people in Karachi by phone, video and WhatsApp, and the first consultation is free.',
  },
  {
    q: 'How do I find a genuine Canadian immigration lawyer or consultant in Karachi?',
    a: 'Ask for the person’s name and licence number, then look them up yourself. Only members of a Canadian law society, Quebec notaries and consultants licensed by the CICC may charge you for Canadian immigration advice. A Pakistani law degree alone does not qualify anyone.',
  },
  {
    q: 'Do I have to go to Islamabad for anything?',
    a: 'Usually not for the steps on this page. Fingerprints, the medical exam and language tests are all available in Karachi. IRCC lists its visa office for Pakistan in Islamabad, but asks you not to contact it unless it contacts you first.',
  },
  {
    q: 'How long does a Canada visa take from Karachi?',
    a: 'IRCC gives one time for all of Pakistan, not for each city. Our processing times tool shows the current figure and how it has changed.',
  },
  {
    q: 'Can I get documents attested in Karachi?',
    a: 'The Foreign Ministry moved attestation online on 12 October 2026, and its Karachi office uses the same system. Check whether Canada needs the document attested at all before you pay, because many do not.',
  },
];

export default function KarachiPage() {
  return (
    <>
      <PageHero
        eyebrow="From Pakistan · Karachi"
        title={
          <>
            Canada immigration from Karachi: <span className="text-gold-300">where each step happens</span>
          </>
        }
        subtitle="The visa centre in Clifton, the Sindh police certificate, the medical exam and the tests. And how to check anyone who offers to do it for you."
      >
        <Link href="/book-consultation" className="btn btn-gold">
          Book a free consultation <span aria-hidden="true">→</span>
        </Link>
        <Link href="/canada-immigration-from-pakistan" className="btn btn-ghost">
          Immigrating from Pakistan
        </Link>
      </PageHero>
      <ShortAnswer question="Can I apply for Canada from Karachi?">
        Yes. You apply online, and almost every in-person step can be done in Karachi: fingerprints at the Canada visa centre in Clifton, a medical exam with an
        approved doctor, language tests, and the Sindh police certificate. We have no office in Karachi, so we help people there by phone, video and WhatsApp.
      </ShortAnswer>
      <OnThisPage path="/canada-immigration-from-pakistan/karachi" />

      <Section tone="paper">
        <SectionHeading eyebrow="Fingerprints and passport" title="Where is the Canada visa application centre in Karachi?" />
        <Prose>
          <p>
            <strong>Canada Visa Application Centre</strong>, Bahria Complex IV, 4th Floor, Main Chaudhary Khaliq uz Zaman Road, Gizri, Clifton, Karachi.
          </p>
          <p>
            <Out href={VFS}>VFS Global’s page</Out> showed it open Monday to Friday, 09:00 to 17:00, on 16 December 2026. You go there to give fingerprints and a
            photo, and to hand in your passport when IRCC asks for it.
          </p>
          <p>
            Book only after IRCC sends your biometrics letter. Booking is free, so do not pay anyone for an appointment. The rest is in our{' '}
            <Link href="/canada-immigration-from-pakistan/biometrics" className={a}>
              biometrics guide
            </Link>
            .
          </p>
        </Prose>
        <div className="mx-auto mt-8 max-w-3xl">
          <Callout title="The centre does not decide your visa">
            <p>It is a private company that collects papers for Canada. An IRCC officer makes the decision. Nobody at the centre can speed it up or approve it.</p>
          </Callout>
        </div>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Step by step" title="Which steps can you do in Karachi?" />
        <CompareTable
          caption="Canada application steps and where they happen for someone in Karachi"
          columns={['Step', 'In Karachi?', 'What to know']}
          rows={[
            { label: 'Fingerprints and photo', cells: ['Yes', 'At the visa centre in Clifton, within 30 days of getting your letter.'] },
            {
              label: 'Medical exam',
              cells: [
                'Yes',
                <>
                  Only with a doctor on <Out href={PANEL}>IRCC’s panel physician list</Out>, which includes Karachi. Your own doctor cannot do it.
                </>,
              ],
            },
            {
              label: 'Police certificate',
              cells: [
                'Yes',
                <>
                  Through <Out href={SINDH}>Sindh Police’s online service</Out>, if your address is in Sindh.
                </>,
              ],
            },
            { label: 'English test', cells: ['Yes', 'IELTS, PTE and CELPIP all had Karachi centres when we checked in November 2026.'] },
            { label: 'French test', cells: ['Yes', 'Through the Alliance Française de Karachi.'] },
            { label: 'The application itself', cells: ['From home', 'You file it online with IRCC. No city office accepts it for you.'] },
          ]}
        />
        <Prose>
          <p>
            More on each: <Link href="/canada-immigration-from-pakistan/medical-exam" className={a}>medical exam</Link>,{' '}
            <Link href="/canada-immigration-from-pakistan/police-certificate" className={a}>police certificate</Link>,{' '}
            <Link href="/blog/ielts-pte-core-celpip-pakistan" className={a}>which English test to take</Link> and{' '}
            <Link href="/blog/mofa-online-attestation" className={a}>online attestation</Link>. MOFA’s fees and
            the documents that still need a visit are on our page about the{' '}
            <Link href="/canada-immigration-from-pakistan/mofa-lahore" className={a}>MOFA office in Lahore</Link>.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Before you pay anyone" title="How do you check an immigration lawyer or consultant in Karachi?" />
        <Prose>
          <p>An office in Clifton or on Shahrah-e-Faisal proves nothing. These checks take ten minutes:</p>
          <ol>
            <li>Ask for the full name and licence number of the person who will represent you, not the company’s name.</li>
            <li>Look that person up on the public register of the CICC or a Canadian law society.</li>
            <li>Check that the register shows them as active, with the same contact details you were given.</li>
            <li>Ask for a written agreement that separates their fee from Canada’s government fees.</li>
            <li>Walk away from any guarantee, and from anyone selling a job offer.</li>
          </ol>
          <p>
            The registers are linked in our guide to{' '}
            <Link href="/canadian-immigration-lawyer-pakistan" className={a}>
              checking a Canadian immigration lawyer in Pakistan
            </Link>
            . Use the same checks on us.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Choose your route" title="Which Canada route are you asking about?" />
        <Prose>
          <ul>
            <li><Link href="/canada-visit-visa" className={a}>Visit visa</Link>, and what it <Link href="/canada-immigration-from-pakistan/visa-fees" className={a}>costs</Link></li>
            <li><Link href="/express-entry" className={a}>Express Entry</Link> and <Link href="/pnp" className={a}>provincial nomination</Link> for PR</li>
            <li><Link href="/work-permit-canada" className={a}>C11 work permit</Link> for business owners</li>
            <li><Link href="/study-in-canada" className={a}>Study in Canada</Link></li>
            <li><Link href="/canada-visa-refused" className={a}>A refused visa</Link>, where some options have short deadlines</li>
            <li><Link href="/canada-visa-ratio-pakistan" className={a}>The Canada visa ratio for Pakistanis</Link>, from official figures</li>
          </ul>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Straight answers" title="What else do people in Karachi ask?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
        <div className="mx-auto mt-10 max-w-3xl">
          <ReviewedBy updated="16 December 2026" />
        </div>
      </Section>

      <CTASection
        eyebrow="No office visit needed"
        title="Talk to us from Karachi"
        subtitle="We have no office in Karachi, so we do this by phone, video and WhatsApp. Tell us what you want to do in Canada and whether you have been refused before."
        page="karachi"
        targetCountry="Canada"
        waMessage="Hi, I’m in Karachi and I’d like help with my Canada application."
      />
    </>
  );
}
