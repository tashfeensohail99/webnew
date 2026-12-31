import type { Metadata } from 'next';
import Link from 'next/link';
import { timesFor } from '@/components/ApplyFromTimes';
import { CompareTable } from '@/components/CompareTable';
import { MidPagePrompt } from '@/components/MidPagePrompt';
import { OnThisPage } from '@/components/OnThisPage';
import { Out, textLink as a } from '@/components/Out';
import { ReviewedBy } from '@/components/ReviewedBy';
import { WhatsAppCta } from '@/components/WhatsAppCta';
import { PageHero, Section, SectionHeading, Callout, FAQ, CTASection, Prose, ShortAnswer } from '@/components/ui';
import { FEE, FEES_PAGE_DATE, OFFICIAL, cad, pkr } from '@/lib/official-fees';
import { SERVICE } from '@/lib/site';

/**
 * Canada work visa from Pakistan: price, jobs and routes (28 December 2026, batch 50).
 *
 * Written for the words people type ("canada work visa price in pakistan", "jobs in
 * canada for pakistani", "free work visa"). It introduces the routes and hands over:
 * /work-permits explains open and employer-specific permits, /work-permits/lmia the
 * LMIA, /work-permit-canada C11 and /work-permit-canada/c10 C10.
 *
 * Fees come from lib/official-fees.ts and the waiting time live from IRCC's file.
 * Job Bank's page for foreign candidates (modified 1 December 2026) was read on 28
 * December 2026. The rule that a worker never pays for an LMIA is from ESDC and
 * sections 209.2 and 209.3 of the Regulations, as cited in
 * /blog/fake-canada-job-offers-2026. Our own words: the advice on what to do first.
 */
export const metadata: Metadata = {
  title: { absolute: 'Canada Work Visa Price in Pakistan, Jobs and Rules' },
  description:
    'Canada work visa from Pakistan: the official fee in rupees, the waiting time now, how to find real jobs, work permits without an LMIA, and scams to avoid.',
  alternates: { canonical: '/work-permits/canada-work-visa-pakistan' },
};

/** The waiting time refreshes with the processing times tool. */
export const revalidate = 21600;

const PAGE = 'canada-work-visa-pakistan';
const CHECKED = '28 December 2026';

const SRC = {
  jobBank: 'https://www.jobbank.gc.ca/findajob/foreign-candidates',
  work: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada.html',
  esdc: 'https://www.canada.ca/en/employment-social-development/services/foreign-workers/median-wage/high/requirements.html',
  nonCompliant: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/employers-non-compliant.html',
  fraud: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/protect-fraud/report-fraud.html',
} as const;

const TOTAL = FEE.workPermit + FEE.biometrics;

export default async function CanadaWorkVisaPage() {
  const t = await timesFor('PK');

  const FAQS = [
    {
      q: 'What is the Canada work visa price in Pakistan?',
      a: `${cad(FEE.workPermit)} for the work permit and ${cad(FEE.biometrics)} for biometrics: ${cad(TOTAL)} in all, ${pkr(TOTAL)}. The visa centre’s charges, medical exam and police certificate are extra. IRCC keeps the work permit fee if it refuses you.`,
    },
    {
      q: 'How much does a 2-year work permit for Canada cost?',
      a: `The same as a shorter one. IRCC charges ${cad(FEE.workPermit)} for each work permit application, whatever its length. The officer decides how long the permit lasts, usually from the job offer and your passport. Anyone selling a “2-year visa” for lakhs is charging for something else.`,
    },
    {
      q: 'Can I get a job in Canada from Pakistan?',
      a: 'Yes, if a Canadian employer is ready to hire from abroad and the permit rules are met. On Canada’s Job Bank, choose jobs marked as open to international candidates. You cannot apply for the others without a work permit.',
    },
    {
      q: 'Is there a free work visa for Canada?',
      a: 'No. Everyone pays the government fee unless an official exemption applies. A real employer pays for the LMIA and its own recruitment, so you should not pay for a job. Posts offering a “free visa” often ask for money later.',
    },
    {
      q: 'Can I get a Canada work permit without a job offer?',
      a: 'In some cases. C11 is for people who will own and run a business in Canada. Open work permits are for set groups, such as some husbands and wives of workers and students, and graduates of Canadian colleges. There is no general open permit.',
    },
    {
      q: 'Do I need IELTS for a Canada work visa?',
      a: 'There is no single language rule for every work permit. The officer must believe that you can do the job, so the employer, the job or the officer may need proof of English or French. Permanent residence routes do set language scores.',
    },
    {
      q: 'How long does a Canada work visa take from Pakistan?',
      a: `IRCC’s tool shows ${t.w} for work permits from Pakistan, updated ${t.on}. It is not a promise, and it leaves out the time to give biometrics and the time an employer needs for an LMIA.`,
    },
    {
      q: 'Can my family come with me?',
      a: 'They can apply, but each person needs their own application. A husband or wife can get an open work permit only in some cases, depending on your job and permit. Check that before you accept an offer.',
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Canada · Work visa"
        title={
          <>
            Canada work visa from Pakistan: <span className="text-gold-300">the real price, the real jobs and the routes that exist</span>
          </>
        }
        subtitle="Canada calls it a work permit. Fees and times are from the Canadian government, and nobody can sell you a job offer."
      >
        <WhatsAppCta
          intent={{
            service: SERVICE.WORK_PERMIT,
            page: PAGE,
            targetCountry: 'Canada',
            message: 'Hi, I’d like to ask about a Canada work permit.',
          }}
        >
          Ask about a work permit
        </WhatsAppCta>
        <Link href="/tools/work-permit-eligibility" className="btn btn-ghost">
          Check which route fits
        </Link>
      </PageHero>
      <ShortAnswer question="How can you get a Canada work visa from Pakistan?">
        You need a Canadian employer who can hire from abroad, or a route that does not need one, such as C11 for business owners. The government charges {cad(FEE.workPermit)}{' '}
        plus {cad(FEE.biometrics)} for biometrics, {pkr(TOTAL)} together. No genuine employer will ask you to pay for the job.
      </ShortAnswer>
      <OnThisPage path="/work-permits/canada-work-visa-pakistan" />

      {/* ===================== PRICE ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Price"
          title="What is the Canada work visa price in Pakistan?"
          subtitle={`Official fees for one person, from IRCC’s list of ${FEES_PAGE_DATE}.`}
        />
        <CompareTable
          caption="What a Canada work permit costs a person applying from Pakistan, and who pays"
          columns={['Fee', 'Amount', 'Who pays']}
          rows={[
            { label: 'Work permit', cells: [`${cad(FEE.workPermit)}, ${pkr(FEE.workPermit)}`, 'You'] },
            { label: 'Biometrics', cells: [`${cad(FEE.biometrics)}, ${pkr(FEE.biometrics)}`, 'You, if IRCC asks for them'] },
            { label: 'Both together', cells: [<strong key="t" className="text-ink-900">{`${cad(TOTAL)}, ${pkr(TOTAL)}`}</strong>, 'You'] },
            { label: 'Employer compliance fee, for LMIA-exempt jobs', cells: [cad(FEE.employerCompliance), 'The employer'] },
            { label: 'LMIA fee', cells: ['Set by the Canadian government', 'The employer. It cannot be passed to you'] },
          ]}
        />
        <Prose>
          <p>
            The visa centre’s charges, a medical exam and police certificates come on top if you need them. Our{' '}
            <Link href="/canada-immigration-from-pakistan/visa-fees" className={a}>
              Canada visa fees page
            </Link>{' '}
            has those in rupees. Fees are from <Out href={OFFICIAL.fees}>IRCC’s list</Out>.
          </p>
          <p>
            A price of many lakhs for a “Canada work visa” is not a government fee. Ask what it is for, in writing, before you pay anyone, including us. What we charge is on
            our{' '}
            <Link href="/fees" className={a}>
              fees page
            </Link>
            .
          </p>
        </Prose>
      </Section>

      {/* ===================== ROUTES ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Routes"
          title="Which Canada work permits can Pakistanis apply for?"
          subtitle="Start from your own position: hired by an employer, running a business, or joining family."
        />
        <CompareTable
          caption="Canada work permit routes for people applying from Pakistan"
          columns={['Your position', 'Route', 'Job offer needed?']}
          rows={[
            {
              label: 'A Canadian employer wants to hire you',
              cells: [
                <Link key="l" href="/work-permits/lmia" className={a}>
                  Work permit with an LMIA
                </Link>,
                'Yes, and the employer applies for the LMIA first',
              ],
            },
            {
              label: 'Your job would clearly benefit Canada',
              cells: [
                <Link key="c10" href="/work-permit-canada/c10" className={a}>
                  C10 work permit
                </Link>,
                'Yes, but no LMIA',
              ],
            },
            {
              label: 'You will own and run a business there',
              cells: [
                <Link key="c11" href="/work-permit-canada" className={a}>
                  C11 work permit
                </Link>,
                'No outside employer. You must control at least 51%',
              ],
            },
            {
              label: 'Your company is moving you to its Canadian branch',
              cells: [
                <Link key="ict" href="/work-permits/intra-company-transfer" className={a}>
                  Intra-company transfer
                </Link>,
                'Yes, from the related company',
              ],
            },
            {
              label: 'You speak French',
              cells: [
                <Link key="c16" href="/blog/c16-francophone-mobility-pakistan" className={a}>
                  Francophone Mobility (C16)
                </Link>,
                'Yes, outside Quebec, but no LMIA',
              ],
            },
            {
              label: 'Your husband or wife works or studies in Canada',
              cells: [
                <Link key="sowp" href="/work-permits/spousal-open-work-permit" className={a}>
                  Spousal open work permit
                </Link>,
                'No, but only some couples qualify',
              ],
            },
          ]}
        />
        <Prose>
          <p>
            New to these words? Our guide to{' '}
            <Link href="/work-permits" className={a}>
              how Canadian work permits work
            </Link>{' '}
            explains open and employer-specific permits.
          </p>
        </Prose>
      </Section>

      {/* ===================== JOBS ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Jobs"
          title="How do you find real jobs in Canada from Pakistan?"
          subtitle="Start with the Canadian government’s own job site. It is free."
        />
        <Prose>
          <ol>
            <li>
              Open <Out href={SRC.jobBank}>Job Bank’s page for candidates outside Canada</Out>. Search only the jobs marked as open to international candidates. The others
              are for people who already have a permit or status.
            </li>
            <li>Check whether your job needs a licence in Canada. Nurses, engineers, electricians and drivers often do.</li>
            <li>Send a short resume that says where you live, what you have done, and whether you hold a Canadian work permit.</li>
            <li>
              When an offer comes, look the employer up yourself. Find its website and phone number without using the ones in the message, and check IRCC’s{' '}
              <Out href={SRC.nonCompliant}>list of employers who broke the rules</Out>.
            </li>
            <li>Ask the employer which permit it plans to use, and whether it has the LMIA or the offer of employment number.</li>
          </ol>
          <p>
            Skilled workers have a second path: permanent residence without a job offer. See{' '}
            <Link href="/express-entry" className={a}>
              Express Entry
            </Link>{' '}
            and{' '}
            <Link href="/blog/canada-pr-without-ielts-or-job-offer" className={a}>
              PR without a job offer
            </Link>
            .
          </p>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <Callout title="If you are asked to pay for the job, stop">
            <p>
              Canada’s rules say <Out href={SRC.esdc}>the employer pays the LMIA fee</Out> and cannot recover it, or its recruitment costs, from you. Using a bought or fake offer
              can also bar you from Canada for five years. Our article on{' '}
              <Link href="/blog/fake-canada-job-offers-2026" className={a}>
                fake Canada job offers
              </Link>{' '}
              has the warning signs and where to report them. If the advert says “free visa” or “lottery”, read our{' '}
              <Link href="/free-visa-pakistan" className={a}>
                guide to free visa claims
              </Link>{' '}
              first.
            </p>
          </Callout>
        </div>
      </Section>

      <MidPagePrompt />

      {/* ===================== STEPS ===================== */}
      <Section tone="alt">
        <SectionHeading eyebrow="Step by step" title="How do you apply for a Canada work permit from Pakistan?" />
        <Prose>
          <ol>
            <li>Get the right paper first: the LMIA and job offer, the offer of employment number, or your own business file for C11.</li>
            <li>
              Apply online with <Out href={SRC.work}>IRCC</Out> and pay the fees. Declare every past refusal, from any country.
            </li>
            <li>
              Give{' '}
              <Link href="/canada-immigration-from-pakistan/biometrics" className={a}>
                biometrics in Pakistan
              </Link>{' '}
              after IRCC’s letter comes.
            </li>
            <li>
              Do a{' '}
              <Link href="/canada-immigration-from-pakistan/medical-exam" className={a}>
                medical exam
              </Link>{' '}
              and send a{' '}
              <Link href="/canada-immigration-from-pakistan/police-certificate" className={a}>
                police certificate
              </Link>{' '}
              if you are asked.
            </li>
            <li>If you are approved, you travel with a visa and an approval letter. The permit itself is given to you when you arrive in Canada.</li>
          </ol>
        </Prose>
      </Section>

      {/* ===================== DOCUMENTS ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Requirements"
          title="What are the requirements for a Canada work visa from Pakistan?"
          subtitle="The officer has two main questions: can you do this job, and will you leave when the permit ends?"
        />
        <Prose>
          <ul>
            <li>a passport that covers the time you want to work;</li>
            <li>the job offer, with the LMIA or the offer of employment number;</li>
            <li>proof that you can do the job: experience letters, degrees, licences;</li>
            <li>money to support yourself and any family who come with you, and to go home;</li>
            <li>papers that show your work, family and property in Pakistan;</li>
            <li>the forms, filled in truthfully, with dates and job titles that match your letters.</li>
          </ul>
          <p>IRCC makes a checklist for you when you apply online. If it asks for something that is not here, follow the checklist.</p>
        </Prose>
      </Section>

      {/* ===================== TIME ===================== */}
      <Section tone="alt">
        <SectionHeading eyebrow="Waiting time" title="How long does a Canada work visa take from Pakistan?" />
        <Prose>
          <p>
            <strong className="text-ink-900">{t.w}</strong> for work permits, on IRCC’s <Out href={OFFICIAL.times}>processing times tool</Out>, updated {t.on}. IRCC gives one time
            for all work permits from Pakistan, not one for each type. Business owners can see the{' '}
            <Link href="/work-permit-canada/processing-time" className={a}>
              C11 and C10 processing time
            </Link>
            , the full cost, and how the wait has changed since 2018.
          </p>
          <p>
            An LMIA takes extra time before that, and only the employer can ask for it. You can compare other visas and countries in our{' '}
            <Link href="/tools/processing-times" className={a}>
              processing times tool
            </Link>
            .
          </p>
        </Prose>
      </Section>

      {/* ===================== REFUSED ===================== */}
      <Section tone="paper">
        <SectionHeading eyebrow="Refusals" title="What if your Canada work visa was refused?" />
        <Prose>
          <p>
            Read the officer’s decision note before you apply again. It usually points to one of three things: the job or the benefit, your ability to do the work, or doubt that
            you will leave.
          </p>
          <p>
            Business owners should read{' '}
            <Link href="/work-permit-canada/refusals" className={a}>
              C11 and C10 refusals
            </Link>
            . For any other permit, start with{' '}
            <Link href="/canada-visa-refused" className={a}>
              what to do after a refusal
            </Link>
            . The time to go to court is short: 60 days for a decision made outside Canada.
          </p>
        </Prose>
      </Section>

      {/* ===================== FAQ ===================== */}
      <Section tone="alt">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about Canada work visas?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
      </Section>

      {/* ===================== SOURCES ===================== */}
      <Section tone="paper" size="sm">
        <SectionHeading
          eyebrow="Read it at the source"
          title="Where does this information come from?"
          subtitle="If one of these has changed since we read it, follow it, not us."
        />
        <Prose>
          <ul>
            <li>
              IRCC: <Out href={OFFICIAL.fees}>fee list</Out> ({FEES_PAGE_DATE}), <Out href={OFFICIAL.times}>processing times</Out> ({t.on}) and <Out href={SRC.work}>work in Canada</Out>
            </li>
            <li>
              Job Bank: <Out href={SRC.jobBank}>foreign candidates from outside Canada</Out>, read on {CHECKED}
            </li>
            <li>
              Employment and Social Development Canada: <Out href={SRC.esdc}>what employers must pay</Out>
            </li>
            <li>
              IRCC: <Out href={SRC.fraud}>how to report immigration fraud</Out>
            </li>
          </ul>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <ReviewedBy updated="December 2026" />
        </div>
      </Section>

      <CTASection
        title="Not sure which work permit fits you?"
        subtitle="Tell us your job, your business and any refusal. If you have been given a job offer, send it to us before you pay anyone."
        page={PAGE}
        service={SERVICE.WORK_PERMIT}
        targetCountry="Canada"
        waMessage="Hi, I’d like to ask about a Canada work permit."
      />
    </>
  );
}
