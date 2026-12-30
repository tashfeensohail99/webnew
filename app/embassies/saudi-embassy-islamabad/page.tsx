import type { Metadata } from 'next';
import Link from 'next/link';
import { OnThisPage } from '@/components/OnThisPage';
import { CompareTable } from '@/components/CompareTable';
import { Out, textLink as a } from '@/components/Out';
import { ReviewedBy } from '@/components/ReviewedBy';
import { PageHero, Section, SectionHeading, Callout, FAQ, CTASection, Prose, ShortAnswer } from '@/components/ui';
import { SERVICE } from '@/lib/site';

/**
 * The Saudi Embassy in Islamabad and the consulate in Karachi: address, hours,
 * phones, and where the embassy's own site sends visa applicants.
 *
 * Written 30 December 2026 from pk.saudiembassy.sa, the Saudi Ministry of Foreign
 * Affairs' site for its mission in Pakistan, as read that day: the Islamabad and
 * Karachi blocks (address, Monday to Friday 9:00 to 16:00, phones, emails) and the
 * four service links (Absher, Najiz, Digital Services, KSA Visa).
 *
 * Limits: the site gives no visa fees, document lists or processing times, and we
 * did not read ksavisa.sa. The page says where the embassy points and explains no
 * visa route. The Karachi phone is printed as "0092315841154-6"; it is repeated as
 * printed. The older address embassies.mofa.gov.sa did not answer from Pakistan.
 *
 * Search words (Ahrefs, Pakistan, monthly): saudi embassy islamabad 1,200,
 * islamabad saudi embassy 450.
 */
export const metadata: Metadata = {
  title: { absolute: 'Saudi Embassy Islamabad: Address, Timings, Phone Number' },
  description:
    'Saudi Embassy in Islamabad: No. 14, North Service Road, Diplomatic Enclave, G-4, open Monday to Friday, 9 am to 4 pm. Phone numbers, email, the Karachi consulate and visa links.',
  alternates: { canonical: '/embassies/saudi-embassy-islamabad' },
};

const CHECKED = '30 December 2026';

const SRC = {
  embassy: 'https://pk.saudiembassy.sa/en/Pages/default.aspx',
  ksavisa: 'https://ksavisa.sa/',
} as const;

const FAQS = [
  {
    q: 'Where is the Saudi embassy in Islamabad?',
    a: 'At No. 14, North Service Road, Diplomatic Enclave, G-4, Islamabad. The embassy’s phone numbers are +92 51 2600902, 2600903 and 2600904, and its email is pkemb@mofa.gov.sa.',
  },
  {
    q: 'What are the Saudi embassy timings in Islamabad?',
    a: 'Monday to Friday, 9:00 am to 4:00 pm, according to the embassy’s own website. It lists no hours for Saturday or Sunday.',
  },
  {
    q: 'Is there a Saudi consulate in Karachi?',
    a: 'Yes. The Saudi consulate is at 20-22 Khayaban-e-Hafiz, Phase V, DHA, Karachi. It also opens Monday to Friday, 9:00 am to 4:00 pm. Its email is pkcon@mofa.gov.sa.',
  },
  {
    q: 'How do I apply for a Saudi visa from Pakistan?',
    a: 'The embassy’s website links to the KSA Visa platform, ksavisa.sa, under its services. It does not publish visa fees, document lists or processing times itself, so read them on that platform before you pay anyone.',
  },
  {
    q: 'What is the Saudi embassy’s email address in Pakistan?',
    a: 'pkemb@mofa.gov.sa for the embassy in Islamabad, and pkcon@mofa.gov.sa for the consulate in Karachi.',
  },
];

export default function SaudiEmbassyIslamabadPage() {
  return (
    <>
      <PageHero
        eyebrow="Embassies in Pakistan · Saudi Arabia"
        title={
          <>
            Saudi embassy in Islamabad: <span className="text-gold-300">address, timings and phone numbers</span>
          </>
        }
        subtitle={`From the Saudi embassy’s own website, read on ${CHECKED}, with the consulate in Karachi. We are a private firm, not the embassy.`}
      >
        <a href={SRC.embassy} rel="noopener noreferrer" target="_blank" className="btn btn-gold">
          Open the embassy’s website <span aria-hidden="true">↗</span>
        </a>
        <Link href="/canada-visa-from-saudi-arabia" className="btn btn-ghost">
          Canada visa from Saudi Arabia
        </Link>
      </PageHero>
      <ShortAnswer question="Where is the Saudi embassy in Islamabad, and when is it open?">
        The Saudi Embassy is at No. 14, North Service Road, Diplomatic Enclave, G-4, Islamabad. It opens
        Monday to Friday, 9:00 am to 4:00 pm. The phone numbers are +92 51 2600902, 2600903 and 2600904. For
        visas, its website points to the KSA Visa platform.
      </ShortAnswer>
      <OnThisPage path="/embassies/saudi-embassy-islamabad" />

      <Section tone="paper">
        <SectionHeading
          eyebrow="Address and hours"
          title="Where are the Saudi embassy and consulate in Pakistan?"
          subtitle="The embassy is in Islamabad’s Diplomatic Enclave. The consulate is in Karachi."
        />
        <CompareTable
          caption="Address, opening hours, phone and email of the Saudi Embassy in Islamabad and the Saudi Consulate in Karachi"
          columns={['Detail', 'Embassy, Islamabad', 'Consulate, Karachi']}
          rows={[
            { label: 'Address', cells: ['No. 14, North Service Road, Diplomatic Enclave, G-4', '20-22 Khayaban-e-Hafiz, Phase V, DHA'] },
            { label: 'Opening hours', cells: ['Monday to Friday, 9:00 am to 4:00 pm', 'Monday to Friday, 9:00 am to 4:00 pm'] },
            { label: 'Phone', cells: ['+92 51 2600902, 2600903 and 2600904', 'Printed as 0092315841154-6'] },
            { label: 'Email', cells: ['pkemb@mofa.gov.sa', 'pkcon@mofa.gov.sa'] },
          ]}
        />
        <Prose>
          <p>
            These come from the <Out href={SRC.embassy}>embassy’s own website</Out>. We repeat the Karachi
            phone number exactly as the site prints it. If it does not connect, write to the consulate’s
            email.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading
          eyebrow="Visas and services"
          title="Where does the Saudi embassy send visa applicants?"
          subtitle="To online platforms. Its own site publishes no fees or document lists."
        />
        <CompareTable
          caption="Online services the Saudi Embassy in Pakistan links to from its website"
          columns={['Service', 'What the embassy’s site calls it']}
          rows={[
            { label: 'KSA Visa', cells: ['The visa platform, at ksavisa.sa'] },
            { label: 'Absher', cells: ['Listed under services'] },
            { label: 'Najiz', cells: ['Listed under services'] },
            { label: 'Digital Services', cells: ['The Ministry of Foreign Affairs’ online services'] },
          ]}
        />
        <Prose>
          <p>
            For a visa, start at <Out href={SRC.ksavisa}>KSA Visa</Out>, the platform the embassy links to. We
            did not find visa fees, required documents or processing times on the embassy’s own site, so
            this page gives none.
          </p>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <Callout title="Check before you pay an agent">
            <p>
              Ask to see the fee and the document list on the official platform. If someone cannot show you
              where a charge comes from, part of it is theirs.
            </p>
          </Callout>
        </div>
      </Section>

      <Section tone="paper">
        <SectionHeading
          eyebrow="Living in Saudi Arabia"
          title="Are you a Pakistani in Saudi Arabia planning a move to Canada?"
          subtitle="We have a separate guide for applying from the Kingdom."
        />
        <Prose>
          <p>
            Many people who search for the Saudi embassy are already working in the Kingdom. If you hold an
            iqama and want to visit or move to Canada, our guide to a{' '}
            <Link href="/canada-visa-from-saudi-arabia" className={a}>
              Canada visa from Saudi Arabia
            </Link>{' '}
            covers applying from there.
          </p>
          <p>
            Documents from Pakistan often need attestation by Pakistan’s own Ministry of Foreign Affairs
            first. Fees and timings are on our page about the{' '}
            <Link href="/canada-immigration-from-pakistan/mofa-lahore" className={a}>
              MOFA office in Lahore
            </Link>
            .
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about the Saudi embassy?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
        <div className="mx-auto mt-10 max-w-3xl text-sm text-ink-500">
          <p>
            We are a private firm. We are not the Saudi Embassy and cannot answer for it. Other embassies:{' '}
            <Link href="/embassies/uae-embassy-islamabad" className={a}>
              UAE embassy
            </Link>{' '}
            and{' '}
            <Link href="/embassies/japan-embassy-islamabad" className={a}>
              Japan embassy
            </Link>
            .
          </p>
        </div>
        <div className="mx-auto mt-6 max-w-3xl">
          <ReviewedBy updated={CHECKED} />
        </div>
      </Section>

      <CTASection
        eyebrow="Preparing a visa file?"
        title="Find out which documents your application really needs"
        subtitle="Tell us where you live and where you are applying. The first consultation is free, and we will say if a step is not needed."
        page="saudi-embassy-islamabad"
        service={SERVICE.VISIT_VISA}
        waMessage="Hi, I’d like to know which documents I need for my visa application."
      />
    </>
  );
}
