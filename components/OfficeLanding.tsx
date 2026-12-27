import type { ReactNode } from 'react';
import Link from 'next/link';
import { PageHero, Section, SectionHeading, FAQ, CTASection } from '@/components/ui';
import { ReviewedBy } from '@/components/ReviewedBy';
import { WhatsAppCta } from '@/components/WhatsAppCta';
import { site, SERVICE } from '@/lib/site';

/**
 * Shared frame of the city office pages (/immigration-consultant-lahore,
 * /immigration-consultant-islamabad).
 *
 * Rewritten 18 December 2026. People search "visa consultant in Lahore", so the
 * pages now use those words. The old heading, "Immigration lawyers in Lahore",
 * and the line that a qualified lawyer reviews every file are gone: no licence
 * has been supplied or checked (roadmap R03, R04).
 *
 * Every office fact comes from `site.offices`, the record the footer and the
 * LocalBusiness JSON-LD also use, so the address cannot drift between them. Most
 * words are passed in by each page, so the two pages do not read alike. Keep the
 * shared parts here short.
 */

type Office = (typeof site.offices)[number];

/** IRCC pages behind the local steps on both city pages. */
export const LOCAL_SOURCES = {
  biometrics: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/biometrics/where-to-give.html',
  vac: 'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/contact-ircc/offices/find-visa-application-centre.html',
  police: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/application/medical-police/police-certificates/how/pakistan.html',
  panel: 'https://secure.cic.gc.ca/PanelPhysicianMedecinDesigne/en/Home',
} as const;

/** An official source, opened in a new tab. */
export function LocalSource({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} rel="noopener noreferrer" target="_blank" className="font-semibold text-accent-500 link-underline">
      {children}
    </a>
  );
}

const a = 'font-semibold text-accent-500 link-underline';

/** What the firm signs most often, from its own agreements (CRM, December 2026). Each page writes its own line for each. */
const MAIN: [string, string][] = [
  ['/canada-visit-visa', 'Canada visit visas'],
  ['/canada-visa-refused', 'Refused applications'],
  ['/work-permit-canada', 'C11 and C10 work permits'],
];
const ALSO: [string, string][] = [
  ['/uk', 'United Kingdom'],
  ['/usa/visit-visa-pakistan', 'USA visit visas'],
  ['/europe/schengen-visa-pakistan', 'Schengen visas'],
  ['/family-sponsorship', 'Family sponsorship'],
  ['/canada-immigration-from-pakistan', 'Other Canada routes'],
];

export function OfficeLanding({
  office,
  page,
  eyebrow,
  title,
  subtitle,
  where,
  intro,
  bring,
  local,
  services,
  aside,
  faqs,
  other,
}: {
  office: Office;
  page: string;
  eyebrow: string;
  title: ReactNode;
  subtitle: string;
  /** Heading of the first section, as a question. */
  where: string;
  intro: ReactNode;
  /** What to bring, written per office. */
  bring: string[];
  /** City-specific in-person steps, written per page. */
  local: { eyebrow: string; title: string; items: { term: string; body: ReactNode }[] };
  /** One line for each of the three main services, in MAIN's order. */
  services: [string, string, string];
  /** The second column beside "What should you bring?", written per page. */
  aside: { eyebrow: string; title: string; body: ReactNode };
  faqs: { q: string; a: ReactNode }[];
  other: { href: string; city: string };
}) {
  const wa = { service: SERVICE.VISIT_VISA, page, targetCountry: 'Canada' };
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} subtitle={subtitle}>
        {office.mapUrl ? (
          <a href={office.mapUrl} rel="noopener noreferrer" target="_blank" className="btn btn-gold">
            Get directions
            <span aria-hidden="true">→</span>
          </a>
        ) : null}
        <WhatsAppCta variant="ghost" intent={{ ...wa, message: `Hi, I’d like to visit your ${office.city} office.` }}>
          Message the office
        </WhatsAppCta>
      </PageHero>

      {/* ===================== THE OFFICE ===================== */}
      <Section tone="paper">
        <div className="grid gap-10 lg:grid-cols-5 lg:items-start">
          <div className="lg:col-span-3">
            <SectionHeading eyebrow="The office" title={where} />
            <div className="mt-6 space-y-4 text-ink-600 text-pretty">{intro}</div>
          </div>
          <address className="card not-italic lg:col-span-2 p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-600">
              {site.shortName}, {office.city}
            </p>
            <p className="mt-3 font-serif text-xl leading-snug text-ink-900">{office.address}</p>
            <dl className="mt-6 space-y-3 text-sm">
              <div className="flex gap-3">
                <dt className="w-16 shrink-0 font-semibold text-ink-900">Hours</dt>
                <dd className="text-ink-600">{office.hours}</dd>
              </div>
              {office.phone ? (
                <div className="flex gap-3">
                  <dt className="w-16 shrink-0 font-semibold text-ink-900">Phone</dt>
                  <dd>
                    <a href={`tel:${office.phone.replace(/\s/g, '')}`} className="text-ink-600 link-underline">
                      {office.phone}
                    </a>
                  </dd>
                </div>
              ) : null}
            </dl>
            <div className="mt-7 flex flex-wrap gap-3">
              {office.mapUrl ? (
                <a href={office.mapUrl} rel="noopener noreferrer" target="_blank" className="btn btn-navy">
                  Google reviews &amp; directions
                </a>
              ) : null}
              <Link href="/book-consultation" className="btn btn-ghost">
                Book ahead
              </Link>
            </div>
          </address>
        </div>
      </Section>

      {/* ===================== WHAT WE HANDLE ===================== */}
      <Section tone="alt">
        <SectionHeading eyebrow="What we handle" title={`What can our ${office.city} office help you with?`} />
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {MAIN.map(([href, label], i) => (
            <li key={href}>
              <Link href={href} className="card group block h-full p-6 transition-transform hover:-translate-y-0.5">
                <span className="font-serif text-xl text-ink-900">{label}</span>
                <span className="mt-2 block text-ink-600 text-pretty">{services[i]}</span>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-500">
                  Read the guide <span aria-hidden="true">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm font-semibold uppercase tracking-[0.12em] text-ink-500">Also</p>
        <ul className="mt-3 flex flex-wrap gap-2.5">
          {ALSO.map(([href, label]) => (
            <li key={href}>
              <Link
                href={href}
                className="tap inline-flex items-center rounded-full border border-rule bg-paper px-4 text-sm text-ink-700 transition-colors hover:border-gold-500 hover:text-ink-900"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* ===================== LOCAL STEPS ===================== */}
      <Section tone="paper">
        <SectionHeading eyebrow={local.eyebrow} title={local.title} />
        <dl className="mt-10 grid gap-x-10 gap-y-7 sm:grid-cols-2">
          {local.items.map((item) => (
            <div key={item.term} className="border-l-2 border-gold-500/60 pl-5">
              <dt className="font-serif text-xl">{item.term}</dt>
              <dd className="mt-1.5 text-ink-600 text-pretty">{item.body}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* ===================== BEFORE YOU COME ===================== */}
      <Section tone="alt">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Before you come in" title="What should you bring?" />
            <ul className="mt-8 space-y-3">
              {bring.map((b) => (
                <li key={b} className="flex gap-3 text-ink-600 text-pretty">
                  <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow={aside.eyebrow} title={aside.title} />
            <div className="mt-6 space-y-4 text-ink-600 text-pretty">
              {aside.body}
              <p>
                Closer to {other.city}? Our{' '}
                <Link href={other.href} className={a}>
                  {other.city} office
                </Link>{' '}
                handles the same cases.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* ============================ FAQ ============================ */}
      <Section tone="paper">
        <SectionHeading eyebrow="Questions" title={`What do people ask about our ${office.city} office?`} />
        <div className="mt-10">
          <FAQ items={faqs} />
        </div>
        <ReviewedBy updated="December 2026" />
      </Section>

      <CTASection
        title={`Come and see us in ${office.city}`}
        subtitle={site.consult.promise}
        page={page}
        service={SERVICE.VISIT_VISA}
        waMessage={`Hi, I’d like to book a consultation at your ${office.city} office.`}
      />
    </>
  );
}
