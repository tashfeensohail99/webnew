import type { Metadata } from 'next';
import Link from 'next/link';
import { OfficeLanding, LocalSource, LOCAL_SOURCES } from '@/components/OfficeLanding';
import { site } from '@/lib/site';

/**
 * The Islamabad office page, for Islamabad and Rawalpindi. Rewritten 18 December
 * 2026 for the searches people make ("visa consultant islamabad") and without
 * the unproven lawyer claims.
 *
 * Read 18 December 2026: VFS Global's Islamabad centre page (address and hours)
 * and IRCC's Pakistan police certificate page, which links Islamabad Police's
 * character certificate service. Earlier reads in lib/facts.ts: IRCC's visa
 * office list (Islamabad, 17 November), MOFA's two sets of hours (19 December).
 *
 * The office address is the firm's own; lib/site.ts asks for it to be checked
 * against the Google Business Profile, which has not been done.
 */
export const metadata: Metadata = {
  title: { absolute: 'Visa Consultant in Islamabad: Canada, UK, USA, Europe' },
  description:
    'Visa consultants at the World Trade Centre, Giga Mall, DHA Phase 2, for Islamabad and Rawalpindi: Canada visit visas, refusals and C11 permits. Hours and map.',
  alternates: { canonical: '/immigration-consultant-islamabad' },
};

const office = site.offices.find((o) => o.city === 'Islamabad')!;
const a = 'font-semibold text-accent-500 link-underline';
const VFS = 'https://visa.vfsglobal.com/pak/en/can/attend-centre/islamabad';
const ICT_POLICE = 'https://islamabadpolice.gov.pk/character-certificate.php';
const OFFICES = 'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/contact-ircc/offices/international-visa-offices.html';

export default function IslamabadOfficePage() {
  return (
    <OfficeLanding
      office={office}
      page="immigration-consultant-islamabad"
      eyebrow="Islamabad office · Giga Mall, DHA Phase 2"
      title={
        <>
          Visa consultants in Islamabad, <span className="text-gold-300">at Giga Mall</span>
        </>
      }
      subtitle="Office 3029B, World Trade Centre, Giga Mall, DHA Phase 2, for clients in Islamabad and Rawalpindi. Open Monday to Saturday."
      where="Where is our Islamabad office?"
      intro={
        <>
          <p>
            You will find us on the third floor of the World Trade Centre at Giga Mall, in DHA Phase 2. Many of our clients come from Rawalpindi as well
            as the capital.
          </p>
          <p>
            Canada’s <LocalSource href={OFFICES}>visa office for all of Pakistan</LocalSource> is in Islamabad, but you never visit it. IRCC asks
            applicants not to contact it unless it writes to them first. Your in-person step is the visa centre in Chak Shahzad.
          </p>
          <p>
            What we do most is Canada visit visas, refused applications, and C11 or C10 work permits. We also handle visits to the UK, the United States
            and the Schengen countries. The first consultation is free, here or by phone.
          </p>
        </>
      }
      local={{
        eyebrow: 'Islamabad and Rawalpindi',
        title: 'Where do you go in the twin cities for each step?',
        items: [
          {
            term: 'Canada visa centre',
            body: (
              <>
                Park Road, Chattha Bakhtawar, Chak Shahzad. <LocalSource href={VFS}>VFS Global</LocalSource> opens it Monday to Friday, 9 am to 5 pm,
                and it is also the nearest centre for Rawalpindi.{' '}
                <LocalSource href={LOCAL_SOURCES.biometrics}>IRCC says biometrics appointments are free</LocalSource>, so pay nobody to book one.
              </>
            ),
          },
          {
            term: 'Police certificate in Islamabad',
            body: (
              <>
                Islamabad Police issue it through their own <LocalSource href={ICT_POLICE}>character certificate service</LocalSource>.{' '}
                <LocalSource href={LOCAL_SOURCES.police}>IRCC says</LocalSource> the Canadian High Commission cannot help you get one.
              </>
            ),
          },
          {
            term: 'Police certificate in Rawalpindi',
            body: (
              <>
                Rawalpindi is in Punjab, so apply at a Police Khidmat Markaz. Any centre in Punjab will do.{' '}
                <Link href="/canada-immigration-from-pakistan/police-certificate" className={a}>
                  Our police certificate guide
                </Link>
                .
              </>
            ),
          },
          {
            term: 'MOFA and medical exams',
            body: (
              <>
                MOFA opens for consular services Monday to Friday. Its consular page says 8:30 am to 4:30 pm, and its May 2026 rules say 8 am to 4 pm for
                the Islamabad hall. Since October 2026 MOFA says it emails the certificate, so a visit is rarely needed. Fees and
                the documents that still need a visit are in our guide to{' '}
                <Link href="/canada-immigration-from-pakistan/mofa-lahore" className={a}>MOFA attestation and the Lahore office</Link>. The
                medical must be done by a doctor on <LocalSource href={LOCAL_SOURCES.panel}>IRCC’s panel list</LocalSource>, which includes
                Islamabad. Embassy addresses and timings:{' '}
                <Link href="/embassies/japan-embassy-islamabad" className={a}>Japan</Link>,{' '}
                <Link href="/embassies/uae-embassy-islamabad" className={a}>UAE</Link>,{' '}
                <Link href="/embassies/us-embassy-islamabad" className={a}>United States</Link>,{' '}
                <Link href="/embassies/german-embassy-islamabad" className={a}>Germany</Link> and{' '}
                <Link href="/embassies/saudi-embassy-islamabad" className={a}>Saudi Arabia</Link>.
              </>
            ),
          },
        ],
      }}
      services={[
        'Short trips, family visits and business meetings in Canada, with the Islamabad checklist papers in order.',
        'Bring the letter and any officer’s note. We tell you whether to reapply, ask again or go to court.',
        'Work permits for owners who will run a business in Canada, and for workers whose job clearly benefits Canada.',
      ]}
      aside={{
        eyebrow: 'Before you sign anything',
        title: 'Who is allowed to charge you for a Canadian visa?',
        body: (
          <>
            <p>
              IRCC says you do not need a representative at all. If you pay one, it must be a Canadian lawyer or paralegal, a Quebec notary or a
              consultant licensed by the CICC.
            </p>
            <p>
              So ask for the name of the person who will act for you, and check it before money changes hands. We explain{' '}
              <Link href="/canadian-immigration-lawyer-pakistan" className={a}>
                how to check a name
              </Link>
              , and the same test applies to us.
            </p>
          </>
        ),
      }}
      bring={[
        'Every passport you hold or have held.',
        'Any refusal letter, from Canada or from any other country.',
        'Your bank statements: Canada asks for twelve months for a visit visa.',
        'A job letter or your business papers, and recent pay slips.',
        'For family cases, your nikah nama and family registration certificate.',
      ]}
      faqs={[
        {
          q: 'Where is the Canada visa centre in Islamabad?',
          a: 'At Park Road, Chattha Bakhtawar, Chak Shahzad, Islamabad. VFS Global runs it, Monday to Friday, 9 am to 5 pm. People in Rawalpindi use it too.',
        },
        {
          q: 'Can I visit the Canadian High Commission about my visa?',
          a: 'No. Applications are made online, and IRCC asks people not to contact the visa office in Islamabad unless it contacts them first. It also says the High Commission cannot help with police certificates.',
        },
        {
          q: 'Where do I get a police certificate in Islamabad or Rawalpindi?',
          a: 'In Islamabad, through Islamabad Police’s character certificate service. In Rawalpindi, at any Police Khidmat Markaz, because Rawalpindi is in Punjab.',
        },
        {
          q: 'I live in Rawalpindi. Is this the right office?',
          a: 'Yes, it is the nearer of our two offices in Pakistan. If travel is hard, we can meet by phone or video instead.',
        },
        {
          q: 'Do I pay for the first meeting?',
          a: 'No. The first consultation is free, here or by phone, and there is nothing to pay unless you hire us.',
        },
        {
          q: 'I was refused before. Can you still help?',
          a: 'Yes. Bring the refusal letter and any note from the officer. Whether to apply again or ask a court to review it depends on what the letter says.',
        },
      ]}
      other={{ href: '/immigration-consultant-lahore', city: 'Lahore' }}
    />
  );
}
