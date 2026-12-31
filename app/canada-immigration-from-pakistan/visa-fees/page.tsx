import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { OnThisPage } from '@/components/OnThisPage';
import { CompareTable } from '@/components/CompareTable';
import { ReviewedBy } from '@/components/ReviewedBy';
import { PageHero, Section, SectionHeading, Callout, FAQ, CTASection, Prose, ShortAnswer } from '@/components/ui';
import { SERVICE } from '@/lib/site';
import { FEE, TIME, OFFICIAL, FEES_CHECKED, FEES_PAGE_DATE, TIMES_UPDATED, PR_TIMES_UPDATED, cad, pkr } from '@/lib/official-fees';

/**
 * Government fees and processing times for people applying to Canada from
 * Pakistan. Written 16 December 2026, after the owner allowed dated official
 * figures (decision D3).
 *
 * Every figure comes from lib/official-fees.ts, which lists the sources, their
 * dates and the other places to update. Re-check monthly.
 *
 * Our own arithmetic, not IRCC's: the totals (fee plus biometrics) and the rupee
 * amounts, converted at the rate implied by VFS Global's price list. The advice
 * on questioning a quote is ours too. Refund rules read 1 January 2027: IRCC's refund
 * page and Help Centre answer 1031 (14 December 2026). The fee list says the right of
 * permanent residence fee is the only one refunded; the refund page lists more. The firm's own charges are deliberately
 * not repeated here.
 */
export const metadata: Metadata = {
  title: 'Canada Visa Price in Pakistan: Fees and Times',
  description:
    'Canada visa price in Pakistan: official IRCC fees for visit, study, work and PR in CAD and PKR, with processing times. Checked 16 December 2026.',
  alternates: { canonical: '/canada-immigration-from-pakistan/visa-fees' },
};

const a = 'font-semibold text-accent-500 link-underline';
const REFUND = 'https://ircc.canada.ca/english/information/fees/refund.asp';
const COMPLIANCE_REFUND = 'https://ircc.canada.ca/english/helpcentre/answer.asp?qnum=1031&top=17';

function Out({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} rel="noopener noreferrer" target="_blank" className={a}>
      {children}
    </a>
  );
}

const money = (n: number) => (
  <>
    <strong className="text-ink-900">{cad(n)}</strong> ({pkr(n)})
  </>
);

/** Visa fee for each person (capped for five or more) plus the biometrics fee (capped for families). */
const VISIT_GROUPS: [string, number][] = [
  ['One person', FEE.visitorVisa + FEE.biometrics],
  ['A couple', 2 * FEE.visitorVisa + FEE.biometricsFamily],
  ['A family of three', 3 * FEE.visitorVisa + FEE.biometricsFamily],
  ['A family of four', 4 * FEE.visitorVisa + FEE.biometricsFamily],
  ['A family of five or more', FEE.visitorVisaFamily + FEE.biometricsFamily],
];

const FAQS = [
  {
    q: 'Canada ka visa kitne ka hai?',
    a: `Canada ke visit visa ki sarkari fee aik shakhs ke liye ${cad(FEE.visitorVisa + FEE.biometrics)} hai, yani taqreeban ${pkr(FEE.visitorVisa + FEE.biometrics).replace('about ', '')}. Is mein ${cad(FEE.visitorVisa)} visa ke aur ${cad(FEE.biometrics)} biometrics ke hain. Visa centre aur agent ke charges alag hain.`,
  },
  {
    q: 'How much is a Canada visit visa from Pakistan?',
    a: 'The government cost for one person is C$185: C$100 for the visitor visa and C$85 for biometrics, on IRCC’s fee list dated 16 December 2026. That is about PKR 38,000. Anything else you are quoted is a service charge, courier or agent’s fee, not the visa price.',
  },
  {
    q: 'Is the fee higher for a multiple-entry or 10-year visa?',
    a: 'No. IRCC charges the same C$100 for a single-entry and a multiple-entry visitor visa, and it decides which one to issue. Nobody can sell you a longer visa for a higher fee.',
  },
  {
    q: 'Do I get the fee back if my visa is refused?',
    a: `Not for a visit visa or a study permit: IRCC keeps the application and biometrics fees once it starts processing. If a work permit is refused, the ${cad(FEE.employerCompliance)} employer compliance fee goes back to the employer, but the ${cad(FEE.workPermit)} permit fee does not. If permanent residence is refused, IRCC returns the ${cad(FEE.prRight)} right of permanent residence fee. The visa centre’s own charges are non-refundable.`,
  },
  {
    q: 'How long does a Canada visit visa take from Pakistan?',
    a: 'IRCC’s tool showed 45 days for a visitor visa application from Pakistan, updated 9 December 2026. IRCC says its times are not a maximum or a guarantee, so your application may take longer.',
  },
  {
    q: 'How much is a Canada work visa from Pakistan?',
    a: 'The work permit fee is C$155 and biometrics cost C$85, so C$240 for one person. For most LMIA-exempt jobs the employer also pays a C$230 compliance fee. These are government fees. A job offer itself should never be for sale.',
  },
  {
    q: 'How much is a Canada study visa from Pakistan?',
    a: 'The study permit fee is C$150 and biometrics cost C$85, so C$235 for one person, about PKR 48,000. Tuition, living costs and the medical exam are separate and much larger.',
  },
  {
    q: 'Can I pay IRCC’s fees in Pakistani rupees?',
    a: 'IRCC’s fees are set in Canadian dollars and can be paid online. VFS Global, which runs the visa application centres, says government fees can also be paid at the centre. It takes its own service charges only in cash and in Pakistani rupees.',
  },
  {
    q: 'Can I pay extra for faster processing?',
    a: 'IRCC’s fee list shows no priority or express fee for visitor visas, study permits or work permits. Be careful with anyone who offers to speed up IRCC’s decision for money.',
  },
];

export default function VisaFeesPage() {
  return (
    <>
      <PageHero
        eyebrow="From Pakistan · Fees and times"
        title={
          <>
            Canada visa price in Pakistan:{' '}
            <span className="text-gold-300">what the government charges, and how long it takes</span>
          </>
        }
        subtitle={`Official fees in Canadian dollars with a rupee guide, and IRCC’s current processing times. Every figure was checked on ${FEES_CHECKED}.`}
      >
        <Link href="/book-consultation" className="btn btn-gold">
          Book a free consultation <span aria-hidden="true">→</span>
        </Link>
        <Link href="/canada-immigration-from-pakistan" className="btn btn-ghost">
          Immigrating from Pakistan
        </Link>
      </PageHero>
      <ShortAnswer question="What is the Canada visa price in Pakistan?">
        A Canada visit visa costs C$185 per person in government fees: C$100 for the visa and C$85 for
        biometrics, about PKR 38,000. A study permit comes to C$235 and a work permit to C$240, biometrics
        included. These are IRCC’s fees on 16 December 2026, before any agent’s charge.
      </ShortAnswer>
      <OnThisPage path="/canada-immigration-from-pakistan/visa-fees" />

      {/* ===================== TEMPORARY FEES ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Visit, study and work"
          title="How much are Canada visa fees from Pakistan?"
          subtitle={`From IRCC’s fee list, dated ${FEES_PAGE_DATE}. Amounts are for one person.`}
        />
        <CompareTable
          caption="Government fees for Canadian visitor visas, study permits and work permits, with biometrics"
          columns={['Application', 'IRCC fee', 'With biometrics']}
          rows={[
            { label: 'Visit visa (single or multiple entry)', cells: [money(FEE.visitorVisa), money(FEE.visitorVisa + FEE.biometrics)] },
            { label: 'Super visa for parents and grandparents', cells: [money(FEE.visitorVisa), money(FEE.visitorVisa + FEE.biometrics)] },
            { label: 'Study permit', cells: [money(FEE.studyPermit), money(FEE.studyPermit + FEE.biometrics)] },
            { label: 'Work permit', cells: [money(FEE.workPermit), money(FEE.workPermit + FEE.biometrics)] },
            {
              label: 'C11 work permit for a business owner',
              cells: [
                <>
                  {money(FEE.workPermit + FEE.employerCompliance)}, made up of the permit and the {cad(FEE.employerCompliance)} employer
                  compliance fee
                </>,
                money(FEE.workPermit + FEE.employerCompliance + FEE.biometrics),
              ],
            },
          ]}
        />
        <Prose>
          <p>
            The <Out href={OFFICIAL.fees}>fee list</Out> sets two family limits. Five or more family members
            applying for visitor visas at the same time and place pay {cad(FEE.visitorVisaFamily)} in total.
            Two or more eligible family members pay {cad(FEE.biometricsFamily)} for biometrics.
          </p>
          <p>
            So a husband, wife and two children pay {cad(4 * FEE.visitorVisa + FEE.biometricsFamily)} in
            government fees for visit visas, if all must give biometrics. Who has to give them, and when old
            ones still count, is in our{' '}
            <Link href="/canada-immigration-from-pakistan/biometrics" className={a}>
              biometrics guide
            </Link>
            .
          </p>
          <p>
            The fee is the easy part. See{' '}
            <Link href="/canada-visit-visa" className={a}>
              what a visit visa needs from Pakistan
            </Link>
            , how to prepare your{' '}
            <Link href="/visitor-visa/bank-statement" className={a}>
              bank statements
            </Link>
            , how a{' '}
            <Link href="/work-permits/canada-work-visa-pakistan" className={a}>
              Canada work visa
            </Link>{' '}
            works, and who can use the{' '}
            <Link href="/work-permit-canada" className={a}>
              C11 work permit
            </Link>
            .
          </p>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <Callout title="About the rupee amounts">
            <p>
              IRCC sets its fees in Canadian dollars. Our rupee figures use about PKR 205 to the dollar, the
              rate implied by the <Out href={OFFICIAL.vac}>visa centre’s price list</Out> of 1 November 2026.
              Your bank’s rate on the day will differ.
            </p>
          </Callout>
        </div>
      </Section>

      {/* ===================== VISIT VISA BY FAMILY SIZE ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Visit visa"
          title="How much is the Canada visit visa fee in Pakistani rupees?"
          subtitle="The visa and biometrics fees together, if everyone has to give fingerprints."
        />
        <CompareTable
          caption="Canada visit visa fee from Pakistan by number of people, in Canadian dollars and rupees"
          columns={['Who is applying', 'Canadian dollars', 'Rupee guide']}
          rows={VISIT_GROUPS.map(([label, total]) => ({ label, cells: [<strong key="c" className="text-ink-900">{cad(total)}</strong>, pkr(total)] }))}
        />
        <Prose>
          <p>
            You pay this whether the visa is for one visit or many, and whether it is approved or refused. The visa centre’s charges are separate. So if someone quotes
            you several lakh rupees for a “Canada visa”, ask how much of it is this fee.
          </p>
        </Prose>
      </Section>

      {/* ===================== TEMPORARY TIMES ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Processing times"
          title="How long does a Canada visa take from Pakistan?"
          subtitle={`From IRCC’s processing times tool with Pakistan selected, updated ${TIMES_UPDATED}.`}
        />
        <CompareTable
          caption="IRCC processing times for temporary applications made from Pakistan"
          columns={['Application from Pakistan', 'IRCC’s current time']}
          rows={[
            { label: 'Visit visa', cells: [<strong key="t" className="text-ink-900">{TIME.visitor}</strong>] },
            { label: 'Super visa', cells: [<strong key="t" className="text-ink-900">{TIME.superVisa}</strong>] },
            { label: 'Study permit', cells: [<strong key="t" className="text-ink-900">{TIME.study}</strong>] },
            { label: 'Work permit, all types together', cells: [<strong key="t" className="text-ink-900">{TIME.work}</strong>] },
          ]}
        />
        <Prose>
          <p>
            See{' '}
            <Link href="/canada-visit-visa/processing-time" className={a}>
              how the visit visa time from Pakistan has moved
            </Link>
            . IRCC says these times are “not a maximum or a guarantee”. They change often, so look at the{' '}
            <Out href={OFFICIAL.times}>official tool</Out> again before you book anything.
          </p>
          <p>
            Allow time before you apply as well. A biometrics appointment, a medical exam or a missing
            document can add weeks that no processing figure shows.
          </p>
          <p>
            Applying from the Gulf or elsewhere? Our{' '}
            <Link href="/tools/processing-times" className={a}>
              processing times tool
            </Link>{' '}
            has every country, and shows how the times have changed since 2018.
          </p>
        </Prose>
      </Section>

      {/* ===================== PR ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Permanent residence"
          title="What do Canada PR and family sponsorship cost?"
          subtitle={`Fees from the list dated ${FEES_PAGE_DATE}; times from IRCC’s tool, updated ${PR_TIMES_UPDATED}.`}
        />
        <CompareTable
          caption="Government fees and processing times for permanent residence routes"
          columns={['Route', 'Fee for the main applicant', 'IRCC’s current time']}
          rows={[
            { label: 'Federal Skilled Worker (Express Entry)', cells: [money(FEE.economicPr), TIME.fsw] },
            { label: 'Canadian Experience Class (Express Entry)', cells: [money(FEE.economicPr), TIME.cec] },
            { label: 'Provincial nominee through Express Entry', cells: [money(FEE.economicPr), TIME.pnpExpressEntry] },
            { label: 'Provincial nominee outside Express Entry', cells: [money(FEE.economicPr), TIME.pnpPaper] },
            {
              label: 'Spouse or partner living abroad',
              cells: [money(FEE.familySponsor), `${TIME.spouseAbroad}; ${TIME.spouseAbroadQuebec.toLowerCase()} if going to Quebec`],
            },
          ]}
        />
        <Prose>
          <p>
            Each of those fees includes the {cad(FEE.prRight)} right of permanent residence fee. IRCC refunds
            that part if you withdraw or it refuses you. Biometrics are extra.
          </p>
          <p>
            In the economic routes, a spouse costs the same {cad(FEE.economicPr)} again and each dependent
            child {cad(FEE.economicPrChild)}. In spousal sponsorship, each dependent child is{' '}
            {cad(FEE.familyChild)}. Provinces charge their own nomination fees, which are not on IRCC’s list.
          </p>
          <p>
            Our guides to{' '}
            <Link href="/express-entry" className={a}>
              Express Entry
            </Link>{' '}
            and{' '}
            <Link href="/family-sponsorship/spouse-partner" className={a}>
              spouse sponsorship
            </Link>{' '}
            explain who qualifies.
          </p>
        </Prose>
      </Section>

      {/* ===================== OTHER COSTS ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Beyond IRCC’s fee"
          title="What else will you pay for in Pakistan?"
          subtitle="Some of these are optional. None of them goes to IRCC."
        />
        <Prose>
          <p>
            The biometrics fee already covers collecting your fingerprints and photo. VFS Global says it also
            covers one transfer of your documents between IRCC and the centre where you gave them.
          </p>
          <p>
            The centre’s other services are charged separately. On its{' '}
            <Out href={OFFICIAL.vac}>price list for Pakistan</Out>, effective 1 November 2026, a one-way courier
            is PKR 8,497 and a two-way courier PKR 11,939. A photo is PKR 1,203 and text updates are PKR 615.
          </p>
          <p>Depending on your route, you may also pay:</p>
          <ul>
            <li>
              the panel physician, directly, for a{' '}
              <Link href="/canada-immigration-from-pakistan/medical-exam" className={a}>
                medical exam
              </Link>
              ;
            </li>
            <li>
              the police, for a{' '}
              <Link href="/canada-immigration-from-pakistan/police-certificate" className={a}>
                police certificate
              </Link>
              ;
            </li>
            <li>certified translators, for documents not in English or French;</li>
            <li>
              a language test and a{' '}
              <Link href="/express-entry/credential-assessment" className={a}>
                degree assessment
              </Link>
              , for most skilled worker routes.
            </li>
          </ul>
        </Prose>
      </Section>

      {/* ===================== QUOTES ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Before you pay anyone"
          title="Why is the price you were quoted higher than this?"
          subtitle="Because it includes somebody’s service fee. That can be fair, but you should be able to see it."
        />
        <Prose>
          <p>
            A representative may charge for their work. The problem is a single “visa price” that hides how
            much goes to the government. Ask for two lines in writing: IRCC’s fees, matching its list, and the
            service fee.
          </p>
          <p>Treat these as warning signs:</p>
          <ul>
            <li>a higher price for a “multiple-entry” or “10-year” visa, since IRCC charges one fee for both;</li>
            <li>a fee to guarantee approval, or to speed up IRCC’s decision;</li>
            <li>payment for a job offer or an LMIA;</li>
            <li>no IRCC payment receipt when you ask for one.</li>
          </ul>
          <p>
            Our post on{' '}
            <Link href="/blog/fake-canada-job-offers-2026" className={a}>
              fake job offers
            </Link>{' '}
            shows how paid offers are used against applicants, and our page on{' '}
            <Link href="/no-guarantee-policy" className={a}>
              visa guarantees
            </Link>{' '}
            explains why nobody can promise one.
          </p>
        </Prose>
      </Section>

      {/* ===================== SOURCES ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Read it at the source"
          title="What do the official sources say?"
          subtitle={`We read these on ${FEES_CHECKED}, unless another date is shown. If one has changed since, follow the source, not us.`}
        />
        <Prose>
          <ul>
            <li>
              IRCC, <Out href={OFFICIAL.fees}>Fee list</Out> ({FEES_PAGE_DATE})
            </li>
            <li>
              IRCC, <Out href={REFUND}>How to get a refund</Out> and the Help Centre answer on the{' '}
              <Out href={COMPLIANCE_REFUND}>employer compliance fee</Out> (both read on 1 January 2027)
            </li>
            <li>
              IRCC, <Out href={OFFICIAL.times}>Check our current processing times</Out> (temporary applications
              updated {TIMES_UPDATED}; permanent residence updated {PR_TIMES_UPDATED})
            </li>
            <li>
              VFS Global, <Out href={OFFICIAL.vac}>Canada visa application centres in Pakistan: service charges</Out>{' '}
              (effective 1 November 2026)
            </li>
          </ul>
          <p>The totals with biometrics and the rupee conversions are our own arithmetic.</p>
        </Prose>
      </Section>

      {/* ===================== FAQ ===================== */}
      <Section tone="alt">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about Canada visa fees?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
        <div className="mx-auto mt-10 max-w-3xl">
          <ReviewedBy updated="1 January 2027" />
        </div>
      </Section>

      <CTASection
        eyebrow="Before you pay"
        title="Find out which application fits, and what it will cost"
        subtitle="Tell us what you want to do in Canada. The first consultation is free, and you will see government fees and our own fee as separate lines in writing."
        page="canada-visa-fees"
        service={SERVICE.VISIT_VISA}
        targetCountry="Canada"
        waMessage="Hi, I’d like to know what my Canada application would cost."
      />
    </>
  );
}
