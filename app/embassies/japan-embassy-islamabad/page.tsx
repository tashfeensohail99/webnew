import type { Metadata } from 'next';
import Link from 'next/link';
import { OnThisPage } from '@/components/OnThisPage';
import { CompareTable } from '@/components/CompareTable';
import { Out, textLink as a } from '@/components/Out';
import { ReviewedBy } from '@/components/ReviewedBy';
import { PageHero, Section, SectionHeading, Callout, FAQ, CTASection, Prose, ShortAnswer } from '@/components/ui';
import { SERVICE } from '@/lib/site';

/**
 * The Embassy of Japan in Islamabad: address, hours, holidays and where a visa
 * application really goes.
 *
 * Written 30 December 2026 from the embassy's own website as read that day:
 * - "Embassy Information" (dated 2026/11/30): office hours, the closure lists for
 *   2026 and 2027, the postal address, phones, emails and the honorary consuls;
 * - "General Information to the Applicants Applying for Visa": since 1 April 2024
 *   the embassy takes no visa applications directly except diplomatic and official
 *   ones; VFS Global / Gerry's Visa contact; 6 working days at the earliest; Sindh
 *   and Balochistan apply in Karachi; no reason is given for a refusal and a new
 *   application is possible after 6 months.
 *
 * The embassy's hours table still prints visa counter times (apply 9:00 to 11:00,
 * collect 14:30 to 15:30) while its visa page sends everyone to VFS. The page prints
 * both and says which applies to whom. No visa fee here: see /visit-visa/japan.
 * The site refuses plain downloads (403); read it in a browser. Re-check the
 * holiday list each January.
 *
 * Search words (Ahrefs, Pakistan, monthly): japan embassy islamabad 1,600, japan
 * embassy in pakistan 700, embassy of japan in pakistan 500.
 */
export const metadata: Metadata = {
  title: { absolute: 'Japan Embassy Islamabad: Address, Timings, Visa Contact' },
  description:
    'Embassy of Japan in Islamabad: Plot 53-70, Diplomatic Enclave, open Monday to Friday. Phone numbers, 2027 holidays, and why visa applications go to VFS Global, not the embassy.',
  alternates: { canonical: '/embassies/japan-embassy-islamabad' },
};

const CHECKED = '30 December 2026';

const SRC = {
  info: 'https://www.pk.emb-japan.go.jp/itpr_en/EmbassyInfo.html',
  visa: 'https://www.pk.emb-japan.go.jp/itpr_ja/VisaInfo.html',
  vfs: 'https://visa.vfsglobal.com/pak/en/jpn/',
} as const;

const FAQS = [
  {
    q: 'Where is the Japan embassy in Islamabad?',
    a: 'At Plot No. 53-70, Ramna 5/4, Diplomatic Enclave 1, Islamabad 44000. Its postal box is P.O. Box 1119. The phone numbers are +92 51 9072500 and +92 51 8430154 to 8430156.',
  },
  {
    q: 'What are the Japan embassy timings in Islamabad?',
    a: 'Monday to Friday, 8:30 am to 12:30 pm and 1:30 pm to 4:30 pm. Consular services run from 9:00 am, with the same lunch break. The embassy is closed on Saturdays, Sundays and its own holidays.',
  },
  {
    q: 'Can I apply for a Japan visa at the embassy?',
    a: 'No, unless it is a diplomatic or official visa. Since 1 April 2024 the embassy says all other applications and questions go to VFS Global / Gerry’s Visa, on +92 51 8439346. It says asking the embassy to take your file directly will not help and may delay it.',
  },
  {
    q: 'I live in Karachi. Do I apply in Islamabad?',
    a: 'No. The embassy says residents of Sindh and Balochistan apply through the Consulate-General of Japan in Karachi, at 6/2 Civil Lines, Abdullah Haroon Road, phone +92 21 3522 0800.',
  },
  {
    q: 'How long does the Japan embassy take to issue a visa?',
    a: 'Six working days at the earliest from the day you apply at VFS, if nothing is wrong with the file. The embassy says some cases need several months, and that it never issues a visa on the day of application.',
  },
  {
    q: 'Is there a Japan consulate in Lahore?',
    a: 'There is an Honorary Consul General of Japan in Lahore, at 64-Block-XX, Khayaban-e-Iqbal, DHA Phase III. The embassy lists honorary consuls in Peshawar and Quetta too. Its visa page names only VFS Global for applications, so ask VFS where to submit.',
  },
  {
    q: 'How do I email the Japan embassy about a visa?',
    a: 'The embassy gives ryoji@ib.mofa.go.jp for visa and consular questions. For an ordinary visa application it asks you to contact VFS Global first, at info.japanpak@vfsglobal.com.',
  },
];

export default function JapanEmbassyIslamabadPage() {
  return (
    <>
      <PageHero
        eyebrow="Embassies in Pakistan · Japan"
        title={
          <>
            Japan embassy in Islamabad: <span className="text-gold-300">address, timings, holidays and visa contact</span>
          </>
        }
        subtitle={`From the Embassy of Japan’s own website, read on ${CHECKED}. We are a private firm, not the embassy.`}
      >
        <a href={SRC.info} rel="noopener noreferrer" target="_blank" className="btn btn-gold">
          Open the embassy’s page <span aria-hidden="true">↗</span>
        </a>
        <Link href="/visit-visa/japan" className="btn btn-ghost">
          Japan visit visa guide
        </Link>
      </PageHero>
      <ShortAnswer question="Where is the Japan embassy in Islamabad, and can I apply for a visa there?">
        The Embassy of Japan is at Plot No. 53-70, Diplomatic Enclave 1, Islamabad, phone +92 51 9072500. It
        opens Monday to Friday, 8:30 am to 4:30 pm with a lunch break. It does not take ordinary visa
        applications: those go to VFS Global / Gerry’s Visa, on +92 51 8439346.
      </ShortAnswer>
      <OnThisPage path="/embassies/japan-embassy-islamabad" />

      <Section tone="paper">
        <SectionHeading
          eyebrow="Address and hours"
          title="Where is the Japan embassy in Islamabad, and when is it open?"
          subtitle="The embassy is in Islamabad’s Diplomatic Enclave."
        />
        <CompareTable
          caption="Address, phone numbers and opening hours of the Embassy of Japan in Islamabad"
          columns={['Detail', 'What the embassy publishes']}
          rows={[
            { label: 'Address', cells: ['Plot No. 53-70, Ramna 5/4, Diplomatic Enclave 1, Islamabad 44000. P.O. Box 1119'] },
            { label: 'Phone', cells: ['+92 51 9072500, and +92 51 8430154 to 8430156'] },
            { label: 'Email for visa and consular questions', cells: ['ryoji@ib.mofa.go.jp'] },
            { label: 'Office hours', cells: ['Monday to Friday, 8:30 am to 12:30 pm and 1:30 pm to 4:30 pm'] },
            { label: 'Consular service', cells: ['9:00 am to 12:30 pm and 1:30 pm to 4:30 pm'] },
            { label: 'Visa counter', cells: ['Apply 9:00 to 11:00 am, collect passports 2:30 to 3:30 pm. In Ramazan, 9:00 am to 12:30 pm and 1:30 to 2:30 pm'] },
            { label: 'Closed', cells: ['Saturdays, Sundays and embassy holidays'] },
          ]}
        />
        <Prose>
          <p>
            These come from the embassy’s <Out href={SRC.info}>Embassy Information</Out> page, dated 30
            November 2026. The visa counter times are for the few applicants the embassy still sees itself.
            Everyone else applies at VFS Global, as the next section explains.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading
          eyebrow="Visa applications"
          title="Where do you apply for a Japan visa in Pakistan?"
          subtitle="At VFS Global / Gerry’s Visa, not at the embassy."
        />
        <CompareTable
          caption="Where a Japan visa application from Pakistan is submitted"
          columns={['Who', 'Where to apply']}
          rows={[
            { label: 'Most applicants', cells: ['VFS Global / Gerry’s Visa. Phone +92 51 8439346, email info.japanpak@vfsglobal.com'] },
            { label: 'Residents of Sindh and Balochistan', cells: ['Through the Consulate-General of Japan in Karachi, 6/2 Civil Lines, Abdullah Haroon Road. Phone +92 21 3522 0800'] },
            { label: 'Diplomatic and official visas', cells: ['The embassy itself, after writing to ryoji@ib.mofa.go.jp'] },
          ]}
        />
        <Prose>
          <p>
            The embassy’s <Out href={SRC.visa}>visa page</Out> says that since 1 April 2024 it does not accept
            visa applications directly, except diplomatic and official ones. Questions about documents,
            bookings and processing time go to <Out href={SRC.vfs}>VFS Global</Out> too.
          </p>
          <p>
            The standard time is 6 working days at the earliest. The embassy says a file that needs a closer
            look can take several months, and that it never issues a visa on the same day.
          </p>
          <p>
            If a visa is refused, the embassy does not give the reason, and you can apply again after 6
            months. The documents it asks for are in our{' '}
            <Link href="/visit-visa/japan" className={a}>
              Japan visit visa guide
            </Link>
            .
          </p>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <Callout title="Nobody can get your file “taken at the embassy”">
            <p>
              The embassy says it refuses requests to accept applications at its own desk, and that such
              requests can delay a file. Be careful with anyone who charges for a special route.
            </p>
          </Callout>
        </div>
      </Section>

      <Section tone="paper">
        <SectionHeading
          eyebrow="Holidays"
          title="When is the Japan embassy closed in 2027?"
          subtitle="Nineteen days, besides every Saturday and Sunday."
        />
        <CompareTable
          caption="Scheduled closures of the Embassy of Japan in Pakistan in 2027"
          columns={['Date in 2027', 'Holiday']}
          rows={[
            { label: '1 January', cells: ['New Year’s holiday. The embassy was also closed from 29 to 31 December 2026'] },
            { label: '5 February', cells: ['Kashmir Day'] },
            { label: '10 to 12 March', cells: ['Eid-ul-Fitr, depending on the moon'] },
            { label: '23 March', cells: ['Pakistan Day'] },
            { label: '17 and 18 May', cells: ['Eid-ul-Azha, depending on the moon'] },
            { label: '28 May', cells: ['Youm-e-Takbeer'] },
            { label: '14 and 15 June', cells: ['Ashura, depending on the moon'] },
            { label: '19 July', cells: ['Marine Day'] },
            { label: '20 September', cells: ['Respect for the Aged Day'] },
            { label: '12 October', cells: ['Sports Day'] },
            { label: '9 November', cells: ['Allama Iqbal Day'] },
            { label: '23 November', cells: ['Labour Thanksgiving Day'] },
            { label: '29 to 31 December', cells: ['Year-end holiday'] },
          ]}
        />
        <Prose>
          <p>
            The embassy keeps both Pakistani and Japanese holidays. Dates marked as depending on the moon
            can move by a day. Ask VFS Global whether its centre is open on these days before you travel to
            submit a file.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading
          eyebrow="Other cities"
          title="Is there a Japanese consulate in Karachi, Lahore, Peshawar or Quetta?"
          subtitle="One consulate-general, and three honorary consuls."
        />
        <CompareTable
          caption="Japanese consulates and honorary consuls in Pakistan"
          columns={['City', 'Office', 'Address and phone']}
          rows={[
            { label: 'Karachi', cells: ['Consulate-General of Japan', '6/2 Civil Lines, Abdullah Haroon Road. +92 21 3522 0800'] },
            { label: 'Lahore', cells: ['Honorary Consul General', '64-Block-XX, Khayaban-e-Iqbal, DHA Phase III. +92 42 3713 2636 to 2639'] },
            { label: 'Peshawar', cells: ['Honorary Consul General', 'Sector N-3, Phase 4, Hayatabad. +92 91 5828378'] },
            { label: 'Quetta', cells: ['Honorary Consul General', '53-A, Jinnah Town, Samungli Road'] },
          ]}
        />
        <Prose>
          <p>
            The embassy’s visa page names only VFS Global and the Karachi consulate-general for
            applications. It does not say that the honorary consuls take visa files.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about the Japan embassy?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
        <div className="mx-auto mt-10 max-w-3xl text-sm text-ink-500">
          <p>
            We are a private firm. We are not the Embassy of Japan and cannot answer for it. Other embassies:{' '}
            <Link href="/embassies/uae-embassy-islamabad" className={a}>
              UAE embassy
            </Link>
            ,{' '}
            <Link href="/embassies/saudi-embassy-islamabad" className={a}>
              Saudi embassy
            </Link>{' '}
            and{' '}
            <Link href="/embassies/european-embassies-in-pakistan" className={a}>
              European embassies
            </Link>
            .
          </p>
        </div>
        <div className="mx-auto mt-6 max-w-3xl">
          <ReviewedBy updated={CHECKED} />
        </div>
      </Section>

      <CTASection
        eyebrow="Planning a trip to Japan?"
        title="Have your Japan visa file checked before you submit it"
        subtitle="The embassy gives no reason for a refusal, and you wait six months to try again. The first consultation is free."
        page="japan-embassy-islamabad"
        service={SERVICE.VISIT_VISA}
        waMessage="Hi, I’d like help with a Japan visit visa application."
      />
    </>
  );
}
