import Link from 'next/link';
import type { Metadata } from 'next';
import { WhatsAppCta } from '@/components/WhatsAppCta';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';
import { OfferBar } from '@/components/OfferBar';
import { OFFER, offerIsOn } from '@/lib/offer';
import { waHref } from '@/lib/wa';
import { getWhatsAppChannel } from '@/lib/wa-channel';
import { DestinationGrid } from '@/components/DestinationGrid';
import { HeroSkyline } from '@/components/HeroSkyline';
import { HomeVisitVisa } from '@/components/HomeVisitVisa';
import { FounderFeature } from '@/components/FounderFeature';
import { SocialProof } from '@/components/SocialProof';
import { SplitSection, FAQ, Icon, type IconName } from '@/components/ui';
import { site, leadLawyer } from '@/lib/site';
import { latestPerGuide } from '@/lib/blog';
import { FEE, FEES_PAGE_DATE, cad } from '@/lib/official-fees';

/** The visit visa section shows IRCC's live waiting time. */
export const revalidate = 21600;

export const metadata: Metadata = {
  // Keyword first, then the short brand like every other page: Bing's URL
  // inspection flagged the 73-character version with the full name as "title
  // too long", and Google cuts at ~60 anyway. The full name still reaches both
  // as the site name via the WebSite JSON-LD and og:site_name. "Canadian
  // immigration lawyers in Pakistan" is the query this page already ranks for.
  title: { absolute: 'Canadian Immigration Lawyers in Pakistan | Tashfeen' },
  description:
    'Canadian immigration lawyers in Pakistan for visit visas, refusals, work permits, study and Express Entry. Offices in Lahore & Islamabad. Free consultation.',
  alternates: { canonical: '/' },
};

/** In-copy links in the hero: readable on the dark field, still plainly links. */
const HERO_LINK =
  'font-medium text-white underline decoration-gold-400/60 underline-offset-4 transition-colors hover:decoration-gold-300';

/** The hero's trust row, worded as on the firm's banner. */
const HERO_POINTS: [IconName, string][] = [
  ['scale', 'Lawyer-led guidance'],
  ['users', 'Personalised support'],
  ['doc', 'End-to-end application help'],
  ['pin', 'Offices in Islamabad & Lahore'],
];

const SERVICES = [
  {
    href: '/canada-visit-visa',
    icon: 'visit' as const,
    kicker: 'Canada · TRV',
    title: 'Canada Visit Visa',
    body: 'For tourism, family and short business trips. We check your papers against Canada’s checklist for Pakistan before you apply.',
    cta: 'What it actually takes',
  },
  {
    href: '/canada-visa-refused',
    icon: 'refused' as const,
    kicker: 'Refusals · Judicial Review',
    title: 'Your visa was refused',
    body: 'A refusal is not the end of it. Get your GCMS notes, find the real reason, and know whether reapplying or the Federal Court is your move.',
    cta: 'Start here',
  },
  {
    href: '/work-permit-canada',
    icon: 'permit' as const,
    kicker: 'Canada · No job offer needed',
    title: 'C11 Work Permit',
    body: 'You do not need a job offer to work in Canada. If you own a business or you are self-employed, there is a route most agents in Pakistan don’t know how to file.',
    cta: 'See if it fits you',
  },
];

const WHY = [
  ['A lawyer reviews your file', 'Not a salesperson working to a target — someone qualified who reads your case.'],
  ['We tell you when not to apply', 'A weak application filed today is a refusal on your record for years.'],
  ['You can check us', 'Named people, real offices on two continents. Verify us before you pay anyone.'],
  ['Honest before you pay', 'We tell you whether your case is strong before you owe us a rupee.'],
];

/** The scrolling strip under the hero — every link a real guide. */
const TICKER: [string, string][] = [
  ['/express-entry', 'Express Entry'],
  ['/pnp', 'Provincial nomination'],
  ['/study-in-canada/study-permit', 'Study permits'],
  ['/work-permits', 'Work permits'],
  ['/work-permits/canada-work-visa-pakistan', 'Canada work visa price'],
  ['/work-permit-canada', 'C11 work permit'],
  ['/canada-visit-visa', 'Visit visas'],
  ['/visitor-visa/super-visa', 'Super Visa'],
  ['/family-sponsorship/spouse-partner', 'Spouse sponsorship'],
  ['/work-permits/post-graduation', 'Post-graduation work permit'],
  ['/refusals/judicial-review', 'Judicial review'],
  ['/refusals/gcms-notes', 'GCMS notes'],
  ['/tools/crs-calculator', 'CRS calculator'],
  ['/uk/visit-visa-pakistan', 'UK visit visa'],
  ['/uk', 'United Kingdom'],
  ['/usa/visit-visa-pakistan', 'USA visit visa'],
  ['/visit-visa/turkey', 'Turkey visa'],
  ['/visit-visa/australia', 'Australia visit visa'],
  ['/usa', 'United States'],
  ['/europe', 'Europe & Schengen'],
  ['/europe/denmark-startup-visa', 'Start-up Denmark'],
  ['/europe/denmark-visit-visa', 'Denmark visit visa'],
  ['/europe/italy-visa-pakistan', 'Italy visa'],
];

const STEPS = [
  ['Tell us where you are', 'On WhatsApp, by phone, or at our Lahore or Islamabad office — wherever is easiest for you.'],
  ['A lawyer reads your history', 'Refusals, gaps, funds, the awkward parts. The things agents skip are where files fail.'],
  ['You get it in writing', 'Which route fits, what is weak, and what it would take — a written summary, free.'],
  ['Then you decide', 'Only then do fees come up, in writing. If the honest answer is “not yet”, that is what you hear.'],
];

/** "Every route, explained" — the guides people search for, grouped the way they ask. */
const GUIDES: { heading: string; href: string; links: [string, string][] }[] = [
  {
    heading: 'Permanent residence',
    href: '/canada-immigration-from-pakistan',
    links: [
      ['/express-entry', 'Express Entry'],
      ['/express-entry/federal-skilled-worker', 'Federal Skilled Worker'],
      ['/pnp', 'Provincial Nominee Programs'],
      ['/pnp/ontario', 'Ontario (OINP)'],
      ['/atlantic-immigration-program', 'Atlantic Immigration Program'],
      ['/business-immigration', 'Business & investment'],
    ],
  },
  {
    heading: 'Work in Canada',
    href: '/work-permits',
    links: [
      ['/work-permits/lmia', 'LMIA work permits'],
      ['/work-permit-canada', 'C11 work permit (own business)'],
      ['/work-permits/spousal-open-work-permit', 'Spousal open work permit'],
      ['/work-permits/post-graduation', 'Post-graduation work permit'],
      ['/work-permits/lmia-exempt', 'LMIA-exempt permits'],
    ],
  },
  {
    heading: 'Study in Canada',
    href: '/study-in-canada',
    links: [
      ['/study-in-canada/study-permit', 'Study permits'],
      ['/study-in-canada/proof-of-funds', 'Proving your funds'],
      ['/study-in-canada/provincial-attestation-letter', 'Provincial attestation letter'],
      ['/study-in-canada/refusals', 'Study permit refusals'],
      ['/study-in-canada/study-to-permanent-residence', 'From study to PR'],
    ],
  },
  {
    heading: 'Family & visits',
    href: '/family-sponsorship',
    links: [
      ['/family-sponsorship/spouse-partner', 'Sponsor a spouse or partner'],
      ['/family-sponsorship/parents-grandparents', 'Parents & grandparents'],
      ['/visitor-visa/super-visa', 'Super Visa'],
      ['/canada-visit-visa', 'Canada visit visa'],
      ['/visitor-visa/invitation-letter', 'Invitation letters'],
    ],
  },
  {
    heading: 'After a refusal',
    href: '/canada-visa-refused',
    links: [
      ['/canada-visa-refused', 'What to do after a refusal'],
      ['/refusals/gcms-notes', 'Get the officer’s notes'],
      ['/refusals/re-applying', 'Re-applying'],
      ['/refusals/judicial-review', 'Judicial review'],
      ['/refusals/misrepresentation', 'Misrepresentation findings'],
    ],
  },
  {
    heading: 'Europe, UK & USA',
    href: '/europe',
    links: [
      ['/europe/schengen-visa-pakistan', 'Schengen visa from Pakistan'],
      ['/europe/italy-visa-pakistan', 'Italy visa from Pakistan'],
      ['/europe/denmark-startup-visa', 'Start-up Denmark (founders)'],
      ['/europe/denmark-visit-visa', 'Denmark visit visa'],
      ['/uk/visit-visa-pakistan', 'UK visit visa from Pakistan'],
      ['/uk/visa-fees-pakistan', 'UK visa fees'],
      ['/uk', 'UK work and other visas'],
      ['/usa/visit-visa-pakistan', 'USA visit visa from Pakistan'],
      ['/visit-visa/turkey', 'Turkey visa price and documents'],
      ['/visit-visa/australia', 'Australia visit visa'],
      ['/visit-visa/japan', 'Japan visit visa'],
      ['/usa', 'US investor, work and green card routes'],
    ],
  },
];

const TOOLS = [
  ['/tools/crs-calculator', 'CRS calculator', 'Your Express Entry score, line by line.'],
  ['/tools/fsw-67-calculator', 'FSW 67-point calculator', 'Do you clear the Federal Skilled Worker pass mark?'],
  ['/tools/clb-converter', 'Score to CLB converter', 'IELTS, CELPIP, PTE, TEF or TCF — what your result is worth.'],
  ['/tools/work-permit-eligibility', 'Work without a job offer', 'Whether the owner-operator route is worth a closer look.'],
  ['/tools/visit-visa-refusal-risk', 'Visit visa risk check', 'The weak spots an officer will see in your visit application.'],
];

/** Offices with a confirmed address, each with its own landing page. */
const OFFICE_PAGES: Record<string, string> = {
  Lahore: '/immigration-consultant-lahore',
  Islamabad: '/immigration-consultant-islamabad',
};
/** Link text uses the words people search for each city. */
const OFFICE_LINK_TEXT: Record<string, string> = {
  Lahore: 'Canada visa consultants in Lahore',
  Islamabad: 'Immigration consultants in Islamabad',
};
const OFFICES = site.offices
  .filter((o) => o.address && OFFICE_PAGES[o.city])
  .map((o) => ({ ...o, page: OFFICE_PAGES[o.city]! }));

/** Plain-text answers: rendered on the page AND emitted as FAQPage JSON-LD. */
const HOME_FAQS = [
  {
    q: 'What do I need for a Canada visit visa from Pakistan?',
    a: 'Your passport and old passports, a copy of your CNIC, the family information form, twelve months of bank statements, proof of your job or business, and a travel plan. Add an invitation letter if you are visiting someone. The list is Canada’s checklist for people applying through Islamabad.',
  },
  {
    q: 'How much does a Canada visit visa cost from Pakistan?',
    a: `Canada charges ${cad(FEE.visitorVisa + FEE.biometrics)} for one adult: ${cad(FEE.visitorVisa)} for the visa and ${cad(FEE.biometrics)} for fingerprints and a photo, on its fee list of ${FEES_PAGE_DATE}. You do not get it back if you are refused. Our own fee is separate, and we tell you what it is before you decide.`,
  },
  {
    q: 'Is the consultation really free?',
    a: 'Yes. It costs nothing, you owe nothing unless you decide to go ahead, and you leave with a written summary of where you stand — including if the honest answer is not to apply yet.',
  },
  {
    q: 'Can you guarantee me a visa?',
    a: 'No, and neither can anyone else. A visa officer decides every application. Anyone promising a guaranteed visa is either mistaken or lying to you.',
  },
  {
    q: 'Do you only handle Canada?',
    a: 'Canada is what we file most, but we also handle the United Kingdom, the United States and Europe, including Schengen visit visas and Start-up Denmark for founders — and we will tell you plainly which destination actually fits your profile.',
  },
  {
    q: 'I live in Saudi Arabia, the UAE or Qatar. Can you still help?',
    a: 'Yes. Many of our clients apply from the Gulf. Consultations can be held remotely, and we handle the Pakistan side of your paperwork while you stay where you are.',
  },
  {
    q: 'I live in Karachi. Do you have an office there?',
    a: 'No. Our Pakistan offices are in Lahore and Islamabad, and we work with clients in Karachi remotely. The consultation is free either way.',
  },
  {
    q: 'I was refused before. Is it worth applying again?',
    a: 'Sometimes — but never by sending the same file again. The first step is finding out the real reason, usually from the officer’s GCMS notes. Then you know whether to fix and re-apply, or challenge the decision.',
  },
  {
    q: 'How do I know you are not a scam?',
    a: 'Check us before you pay — that is our advice about anyone. Visit our offices in Lahore or Islamabad, ask for the licence number of the lawyer reviewing your file, and look it up yourself.',
  },
];

export default async function HomePage() {
  const lead = leadLawyer();
  const { digits } = await getWhatsAppChannel();

  return (
    <>
      {offerIsOn() ? (
        <OfferBar href={waHref({ service: 'GENERAL', page: 'offer-bar', message: OFFER.waMessage }, digits)} />
      ) : null}

      {/* ============================= HERO =============================
          Laid out after the firm's banner (Nov 2026): copy on the left, the
          consultation photo on the right. The photo is cut from that banner
          with its baked-in text left out — every word here is page text. */}
      <section className="relative overflow-hidden bg-hero text-white">
        {/* A band above the copy on phones; the right half from lg up. The
            fades melt it into the hero field in either theme. */}
        <div className="relative h-60 sm:h-80 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[46%]">
          <picture>
            {/* Phones get the drawing below instead: this empty source keeps
                them from downloading a photo they never see. */}
            <source media="(max-width: 639px)" srcSet="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" />
            <img
              src="/home/hero-consultation-720.webp"
              srcSet="/home/hero-consultation-480.webp 480w, /home/hero-consultation-720.webp 720w, /home/hero-consultation-847.webp 847w"
              // From lg the photo is cropped to the hero's height, so it renders
              // wider than its column — always take the full-size file there.
              sizes="(min-width: 1024px) 847px, 100vw"
              width={847}
              height={897}
              alt="Canadian immigration consultation and visa guidance at Tashfeen Immigration Solutions"
              fetchPriority="high"
              decoding="async"
              // `!` because the unlayered `img { height: auto }` reset in
              // globals.css beats a plain h-full.
              className="!h-full w-full object-cover object-[60%_62%] lg:object-center"
            />
          </picture>
          <HeroSkyline className="absolute inset-x-0 top-0 !h-[calc(100%-8px)] w-full sm:hidden" />
          <div aria-hidden="true" className="hero-photo-fade-y absolute -inset-x-px inset-y-0 lg:hidden" />
          <div aria-hidden="true" className="hero-photo-fade-x absolute inset-0 hidden lg:block" />
        </div>

        <div className="relative mx-auto -mt-6 max-w-6xl px-4 pb-20 sm:pb-24 lg:mt-0 lg:py-16">
          <div className="lg:max-w-[34rem] xl:max-w-[38rem]">
            <p className="flex items-center gap-3 text-sm font-semibold text-white sm:text-base">
              <span aria-hidden="true" className="h-4 w-[3px] shrink-0 -skew-x-12 rounded-full bg-gold-400" />
              Your Canadian Immigration Journey Starts with the Right Guidance
            </p>
            {/* The place line is part of the same H1, set smaller on a gold
                band, so the heading carries the full phrase without becoming
                a wall of display type. The min-heights hold the height the
                heading has in Fraunces at phone widths: the fallback font can
                wrap to one line fewer, and the text below jumped on the swap. */}
            <h1 className="display-1 mt-5 max-[400px]:min-h-[15.4rem] min-[401px]:max-[424px]:min-h-[13.1rem] lg:!text-[3rem] lg:!leading-[1.05] xl:!text-[3.3rem]">
              Canadian Immigration Lawyers in Pakistan
              <span className="sr-only"> – </span>
              <span className="mt-4 block">
                <span className="inline-block rounded-md bg-gold-500 px-3 py-1.5 text-[0.5em] leading-snug text-[#0d1b2b] shadow-[0_10px_24px_-14px_rgba(163,130,63,0.9)]">
                  Trusted Guidance in Islamabad &amp; Lahore
                </span>
              </span>
            </h1>

            <div className="mt-7 max-w-2xl space-y-4 text-[1.02rem] leading-relaxed text-ink-200 text-pretty">
              <p>
                Planning to study, work, visit, or build a new life in Canada? Tashfeen Immigration
                Solutions helps individuals, families, students, and business owners across{' '}
                <Link prefetch={false} href="/immigration-consultant-islamabad" className={HERO_LINK}>Islamabad</Link>,
                Rawalpindi,{' '}
                <Link prefetch={false} href="/immigration-consultant-lahore" className={HERO_LINK}>Lahore</Link>, and
                Pakistan explore Canadian immigration pathways with greater confidence.
              </p>
              <p>
                Our lawyer-led team provides personalised support for{' '}
                <Link prefetch={false} href="/canada-immigration-from-pakistan" className={HERO_LINK}>Canada permanent residence</Link>,{' '}
                <Link prefetch={false} href="/express-entry" className={HERO_LINK}>Express Entry</Link>,{' '}
                <Link prefetch={false} href="/pnp" className={HERO_LINK}>Provincial Nominee Programs (PNPs)</Link>,{' '}
                <Link prefetch={false} href="/study-in-canada/study-permit" className={HERO_LINK}>study permits</Link>,{' '}
                <Link prefetch={false} href="/work-permits" className={HERO_LINK}>work permits</Link>,{' '}
                <Link prefetch={false} href="/canada-visit-visa" className={HERO_LINK}>visit visas</Link>,{' '}
                <Link prefetch={false} href="/family-sponsorship" className={HERO_LINK}>family sponsorship</Link>, and{' '}
                <Link prefetch={false} href="/business-immigration" className={HERO_LINK}>business immigration</Link>.
              </p>
            </div>

            <ul className="mt-8 grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-4 lg:grid-cols-2">
              {HERO_POINTS.map(([icon, label]) => (
                <li key={label} className="flex items-center gap-2.5 text-sm font-medium leading-snug text-white">
                  <Icon name={icon} className="h-7 w-7 shrink-0 text-gold-300" />
                  {label}
                </li>
              ))}
            </ul>

            <div className="hero-rise hero-rise-2 mt-9 flex flex-wrap items-center gap-3">
              {/* The firm's Google Form was meant to go here, but it made visitors
                  sign in to Google before it opened (Nov 2026) — and its answers
                  never reach the CRM. /book-consultation does both jobs. */}
              <Link href="/book-consultation" className="btn btn-gold">
                Get Your Free Immigration Assessment
                <span aria-hidden="true">→</span>
              </Link>
              <WhatsAppCta
                variant="ghost"
                intent={{
                  service: 'GENERAL',
                  page: 'home',
                  targetCountry: 'Canada',
                  message: 'Hi, I’d like to ask about immigrating to Canada.',
                }}
              >
                Start on WhatsApp
              </WhatsAppCta>
            </div>
          </div>
        </div>
      </section>

      {/* ========================= ROUTE TICKER =========================
          Every route we handle, drifting past under the hero — the quickest
          way to show breadth without another grid. Plain links (crawlable);
          the second copy that makes the loop seamless is hidden from
          assistive tech and the tab order. Pauses on hover/focus, and stops
          entirely under reduced motion (globals.css). */}
      <nav aria-label="Popular routes" className="ticker overflow-hidden border-b border-rule bg-paper-alt">
        <div className="ticker-track py-3.5">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1 ? true : undefined}>
              {TICKER.map(([href, label]) => (
                <li key={href} className="flex items-center">
                  <Link prefetch={false}
                    href={href}
                    tabIndex={copy === 1 ? -1 : undefined}
                    className="whitespace-nowrap px-5 text-sm font-medium text-ink-600 transition-colors hover:text-gold-600"
                  >
                    {label}
                  </Link>
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-gold-500" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </nav>

      {/* ===================== SERVICES OVERVIEW =====================
          The plain summary of what we handle, straight under the hero — for
          the reader who wants the scope before the detail. */}
      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:py-24 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-16">
          <div>
            <p className="eyebrow">Our services</p>
            <h2 className="mt-4 font-serif text-3xl leading-tight text-balance sm:text-4xl">
              Canadian Visa &amp; Immigration Services in Islamabad and Across Pakistan
            </h2>
          </div>
          <div className="mt-8 space-y-4 text-[1.05rem] leading-relaxed text-ink-600 text-pretty lg:mt-10">
            <p>
              At Tashfeen Immigration Solutions, we understand that every Canadian visa or immigration
              application involves different requirements. Our team assists applicants with
              understanding eligibility, preparing supporting documentation, and navigating the
              applicable immigration process.
            </p>
            <p>
              Whether your goal is a visit to Canada, permanent residence, higher education, employment, family
              reunification, or business opportunities, we focus on providing clear information,
              professional support, and realistic expectations.
            </p>
            {/* These two closed the hero in the firm's copy; the banner layout
                keeps the hero to its first two paragraphs, so they sit here. */}
            <p>
              We believe every immigration journey deserves careful attention, realistic advice, and
              a clear understanding of the requirements. From reviewing your circumstances and
              identifying suitable immigration options to explaining documentation requirements and
              possible challenges, our goal is to help you make informed decisions about your future.
            </p>
            <p>
              Whether you are applying for the first time or need guidance{' '}
              <Link prefetch={false} href="/canada-visa-refused" className="font-medium text-ink-900 underline decoration-gold-500/60 underline-offset-4 hover:decoration-gold-600">
                after a visa refusal
              </Link>
              , start with a free consultation to understand your available options and the next
              steps.
            </p>
            <p className="font-semibold text-ink-900">
              Speak with our team today and take the first step toward understanding your Canadian
              immigration options.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <WhatsAppCta
                intent={{
                  service: 'GENERAL',
                  page: 'home-services',
                  targetCountry: 'Canada',
                  message: 'Hi, I’d like to speak with your team about my Canadian immigration options.',
                }}
              >
                Speak with our team
              </WhatsAppCta>
              <Link href="/book-consultation" className="btn btn-ghost">
                Book a consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ======================== VISIT VISAS ======================== */}
      <HomeVisitVisa />

      {/* ======================== SOCIAL PROOF ========================
          The firm's real reach (~890K followers) — the strongest trust signal
          it has, and one the site never showed. */}
      <SocialProof />

      {/* ===================== GLOBAL DESTINATIONS ===================== */}
      <section className="cv-auto bg-paper">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:py-24">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">Global destinations</p>
              <h2 className="display-2 mt-4 max-w-2xl">Opportunity has more than one address</h2>
            </div>
            <p className="max-w-sm text-ink-600 text-pretty">
              Canada is what we file most, and it is where our Canadian office is. The
              other routes are real too — we will tell you plainly which one fits.
            </p>
          </div>
          <div className="mt-12">
            <DestinationGrid />
          </div>
        </div>
      </section>

      {/* ========================= TRUST STRIP ========================= */}
      <section className="border-y border-rule bg-paper-alt">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <p className="text-ink-700 text-pretty">
            {lead ? (
              <>
                Every case is reviewed by a qualified lawyer —{' '}
                <strong className="font-semibold text-ink-900">{lead.name}</strong>
                {lead.credential ? `, ${lead.credential}` : ''}.
              </>
            ) : (
              <>
                Every case is reviewed by a qualified lawyer — not an agent, and not a call centre.
                Someone who will read your file and tell you the truth about it.
              </>
            )}
          </p>
          <Link prefetch={false}
            href="/about/our-team"
            className="mt-3 tap shrink-0 font-semibold text-accent-500 link-underline sm:mt-0"
          >
            Meet the team →
          </Link>
        </div>
      </section>

      {/* =========================== SERVICES ===========================
          Split layout: the heading sits BESIDE the cards and stays put as they
          scroll, rather than sitting on top of yet another three-up grid. This
          is the section that most made the page read as a template — the same
          heading-over-grid silhouette repeated down the page. Below lg it
          collapses back to the stacked order, which is correct on a phone. */}
      <section className="mx-auto max-w-6xl px-4 py-24 sm:py-32">
        <SplitSection
          aside={
            <>
              <p className="eyebrow">What we do</p>
              <h2 className="display-2 mt-4">The routes we file most — and file well</h2>
              <p className="lede mt-4">
                We don’t list fifty services to look big. These are the cases we handle every week.
              </p>
            </>
          }
        >
        <div className="grid gap-6 sm:grid-cols-2">
          {SERVICES.map((s) => (
            <Link prefetch={false} key={s.href} href={s.href} className="card group flex flex-col p-7">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-50 text-gold-600 ring-1 ring-gold-500/20">
                <ServiceIcon name={s.icon} />
              </span>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.15em] text-gold-600">
                {s.kicker}
              </p>
              <h3 className="display-3 mt-2">{s.title}</h3>
              <p className="mt-3 flex-1 text-ink-600 text-pretty">{s.body}</p>
              <span className="mt-6 inline-flex items-center gap-1.5 font-semibold text-ink-900 transition-colors group-hover:text-gold-600">
                {s.cta}
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
              </span>
            </Link>
          ))}
        </div>
        </SplitSection>

        {/* Start-here banner: the one page that answers the question most
            visitors arrive with. */}
        <Link prefetch={false}
          href="/canada-immigration-from-pakistan"
          className="card group mt-14 flex flex-col gap-4 p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-600">New to all of this? Start here</p>
            <p className="mt-2 font-serif text-2xl text-balance sm:text-3xl">
              How to immigrate to Canada from Pakistan — every route on one page
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-ink-900 transition-colors group-hover:text-gold-600">
            Read the guide
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
          </span>
        </Link>

        {/* Europe banner: Denmark had no place on the homepage outside the
            blog strip (owner, 23 Nov 2026). Same shape as the banner above. */}
        <Link prefetch={false}
          href="/europe/denmark-startup-visa"
          className="card group mt-6 flex flex-col gap-4 p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-600">Europe · Denmark</p>
            <p className="mt-2 font-serif text-2xl text-balance sm:text-3xl">
              Start-up Denmark: a Danish residence and work permit for founders
            </p>
            <p className="mt-2 text-ink-600 text-pretty">
              For innovative, scalable companies. An expert panel scores the business first; restaurants,
              shops and trading firms are excluded.
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-ink-900 transition-colors group-hover:text-gold-600">
            How it works
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
          </span>
        </Link>
      </section>

      {/* ========================= HOW IT WORKS ========================= */}
      <section className="cv-auto reveal border-y border-rule bg-paper-alt">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:py-24">
          <div className="max-w-2xl">
            <p className="eyebrow">How it works</p>
            <h2 className="display-2 mt-4">From first message to a straight answer</h2>
          </div>
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map(([title, body], i) => (
              <li key={title} className="card relative flex flex-col overflow-hidden p-7">
                <span aria-hidden="true" className="step-numeral font-serif text-6xl leading-none">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-5 font-serif text-xl">{title}</h3>
                <p className="mt-2.5 flex-1 text-ink-600 text-pretty">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============================ FOUNDER ============================
          The firm's founder, photographed at the Lahore office — the one face
          on the site, and the answer to "who is actually behind this?". */}
      <section className="cv-auto reveal relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 py-24 sm:py-32">
          <FounderFeature />
        </div>
      </section>

      {/* ===================== CREDIBILITY BAND =====================
          Given real weight rather than treated as a footnote strip. For an
          audience that has been warned about immigration scams their whole
          lives, "real doors on two continents" is the strongest thing this
          page says — it was previously the quietest element on it. Bigger
          numerals, more air, and a rule that reads as a deliberate divider
          rather than a leftover border. */}
      <section className="cv-auto relative overflow-hidden bg-navy text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:py-24">
          <div className="grid gap-10 sm:grid-cols-3 sm:gap-8">
            {[
              ['3', 'offices', 'Lahore, Islamabad & Mississauga — real doors, not a mailbox.'],
              ['4', 'countries', 'Canada, the USA, the UK and Europe — plus investor routes, one firm.'],
              ['Free', 'consultation', 'And a written summary of where you stand, before money is discussed.'],
            ].map(([big, small, desc]) => (
              <div key={small as string} className="border-t-2 border-gold-500/70 pt-5">
                <p className="font-serif text-5xl leading-none text-gold-300 sm:text-6xl">{big}</p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-ink-300">
                  {small}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-ink-200 text-pretty">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== EVERY ROUTE, EXPLAINED =====================
          The homepage linked to 11 pages before this — so the 70-odd guides
          behind it got almost none of its weight, and a visitor who didn't
          use the menu never found them. Grouped the way people ask. */}
      <section className="cv-auto reveal mx-auto max-w-6xl px-4 py-24 sm:py-28">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">Free guides</p>
            <h2 className="display-2 mt-4">Every route, explained in plain language</h2>
          </div>
          <p className="max-w-sm text-ink-600 text-pretty">
            What each route asks of you, how it runs, and where applications from Pakistan go wrong —
            written by people who file them.
          </p>
        </div>
        <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {GUIDES.map((g) => (
            <div key={g.heading}>
              <h3 className="border-b border-rule pb-3 font-serif text-xl">
                <Link prefetch={false} href={g.href} className="transition-colors hover:text-gold-600">
                  {g.heading}
                </Link>
              </h3>
              <ul className="mt-2">
                {g.links.map(([href, label]) => (
                  <li key={href}>
                    <Link prefetch={false} href={href} className="tap text-[0.95rem] text-ink-600 transition-colors hover:text-gold-600">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ======================= FROM THE BLOG =======================
          The dated layer: what changed this month, each post handing on to a
          guide above. A homepage link is also the fastest way for a new post
          to be crawled. */}
      <section className="cv-auto border-t border-rule">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:py-24">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow">From the blog</p>
              <h2 className="display-2 mt-4">What just changed</h2>
            </div>
            <Link prefetch={false} href="/blog" className="font-semibold text-accent-500 link-underline">
              All posts →
            </Link>
          </div>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {latestPerGuide(3).map((p) => (
              <li key={p.slug}>
                <Link prefetch={false} href={`/blog/${p.slug}`} className="card group flex h-full flex-col p-6 transition-transform hover:-translate-y-0.5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-600">
                    {p.topic} · {new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${p.published}T00:00:00Z`))}
                  </p>
                  <h3 className="mt-3 font-serif text-xl leading-snug text-balance">{p.title}</h3>
                  <span className="mt-auto pt-4 text-sm font-semibold text-accent-500">Read the post →</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ========================== FREE TOOLS ========================== */}
      <section className="cv-auto reveal border-y border-rule bg-paper-alt">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:py-24">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow">Free tools</p>
              <h2 className="display-2 mt-4">Run the numbers yourself</h2>
            </div>
            <Link prefetch={false} href="/tools" className="tap shrink-0 font-semibold text-accent-500 link-underline">
              All tools →
            </Link>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {TOOLS.map(([href, title, body]) => (
              <Link prefetch={false} key={href} href={href} className="card group flex flex-col p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-50 text-gold-600 ring-1 ring-gold-500/20">
                  <Icon name="calculator" className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-serif text-lg leading-snug">{title}</h3>
                <p className="mt-2 flex-1 text-sm text-ink-600 text-pretty">{body}</p>
                <span className="mt-4 text-sm font-semibold text-ink-900 transition-colors group-hover:text-gold-600">
                  Open →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ======================= HONESTY BLOCK ======================= */}
      <section className="cv-auto mx-auto max-w-6xl px-4 py-20 sm:py-24">
        <div className="card overflow-hidden md:grid md:grid-cols-5">
          <div className="border-b border-rule bg-paper-alt p-8 md:col-span-2 md:border-b-0 md:border-r md:p-10">
            <p className="eyebrow">The honest bit</p>
            <h2 className="mt-4 font-serif text-3xl leading-tight text-balance">
              “Can you guarantee me a visa?”
            </h2>
            <p className="mt-5 font-serif text-2xl text-gold-600">No. And neither can anyone else.</p>
          </div>
          <div className="p-8 md:col-span-3 md:p-10">
            <p className="text-ink-600 text-pretty">
              Your visa is decided by a visa officer. No consultant in Pakistan — including us — can
              overrule that officer, and anyone who tells you otherwise is either lying to you or
              about to.
            </p>
            <p className="mt-4 text-ink-600 text-pretty">
              What we <em>can</em> do: tell you honestly whether your case is strong, fix what’s weak
              before it’s filed, and put it in front of that officer properly. And if we don’t think
              you’ll succeed, we’ll say so — before you’ve paid us anything.
            </p>
            <Link prefetch={false}
              href="/no-guarantee-policy"
              className="mt-6 tap font-semibold text-accent-500 link-underline"
            >
              Read our no-guarantee policy →
            </Link>
            <p className="mt-4 text-ink-600 text-pretty">
              Choosing between firms?{' '}
              <Link prefetch={false} href="/canadian-immigration-lawyer-pakistan" className="font-semibold text-accent-500 link-underline">
                How to check any Canadian immigration lawyer in Pakistan
              </Link>{' '}
              — including us.
            </p>
          </div>
        </div>
      </section>

      {/* ========================== WHY US ========================== */}
      <section className="cv-auto border-t border-rule bg-paper-alt">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:py-24">
          <div className="max-w-2xl">
            <p className="eyebrow">Why people choose us</p>
            <h2 className="mt-4 font-serif text-3xl text-balance sm:text-4xl">
              The difference is who reads your file
            </h2>
          </div>
          {/* A list, not a <dl>: the check icon and the wrapper div sat
              between <dl> and its <dt>/<dd>, which is invalid markup and the
              one accessibility failure Lighthouse reported on this page. */}
          <ul className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {WHY.map(([term, def]) => (
              <li key={term} className="flex gap-4">
                <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold-500 text-ink-950">
                  <CheckIcon />
                </span>
                <div>
                  <h3 className="font-serif text-xl">{term}</h3>
                  <p className="mt-1.5 text-ink-600 text-pretty">{def}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* =========================== OFFICES ===========================
          Name, address and hours on the homepage, from the same record the
          LocalBusiness JSON-LD uses — consistent NAP is most of local SEO. */}
      <section className="cv-auto reveal mx-auto max-w-6xl px-4 py-24 sm:py-28">
        <div className="max-w-2xl">
          <p className="eyebrow">Visit us</p>
          <h2 className="display-2 mt-4">Real offices you can walk into</h2>
          <p className="lede mt-4">
            In Lahore and Islamabad — and in Mississauga, Canada. Come in, or talk to us from wherever
            you are.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {OFFICES.map((o) => (
            <div key={o.city} className="card flex flex-col p-7 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-600">{o.city} office</p>
              <p className="mt-3 font-serif text-xl leading-snug">{o.address}</p>
              <p className="mt-3 text-sm text-ink-600">{o.hours}</p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                <Link prefetch={false} href={o.page} className="tap font-semibold text-accent-500 link-underline">
                  {OFFICE_LINK_TEXT[o.city]} →
                </Link>
                {o.mapUrl ? (
                  <a href={o.mapUrl} rel="noopener noreferrer" target="_blank" className="tap font-semibold text-ink-700 link-underline">
                    Reviews &amp; directions
                  </a>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================== FAQ ============================== */}
      <section className="cv-auto reveal border-t border-rule bg-paper-alt">
        <div className="mx-auto max-w-4xl px-4 py-20 sm:py-24">
          <p className="eyebrow">Questions</p>
          <h2 className="display-2 mt-4">What people ask us first</h2>
          <div className="mt-10">
            <FAQ items={HOME_FAQS} />
          </div>
        </div>
      </section>

      {/* ========================= FINAL CTA ========================= */}
      <section className="cv-auto relative overflow-hidden bg-hero text-white">
        <MonogramWatermark />
        <div className="relative mx-auto max-w-3xl px-4 py-20 text-center sm:py-24">
          <p className="eyebrow eyebrow--light justify-center">Start with a conversation</p>
          <h2 className="mt-5 font-serif text-3xl leading-tight text-balance sm:text-4xl">
            Find out where you actually stand
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-ink-200 text-pretty">
            The consultation is free. You leave with a written summary of where you stand — what is
            realistically open to you, what isn’t, and what we’d need to see before anyone can say
            more. From a lawyer, not a salesperson.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link href="/book-consultation" className="btn btn-gold">
              Talk to a lawyer — free
              <span aria-hidden="true">→</span>
            </Link>
            <WhatsAppCta
              variant="ghost"
              intent={{
                service: 'GENERAL',
                page: 'home-cta',
                targetCountry: 'Canada',
                message: 'Hi, I’d like to book a consultation.',
              }}
            >
              Ask on WhatsApp
            </WhatsAppCta>
          </div>
        </div>
      </section>

      <WhatsAppFloat
        intent={{
          service: 'GENERAL',
          page: 'home-float',
          message: 'Hi, I’d like some advice about my immigration options.',
        }}
      />
    </>
  );
}

/* ---------------------------------- bits ---------------------------------- */

function MonogramWatermark() {
  return (
    <svg
      viewBox="0 0 128 128"
      aria-hidden="true"
      className="pointer-events-none absolute -right-10 -top-10 h-[26rem] w-[26rem] text-white/[0.03] sm:-right-4"
      fill="currentColor"
    >
      <path d="M14 16 H114 V34 L92 56 H78 L70 104 L64 116 L58 104 L50 56 H36 L14 34 Z" />
    </svg>
  );
}

function ServiceIcon({ name }: { name: 'permit' | 'visit' | 'refused' }) {
  const common = { className: 'h-6 w-6', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  if (name === 'permit')
    return (
      <svg viewBox="0 0 24 24" {...common}>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18" />
      </svg>
    );
  if (name === 'visit')
    return (
      <svg viewBox="0 0 24 24" {...common}>
        <path d="M2 12l19-7-7 19-2.5-8.5L2 12z" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" {...common}>
      <path d="M21 12a9 9 0 1 1-3-6.7M21 4v5h-5" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12l4.5 4.5L19 7" />
    </svg>
  );
}
