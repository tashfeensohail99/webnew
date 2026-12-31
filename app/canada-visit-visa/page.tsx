import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { FromPakistan } from '@/components/FromPakistan';
import { PK, PAKISTAN_CHECKED } from '@/lib/from-pakistan';
import { CompareTable } from '@/components/CompareTable';
import { MidPagePrompt } from '@/components/MidPagePrompt';
import { OnThisPage } from '@/components/OnThisPage';
import { Out, textLink } from '@/components/Out';
import { WhatsAppCta } from '@/components/WhatsAppCta';
import { ReviewedBy } from '@/components/ReviewedBy';
import { timesFor } from '@/components/ApplyFromTimes';
import { PageHero, Section, SectionHeading, FeatureCard, Callout, FAQ, CTASection, Prose, Icon, ShortAnswer } from '@/components/ui';
import { FEE, FEES_PAGE_DATE, OFFICIAL, cad, pkr } from '@/lib/official-fees';
import { countries, LATEST, SO_FAR, n, shareOf } from '@/lib/ircc-approvals';
import { SERVICE } from '@/lib/site';

/**
 * Canada visit visa from Pakistan: the firm's most-signed service.
 *
 * Rewritten 17 December 2026 so the page itself answers what people search for:
 * documents, money, fee, waiting time, steps, approvals and refusals. Before that
 * it explained the officer's thinking and linked out for everything else.
 *
 * Sources, all read 17 December 2026: the Islamabad visa office checklist IMM 5869
 * (04-2026), which is what IRCC's apply page gives when you choose Pakistan; IRCC's
 * "How to apply" (page dated 2026-11-16), eligibility and after-you-apply pages; the
 * biometrics "who needs to give" page; the page on applying for a work permit from
 * inside Canada and the notice of 28 August 2024. Each is in lib/facts.ts as
 * ca.visit.*. The Abu Dhabi checklist (IMM 5853) is for the Gulf, not for Pakistan.
 *
 * Live or shared figures, never typed here: the waiting time (lib/ircc-times.ts),
 * fees and rupees (lib/official-fees.ts), approvals (lib/ircc-approvals.ts).
 *
 * Our own words, not IRCC's: the five refusal patterns, the advice to send 12 months
 * of statements, the totals for families, and the advice on bookings.
 *
 * Never print an approval rate for visit visas alone: IRCC does not publish one by
 * country. No court time limit is printed, because that fact awaits a lawyer.
 *
 * Absorbed /visitor-visa on 9 November 2026 (it redirects here).
 */
export const revalidate = 21600;

export const metadata: Metadata = {
  title: { absolute: 'Canada Visit Visa from Pakistan: Documents, Fee, Time' },
  description:
    'Canada visit visa from Pakistan: the documents on Canada’s own checklist, the official fee in rupees, the current waiting time, each step, and refusals.',
  alternates: { canonical: '/canada-visit-visa' },
};

const PAGE = 'canada-visit-visa';
const CHECKED = '17 December 2026';
const IRCC = 'https://www.canada.ca/en/immigration-refugees-citizenship';
const SRC = {
  checklist: 'https://ircc.canada.ca/english/pdf/kits/forms/imm5869e.pdf',
  apply: `${IRCC}/services/visit-canada/apply-visitor-visa.html`,
  eligibility: `${IRCC}/services/visit-canada/eligibility.html`,
  after: `${IRCC}/services/visit-canada/after-apply-next-steps.html`,
  biometrics: `${IRCC}/services/biometrics/who-needs-to-give.html`,
  workInside: `${IRCC}/services/work-canada/permit-inside/eligibility.html`,
  workEnded: `${IRCC}/news/notices/ends-tpp-allowing-visitors-apply-work-permits-within-country.html`,
  family: `${IRCC}/services/application/application-forms-guides/imm5645.html`,
  r179: 'https://laws-lois.justice.gc.ca/eng/regulations/SOR-2002-227/section-179.html',
  r183: 'https://laws-lois.justice.gc.ca/eng/regulations/SOR-2002-227/section-183.html',
} as const;

const WA = {
  service: SERVICE.VISIT_VISA,
  page: PAGE,
  targetCountry: 'Canada',
  message: 'Hi, I’d like to apply for a Canada visit visa.',
};

/** From IMM 5869 and IRCC's apply page. Two short lists, because one long table is hard to use on a phone. */
const EVERYONE: { label: ReactNode; cells: ReactNode[] }[] = [
  {
    label: 'Passport',
    cells: ['Valid for at least six months from your travel date. Include every old or cancelled passport, and colour copies of any pages with visas or stamps.'],
  },
  { label: 'CNIC', cells: ['A copy of your national identity card.'] },
  {
    label: 'Family Information form',
    cells: [
      <>
        Form <Out href={SRC.family}>IMM 5645</Out>, completed, dated and signed.
      </>,
    ],
  },
  {
    label: 'Bank statements',
    cells: ['The 12 months before you apply, showing the balance. Add pay slips, property papers, pension or investment proof if you have them.'],
  },
  { label: 'Your travel plan', cells: ['What you will do in Canada, with provisional flight or hotel bookings.'] },
];

const IF_IT_FITS: { label: ReactNode; cells: ReactNode[] }[] = [
  { label: 'You have a job', cells: ['A letter from your employer that grants your leave. It must give your name, position and salary, and the employer’s address and phone number.'] },
  {
    label: 'You own a business',
    cells: ['Commercial registration, a tax certificate, at least six months of business bank statements, and proof that the business is active.'],
  },
  { label: 'You are a student', cells: ['An official document that confirms you are enrolled.'] },
  {
    label: 'You are visiting a friend or relative',
    cells: [
      <>
        An invitation letter from them. See{' '}
        <Link href="/visitor-visa/invitation-letter" className={textLink}>
          what it should say
        </Link>
        . For family, add a marriage certificate, birth certificate or other official proof of the relationship.
      </>,
    ],
  },
  {
    label: 'Someone else is paying',
    cells: ['Proof of how the trip is funded, such as your parents’ bank statements, or your host’s job letter, pay slips and bank statements.'],
  },
  { label: 'A child under 18 is travelling', cells: ['A letter that allows the child to travel, where one is needed. It depends on who travels with them.'] },
];

const REFUSALS = [
  {
    icon: 'doc' as const,
    kicker: 'Bank statements',
    title: 'Money that appeared last month',
    body: 'A large new balance with no history looks borrowed for the application. Show where it came from, or it counts against you.',
  },
  {
    icon: 'user' as const,
    kicker: 'Who pays',
    title: 'Funds in someone else’s name',
    body: 'A relative may pay. But the file has to show who they are, why they are paying, and where their money comes from.',
  },
  {
    icon: 'plane' as const,
    kicker: 'The trip',
    title: 'A trip that does not add up',
    body: 'A holiday that costs more than you earn in a year, or leave your employer would never give, creates the doubt you need to remove.',
  },
  {
    icon: 'building' as const,
    kicker: 'Ties to Pakistan',
    title: 'Ties that are claimed, not shown',
    body: '“I have a job and a family here” is a claim. A leave letter, pay slips and property papers are evidence.',
  },
  {
    icon: 'scale' as const,
    kicker: 'Consistency',
    title: 'Papers that disagree',
    body: 'A salary that does not match the bank credits, or two different dates for the same trip. Small mismatches do real damage.',
  },
];

/** The four routes people confuse. Carried over from /visitor-visa. */
const WAYS = [
  {
    icon: 'plane' as const,
    kicker: 'Visitor visa',
    title: 'Tourism, family and short visits',
    body: 'Pakistani passport holders need this visa before they travel. It is the one this page explains.',
  },
  {
    icon: 'user' as const,
    kicker: 'Super Visa',
    title: 'Parents and grandparents',
    body: 'For longer stays with a child or grandchild who is a Canadian citizen or permanent resident. It has its own insurance and income rules.',
    href: '/visitor-visa/super-visa',
    cta: 'Super Visa rules',
  },
  {
    icon: 'building' as const,
    kicker: 'Business visitor',
    title: 'Meetings, not employment',
    body: 'You may attend meetings, conferences and negotiations. You may not take a job in Canada.',
    href: '/visitor-visa/business-visitor',
    cta: 'Business visitors',
  },
  {
    icon: 'globe' as const,
    kicker: 'eTA',
    title: 'Not for Pakistani passports',
    body: 'This is an online travel permission for citizens of countries that do not need a visa. It is not a cheaper visit visa.',
    href: '/visitor-visa/eta',
    cta: 'What an eTA is',
  },
];

const HELP = [
  {
    title: 'We look before you apply',
    body: 'Tell us about the trip, the money, your ties and any refusal by any country. We tell you if the file is ready, or what has to change first.',
  },
  { title: 'We build the argument', body: 'Every payslip, letter and statement is there to answer the officer’s question. We say what is weak before they do.' },
  { title: 'We prepare the file', body: 'The right forms, the Islamabad checklist and a clear covering letter, in an order the officer can follow.' },
];

const FAQ_ITEMS = [
  {
    q: 'Can you guarantee my visa will be approved?',
    a: 'No. A Canadian visa officer decides, and nobody in Pakistan can overrule that. Anyone who promises you a visa is not being honest. We can tell you whether your case is strong, and say so plainly if you should not apply yet.',
  },
  {
    q: 'Can I get a 10-year multiple-entry visa?',
    a: 'It is possible, but you cannot buy it. IRCC can issue a visitor visa for up to 10 years, or until your passport or biometrics expire, whichever comes first. The officer may choose a shorter period. The fee is the same either way.',
  },
  {
    q: 'How long can I stay in Canada on a visit visa?',
    a: 'Usually up to six months on each visit, unless the officer at the border gives you a different date. The expiry date on the visa is the last day you can use it to travel, not how long you may stay.',
  },
  {
    q: 'Do I need travel history to get a Canada visit visa?',
    a: 'IRCC does not list it as a requirement. It recommends sending visas and stamps from the last 10 years, because they show you have been given visas before. If you have none, your job, money and family ties have to do more of the work.',
  },
  {
    q: 'Do children have to give fingerprints?',
    a: 'Not if they are 13 or younger on the day you apply. People aged 80 or older are exempt too. Most other applicants must give fingerprints and a photo, unless an earlier set still counts.',
  },
  {
    q: 'Should I book my flight before I apply?',
    a: 'The Islamabad checklist asks for provisional arrangements, such as a flight or hotel booking. Provisional means you can still cancel. Do not buy a ticket you cannot change until the visa is in your passport.',
  },
  {
    q: 'Can I change a visit visa into a work permit in Canada?',
    a: 'Usually not. On 28 August 2024 IRCC ended the policy that let visitors apply for a work permit from inside Canada, and it says most people cannot apply from inside the country. Be careful with anyone who sells a visit visa as a way to a job.',
  },
  {
    q: 'Can I work or study on a visitor visa?',
    a: 'You cannot take a job. Study is limited to short courses. If your real plan is to work or study, a visit visa is the wrong application, and filing it can hurt the right one later.',
  },
  {
    q: 'Does wanting to immigrate later ruin my application?',
    a: 'Not by itself. Canadian law accepts that a person may want to live in Canada one day and still make an honest short visit. The officer must be satisfied you will leave at the end of this one. Hiding your plans is what does the damage.',
  },
];

export default async function VisitVisaPage() {
  const t = await timesFor('PK');
  const pk = countries.Pakistan;
  const last = pk.v.length - 1;
  const one = FEE.visitorVisa + FEE.biometrics;
  const money = (x: number) => (
    <>
      <strong className="text-ink-900">{cad(x)}</strong> ({pkr(x)})
    </>
  );

  return (
    <>
      <PageHero
        eyebrow="Canada · Visitor visa"
        title={
          <>
            Canada visit visa from Pakistan: <span className="text-gold-300">documents, fee and waiting time</span>
          </>
        }
        subtitle="What Canada asks for, taken from its own checklist for Pakistan, with the official fee, the current waiting time and each step."
      >
        <Link href="/book-consultation" className="btn btn-gold">
          Book a free consultation <span aria-hidden="true">→</span>
        </Link>
        <WhatsAppCta variant="ghost" intent={WA}>
          Ask about a visit visa
        </WhatsAppCta>
      </PageHero>
      <ShortAnswer question="What do you need for a Canada visit visa from Pakistan?">
        You need a passport, a copy of your CNIC, a family information form, 12 months of bank statements, proof of your job or business, and a clear
        travel plan. You apply online. The government fee is {cad(one)} for one person, {pkr(one)}. Canada showed a waiting time of {t.v} from Pakistan on{' '}
        {t.on}.
      </ShortAnswer>
      <OnThisPage path="/canada-visit-visa" />

      {/* ===================== DOCUMENTS ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="The checklist"
          title="Which documents do you need for a Canada visit visa from Pakistan?"
          subtitle={`From Canada’s Islamabad visa office checklist and its online application page, read on ${CHECKED}.`}
        />
        <h3 className="mt-10 font-serif text-2xl text-ink-900">Everyone sends these</h3>
        <CompareTable
          caption="Documents every applicant from Pakistan sends for a Canada visitor visa"
          columns={['Document', 'What Canada asks for']}
          rows={EVERYONE}
        />
        <h3 className="mt-12 font-serif text-2xl text-ink-900">Add these if they fit you</h3>
        <CompareTable
          caption="Extra documents for a Canada visitor visa, by situation"
          columns={['Your situation', 'What Canada asks for']}
          rows={IF_IT_FITS}
        />
        <div className="mt-8 max-w-3xl space-y-4 text-ink-600 text-pretty">
          <p>
            The official checklist is <Out href={SRC.checklist}>IMM 5869 (PDF)</Out>, and it goes in with your application. When you apply online, IRCC also
            gives you a personal checklist. If it asks for more, follow it.
          </p>
          <p>
            Anything not in English or French needs a certified translation. Missing papers can delay your application, and IRCC says an incomplete one may
            be refused.
          </p>
        </div>
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <Callout title="Six months of statements, or twelve?">
            <p>
              Send twelve. IRCC’s <Out href={SRC.apply}>general page</Out> asks for at least six months of account details. Its checklist for Pakistan asks for
              twelve.
            </p>
          </Callout>
          <Callout title="Not sure your papers are enough?">
            <p>Send us a list of what you have. We will tell you what is missing or weak before you pay any fee to Canada.</p>
            <p className="pt-2">
              <WhatsAppCta variant="solid" intent={{ ...WA, message: 'Hi, can you check my documents for a Canada visit visa?' }}>
                Check my documents
              </WhatsAppCta>
            </p>
          </Callout>
        </div>
      </Section>

      {/* ===================== MONEY ===================== */}
      <Section tone="alt">
        <SectionHeading eyebrow="Proof of funds" title="How much bank balance do you need for a Canada visit visa?" />
        <div className="mt-8 max-w-3xl space-y-4 text-ink-600 text-pretty">
          <p>
            <strong className="text-ink-900">Canada publishes no minimum balance.</strong> Its <Out href={SRC.eligibility}>eligibility page</Out> says the
            amount depends on how long you stay, and whether you stay in a hotel or with family or friends.
          </p>
          <p>
            The money has to fit the trip and have a history. A modest balance that clearly came from your salary is stronger than a large one that arrived
            last month.
          </p>
          <p>
            What officers look for, and how to explain a large deposit, is in our guide to{' '}
            <Link href="/visitor-visa/bank-statement" className={textLink}>
              bank statements for a visit visa
            </Link>
            .
          </p>
        </div>
      </Section>

      {/* ===================== FEE ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Government fees"
          title="What does a Canada visit visa cost in Pakistan?"
          subtitle={`From IRCC’s fee list dated ${FEES_PAGE_DATE}. The rupee amounts are our conversion and will move with your bank’s rate.`}
        />
        <CompareTable
          caption="Government fees for Canada visit visas from Pakistan, by number of people applying together"
          columns={['Who is applying', 'Visa', 'Fingerprints and photo', 'Total']}
          rows={[
            { label: 'One person', cells: [cad(FEE.visitorVisa), cad(FEE.biometrics), money(one)] },
            { label: 'A couple', cells: [cad(2 * FEE.visitorVisa), cad(FEE.biometricsFamily), money(2 * FEE.visitorVisa + FEE.biometricsFamily)] },
            { label: 'A family of four', cells: [cad(4 * FEE.visitorVisa), cad(FEE.biometricsFamily), money(4 * FEE.visitorVisa + FEE.biometricsFamily)] },
            { label: 'A family of five or more', cells: [cad(FEE.visitorVisaFamily), cad(FEE.biometricsFamily), money(FEE.visitorVisaFamily + FEE.biometricsFamily)] },
          ]}
        />
        <div className="mt-8 max-w-3xl space-y-4 text-ink-600 text-pretty">
          <p>
            The family limits on the <Out href={OFFICIAL.fees}>official fee list</Out> apply when you all apply together. The totals assume at least two of you
            give fingerprints.
          </p>
          <p>
            The fee is the same for a single-entry and a multiple-entry visa. You do not get it back if you are refused. Couriers and photos at the visa centre
            are extra, and are listed in our guide to{' '}
            <Link href="/canada-immigration-from-pakistan/visa-fees" className={textLink}>
              Canada visa fees in rupees
            </Link>
            .
          </p>
          <p>
            Our own charge is separate. You can see it on our{' '}
            <Link href="/fees" className={textLink}>
              fees page
            </Link>
            .
          </p>
        </div>
      </Section>

      {/* ===================== TIME ===================== */}
      <Section tone="alt">
        <SectionHeading eyebrow="Waiting time" title="How long does a Canada visit visa take from Pakistan?" />
        <div className="mt-10 grid gap-8 lg:grid-cols-[auto_1fr] lg:items-center">
          <div className="rounded-2xl border border-rule bg-paper px-8 py-7 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-600">Visit visa from Pakistan</p>
            <p className="mt-2 whitespace-nowrap font-serif text-4xl text-ink-900 sm:text-5xl">{t.v}</p>
            <p className="mt-2 text-sm text-ink-500">IRCC, updated {t.on}</p>
          </div>
          <div className="max-w-2xl space-y-4 text-ink-600 text-pretty">
            <p>
              This figure comes straight from <Out href={OFFICIAL.times}>IRCC’s own tool</Out> and changes here when IRCC changes it. IRCC says it is not a
              maximum or a guarantee.
            </p>
            <p>It leaves out the time you need to give fingerprints. A medical exam or a missing paper can add weeks.</p>
            <p>
              Nobody can pay to make it faster. See{' '}
              <Link href="/canada-visit-visa/processing-time" className={textLink}>
                how the Pakistan time has moved since 2018 and when to apply
              </Link>
              , or the figure for any other country in our{' '}
              <Link href="/tools/processing-times" className={textLink}>
                processing times tool
              </Link>
              .
            </p>
          </div>
        </div>
      </Section>

      {/* ===================== STEPS ===================== */}
      <Section tone="paper">
        <SectionHeading eyebrow="Step by step" title="How do you apply for a Canada visit visa from Pakistan?" />
        <Prose>
          <ol>
            <li>
              <strong>Collect your documents</strong> from the checklist above, and scan them clearly.
            </li>
            <li>
              <strong>Apply online</strong> in the IRCC Portal, through <Out href={SRC.apply}>IRCC’s visitor visa page</Out>. Paper applications are only for
              people who cannot apply online, for example because of a disability, or who hold a refugee or stateless person’s travel document.
            </li>
            <li>
              <strong>Upload the Islamabad checklist papers</strong> under “Additional documents”. In the new version of the portal, they go under “Letter of
              Explanation”.
            </li>
            <li>
              <strong>Pay the fee</strong> at the end, with a credit or debit card.
            </li>
            <li>
              <strong>Give fingerprints and a photo.</strong> Wait for IRCC’s letter, then book at once at the visa centre in Islamabad, Lahore or Karachi. Our{' '}
              <Link href="/canada-immigration-from-pakistan/biometrics" className={textLink}>
                biometrics guide
              </Link>{' '}
              has the details.
            </li>
            <li>
              <strong>Answer quickly if IRCC writes to you.</strong> It may ask for more papers, an interview, a medical exam or a police certificate.
            </li>
            <li>
              <strong>Send your passport when asked.</strong> If you are approved, a letter in your account tells you how. You cannot travel until the visa is in
              your passport.
            </li>
          </ol>
          <p>
            What happens after you apply is on <Out href={SRC.after}>IRCC’s own page</Out>.
          </p>
        </Prose>
      </Section>

      <MidPagePrompt kind="general" />

      {/* ===================== APPROVALS ===================== */}
      <Section tone="alt">
        <SectionHeading eyebrow="Official numbers" title="How many Canada visas are approved for Pakistanis?" />
        <div className="mt-8 max-w-3xl space-y-4 text-ink-600 text-pretty">
          <p>
            <strong className="text-ink-900">
              Canada approved {n(pk.v[last])} visitor visas for Pakistanis from {SO_FAR}.
            </strong>{' '}
            It does not publish how many visitor visa applications it decided, so nobody has a true approval rate for visit visas.
          </p>
          <p>
            The nearest official figure counts visits, study, work and extensions together. On that count, Canada approved {shareOf('Pakistan', LATEST)}% of the
            applications it decided. We worked out that share from IRCC’s counts, and our{' '}
            <Link href="/canada-visa-ratio-pakistan" className={textLink}>
              visa ratio page
            </Link>{' '}
            shows every year.
          </p>
          <p>Be wary of anyone who quotes you a higher “success rate”. Your own file decides your case.</p>
        </div>
      </Section>

      {/* ===================== REFUSAL REASONS ===================== */}
      <Section tone="paper">
        <SectionHeading eyebrow="Before you apply" title="Why are Canada visit visas from Pakistan refused?" />
        <div className="mt-8 max-w-3xl space-y-4 text-ink-600 text-pretty">
          <p>
            One question sits under the whole application: <strong className="text-ink-900">will you leave Canada when your visit ends?</strong> The{' '}
            <Out href={SRC.r179}>Regulations</Out> say the officer must be satisfied that you will. They do not have to prove you would stay. You have to show
            that you will go home.
          </p>
          <p>These are the five patterns we look for first.</p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REFUSALS.map((r) => (
            <FeatureCard key={r.title} icon={<Icon name={r.icon} />} kicker={r.kicker} title={r.title}>
              {r.body}
            </FeatureCard>
          ))}
        </div>
        <p className="mt-8 max-w-3xl text-ink-600 text-pretty">
          You can test your own case against these points with our{' '}
          <Link href="/tools/visit-visa-refusal-risk" className={textLink}>
            visit visa refusal risk checker
          </Link>
          . It takes a few minutes and asks for no contact details.
        </p>
      </Section>

      {/* ===================== REFUSED ===================== */}
      <Section tone="alt">
        <SectionHeading eyebrow="Already refused?" title="What can you do if your visit visa was refused?" />
        <div className="card mt-10 border-l-[3px] border-l-gold-500 p-8 sm:p-10">
          <div className="max-w-2xl space-y-4 text-ink-600 text-pretty">
            <p>
              Do not send the same file again. Read everything IRCC sent you first. Refusals since July 2025 usually come with a note from the officer that gives
              the real reason.
            </p>
            <p>
              There is{' '}
              <Link href="/refusals/visitor-visa-appeal" className={textLink}>
                no ordinary appeal for a visit visa
              </Link>
              . You can apply again with a stronger file, or{' '}
              <Link href="/refusals/judicial-review" className={textLink}>
                ask the Federal Court to review the decision
              </Link>
              . The court route has a short time limit, so check the date on your letter today.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link href="/canada-visa-refused" className="btn btn-navy">
              Your options after a refusal <span aria-hidden="true">→</span>
            </Link>
            <WhatsAppCta variant="solid" intent={{ ...WA, service: SERVICE.JR_RESUBMISSION, message: 'Hi, my Canada visit visa was refused. Can you look at the letter?' }}>
              Send us the refusal letter
            </WhatsAppCta>
          </div>
        </div>
      </Section>

      {/* ===================== WHICH ROUTE ===================== */}
      <Section tone="paper">
        <SectionHeading eyebrow="Check the route" title="Is a visit visa the right application for you?" />
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {WAYS.map((w) => (
            <FeatureCard key={w.title} icon={<Icon name={w.icon} />} kicker={w.kicker} title={w.title} href={w.href} cta={w.cta}>
              {w.body}
            </FeatureCard>
          ))}
        </div>
        <div className="mt-10">
          <Callout title="If your real plan is to work or stay">
            <p>
              Then a visit visa is not a way in. IRCC ended the policy that let visitors apply for a{' '}
              <Out href={SRC.workEnded}>work permit from inside Canada</Out> on 28 August 2024, and says{' '}
              <Out href={SRC.workInside}>most people cannot apply from inside the country</Out>. Look at{' '}
              <Link href="/work-permits" className={textLink}>
                work permits
              </Link>{' '}
              instead.
            </p>
          </Callout>
        </div>
      </Section>

      {/* ===================== AFTER ARRIVAL + GULF ===================== */}
      <Section tone="alt">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="In Canada" title="How long can you stay, and can you extend?" />
            <div className="mt-6 space-y-4 text-ink-600 text-pretty">
              <p>
                A visitor may stay <Out href={SRC.r183}>six months</Out>, unless the officer at the border sets another date. The expiry date on the visa is not
                how long you may stay.
              </p>
              <p>
                To stay longer, apply from inside Canada before that date. Our guide to{' '}
                <Link href="/visitor-visa/extension" className={textLink}>
                  extending your stay
                </Link>{' '}
                covers it.
              </p>
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="Pakistanis abroad" title="Can you apply from the Gulf instead?" />
            <div className="mt-6 space-y-4 text-ink-600 text-pretty">
              <p>
                Yes. Apply from where you live, and prove your legal status there. The checklist is a different one, and your employer’s letter and bank statements
                come from that country.
              </p>
              <p>
                We have guides for{' '}
                <Link href="/canada-visa-from-uae" className={textLink}>
                  the UAE
                </Link>
                ,{' '}
                <Link href="/canada-visa-from-saudi-arabia" className={textLink}>
                  Saudi Arabia
                </Link>{' '}
                and{' '}
                <Link href="/canada-visa-from-gulf" className={textLink}>
                  Qatar, Kuwait, Oman and Bahrain
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* ===================== FROM PAKISTAN (GEO plan G05) ===================== */}
      <Section tone="paper" size="sm">
        <SectionHeading eyebrow="From Pakistan" title="What is different when you apply from Pakistan?" />
        <FromPakistan items={[PK.vac, PK.translations, PK.visaOffice, PK.representatives]} checked={PAKISTAN_CHECKED} />
      </Section>

      {/* ===================== OUR HELP ===================== */}
      <Section tone="alt">
        <SectionHeading eyebrow="Our part" title="How do we help with a visit visa?" />
        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {HELP.map((s, i) => (
            <li key={s.title} className="card flex flex-col p-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-500 font-serif text-lg text-ink-950">{i + 1}</span>
              <h3 className="mt-5 font-serif text-2xl">{s.title}</h3>
              <p className="mt-3 flex-1 text-ink-600 text-pretty">{s.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-3xl text-ink-600 text-pretty">
          We can do this remotely, or you can visit our{' '}
          <Link href="/immigration-consultant-lahore" className={textLink}>
            Canada visa consultants in Lahore
          </Link>{' '}
          or{' '}
          <Link href="/immigration-consultant-islamabad" className={textLink}>
            Canada visa consultants in Islamabad
          </Link>
          .
        </p>
      </Section>

      {/* ============================= FAQ ============================= */}
      <Section tone="paper">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about the Canada visit visa?" />
        <div className="mt-10">
          <FAQ items={FAQ_ITEMS} />
        </div>
      </Section>

      {/* ============================= SOURCES ============================= */}
      <Section tone="alt" size="sm">
        <SectionHeading
          eyebrow="Read it at the source"
          title="Where does this information come from?"
          subtitle={`We read each of these on ${CHECKED}. If one has changed since, follow it, not us.`}
        />
        <Prose>
          <ul>
            <li>
              <Out href={SRC.checklist}>Islamabad visa office checklist, IMM 5869</Out> (April 2026)
            </li>
            <li>
              IRCC: <Out href={SRC.apply}>how to apply for a visitor visa</Out>, <Out href={SRC.eligibility}>who can apply</Out> and{' '}
              <Out href={SRC.after}>after you apply</Out>
            </li>
            <li>
              IRCC: <Out href={OFFICIAL.fees}>fee list</Out>, <Out href={OFFICIAL.times}>processing times</Out> and{' '}
              <Out href={SRC.biometrics}>who must give biometrics</Out>
            </li>
            <li>
              IRCC: <Out href={SRC.workInside}>work permits from inside Canada</Out> and the <Out href={SRC.workEnded}>notice of 28 August 2024</Out>
            </li>
            <li>
              Immigration and Refugee Protection Regulations, <Out href={SRC.r179}>section 179</Out> and <Out href={SRC.r183}>section 183</Out>
            </li>
          </ul>
        </Prose>
        <div className="mx-auto max-w-3xl">
          <ReviewedBy updated="December 2026" />
        </div>
      </Section>

      {/* ============================= CTA ============================= */}
      <CTASection
        eyebrow="Tell us about your trip"
        title="Where are you going, why, and who is paying?"
        subtitle="Tell us too if any country has ever refused you. The consultation is free."
        page={PAGE}
        service={SERVICE.VISIT_VISA}
        waMessage={WA.message}
      />
    </>
  );
}
