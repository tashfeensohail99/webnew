import Link from 'next/link';
import type { ReactNode } from 'react';
import { textLink as a } from '@/components/Out';
import { ReviewedBy } from '@/components/ReviewedBy';
import { WhatsAppCta } from '@/components/WhatsAppCta';
import { CTASection, Prose } from '@/components/ui';
import { SERVICE } from '@/lib/site';

/** Shared parts of the country visit visa guides, so each page holds only its own facts. */
export function VisitButtons({ page, country }: { page: string; country: string }) {
  return (
    <>
      <WhatsAppCta
        intent={{ service: SERVICE.VISIT_VISA, page, targetCountry: country, message: `Hi, I’d like to ask about a visit visa for ${country}.` }}
      >
        Ask about a {country} visit visa
      </WhatsAppCta>
      <Link href="/fees" className="btn btn-ghost">
        What we charge
      </Link>
    </>
  );
}

/** What the firm does, in the same honest terms on every guide. `children` adds a country’s own point. */
export function VisitHelp({ children }: { children: ReactNode }) {
  return (
    <Prose>
      <ul>
        <li>We look at your trip, your money and any refusal, and tell you what is weak before you pay the visa fee.</li>
        <li>We check that the form, the bank statements and the letters agree with each other.</li>
        {children}
        <li>The embassy decides. Nobody can promise you a visa.</li>
      </ul>
      <p>
        Come to our{' '}
        <Link href="/immigration-consultant-lahore" className={a}>
          Lahore office
        </Link>{' '}
        or{' '}
        <Link href="/immigration-consultant-islamabad" className={a}>
          Islamabad office
        </Link>
        , or start by phone.
      </p>
    </Prose>
  );
}

const OTHERS: [string, string][] = [
  ['/canada-visit-visa', 'Canada'],
  ['/uk/visit-visa-pakistan', 'UK'],
  ['/usa/visit-visa-pakistan', 'USA'],
  ['/visit-visa/australia', 'Australia'],
  ['/visit-visa/turkey', 'Turkey'],
  ['/visit-visa/japan', 'Japan'],
  ['/europe/schengen-visa-pakistan', 'Schengen countries'],
  ['/europe/germany-visa-pakistan', 'Germany'],
  ['/europe/italy-visa-pakistan', 'Italy'],
  ['/europe/france-visa-pakistan', 'France'],
  ['/europe/netherlands-visa-pakistan', 'Netherlands'],
  ['/europe/spain-visit-visa-pakistan', 'Spain'],
  ['/europe/switzerland-visit-visa-pakistan', 'Switzerland'],
  ['/europe/portugal-visa-pakistan', 'Portugal'],
  ['/europe/greece-visa-pakistan', 'Greece'],
  ['/europe/sweden-visa-pakistan', 'Sweden'],
  ['/europe/finland-visa-pakistan', 'Finland'],
  ['/europe/latvia-visa-pakistan', 'Latvia'],
];

export function OtherVisits({ path }: { path: string }) {
  const rest = OTHERS.filter(([href]) => href !== path);
  return (
    <p className="mx-auto mt-8 max-w-3xl text-ink-600 text-pretty">
      Other visit visa guides for Pakistan:{' '}
      {rest.map(([href, label], i) => (
        <span key={href}>
          {i === 0 ? '' : i === rest.length - 1 ? ' and ' : ', '}
          <Link href={href} className={a}>
            {label}
          </Link>
        </span>
      ))}
      .
    </p>
  );
}

export function VisitSources({ children }: { children: ReactNode }) {
  return (
    <>
      <Prose>
        <ul>{children}</ul>
      </Prose>
      <div className="mx-auto mt-10 max-w-3xl">
        <ReviewedBy updated="December 2026" />
      </div>
    </>
  );
}

export function VisitCta({ page, country }: { page: string; country: string }) {
  return (
    <CTASection
      title={`Planning a visit to ${country}?`}
      subtitle="Tell us why you are going, who is paying and whether you have been refused before. We will tell you what your file needs."
      page={page}
      service={SERVICE.VISIT_VISA}
      targetCountry={country}
      waMessage={`Hi, I’d like to ask about a visit visa for ${country}.`}
    />
  );
}
