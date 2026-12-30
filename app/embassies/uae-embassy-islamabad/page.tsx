import type { Metadata } from 'next';
import Link from 'next/link';
import { OnThisPage } from '@/components/OnThisPage';
import { CompareTable } from '@/components/CompareTable';
import { Out, textLink as a } from '@/components/Out';
import { ReviewedBy } from '@/components/ReviewedBy';
import { PageHero, Section, SectionHeading, Callout, FAQ, CTASection, Prose, ShortAnswer } from '@/components/ui';
import { SERVICE } from '@/lib/site';

/**
 * The UAE Embassy in Islamabad: address, hours and its attestation service.
 *
 * Written 30 December 2026 from the UAE Ministry of Foreign Affairs' own pages for
 * its Islamabad mission, as read that day:
 * - the mission page: address, working hours 9:00 to 16:00, weekend Saturday and
 *   Sunday, phone 0092512099999, email, and the emergency line for UAE citizens;
 * - "Attestation Information": the digital attestation service, the rule that a
 *   Pakistani document needs Pakistan's own MOFA first (GAMCA medical documents
 *   excepted), the six steps, and what the embassy will and will not attest.
 *
 * Limits: the mission's pages list attestation and services for Emirati travellers.
 * They list no visa application service, and nothing about how a Pakistani gets a
 * UAE visit or work visa. The page says exactly that and explains no visa route.
 * The attestation page has a line about a notary "in Nepal", which looks like a
 * copy from another mission's page; it is left out. No attestation fee or processing
 * time is printed in the text we could read, so none is given.
 *
 * Search words (Ahrefs, Pakistan, monthly): uae embassy islamabad 1,300.
 */
export const metadata: Metadata = {
  title: { absolute: 'UAE Embassy Islamabad: Address, Timings, Attestation' },
  description:
    'UAE Embassy in Islamabad: Diplomatic Enclave, G-5, open 9 am to 4 pm, closed Saturday and Sunday. Phone, email, and how its online attestation of Pakistani documents works.',
  alternates: { canonical: '/embassies/uae-embassy-islamabad' },
};

const CHECKED = '30 December 2026';

const SRC = {
  mission: 'https://www.mofa.gov.ae/en/missions/islamabad',
  attestation: 'https://www.mofa.gov.ae/en/Missions/Islamabad/Services/Services-for-Individuals/Attestation-Information',
} as const;

const FAQS = [
  {
    q: 'Where is the UAE embassy in Islamabad?',
    a: 'At Plot 1-22, Quaid-e-Azam University Road, Diplomatic Enclave, Ramna G-5, Islamabad. The phone number is +92 51 2099999 and the email is islamabademb@mofa.gov.ae.',
  },
  {
    q: 'What are the UAE embassy timings in Islamabad?',
    a: 'The UAE Ministry of Foreign Affairs lists working hours of 9:00 am to 4:00 pm. The embassy is closed on Saturdays, Sundays and public holidays.',
  },
  {
    q: 'Does the UAE embassy in Islamabad attest Pakistani documents?',
    a: 'Yes, through a digital attestation service. You apply on the UAE ministry’s website, a courier collects the original, and the attested document arrives by email. One application covers both the embassy and the ministry in the UAE.',
  },
  {
    q: 'Do I need MOFA Pakistan attestation before the UAE embassy?',
    a: 'Yes. The embassy says Pakistani documents must first be attested by Pakistan’s Ministry of Foreign Affairs. The one exception it names is medical documents from GAMCA medical testing centres.',
  },
  {
    q: 'Can I apply for a UAE visa at the embassy in Islamabad?',
    a: 'The embassy’s pages do not list a visa application service. They list attestation and services for Emirati citizens. Ask the embassy before you pay anyone who says they will submit a visa file there.',
  },
  {
    q: 'Does the UAE embassy accept laminated documents?',
    a: 'No. The embassy says laminated documents cannot be attested. It also says official personal documents, such as birth, marriage and death certificates, must be the originals.',
  },
];

export default function UaeEmbassyIslamabadPage() {
  return (
    <>
      <PageHero
        eyebrow="Embassies in Pakistan · United Arab Emirates"
        title={
          <>
            UAE embassy in Islamabad: <span className="text-gold-300">address, timings and document attestation</span>
          </>
        }
        subtitle={`From the UAE Ministry of Foreign Affairs’ own pages for its Islamabad embassy, read on ${CHECKED}. We are a private firm, not the embassy.`}
      >
        <a href={SRC.mission} rel="noopener noreferrer" target="_blank" className="btn btn-gold">
          Open the embassy’s page <span aria-hidden="true">↗</span>
        </a>
        <Link href="/canada-immigration-from-pakistan/mofa-lahore" className="btn btn-ghost">
          MOFA attestation first
        </Link>
      </PageHero>
      <ShortAnswer question="Where is the UAE embassy in Islamabad, and what does it do for Pakistanis?">
        The UAE Embassy is at Plot 1-22, Quaid-e-Azam University Road, Diplomatic Enclave, G-5, Islamabad,
        phone +92 51 2099999. It works 9:00 am to 4:00 pm and is closed on Saturdays and Sundays. For
        Pakistanis its main service is attesting documents for use in the UAE, which is now done online.
      </ShortAnswer>
      <OnThisPage path="/embassies/uae-embassy-islamabad" />

      <Section tone="paper">
        <SectionHeading
          eyebrow="Address and hours"
          title="Where is the UAE embassy in Islamabad, and when is it open?"
          subtitle="The embassy is in Islamabad’s Diplomatic Enclave."
        />
        <CompareTable
          caption="Address, phone number and working hours of the UAE Embassy in Islamabad"
          columns={['Detail', 'What the UAE ministry publishes']}
          rows={[
            { label: 'Address', cells: ['Plot 1-22, Quaid-e-Azam University Road, Diplomatic Enclave, Ramna G-5, Islamabad'] },
            { label: 'Phone', cells: ['+92 51 2099999'] },
            { label: 'Email', cells: ['islamabademb@mofa.gov.ae'] },
            { label: 'Working hours', cells: ['9:00 am to 4:00 pm'] },
            { label: 'Closed', cells: ['Saturdays, Sundays and public holidays'] },
            { label: 'Emergency line for UAE citizens', cells: ['+971 800 24'] },
          ]}
        />
        <Prose>
          <p>
            These are on the ministry’s <Out href={SRC.mission}>page for the Islamabad embassy</Out>. The
            emergency line is for Emirati citizens, not for visa questions.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading
          eyebrow="Attestation"
          title="How do you get a Pakistani document attested by the UAE embassy?"
          subtitle="Online, after Pakistan’s own Ministry of Foreign Affairs has attested it."
        />
        <Prose>
          <p>
            The embassy’s <Out href={SRC.attestation}>attestation page</Out> describes a digital service for
            documents issued outside the UAE. One application covers two attestations: the embassy in
            Islamabad and the Ministry of Foreign Affairs in the UAE. The result is a digitally attested
            document that the embassy says is legally recognised in the UAE.
          </p>
          <ol>
            <li>
              Get the document attested by Pakistan’s Ministry of Foreign Affairs first. Our page on the{' '}
              <Link href="/canada-immigration-from-pakistan/mofa-lahore" className={a}>
                MOFA office in Lahore
              </Link>{' '}
              has its fees and timings.
            </li>
            <li>Sign in to the UAE ministry’s website with UAE Pass and choose the attestation service.</li>
            <li>Choose the Islamic Republic of Pakistan as the country of the document.</li>
            <li>Fill in the application and pay online.</li>
            <li>A service provider approved by the ministry contacts you to collect the original document.</li>
            <li>You receive the attested document by email, and the original comes back by courier.</li>
          </ol>
          <p>
            The embassy says the original paper document is needed even though the service is digital. You
            can check an attested document on the ministry’s website with its reference number and date.
          </p>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <Callout title="One exception to the MOFA step">
            <p>
              The embassy says medical documents issued by GAMCA medical testing centres in Pakistan do not
              need Pakistan’s Ministry of Foreign Affairs first. Everything else does.
            </p>
          </Callout>
        </div>
      </Section>

      <Section tone="paper">
        <SectionHeading
          eyebrow="What it accepts"
          title="Which documents will the UAE embassy attest?"
          subtitle="Personal and commercial documents, with a few firm rules."
        />
        <CompareTable
          caption="The UAE Embassy in Islamabad’s rules for documents it attests"
          columns={['Document', 'The embassy’s rule']}
          rows={[
            { label: 'Birth, marriage and death certificates', cells: ['The original must be submitted'] },
            { label: 'Other documents', cells: ['Originals or true copies, once the national foreign office has attested them'] },
            { label: 'Apostilled documents', cells: ['Each one apostilled on its own. A bundle is not accepted'] },
            { label: 'Power of attorney with commercial content', cells: ['Treated as a commercial document'] },
            { label: 'Memorandum and articles of association', cells: ['Attested separately'] },
            { label: 'Laminated documents', cells: ['Cannot be attested'] },
          ]}
        />
        <Prose>
          <p>
            We could not read a fee or a processing time for this service in the embassy’s text, so we give
            none. The amount appears when you fill in the application.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading
          eyebrow="Visas"
          title="Can you apply for a UAE visa at the embassy?"
          subtitle="Its pages list no visa application service."
        />
        <Prose>
          <p>
            On {CHECKED} the embassy’s pages listed two kinds of service: attestation, and services for
            Emirati travellers. We found no visa application service for Pakistani visitors or workers
            there.
          </p>
          <p>
            So be careful with anyone who charges to “submit your file at the UAE embassy”. Ask the embassy
            on +92 51 2099999 first.
          </p>
          <p>
            If you already live in the UAE and are planning a move to Canada, see our guide to a{' '}
            <Link href="/canada-visa-from-uae" className={a}>
              Canada visa from the UAE
            </Link>
            .
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about the UAE embassy?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
        <div className="mx-auto mt-10 max-w-3xl text-sm text-ink-500">
          <p>
            We are a private firm. We are not the UAE Embassy and cannot answer for it. Other embassies:{' '}
            <Link href="/embassies/saudi-embassy-islamabad" className={a}>
              Saudi embassy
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
        subtitle="Tell us where you are applying and what you were told to get attested. The first consultation is free, and we will say if a step is not needed."
        page="uae-embassy-islamabad"
        service={SERVICE.VISIT_VISA}
        waMessage="Hi, I’d like to know which documents I need attested for my visa application."
      />
    </>
  );
}
