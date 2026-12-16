import type { ReactNode } from 'react';
import Link from 'next/link';
import { CompareTable } from '@/components/CompareTable';
import { Section, SectionHeading, Callout, Prose } from '@/components/ui';
import { FEE, FEES_CHECKED, FEES_PAGE_DATE, OFFICIAL, cad } from '@/lib/official-fees';

/**
 * The parts every "applying to Canada from the Gulf" guide shares: fees and the papers
 * IRCC asks Gulf residents for. What differs by country (centres, police certificate,
 * times, questions) is written on each page.
 *
 * Papers are from IRCC's Abu Dhabi visa office checklist, IMM 5853 (April 2026), read
 * 16 December 2026. Local-currency amounts use the rate implied by VFS Global's price
 * list of 1 November 2026 for that country, and are ours.
 */
export const CHECKLIST = 'https://ircc.canada.ca/english/pdf/kits/forms/IMM5853E.pdf';
const a = 'font-semibold text-accent-500 link-underline';
export const Out = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} rel="noopener noreferrer" target="_blank" className={a}>
    {children}
  </a>
);

/** UAE: C$30.95 = AED 83.50, C$10.42 = AED 28.25. Saudi Arabia: C$30.80 = SAR 85, C$16.14 = SAR 45. */
const RATE = { AED: 2.7, SAR: 2.77 } as const;
const local = (n: number, c?: keyof typeof RATE) => (c ? `${cad(n)} (about ${c} ${Math.round((n * RATE[c]) / 5) * 5})` : cad(n));

export function GulfFees({ currency, extra }: { currency?: keyof typeof RATE; extra?: ReactNode }) {
  return (
    <Section tone="alt">
      <SectionHeading
        eyebrow="What it costs"
        title="How much are the government fees?"
        subtitle={`From IRCC’s fee list, dated ${FEES_PAGE_DATE}. Amounts are for one person.`}
      />
      <CompareTable
        caption="Canadian government fees for one person, with biometrics"
        columns={['Application', 'IRCC fee', 'With biometrics']}
        rows={(
          [
            ['Visit visa', FEE.visitorVisa],
            ['Study permit', FEE.studyPermit],
            ['Work permit', FEE.workPermit],
          ] as [string, number][]
        ).map(([l, f]) => ({ label: l, cells: [local(f, currency), <strong key="t" className="text-ink-900">{local(f + FEE.biometrics, currency)}</strong>] }))}
      />
      <Prose>
        <p>
          The fee is the same wherever you apply from. IRCC sets it in Canadian dollars on its <Out href={OFFICIAL.fees}>fee list</Out>, which we checked on{' '}
          {FEES_CHECKED}.{currency ? ` The ${currency} amounts are our own conversion, and your bank’s rate will differ.` : ''}
        </p>
        {extra}
        <p>
          Family limits and PR fees are in our{' '}
          <Link href="/canada-immigration-from-pakistan/visa-fees" className={a}>
            guide to Canada visa fees
          </Link>
          .
        </p>
      </Prose>
    </Section>
  );
}

export function GulfPapers({ residence }: { residence: string }) {
  return (
    <Section tone="paper">
      <SectionHeading
        eyebrow="Your papers"
        title="Which documents does Canada ask Gulf residents for?"
        subtitle="For a visit visa, from IRCC’s Abu Dhabi visa office checklist of April 2026."
      />
      <Prose>
        <ul>
          <li>
            A passport valid for at least one month after you plan to leave Canada, with a blank page.
          </li>
          <li>
            A copy of your {residence}, if it is not stuck in your passport.
          </li>
          <li>Bank statements for the past three months, with an employment letter and pay slips if you have them.</li>
          <li>If you own a business: a translated copy of the trade licence, showing its expiry date and the number of shareholders.</li>
          <li>If someone else pays: their signed letter, photo ID and a bank certificate, dated within three months of applying.</li>
          <li>Your plans in Canada: an invitation letter, bookings or event registration.</li>
        </ul>
        <p>
          Papers not in English or French need a certified translation. Follow the checklist in your own IRCC account if it differs from{' '}
          <Out href={CHECKLIST}>this one</Out>.
        </p>
      </Prose>
      <div className="mx-auto mt-8 max-w-3xl">
        <Callout title="The job in the Gulf is not enough on its own">
          <p>
            An officer still asks why you would leave Canada. Show both sides: your work and residence where you live now, and your family, property or business in
            Pakistan. Our{' '}
            <Link href="/visitor-visa/bank-statement" className={a}>
              bank statement guide
            </Link>{' '}
            shows how to explain money that moves between two countries.
          </p>
        </Callout>
      </div>
    </Section>
  );
}
