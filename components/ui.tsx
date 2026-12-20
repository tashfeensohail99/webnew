import Link from 'next/link';
import type { ReactNode } from 'react';
import { WhatsAppCta } from '@/components/WhatsAppCta';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { SERVICE } from '@/lib/site';
import type { WaIntent } from '@/lib/wa';

/**
 * The premium component library. Every page composes these so the whole site
 * reads as one considered, high-end brand — not a set of documents.
 *
 * Rules baked in: navy + gold, Fraunces display / Inter body, generous space,
 * soft depth, gold used as accent not fill. Server-rendered; the only client JS
 * is the hero's breadcrumb trail, which reads the path (the FAQ uses native
 * <details>). No external images — SVG/CSS only.
 */

/* --------------------------------- Monogram -------------------------------- */

export function MonogramWatermark({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 128 128"
      aria-hidden="true"
      className={`pointer-events-none absolute text-white/[0.035] ${className}`}
      fill="currentColor"
    >
      <path d="M14 16 H114 V34 L92 56 H78 L70 104 L64 116 L58 104 L50 56 H36 L14 34 Z" />
    </svg>
  );
}

/* --------------------------------- PageHero -------------------------------- */

export function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-hero text-white">
      <MonogramWatermark className="-right-10 -top-16 h-[30rem] w-[30rem]" />
      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:py-28">
        <Breadcrumbs />
        {eyebrow ? <p className="eyebrow eyebrow--light">{eyebrow}</p> : null}
        <h1 className="display-1 mt-6 max-w-4xl">{title}</h1>
        {subtitle ? <p className="lede mt-6 max-w-2xl !text-ink-200">{subtitle}</p> : null}
        {children ? <div className="mt-9 flex flex-wrap items-center gap-3">{children}</div> : null}
      </div>
    </section>
  );
}

/* ------------------------------ SectionHeading ----------------------------- */

const headingId = (t: string) => t.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = false,
  id,
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  center?: boolean;
  /**
   * Keeps a section's old anchor when its heading is reworded, so links and
   * bookmarks into the section still land. Without it the id comes from the title.
   */
  id?: string;
}) {
  return (
    <div className={center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {eyebrow ? <p className={`eyebrow ${center ? 'justify-center' : ''}`}>{eyebrow}</p> : null}
      {/* The id is what the contents list links to. Must match scripts/build-sections.mjs. */}
      <h2 id={id ?? (typeof title === 'string' ? headingId(title) : undefined)} className="display-2 mt-4 scroll-mt-24">{title}</h2>
      {subtitle ? <p className="lede mt-4">{subtitle}</p> : null}
    </div>
  );
}

/* ------------------------------- ShortAnswer ------------------------------- */

/**
 * The page's answer in two or three sentences, straight under the hero.
 *
 * Written for a reader in a hurry and for AI answer tools, which quote a short,
 * self-contained passage near the top of a page (GEO plan G01, 17 Nov 2026).
 * Rules for content:
 * - `question` is the page's main question, the way people type it.
 * - The answer runs 40 to 60 words, and its first sentence answers the question.
 * - It restates what the page already says: no new fact or figure, no fee, no promise.
 */
export function ShortAnswer({ question, children }: { question: string; children: ReactNode }) {
  return (
    <section aria-labelledby="short-answer" className="mx-auto max-w-6xl px-4 pt-8">
      <div className="max-w-3xl rounded-2xl border border-rule border-l-[3px] border-l-gold-500 bg-paper p-6 sm:p-7">
        <p className="eyebrow">Short answer</p>
        <h2 id="short-answer" className="mt-3 font-serif text-2xl text-balance text-ink-900">
          {question}
        </h2>
        <p className="mt-3 text-ink-700 text-pretty">{children}</p>
      </div>
    </section>
  );
}

/* -------------------------------- Section ---------------------------------- */

/**
 * A page section.
 *
 * `size` exists because every section on the site carried the identical
 * `py-20 sm:py-28`. Uniform vertical rhythm is a large part of why the site read
 * as a template: with no variation in pace a reader gets no signal about what is
 * a major statement and what is a supporting note — everything arrives at the
 * same volume. Real editorial layouts breathe unevenly on purpose.
 *
 * 'md' is the default and is byte-identical to the old value, so adding this
 * changed nothing on the 77 pages that do not opt in.
 *
 *   sm  a supporting beat — a strip, a caveat, a hand-off
 *   md  the standard section (unchanged)
 *   lg  a major statement that should feel like a chapter break
 */
export function Section({
  children,
  tone = 'paper',
  size = 'md',
  className = '',
}: {
  children: ReactNode;
  tone?: 'paper' | 'alt' | 'navy';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const bg =
    tone === 'navy'
      ? 'bg-navy text-white'
      : tone === 'alt'
        ? 'border-y border-rule bg-paper-alt'
        : 'bg-paper';
  const pad =
    size === 'sm' ? 'py-12 sm:py-16' : size === 'lg' ? 'py-24 sm:py-36' : 'py-20 sm:py-28';
  return (
    <section className={bg}>
      <div className={`mx-auto max-w-6xl px-4 ${pad} ${className}`}>{children}</div>
    </section>
  );
}

/**
 * A heading that sits BESIDE its content rather than above it, sticking as the
 * content scrolls past on large screens.
 *
 * This is the main antidote to the card-grid sameness: the home page carried 15
 * grids across 8 sections, nearly all built as heading-on-top-of-a-grid. Moving
 * the heading into its own column breaks that silhouette and gives long content
 * an anchor that stays visible.
 *
 * It costs nothing on mobile — below lg it collapses back to the ordinary
 * stacked order, which is the right shape on a narrow screen anyway, and the
 * sticky positioning does not apply.
 */
export function SplitSection({ aside, children }: { aside: ReactNode; children: ReactNode }) {
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      <div className="lg:col-span-4">
        {/* top-28 clears the sticky header rather than sliding under it. */}
        <div className="lg:sticky lg:top-28">{aside}</div>
      </div>
      <div className="lg:col-span-8">{children}</div>
    </div>
  );
}

/* ------------------------------- FeatureCard ------------------------------- */

export function FeatureCard({
  icon,
  kicker,
  title,
  children,
  href,
  cta,
}: {
  icon?: ReactNode;
  kicker?: string;
  title: ReactNode;
  children: ReactNode;
  href?: string;
  cta?: string;
}) {
  const inner = (
    <>
      {icon ? (
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-50 text-gold-600 ring-1 ring-gold-500/20">
          {icon}
        </span>
      ) : null}
      {kicker ? (
        <p className={`text-xs font-semibold uppercase tracking-[0.15em] text-gold-600 ${icon ? 'mt-6' : ''}`}>
          {kicker}
        </p>
      ) : null}
      <h3 className={`font-serif text-2xl ${kicker ? 'mt-2' : icon ? 'mt-6' : ''}`}>{title}</h3>
      <div className="mt-3 flex-1 text-ink-600 text-pretty">{children}</div>
      {href && cta ? (
        <span className="mt-6 inline-flex items-center gap-1.5 font-semibold text-ink-900 transition-colors group-hover:text-gold-600">
          {cta}
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
        </span>
      ) : null}
    </>
  );
  if (href) {
    return (
      <Link href={href} className="card group flex flex-col p-7">
        {inner}
      </Link>
    );
  }
  return <div className="card flex flex-col p-7">{inner}</div>;
}

/* --------------------------------- StatBand -------------------------------- */

export function StatBand({ items }: { items: { big: string; label: string; desc: string }[] }) {
  return (
    <section className="bg-navy text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:grid-cols-3">
        {items.map((s) => (
          <div key={s.label} className="border-l-2 border-gold-500/60 pl-5">
            <p className="font-serif text-4xl text-gold-300">{s.big}</p>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-300">{s.label}</p>
            <p className="mt-3 text-sm text-ink-200 text-pretty">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* --------------------------------- Callout --------------------------------- */

export function Callout({ children, title }: { children: ReactNode; title?: ReactNode }) {
  return (
    <div className="card border-l-[3px] border-l-gold-500 p-7 sm:p-8">
      {title ? <p className="font-serif text-2xl text-balance">{title}</p> : null}
      <div className={`text-ink-600 text-pretty [&>p+p]:mt-3 ${title ? 'mt-3' : ''}`}>{children}</div>
    </div>
  );
}

/* ----------------------------------- FAQ ----------------------------------- */

/**
 * Also emits FAQPage JSON-LD for every item whose answer is plain text — the
 * form AI search (ChatGPT, Perplexity, Google's AI answers) and Google parse
 * most reliably. Answers written as JSX (with links) are left out of the
 * markup rather than flattened. One FAQ per page, so one FAQPage per page.
 */
export function FAQ({ items }: { items: { q: string; a: ReactNode }[] }) {
  const plain = items.filter((it): it is { q: string; a: string } => typeof it.a === 'string');
  return (
    <div className="divide-y divide-rule overflow-hidden rounded-2xl border border-rule bg-paper shadow-soft">
      {plain.length ? (
        <script
          type="application/ld+json"
          // Author-written copy from the page itself — no user input.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: plain.map((it) => ({
                '@type': 'Question',
                name: it.q,
                acceptedAnswer: { '@type': 'Answer', text: it.a },
              })),
            }),
          }}
        />
      ) : null}
      {items.map((it, i) => (
        <details key={i} className="group px-6 py-5 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-lg text-ink-900">
            {it.q}
            <span
              aria-hidden="true"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-rule text-gold-600 transition-transform duration-300 group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <div className="mt-3 text-ink-600 text-pretty">{it.a}</div>
        </details>
      ))}
    </div>
  );
}

/* -------------------------------- CTASection ------------------------------- */

export function CTASection({
  eyebrow = 'Start with a conversation',
  title,
  subtitle,
  waMessage = 'Hi, I’d like to book a consultation.',
  page = 'cta',
  service = SERVICE.WORK_PERMIT,
  targetCountry = 'Canada',
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  waMessage?: string;
  page?: string;
  /** Which CRM service an enquiry from this button is tagged with; GENERAL if it is not about one. */
  service?: WaIntent['service'];
  /** The destination an enquiry from this button is tagged with. */
  targetCountry?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-hero text-white">
      <MonogramWatermark className="-left-16 -bottom-20 h-[28rem] w-[28rem]" />
      <div className="relative mx-auto max-w-3xl px-4 py-20 text-center sm:py-24">
        <p className="eyebrow eyebrow--light justify-center">{eyebrow}</p>
        <h2 className="mt-5 font-serif text-3xl leading-tight text-balance sm:text-4xl">{title}</h2>
        {subtitle ? <p className="mx-auto mt-4 max-w-xl text-ink-200 text-pretty">{subtitle}</p> : null}
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href="/book-consultation" className="btn btn-gold">
            Book a consultation
            <span aria-hidden="true">→</span>
          </Link>
          <WhatsAppCta
            variant="ghost"
            intent={{ service, page, targetCountry, message: waMessage }}
          >
            Ask on WhatsApp
          </WhatsAppCta>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- Prose ---------------------------------- */

/** Refined reading column for text-heavy pages (policy, privacy, terms). */
export function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="prose-lux mx-auto max-w-3xl px-4 py-16 sm:py-20">{children}</div>
  );
}

/* ---------------------------------- Icons ---------------------------------- */

export function Icon({ name, className = 'h-6 w-6' }: { name: IconName; className?: string }) {
  const p = {
    className,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    viewBox: '0 0 24 24',
  };
  switch (name) {
    case 'clock':
      return (<svg {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>);
    case 'permit':
      return (<svg {...p}><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18" /></svg>);
    case 'plane':
      return (<svg {...p}><path d="M2 12l19-7-7 19-2.5-8.5L2 12z" /></svg>);
    case 'refresh':
      return (<svg {...p}><path d="M21 12a9 9 0 1 1-3-6.7M21 4v5h-5" /></svg>);
    case 'scale':
      return (<svg {...p}><path d="M12 3v18M7 7h10M6 7l-3 6a3 3 0 0 0 6 0L6 7zM18 7l-3 6a3 3 0 0 0 6 0l-3-6zM8 21h8" /></svg>);
    case 'shield':
      return (<svg {...p}><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3zM9 12l2 2 4-4" /></svg>);
    case 'doc':
      return (<svg {...p}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5zM14 3v5h5M9 13h6M9 17h6" /></svg>);
    case 'globe':
      return (<svg {...p}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.7 3.8 6 3.8 9S14.5 18.3 12 21c-2.5-2.7-3.8-6-3.8-9S9.5 5.7 12 3z" /></svg>);
    case 'building':
      return (<svg {...p}><path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M14 9h4a2 2 0 0 1 2 2v10M3 21h18M8 7h2M8 11h2M8 15h2" /></svg>);
    case 'check':
      return (<svg {...p}><path d="M20 6L9 17l-5-5" /></svg>);
    case 'chat':
      return (<svg {...p}><path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10z" /></svg>);
    case 'star':
      return (<svg {...p}><path d="M12 3l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.8 6.2 21l1.1-6.5L2.6 9.8l6.5-.9L12 3z" /></svg>);
    case 'user':
      return (<svg {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></svg>);
    case 'users':
      return (<svg {...p}><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c0-3.5 3-5.5 6.5-5.5s6.5 2 6.5 5.5M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.8c2.2.6 3.5 2.4 3.5 5.2" /></svg>);
    case 'pin':
      return (<svg {...p}><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>);
    case 'calculator':
      return (<svg {...p}><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01" /></svg>);
    /* Social marks live in components/SocialIcon.tsx — full-colour brand
       tiles, at the firm's request, not stroked glyphs from this set. */
    default:
      return (<svg {...p}><circle cx="12" cy="12" r="9" /></svg>);
  }
}

export type IconName =
  | 'permit' | 'plane' | 'refresh' | 'scale' | 'shield' | 'doc'
  | 'globe' | 'building' | 'check' | 'chat' | 'star' | 'user' | 'users' | 'pin' | 'calculator' | 'clock';
