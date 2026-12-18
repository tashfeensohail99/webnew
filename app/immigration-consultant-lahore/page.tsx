import type { Metadata } from 'next';
import Link from 'next/link';
import { OfficeLanding, LocalSource, LOCAL_SOURCES } from '@/components/OfficeLanding';
import { founder, site } from '@/lib/site';

/**
 * The Lahore office page. Rewritten 18 December 2026 for the searches people make
 * ("visa consultant lahore", "canada visa consultant in lahore") and without the
 * unproven lawyer claims.
 *
 * Read 18 December 2026: VFS Global's Lahore centre page (address and hours) and
 * IRCC's Pakistan police certificate page. Earlier reads: MOFA's Lahore office
 * (16 December), panel physicians and test centres in Lahore (17 and 18 November),
 * all in lib/facts.ts.
 */
export const metadata: Metadata = {
  title: { absolute: 'Visa Consultant in Lahore: Canada, UK, USA and Europe' },
  description:
    'Visa consultants at Haly Tower, DHA Phase 2, Lahore, for Canada visit visas, refusals and C11 work permits, plus the UK, USA and Europe. Hours and map.',
  alternates: { canonical: '/immigration-consultant-lahore' },
};

const office = site.offices.find((o) => o.city === 'Lahore')!;
const a = 'font-semibold text-accent-500 link-underline';
const VFS = 'https://visa.vfsglobal.com/pak/en/can/attend-centre/lahore';
const PKM = 'https://pkm.punjab.gov.pk/public/app/our_services?id=a';

export default function LahoreOfficePage() {
  return (
    <OfficeLanding
      office={office}
      page="immigration-consultant-lahore"
      eyebrow="Lahore office · DHA Phase 2"
      title={
        <>
          Visa consultants in Lahore, <span className="text-gold-300">at Haly Tower</span>
        </>
      }
      subtitle="Offices 201 and 202, Haly Tower, DHA Phase 2. Open Monday to Saturday. The first consultation is free."
      where="Where is our Lahore office?"
      intro={
        <>
          <p>
            We are on the second floor of Haly Tower, in Sector R of DHA Phase 2. Lahore is also where our founder, {founder.name}, is based.
          </p>
          <p>
            Most of the work we sign is for three things: Canada visit visas, applications that were refused, and C11 or C10 work permits. We also
            help Lahore families with visits to the UK, the United States and Europe.
          </p>
          <p>
            Bring your papers to the office, or send them on WhatsApp first so we can look before you come. If you were refused before, start with the{' '}
            <Link href="/canada-visa-refused" className={a}>
              refusal letter
            </Link>
            .
          </p>
        </>
      }
      local={{
        eyebrow: 'Applying from Lahore',
        title: 'Where do you go in Lahore for each step?',
        items: [
          {
            term: 'Canada visa centre',
            body: (
              <>
                First Floor, MCT Madina Corporate Tower, 8 Queens Road. It is run by <LocalSource href={VFS}>VFS Global</LocalSource> and opens on
                weekdays from 9 am to 5 pm. Book a slot for your fingerprints here, and{' '}
                <LocalSource href={LOCAL_SOURCES.biometrics}>IRCC says the appointment is free</LocalSource>. Take one cabin-size bag at most, and no
                photos are allowed inside.
              </>
            ),
          },
          {
            term: 'Police certificate',
            body: (
              <>
                Apply at a <LocalSource href={PKM}>Police Khidmat Markaz</LocalSource>. Lahore has several, and{' '}
                <LocalSource href={LOCAL_SOURCES.police}>IRCC says</LocalSource> any centre in Punjab will do, even for a district you lived in
                before.{' '}
                <Link href="/canada-immigration-from-pakistan/police-certificate" className={a}>
                  Our guide
                </Link>
                .
              </>
            ),
          },
          {
            term: 'MOFA attestation',
            body: (
              <>
                The Foreign Office’s Lahore office is at 43-N, Gulberg III. Canada rarely asks for attestation, so check your checklist first.{' '}
                <Link href="/canada-immigration-from-pakistan/mofa-lahore" className={a}>
                  MOFA Lahore: address and fees
                </Link>
                .
              </>
            ),
          },
          {
            term: 'Medical exam and language tests',
            body: (
              <>
                Only a doctor on <LocalSource href={LOCAL_SOURCES.panel}>IRCC’s panel list</LocalSource> can do the medical, and the list includes
                Lahore. IELTS, CELPIP and PTE Core are all tested in Lahore, and the Alliance Française offers TEF and TCF Canada for French.
              </>
            ),
          },
        ],
      }}
      services={[
        'Tourists, and parents visiting children in Canada. We check the papers against Canada’s checklist for Pakistan.',
        'Find out what the officer’s reason really means, then decide: a stronger new file, or a court review.',
        'For people who will own and run a business in Canada, or take a job there that brings a clear benefit.',
      ]}
      aside={{
        eyebrow: 'Choosing who to pay',
        title: 'How do you check a visa consultant in Lahore?',
        body: (
          <>
            <p>
              Ask who will represent you to Canada, and look that name up on the official register before you pay. IRCC lets only Canadian lawyers
              and paralegals, Quebec notaries and CICC-licensed consultants charge for this work.
            </p>
            <p>
              Walk away from a promised visa, a fee to make IRCC faster, or a job offer you have to buy. Our page on{' '}
              <Link href="/canadian-immigration-lawyer-pakistan" className={a}>
                checking a representative
              </Link>{' '}
              shows how, and applies to us too.
            </p>
          </>
        ),
      }}
      bring={[
        'Your passport, and any old ones with visas in them.',
        'Every refusal letter you have had, from any country.',
        'Twelve months of bank statements, if you are planning a Canada visit.',
        'Letters from your employer, or your business registration papers.',
        'For a family case, your nikah nama and family registration certificate.',
      ]}
      faqs={[
        {
          q: 'Where is the Canada visa centre in Lahore?',
          a: 'On the first floor of MCT Madina Corporate Tower, 8 Queens Road. It is run by VFS Global and opens on weekdays from 9 am to 5 pm. You go there for fingerprints and a photo once you have applied.',
        },
        {
          q: 'Where do I get a police certificate in Lahore?',
          a: 'At any Police Khidmat Markaz. IRCC says you can apply at any centre in Punjab, even for a district you used to live in.',
        },
        {
          q: 'Is the consultation at the Lahore office free?',
          a: 'Yes. There is no charge for the first meeting, and no fee at all unless you ask us to take your case.',
        },
        {
          q: 'Do I need an appointment?',
          a: 'It is better to book. The person you meet can then look at your situation before you sit down, and the time goes on your case.',
        },
        {
          q: 'Can you attest my documents at MOFA?',
          a: 'No. We are a private firm and do not attest documents. MOFA’s Lahore office is at 43-N, Gulberg III. Since October 2026 MOFA says it emails the certificate, and you need not visit except in exceptional cases.',
        },
        {
          q: 'I was refused before. Should I still come in?',
          a: 'Yes, and bring the refusal letter. The next application has to deal with the reason for the refusal, and the letter is where we start.',
        },
      ]}
      other={{ href: '/immigration-consultant-islamabad', city: 'Islamabad' }}
    />
  );
}
