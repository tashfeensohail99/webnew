import type { Metadata } from 'next';
import Link from 'next/link';
import { OnThisPage } from '@/components/OnThisPage';
import { CompareTable } from '@/components/CompareTable';
import { NumberTable } from '@/components/NumberTable';
import { Out, textLink as a } from '@/components/Out';
import { ReviewedBy } from '@/components/ReviewedBy';
import { PageHero, Section, SectionHeading, Callout, FAQ, CTASection, Prose, ShortAnswer } from '@/components/ui';
import { FEE, FEES_PAGE_DATE, OFFICIAL, TIME, TIMES_UPDATED, cad, pkr } from '@/lib/official-fees';
import { SERVICE } from '@/lib/site';

/**
 * The C10 work permit: the service page.
 *
 * This replaces the article /blog/c10-visa-canada (published 16 December 2026, owner
 * approved), which now redirects here. Nothing new was read for this page: every
 * rule comes from that article's sources, IRCC's instructions to its own officers
 * for C10 (page details 2026-10-20) and C11 (page details 2025-05-27), read in a
 * browser on 16 December 2026 and recorded in lib/facts.ts (c10Requirements,
 * c10Benefit, lmiaC10, c11OwnershipDuration). Fees and the work permit time come
 * from lib/official-fees.ts, which needs a monthly check.
 *
 * Added the same day, from IRCC's July 2024 evaluation of the International Mobility Program: the
 * 87% of officers (54% "great extent" plus 33% "moderate extent").
 *
 * Our own reading, not IRCC's: the "what can support it" column, the advice on
 * which code fits, and the warning about sellers. IRCC publishes one time for all
 * work permits from Pakistan, not one per code; no success rate for C10; no minimum
 * investment; no standard length in the C10 instructions. Do not add any of these.
 *
 * Why the move (1 January 2027): people search "c10 work permit" (600 a month in
 * Canada, Ahrefs, difficulty 0), not "c10 visa" (40). The article ranked around
 * position 10 for both after two weeks. A service page beside the C11 guide gets
 * the menu, the breadcrumb and the work permit enquiry button.
 */
export const metadata: Metadata = {
  title: { absolute: 'C10 Work Permit Canada: Requirements, Processing Time, Fee' },
  description:
    'The C10 work permit is an LMIA-exempt permit for a job that brings a significant benefit to Canada. Requirements, evidence, fees, processing time from Pakistan and C10 vs C11.',
  alternates: { canonical: '/work-permit-canada/c10' },
};

const CHECKED = '16 December 2026';

const C10 =
  'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/publications-manuals/operational-bulletins-manuals/temporary-residents/foreign-workers/exemption-codes/canadian-interests-significant-benefit-general-guidelines-r205-c10.html';
const C11 =
  'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/publications-manuals/operational-bulletins-manuals/temporary-residents/foreign-workers/exemption-codes/entrepreneurs-self-employed-seeking-only-temp-residence-r205-c11.html';

const EVALUATION =
  'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/reports-statistics/evaluations/evaluation-international-mobility-program.html';

const FAQS = [
  {
    q: 'What is a C10 work permit in Canada?',
    a: 'It is a Canadian work permit for a job that brings a significant economic, social or cultural benefit to Canada. C10 is a code in IRCC’s system under section 205(a) of the immigration regulations, not a separate visa. It needs no LMIA, but it does need a job offer from a Canadian employer.',
  },
  {
    q: 'What are the C10 work permit requirements?',
    a: 'IRCC’s instructions ask for two things: an offer of employment number, which the employer gets through IRCC’s Employer Portal, and detailed evidence of the benefit. The officer also checks that your duties, qualifications and experience match the job and the benefit claimed.',
  },
  {
    q: 'What is the C10 work permit processing time?',
    a: `IRCC publishes no time for C10 alone. For all work permit applications from Pakistan, its processing times tool showed ${TIME.work}, updated ${TIMES_UPDATED}.`,
  },
  {
    q: 'Is a C10 work permit LMIA-exempt?',
    a: 'Yes. C10 is one of the LMIA exemption codes, so the employer does not need a labour market impact assessment. The employer still submits the job offer in the Employer Portal and pays the compliance fee, unless exempt.',
  },
  {
    q: 'What is the difference between C10 and C11?',
    a: 'C10 is for an employee whose job benefits Canada. C11 is for an owner who controls at least 51% of a business and comes to run it. Both rest on a significant benefit to Canada.',
  },
  {
    q: 'Is there a minimum investment for C10?',
    a: 'No. IRCC’s C10 instructions set no investment amount, and IRCC publishes no success rate for C10. Be careful with anyone who quotes you either.',
  },
  {
    q: 'Can I get permanent residence through C10?',
    a: 'No. C10 is a temporary work permit, not permanent residence. IRCC’s instructions send owners who intend to settle to other routes, such as provincial and federal business programs.',
  },
  {
    q: 'Does a C10 job in Quebec need a CAQ?',
    a: 'No. For a job in Quebec, a C10 work permit does not need a Quebec Acceptance Certificate.',
  },
];

export default function C10WorkPermitPage() {
  return (
    <>
      <PageHero
        eyebrow="Work in Canada · C10 work permit"
        title={
          <>
            C10 work permit: <span className="text-gold-300">requirements, evidence, fees and how it differs from C11</span>
          </>
        }
        subtitle={`From IRCC’s own instructions to its officers, read on ${CHECKED}. C10 is for a job that brings a significant benefit to Canada.`}
      >
        <Link href="/book-consultation" className="btn btn-gold">
          Book a free consultation
        </Link>
        <Link href="/work-permit-canada" className="btn btn-ghost">
          C11 work permit guide
        </Link>
      </PageHero>
      <ShortAnswer question="What is a C10 work permit, and who can get one?">
        A C10 work permit is a Canadian work permit for a job that brings a significant economic, social or
        cultural benefit to Canada. It needs no labour market test (LMIA), but it does need a job offer from
        a Canadian employer and documents that prove the benefit. If you will own and run the business
        yourself, the code to look at is C11, not C10.
      </ShortAnswer>
      <OnThisPage path="/work-permit-canada/c10" />

      {/* ===================== WHAT ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="The basics"
          title="What is the C10 work permit in Canada?"
          subtitle="People also call it the C10 visa. It is a code in IRCC’s system, not a separate visa."
        />
        <Prose>
          <p>
            C10 sits under section 205(a) of the immigration regulations. IRCC’s{' '}
            <Out href={C10}>instructions to its officers</Out> describe it as flexibility for “unique or
            exceptional situations”.
          </p>
          <p>
            The same page says C10 should not be used “for the sake of convenience”. The benefit has to be
            clear, compelling and documented. So it is not a general route for anyone without an LMIA.
          </p>
          <p>
            C10 is one of several LMIA exemption codes. Our guide to{' '}
            <Link href="/work-permits/lmia-exempt" className={a}>
              LMIA-exempt work permits
            </Link>{' '}
            and our post on{' '}
            <Link href="/blog/lmia-exempt-work-permit-codes" className={a}>
              what each code means
            </Link>{' '}
            cover the others.
          </p>
        </Prose>
      </Section>

      {/* ===================== REQUIREMENTS ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Requirements"
          title="What are the C10 work permit requirements?"
          subtitle="A job offer through IRCC’s portal, and proof of the benefit."
        />
        <Prose>
          <ul>
            <li>
              <strong>An offer of employment number.</strong> The employer gets it by submitting the job offer
              in IRCC’s Employer Portal. A paper form is accepted only when IRCC has authorised it.
            </li>
            <li>
              <strong>Detailed evidence of the benefit.</strong> An employment letter can explain how your work
              would help Canada, but the claim needs documents behind it.
            </li>
          </ul>
          <p>
            Copying wording from IRCC’s website is “not sufficient evidence”, the instructions say. The officer
            also checks that your duties, qualifications and experience match both the job and the benefit.
          </p>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <Callout title="No minimum investment, and no published success rate">
            <p>
              IRCC’s C10 instructions set no investment amount, and IRCC publishes no success rate for C10. Be
              careful with anyone who quotes you either.
            </p>
          </Callout>
        </div>
      </Section>

      {/* ===================== BENEFIT ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Significant benefit"
          title="What counts as a significant benefit to Canada?"
          subtitle="The good your work does must reach beyond you, your family and your employer."
        />
        <Prose>
          <p>IRCC’s examples include:</p>
          <ul>
            <li>creating many jobs or training places for Canadians;</li>
            <li>bringing a new or unique product or service that Canadians would otherwise lack;</li>
            <li>growing a Canadian industry or its exports;</li>
            <li>bringing investment and activity to a remote area;</li>
            <li>recognised achievement in the arts, science or scholarship.</li>
          </ul>
          <p>
            It need not be felt across the whole country. Officers are told to judge “significant” against the
            town, the industry or the sector. A benefit in one small community can count if it is well
            documented.
          </p>
        </Prose>
      </Section>

      {/* ===================== EVIDENCE ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Evidence"
          title="What evidence should a C10 application include?"
          subtitle="IRCC sets no fixed list. Its instructions tell officers what to look at, so the file should answer each point."
        />
        <CompareTable
          caption="What an officer checks in a C10 work permit application and what can support it"
          columns={['What the officer checks', 'What can support it']}
          rows={[
            { label: 'Does the job match the benefit?', cells: ['A detailed job offer: the duties, and how each one leads to the benefit'] },
            { label: 'Can this person do it?', cells: ['Degrees, licences, reference letters and proof of past results'] },
            { label: 'Does the good reach beyond the employer?', cells: ['Jobs or training planned for Canadians, contracts, letters from customers or the community'] },
            { label: 'Is the achievement real?', cells: ['Awards, patents, publications, or membership of a body that requires excellence'] },
            { label: 'Is the employer active in the field?', cells: ['Company records, and its plans to grow or improve in its industry'] },
          ]}
        />
        <Prose>
          <p>
            The left column is from IRCC’s C10 instructions. The right column is our suggestion, except the
            awards and publications, which IRCC names itself.
          </p>
          <p>
            Officers find this part hard to judge. In an <Out href={EVALUATION}>IRCC study published in July 2024</Out>, 87% of the officers surveyed said evidence of a
            C10’s benefit was difficult to assess to a moderate or great extent. So make each claim easy to check.
          </p>
        </Prose>
      </Section>

      {/* ===================== C10 VS C11 ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="C10 or C11"
          title="What is the difference between C10 and C11?"
          subtitle="Both rest on a significant benefit to Canada. The difference is who you are: an employee or an owner."
        />
        <CompareTable
          caption="C10 and C11 work permits compared"
          columns={['Question', 'C10', 'C11']}
          rows={[
            { label: 'Who it is for', cells: ['A worker whose job would clearly benefit Canada', 'An owner who will run their own business in Canada'] },
            { label: 'Who makes the job offer', cells: ['A Canadian employer, through IRCC’s Employer Portal', 'You do, for yourself, through the same portal'] },
            { label: 'Ownership', cells: ['Not part of the test', 'You must control at least 51% of the business'] },
            { label: 'Your own money', cells: ['No investment amount is set', 'Business funds, plus separate funds to support yourself; no fixed investment amount'] },
            { label: 'What you must prove', cells: ['A significant economic, social or cultural benefit', 'The same benefit, plus a real start-up plan and a temporary stay'] },
            { label: 'Length', cells: ['No standard length given in the instructions', 'Normally up to 18 months'] },
          ]}
        />
        <Prose>
          <p>
            IRCC’s <Out href={C11}>C11 instructions</Out> deal with the case in between. Someone who owns less
            than 51% and comes to work in the business must apply as an employee. That may mean an LMIA, or
            another LMIA-exempt code.
          </p>
          <p>
            If you will own and manage the business, IRCC has a code for exactly that. Choosing C10 because it
            sounds easier would not change what the officer has to be satisfied of. Our{' '}
            <Link href="/work-permit-canada" className={a}>
              C11 work permit guide
            </Link>{' '}
            covers the ownership test, the funds and the evidence in full, and our guide to the{' '}
            <Link href="/work-permit-canada/business-plan" className={a}>
              C11 business plan
            </Link>{' '}
            covers the plan.
          </p>
        </Prose>
      </Section>

      {/* ===================== COST AND TIME ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Fees and time"
          title="How much does a C10 work permit cost, and how long does it take?"
          subtitle={`Government fees from IRCC’s fee list of ${FEES_PAGE_DATE}. Our own fee is separate.`}
        />
        <NumberTable
          caption="Government fees for a C10 work permit in Canadian dollars"
          columns={['Fee', 'Amount', 'Who pays']}
          rows={[
            { label: 'Work permit', cells: [cad(FEE.workPermit), 'You'] },
            { label: 'Biometrics, if you must give them', cells: [cad(FEE.biometrics), 'You'] },
            { label: 'Employer compliance fee, unless exempt', cells: [cad(FEE.employerCompliance), 'The employer'] },
          ]}
        />
        <Prose>
          <p>
            Your two fees together are {cad(FEE.workPermit + FEE.biometrics)}, {pkr(FEE.workPermit + FEE.biometrics)}.
            They are on IRCC’s <Out href={OFFICIAL.fees}>fee list</Out>.
          </p>
          <p>
            IRCC does not publish a processing time for C10 alone. For all work permit applications from
            Pakistan, its <Out href={OFFICIAL.times}>processing times tool</Out> showed {TIME.work}, updated{' '}
            {TIMES_UPDATED}. Our page on{' '}
            <Link href="/work-permit-canada/processing-time" className={a}>
              C11 and C10 processing time
            </Link>{' '}
            reads today’s figure from IRCC’s own file and explains the two-week target some jobs may qualify for. Our guide to{' '}
            <Link href="/canada-immigration-from-pakistan/visa-fees" className={a}>
              Canada visa fees and times from Pakistan
            </Link>{' '}
            has the other visas.
          </p>
          <p>
            Our own fee for a C10 file is on our{' '}
            <Link href="/fees" className={a}>
              fees page
            </Link>
            , with the stages in which you pay it.
          </p>
        </Prose>
      </Section>

      {/* ===================== HOW ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Step by step"
          title="How do you apply for a C10 work permit from Pakistan?"
          subtitle="The employer goes first. You apply once you have the offer number."
        />
        <Prose>
          <ol>
            <li>The Canadian employer submits the job offer in IRCC’s Employer Portal and explains the benefit there.</li>
            <li>The employer pays the compliance fee, unless exempt, and gives you the offer of employment number.</li>
            <li>You apply online for a work permit, with that number and the evidence of the benefit.</li>
            <li>
              You give{' '}
              <Link href="/canada-immigration-from-pakistan/biometrics" className={a}>
                biometrics in Pakistan
              </Link>
              , if IRCC asks for them, and wait for the decision.
            </li>
          </ol>
          <p>For a job in Quebec, C10 does not need a Quebec Acceptance Certificate (CAQ).</p>
        </Prose>
      </Section>

      {/* ===================== REFUSALS ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Refusals"
          title="Why is a C10 work permit refused?"
          subtitle="Going by IRCC’s instructions, a C10 file is weak in five situations."
        />
        <Prose>
          <ul>
            <li>The benefit helps only you, your family and the employer.</li>
            <li>The explanation is copied from IRCC’s website.</li>
            <li>Your duties or experience do not match the benefit claimed.</li>
            <li>The officer thinks the risk, such as displacing Canadians or holding down wages, is greater than the benefit.</li>
            <li>C10 looks like a convenient way around the LMIA.</li>
          </ul>
          <p>
            A refusal does not end your options. Our guide to{' '}
            <Link href="/work-permit-canada/refusals" className={a}>
              C11 and C10 refusals
            </Link>{' '}
            shows what to do next, and our guide to{' '}
            <Link href="/refusals/judicial-review" className={a}>
              judicial review
            </Link>{' '}
            explains how long you have to go to court.
          </p>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <Callout title="Be careful with anyone selling a “C10 job offer”">
            <p>
              The employer and the benefit must both be real, and a false offer can count as{' '}
              <Link href="/refusals/misrepresentation" className={a}>
                misrepresentation
              </Link>
              . Neither C10 nor C11 is permanent residence. Owners who intend to settle are assessed under
              other routes, which our page on{' '}
              <Link href="/business-immigration" className={a}>
                business immigration
              </Link>{' '}
              explains.
            </p>
          </Callout>
        </div>
      </Section>

      {/* ===================== FAQ ===================== */}
      <Section tone="paper">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about the C10 work permit?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
        <div className="mx-auto mt-6 max-w-3xl">
          <ReviewedBy updated="1 January 2027" />
        </div>
      </Section>

      <CTASection
        eyebrow="Have a Canadian employer or a business plan?"
        title="Find out whether your case fits C10, C11 or neither"
        subtitle="Tell us about the job, the employer and what the work would bring to Canada. The first consultation is free, and we will say plainly if the code does not fit."
        page="c10-work-permit"
        service={SERVICE.WORK_PERMIT}
        waMessage="Hi, I’d like to know whether my case fits a C10 work permit."
      />
    </>
  );
}
