import Link from 'next/link';
import { timesFor } from '@/components/ApplyFromTimes';
import { WhatsAppCta } from '@/components/WhatsAppCta';
import { FEE, cad, pkr } from '@/lib/official-fees';
import { countries, LATEST, SO_FAR, YEARS, n } from '@/lib/ircc-approvals';
import { SERVICE } from '@/lib/site';

/**
 * The homepage's Canada visit visa section (20 December 2026).
 *
 * 236 of the 278 visit visa agreements signed in the year to that day were for
 * Canada, yet the homepage gave the service one card and the words "visit visa"
 * four times. Rivals' homepages say it 10 to 16 times.
 *
 * Every figure comes from the same sources as /canada-visit-visa, so the two
 * cannot disagree: the fee from lib/official-fees.ts, the waiting time live from
 * IRCC, the approvals from IRCC's open data, and the papers from the Islamabad
 * checklist (IMM 5869, in lib/facts.ts). Keep this short and let that page answer
 * in full; it is the one meant to rank for "canada visit visa from pakistan".
 *
 * Never call the approvals a success rate: IRCC does not publish how many visit
 * visa applications it decided.
 */
const a = 'font-semibold text-accent-500 link-underline';

/** From IMM 5869, the checklist for people applying through Islamabad. */
const PAPERS = [
  'Your passport, every old passport, and a copy of your CNIC.',
  'Twelve months of bank statements that show your balance.',
  'A job letter that grants your leave, or your business papers.',
  'The family information form, completed and signed.',
  'Your travel plan, and an invitation letter if you are visiting someone.',
];

const HELP: [string, string][] = [
  ['We look before you apply', 'Tell us about the trip, the money and any refusal. We say what has to change first.'],
  ['We prepare the file', 'The right forms, Canada’s checklist for Pakistan and a clear covering letter.'],
  ['We are honest about your chances', 'A visa officer decides. If your file is not ready, we tell you to wait.'],
];

const MORE: [string, string][] = [
  ['/visitor-visa/bank-statement', 'How much bank balance?'],
  ['/visitor-visa/invitation-letter', 'Invitation letter'],
  ['/visitor-visa/super-visa', 'Super Visa for parents'],
  ['/tools/visit-visa-refusal-risk', 'Check your refusal risk'],
  ['/refusals/re-applying', 'Applying again after a refusal'],
  ['/canada-visa-ratio-pakistan', 'Canada visa ratio'],
];

const ELSEWHERE: [string, string][] = [
  ['/uk/visit-visa-pakistan', 'UK'],
  ['/europe/schengen-visa-pakistan', 'Schengen countries'],
  ['/europe/italy-visa-pakistan', 'Italy'],
  ['/europe/denmark-visit-visa', 'Denmark'],
  ['/europe/spain-visit-visa-pakistan', 'Spain'],
  ['/europe/switzerland-visit-visa-pakistan', 'Switzerland'],
  ['/visit-visa/turkey', 'Turkey'],
  ['/visit-visa/japan', 'Japan'],
  ['/visit-visa/australia', 'Australia'],
  ['/usa/visit-visa-pakistan', 'USA'],
];

export async function HomeVisitVisa() {
  const t = await timesFor('PK');
  const fee = FEE.visitorVisa + FEE.biometrics;
  const facts: { label: string; value: string; note: string }[] = [
    { label: 'Canada’s fee, one adult', value: cad(fee), note: `${cad(FEE.visitorVisa)} for the visa and ${cad(FEE.biometrics)} for fingerprints, ${pkr(fee)}.` },
    { label: 'Waiting time now', value: t.v, note: `For people applying from Pakistan. IRCC, updated ${t.on}.` },
    { label: 'Bank statements', value: '12 months', note: 'What Canada’s checklist for Pakistan asks for.' },
    {
      label: 'Approved for Pakistanis',
      value: n(countries.Pakistan.v[YEARS.indexOf(LATEST)]),
      note: `Visit visas, ${SO_FAR}. Canada does not publish how many it decided.`,
    },
  ];

  return (
    <section id="canada-visit-visa" className="cv-auto border-y border-rule bg-paper-alt">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:py-24">
        <div className="max-w-3xl">
          <p className="eyebrow">Visit visas</p>
          <h2 className="display-2 mt-4">Canada visit visa from Pakistan</h2>
          <p className="lede mt-4">
            For tourism, seeing family, or a short business trip. These are the facts to know before you pay anyone, from Canada’s own pages.
          </p>
        </div>

        <dl className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label} className="rounded-xl border border-rule bg-paper p-4 sm:p-5">
              <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-gold-600">{f.label}</dt>
              <dd className="mt-2 font-serif text-2xl text-ink-900 sm:text-3xl">{f.value}</dd>
              <dd className="mt-2 text-sm text-ink-600 text-pretty">{f.note}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <h3 className="font-serif text-2xl">Which papers does a visit visa need?</h3>
            <ul className="mt-5 space-y-3">
              {PAPERS.map((p) => (
                <li key={p} className="flex gap-3 text-ink-600 text-pretty">
                  <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-ink-600 text-pretty">
              Our{' '}
              <Link prefetch={false} href="/canada-visit-visa" className={a}>
                Canada visit visa guide
              </Link>{' '}
              has the full list, the steps and the usual reasons for refusal.
            </p>
          </div>
          <div>
            <h3 className="font-serif text-2xl">How do we help?</h3>
            <dl className="mt-5 space-y-4">
              {HELP.map(([term, body]) => (
                <div key={term} className="border-l-2 border-gold-500/60 pl-5">
                  <dt className="font-semibold text-ink-900">{term}</dt>
                  <dd className="mt-1 text-ink-600 text-pretty">{body}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <WhatsAppCta
                intent={{
                  service: SERVICE.VISIT_VISA,
                  page: 'home-visit',
                  targetCountry: 'Canada',
                  message: 'Hi, I’d like to ask about a Canada visit visa.',
                }}
              >
                Ask about a visit visa
              </WhatsAppCta>
              <Link prefetch={false} href="/canada-visit-visa" className="btn btn-ghost">
                Read the guide
              </Link>
            </div>
          </div>
        </div>

        <ul className="mt-12 flex flex-wrap gap-2.5" aria-label="More on visit visas">
          {MORE.map(([href, label]) => (
            <li key={href}>
              <Link
                prefetch={false}
                href={href}
                className="tap inline-flex items-center rounded-full border border-rule bg-paper px-4 text-sm text-ink-700 transition-colors hover:border-gold-500 hover:text-ink-900"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-ink-600">
          Visiting somewhere else? We also help with{' '}
          {ELSEWHERE.map(([href, label], i) => (
            <span key={href}>
              {i === 0 ? '' : i === ELSEWHERE.length - 1 ? ' and ' : ', '}
              <Link prefetch={false} href={href} className={a}>
                {label}
              </Link>
            </span>
          ))}{' '}
          visit visas.
        </p>
      </div>
    </section>
  );
}
