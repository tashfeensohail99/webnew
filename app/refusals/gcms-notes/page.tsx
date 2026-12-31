import type { Metadata } from 'next';
import { OnThisPage } from '@/components/OnThisPage';
import Link from 'next/link';
import {
  PageHero,
  Section,
  SectionHeading,
  FeatureCard,
  Callout,
  FAQ,
  CTASection,
  Prose,
  Icon,
  ShortAnswer,
} from '@/components/ui';
import { CompareTable } from '@/components/CompareTable';
import { Out, textLink } from '@/components/Out';
import { ReviewedBy } from '@/components/ReviewedBy';
import { cad, pkr } from '@/lib/official-fees';
import { SERVICE } from '@/lib/site';

/**
 * The refusal-letter-vs-officer-notes page.
 *
 * The first half explains why the notes matter: refusal letters are written in
 * categories, and categories hide the actual finding. Access rules turn on who the
 * requester is and which statute the request falls under.
 *
 * Added 31 December 2026 (batch 57): how to order, fees, processing time and a sample.
 * Read that day:
 * - IRCC's Privacy Act page (24 April 2018), Access to Information page (19 May 2023),
 *   time limits (23 October 2012) and Help Centre answers 461, 463, 464 and 465 (14 December
 *   2026); the ATIP online request site and its FAQ (6 November 2026);
 * - IRCC's 2025-2026 report on the Privacy Act (20 November 2026), Table 1, for how long
 *   requests took. The rows are copied. "About 3 in 10" is our sum of the last four;
 * - the Privacy Commissioner's finding on GCMS reports, 26 March 2026.
 * Ours: what to write in the request, saving the request number, and the sample, which is
 * invented and labelled so. We did not open the request form past its privacy notice.
 *
 * RE-CHECK every November, when IRCC publishes the next yearly report, and check the C$5.
 */
export const metadata: Metadata = {
  title: 'GCMS Notes After a Canada Refusal: What They Show',
  description:
    'Order your own GCMS notes from Pakistan free under Canada’s Privacy Act. The steps, the C$5 route, how long IRCC really takes and a sample in plain English.',
  alternates: { canonical: '/refusals/gcms-notes' },
};

const PAGE = 'refusals-gcms-notes';

/** The application fee under the Access to Information Act, in Canadian dollars. */
const ATI_FEE = 5;
const S = {
  privacy: 'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/transparency/access-information-privacy/request-privacy-act.html',
  access: 'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/transparency/access-information-privacy/requests-information-act.html',
  online: 'https://atip-aiprp.apps.gc.ca/atip/welcome.do',
  onlineFaq: 'https://atip-aiprp.apps.gc.ca/atip/faq.do?caller=/atip/welcome.do',
  form: 'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/transparency/access-information-privacy/forms/request-5563.html',
  consent: 'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/transparency/access-information-privacy/forms/request-5744.html',
  fee: 'https://ircc.canada.ca/english/helpcentre/answer.asp?qnum=461&top=1',
  time: 'https://ircc.canada.ca/english/helpcentre/answer.asp?qnum=464&top=1',
  report: 'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/publications-manuals/privacy-act-2025-2026.html',
  finding: 'https://www.priv.gc.ca/en/opc-actions-and-decisions/investigations/investigations-into-federal-institutions/2025-26/pa_20260326_ircc/',
  complain: 'https://www.priv.gc.ca/en/report-a-concern/',
  officers:
    'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/publications-manuals/operational-bulletins-manuals/temporary-residents/visitors/refusals-overview.html',
  courtSample: 'https://www.fct-cf.ca/content/assets/pdf/base/Record%20for%20demonstration%20.pdf',
} as const;

/* What the letter hides — each of these is a real ambiguity, not a scare story. */
const AMBIGUITIES = [
  {
    icon: 'scale' as const,
    kicker: 'Ties to your home country',
    title: '“Not satisfied you will leave”',
    body: 'This single line can mean your employment looked thin, your family situation looked mobile, your travel history looked absent, or your stated purpose did not match your finances. Four different problems. One sentence.',
  },
  {
    icon: 'calculator' as const,
    kicker: 'Money',
    title: '“Personal assets and financial status”',
    body: 'Sometimes the officer doubted the amount. Sometimes the officer doubted where it came from, or who it really belonged to. Adding more money fixes the first and can make the second worse.',
  },
  {
    icon: 'doc' as const,
    kicker: 'Purpose',
    title: '“Purpose of visit”',
    body: 'This can mean the trip was not credible, or that the documents supporting it were not credible, or that the stated purpose did not fit the permit class applied for. The remedies are unrelated to one another.',
  },
  {
    icon: 'shield' as const,
    kicker: 'The serious one',
    title: 'A credibility or misrepresentation concern',
    body: 'A concern about a document’s authenticity is a different order of problem from a weak file, and it carries different consequences. You want to know which one you are dealing with before you file anything else.',
  },
];

const FAQS = [
  {
    q: 'What are GCMS notes, exactly?',
    a: 'IRCC officers work inside the Global Case Management System (GCMS), and they record entries as they process a file — what was reviewed, what was verified, what concerned them, and the reasoning that led to the decision. The refusal letter you received is a summary written from that record. The record itself is usually longer and more specific.',
  },
  {
    q: 'Why doesn’t the refusal letter just say all that?',
    a: 'The grounds on a refusal letter come from a standard list, often as ticked boxes, and one ground can cover several very different findings. That is why IRCC now sends an officer decision note with most refusals. The letter tells you the category. The decision note explains the decision, and the GCMS record can add more detail.',
  },
  {
    q: 'Will the notes tell me how to win next time?',
    a: 'No. They are a record of what an officer thought about the application you filed — not advice, and not a checklist. What they do is stop you guessing. Fixing the right weakness is your own work after that, and there is still no guaranteed outcome.',
  },
  {
    q: 'Can I request them myself from Pakistan?',
    a: 'For your own personal information, yes — IRCC states that Canadian citizens, permanent residents and foreign nationals can request their personal information under the Privacy Act regardless of where they are located. The narrower route is the Access to Information Act, which is limited to Canadian citizens, permanent residents and people present in Canada; if you are none of those, that request has to go through a representative who is, with your written consent. So the honest answer is that you can very likely do the personal-information request yourself. Check the eligibility on IRCC’s own pages before you pay anyone — including us — to do it for you.',
  },
  {
    q: 'Is there a fee?',
    a: `Not for your own file. IRCC charges nothing for a request under the Privacy Act, which you can use from Pakistan. The Access to Information Act route costs ${cad(ATI_FEE)}, ${pkr(ATI_FEE)}, and is for people in Canada, citizens and permanent residents. Anything above that is an agent’s own charge.`,
  },
  {
    q: 'Should I just reapply instead and save the time?',
    a: 'Sometimes that is genuinely the right call — if the weakness was obvious and you have since fixed it. But reapplying into an unread refusal is how people file the same application twice and collect a second refusal, which is a worse starting position than the first. If you cannot say in one sentence what went wrong, you are not ready to reapply.',
  },
  {
    q: 'Do I always need to order them?',
    a: 'Not always. IRCC now sends an officer decision note with the refusal letter for most temporary resident applications (since 29 July 2025) and most permanent resident applications (since 26 May 2026). Electronic travel authorizations, temporary resident permits and humanitarian and compassionate applications are not covered, and IRCC says it may remove portions of a note to protect secure, private or other sensitive information. So read everything IRCC actually sent you, attachments included, before you pay anyone to fetch anything. Order the GCMS notes if your refusal is older, if no note came with it, or if you need the fuller record. Bring us the full letter and any attachments and we’ll tell you whether there is anything left worth requesting.',
  },
  {
    q: 'Does requesting the notes pause the Federal Court deadline?',
    a: 'No. The time limit to apply to the Federal Court for leave and judicial review is 15 days for a matter arising in Canada and 60 days for a matter arising outside Canada, after the day you are notified of the decision or otherwise become aware of it. A request for your notes does not pause it, and waiting for a reply can use up much of the time you have. If you may want a court to look at the decision, speak to a Canadian lawyer now and order the notes alongside that, not before it.',
  },
  {
    q: 'How long does a request take?',
    a: 'The law gives IRCC 30 days, and it can add up to 30 more. In the year to 31 March 2026 it finished about 48% of Privacy Act requests within 30 days and about 70% within 60 days. Do not build anything time-sensitive around a reply arriving by a certain date.',
  },
];

export default function GcmsNotesPage() {
  return (
    <>
      <PageHero
        eyebrow="GCMS notes · After a refusal"
        title={
          <>
            GCMS notes: the refusal letter is the summary.{' '}
            <span className="text-gold-300">The officer’s notes are the reasoning.</span>
          </>
        }
        subtitle={
          <>
            Behind every IRCC decision there is a record of what the officer actually did and
            actually thought. Most refusals now come with a decision note written by the officer,
            and the full record can say more. Read what you were sent before you pay anyone for
            anything.
          </>
        }
      >
        <Link href="/book-consultation" className="btn btn-gold">
          Have your refusal read
          <span aria-hidden="true">→</span>
        </Link>
        <a href="#how-do-you-order-gcms-notes-from-pakistan" className="btn btn-ghost">
          How to order them yourself
        </a>
      </PageHero>
      <ShortAnswer question="What are GCMS notes, and should I order them after a refusal?">
        GCMS notes are the IRCC officer’s record of your file and the reasoning behind the decision.
        Most refusals now come with an officer decision note, so read that first. You can order your
        own notes from Pakistan, free, under the Privacy Act. IRCC has 30 days but often takes longer,
        and a request does not pause the Federal Court deadline.
      </ShortAnswer>
      <OnThisPage path="/refusals/gcms-notes" />

      {/* ===================== THE GAP ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="A category is not a reason"
          title="Why isn’t the refusal letter enough?"
          id="a-category-is-not-a-reason"
        />
        <Prose>
          <p>
            When an application is refused, IRCC sends a letter setting out the ground or grounds
            for the decision. Those grounds come from a standard list. They are accurate, and they
            are also broad enough that two applicants refused for the identical stated reason can
            have had entirely different things go wrong.
          </p>
          <p>
            Since 29 July 2025 for most temporary resident applications, and since 26 May 2026 for
            most permanent resident applications, IRCC also sends an{' '}
            <a
              href="https://www.canada.ca/en/immigration-refugees-citizenship/corporate/transparency/officer-decision-notes.html"
              className="font-semibold text-accent-500 link-underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              officer decision note
            </a>{' '}
            written by the officer who made the final decision. If you were refused recently, look
            for it first: you may already hold the reasoning. It does not cover eTAs, temporary
            resident permits or humanitarian and compassionate applications, and IRCC says it may
            remove portions of a note.
          </p>
          <p>
            Behind that, and continuously while your file was being worked, the officer was writing
            in IRCC’s Global Case Management System — which is why these are usually called GCMS
            notes: what documents were opened, what was checked against what, where the file was
            sent for further review, which specific element raised doubt, and the reasoning that
            closed the case. That record exists whether or not you ever ask for it.
          </p>
          <p>
            The gap between a standard ground and the actual reasoning is where money gets wasted. People read a one-line
            ground, form a theory about what it meant, and spend the next several months and a
            significant amount of money building a solution to a problem they guessed at.
          </p>
        </Prose>
        <CompareTable
          caption="Officer decision note and GCMS notes compared: what each is, how you get it, which refusals it covers and what can be missing"
          columns={['Question', 'Officer decision note', 'GCMS notes']}
          rows={[
            {
              label: 'What is it?',
              cells: [
                'A note written by the officer who made the final decision',
                'The record the officer kept in IRCC’s Global Case Management System while working your file',
              ],
            },
            {
              label: 'How do you get it?',
              cells: [
                'IRCC sends it with the refusal letter',
                'You request it; for your own personal information, under the Privacy Act',
              ],
            },
            {
              label: 'Which refusals?',
              cells: [
                'Most temporary resident applications since 29 July 2025, and most permanent resident applications since 26 May 2026',
                'Every decision: the record exists whether or not you ask for it',
              ],
            },
            {
              label: 'What can be missing?',
              cells: [
                'There is none for eTAs, temporary resident permits or humanitarian and compassionate applications, and IRCC may remove portions',
                'Some material is withheld under exemptions in the governing legislation, and some entries are terse',
              ],
            },
          ]}
        />
        <div className="mt-10">
          <Callout title="Asking for your notes does not stop the court clock">
            <p>
              An application to the Federal Court for leave and judicial review must be filed within
              15 days for a matter arising in Canada, or 60 days for a matter arising outside Canada,
              after the day you are notified of the decision or otherwise become aware of it (
              <a
                href="https://laws-lois.justice.gc.ca/eng/acts/i-2.5/section-72.html"
                className="font-semibold text-accent-500 link-underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                section 72 of the Act
              </a>
              , read at the source on 8 November 2026).
            </p>
            <p>
              Requesting your notes does not pause that, and
              waiting for a reply can use up much of it. If you may want a court to look at this decision, read about{' '}
              <Link href="/refusals/judicial-review" className="font-semibold text-accent-500 link-underline">
                judicial review
              </Link>{' '}
              and speak to a Canadian lawyer now.
            </p>
          </Callout>
        </div>
      </Section>

      {/* ===================== THE AMBIGUOUS GROUNDS ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Four grounds, several meanings"
          title="What can the most misread refusal grounds mean?"
          id="four-grounds-that-can-each-mean-several-different-things"
          subtitle="These are the ones people most often misread — and the misreadings are expensive, because the fixes point in opposite directions."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {AMBIGUITIES.map((a) => (
            <FeatureCard key={a.title} icon={<Icon name={a.icon} />} kicker={a.kicker} title={a.title}>
              {a.body}
            </FeatureCard>
          ))}
        </div>
      </Section>

      {/* ===================== WHAT THEY SETTLE ===================== */}
      <Section tone="paper">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading eyebrow="What the notes can settle" title="What can GCMS notes tell you?" id="questions-worth-answering-before-you-spend-again" />
            <ul className="mt-6 space-y-4">
              {[
                ['Which weakness actually decided it', 'Files often have more than one soft spot. Only one of them usually carried the decision.'],
                ['Whether a document was doubted', 'A concern about authenticity is a different problem from a concern about sufficiency, and needs a different response entirely.'],
                ['Whether the file was ever reviewed in depth', 'A file closed quickly on one point tells you something different from one that was worked through carefully.'],
                ['Whether reapplying is sensible at all', 'Sometimes the notes make it plain that the same application, filed again, gets the same answer.'],
              ].map(([term, def]) => (
                <li key={term} className="flex gap-4">
                  <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold-500 text-ink-950">
                    <Icon name="check" className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-serif text-lg text-ink-900">{term}</p>
                    <p className="mt-1 text-ink-600 text-pretty">{def}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <SectionHeading eyebrow="Expectations, honestly" title="What won’t GCMS notes do?" id="set-your-expectations-honestly" />
            <div className="mt-6 space-y-4 text-ink-600 text-pretty leading-relaxed">
              <p>
                The notes are a record, not a remedy. Reading them does not reopen your application,
                does not oblige IRCC to reconsider, and does not improve your position by itself.
              </p>
              <p>
                They can also be shorter or blunter than you hoped. Some entries are terse. Some
                material is withheld under the exemptions in the governing legislation. Anyone who
                tells you the notes will contain a tidy explanation of exactly how to succeed is
                selling you something.
              </p>
              <p>
                What they can do, when they are detailed, is replace a guess with something closer
                to a fact — which is often the difference between fixing your file and rebuilding
                the wrong part of it.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* ===================== WHO MAY ASK ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="The part people get wrong"
          title="Who can request GCMS notes?"
          id="who-is-allowed-to-ask-depends-on-who-you-are"
        />
        <Prose>
          <p>
            Access to Canadian federal records is governed by two different statutes, and they do
            not have the same entry requirements. A request for <em>your own personal information</em>{' '}
            falls under the <strong>Privacy Act</strong>, and IRCC states that Canadian citizens,
            permanent residents and foreign nationals can use it regardless of where they are
            located.
          </p>
          <p>
            A broader request for departmental records falls under the{' '}
            <strong>Access to Information Act</strong>, which IRCC states is open to Canadian
            citizens, permanent residents and people present in Canada — and if you are none of
            those, that request has to be made by a representative who is, with your written
            consent.
          </p>
          <p>
            The practical upshot is the opposite of what a lot of agents will tell you: if you are
            in Pakistan asking about your own refused application, the personal-information route is
            very likely open to you directly. Whose information you are asking for is the real
            constraint — a file that names your spouse or a child aged 16 or older is not simply
            yours to request, and IRCC requires a signed consent form (IMM 5744) for each of them.
          </p>
          <p>
            Check the current rules, forms and fees on IRCC’s own pages before relying on anything
            else — a forum post or an older step-by-step guide can be confidently wrong:{' '}
            <a
              href="https://www.canada.ca/en/immigration-refugees-citizenship/corporate/transparency/access-information-privacy/request-privacy-act.html"
              className="font-semibold text-accent-500 link-underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              who can request under the Privacy Act
            </a>{' '}
            and{' '}
            <a
              href={'https://ircc.canada.ca/english/helpcentre/answer.asp?qnum=458&top=1'}
              className="font-semibold text-accent-500 link-underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              who can request under the Access to Information Act
            </a>
            . Requests are submitted through the Government of Canada’s{' '}
            <a
              href="https://atip-aiprp.apps.gc.ca/atip/welcome.do"
              className="font-semibold text-accent-500 link-underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              ATIP online request service
            </a>
            . IRCC warns that high request volumes may affect its ability to respond on time, so
            allow for a wait.
          </p>
        </Prose>

        <div className="mt-10">
          <Callout title="Who this page isn’t for">
            <p>
              This route doesn’t suit you if any of the following is true. If you already know
              precisely why you were refused — the officer said it plainly, you recognise it, and
              you can state it in one sentence — you may not need the notes at all.
            </p>
            <p>
              If IRCC sent an
              officer decision note with your refusal letter and it answers your question, you are
              already holding the reasoning; don’t pay anyone, including us, to fetch more. If you are comfortable filing the
              personal-information request yourself, do that — it is your own record and the
              official pages linked above set out how.
            </p>
            <p>
              It also doesn’t suit anyone hoping the notes will produce a reversal. They are a
              record of a closed decision, not an appeal, and reading them does not oblige IRCC to
              do anything.
            </p>
          </Callout>
        </div>
      </Section>

      {/* ===================== HOW TO ORDER ===================== */}
      <Section tone="paper">
        <SectionHeading eyebrow="Do it yourself" title="How do you order GCMS notes from Pakistan?" />
        <Prose>
          <p>
            You can order your own GCMS notes from Pakistan online, free, under Canada’s <Out href={S.privacy}>Privacy Act</Out>. You do not need an agent, or a friend or
            relative in Canada.
          </p>
          <ol>
            <li>
              <strong>Find your numbers.</strong> Your letters from IRCC show an application number, usually one letter and nine digits, and a UCI of eight or ten
              digits.
            </li>
            <li>
              <strong>Open the government’s <Out href={S.online}>online request site</Out>.</strong> Choose the option for a request to IRCC about an immigration
              application.
            </li>
            <li>
              <strong>Make it a Privacy Act request</strong> for your own personal information. If you are asked to pay, you are on the other route.
            </li>
            <li>
              <strong>Say what you want.</strong> We suggest: “All officer notes in GCMS for application [number], refused on [date], and the electronic file.”
            </li>
            <li>
              <strong>Attach what the site’s checklist asks for.</strong> Each file can be up to 2 MB, as PDF, JPG, TIFF, PNG or Word. You cannot add papers after you
              send it.
            </li>
            <li>
              <strong>Add consent for anyone else on the file</strong> aged 16 or over, such as your husband or wife, on <Out href={S.consent}>form IMM 5744</Out>.
            </li>
            <li>
              <strong>Send it, and save the request number and the date.</strong> You will need both if the reply is late.
            </li>
          </ol>
          <p>
            You can also post <Out href={S.form}>form IMM 5563</Out> to the Access to Information and Privacy Division, IRCC, Ottawa, Ontario, K1A 1L1.
          </p>
        </Prose>
      </Section>

      {/* ===================== FEES ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Price"
          title="GCMS notes fees: how much do they cost?"
          subtitle="Two laws, two routes. From IRCC’s own pages, read on 31 December 2026."
        />
        <Prose>
          <p>
            Your own GCMS notes cost nothing from Pakistan under the Privacy Act. A request under the Access to Information Act costs {cad(ATI_FEE)}, {pkr(ATI_FEE)}.
          </p>
        </Prose>
        <CompareTable
          caption="The two ways to order GCMS notes from IRCC, compared"
          columns={['Question', 'Privacy Act', 'Access to Information Act']}
          rows={[
            { label: 'Who can use it?', cells: ['Anyone, in any country, for their own file', 'Citizens, permanent residents and people in Canada. Others need a representative who qualifies, and written consent'] },
            { label: 'Fee', cells: ['None', `${cad(ATI_FEE)}, ${pkr(ATI_FEE)}`] },
            { label: 'How to pay', cells: ['Nothing to pay', 'Card online, or a cheque or money order by post'] },
            { label: 'Time limit in law', cells: ['30 days, plus up to 30 more', '30 days, plus a reasonable extension'] },
            { label: 'Best for', cells: ['You, asking for your own notes', 'A lawyer or relative in Canada asking for you'] },
          ]}
        />
        <Prose>
          <p>
            An agent can charge for the work, but that is the agent’s price, not a government fee. The rupee figure is our own conversion. The <Out href={S.fee}>fee</Out>{' '}
            and <Out href={S.time}>time limits</Out> are in IRCC’s Help Centre.
          </p>
        </Prose>
      </Section>

      {/* ===================== TIME ===================== */}
      <Section tone="paper">
        <SectionHeading eyebrow="Waiting" title="What is the GCMS notes processing time?" />
        <Prose>
          <p>
            Canada’s law gives IRCC 30 days to answer a request from Pakistan. In the year to 31 March 2026 it finished only about 48% of Privacy Act requests in that time.
          </p>
        </Prose>
        <CompareTable
          caption="How long IRCC took to finish Privacy Act requests, April 2025 to March 2026"
          columns={['Time taken', 'Share of finished requests']}
          rows={[
            { label: '0 to 15 days', cells: ['15.45%'] },
            { label: '16 to 30 days', cells: ['32.88%'] },
            { label: '31 to 60 days', cells: ['21.93%'] },
            { label: '61 to 120 days', cells: ['11.14%'] },
            { label: '121 to 180 days', cells: ['9.62%'] },
            { label: '181 to 365 days', cells: ['3.95%'] },
            { label: 'More than a year', cells: ['5.03%'] },
          ]}
        />
        <Prose>
          <p>
            These are IRCC’s <Out href={S.report}>own figures</Out> for 74,396 finished requests from every country. It answered 50.28% on time, down from 87% a year
            earlier, and blames fewer staff.
          </p>
          <p>
            <strong>Watch the Court’s limit.</strong> About 3 in 10 requests took more than 60 days. That is all the time you have to go to the Federal Court from outside
            Canada.
          </p>
          <p>
            <strong>How do you follow a request?</strong> If 30 days pass with no reply, IRCC says to email <strong>ATIP-AIPRP@cic.gc.ca</strong> for the status. We found
            no online tracker for these requests on the pages we read. If IRCC still does not answer, you can complain to Canada’s{' '}
            <Out href={S.complain}>Privacy Commissioner</Out>, who also has delays of several months.
          </p>
        </Prose>
      </Section>

      {/* ===================== SAMPLE ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="An invented example"
          title="What does a GCMS notes sample look like?"
          subtitle="We made this example up. It is not from a real file, and it does not copy any client’s notes."
        />
        <Prose>
          <p>
            GCMS notes on a Canada refusal are short typed remarks by the officer. For a visitor visa from Pakistan, they might read like the invented lines below.
          </p>
        </Prose>
        <CompareTable
          caption="Invented example of GCMS notes on a refused visitor visa, with each line explained"
          columns={['Invented note', 'In plain English', 'What it points to']}
          rows={[
            {
              label: '“Application reviewed. Applicant wishes to visit brother in Toronto for 90 days.”',
              cells: ['The officer sums up what you asked for', 'Check that it matches your form'],
            },
            {
              label: '“Employer letter on file. Does not mention approved leave.”',
              cells: ['The job was accepted, but not that you can leave it for 90 days', 'A missing detail you can prove'],
            },
            {
              label: '“Large deposit shortly before application. Source not explained.”',
              cells: ['The doubt is where the money came from, not how much there is', 'The paper behind the deposit'],
            },
            {
              label: '“No previous travel. Neutral.”',
              cells: ['It did not help you, and it did not count against you', 'Nothing to fix'],
            },
            {
              label: '“On balance, not satisfied applicant will leave Canada at end of authorized stay. Refused.”',
              cells: [
                'The decision, under section 179(b) of the Regulations',
                'The job and money lines decided it',
              ],
            },
          ]}
        />
        <Prose>
          <p>
            Real notes vary. IRCC <Out href={S.officers}>tells its officers</Out> to record the circumstances, the steps they took and the detailed reasons for a refusal.
            The Federal Court publishes a <Out href={S.courtSample}>sample record</Out>, marked fictional, with an officer’s note in it.
          </p>
          <p>
            <strong>You may not get everything.</strong> Since 2023 IRCC has sent what it calls the Short Form, even to people who ask for the whole file. The Privacy
            Commissioner <Out href={S.finding}>found on 26 March 2026</Out> that this breaks the Privacy Act, and said IRCC had not agreed to change it. If a part you
            asked for is missing, you can complain.
          </p>
        </Prose>
      </Section>

      {/* ===================== HOW WE HANDLE IT ===================== */}
      <Section tone="paper">
        <SectionHeading eyebrow="How we work on a refusal" title="Read it first, then decide" />
        <Prose>
          <p>
            We start by reading what you already have. Often that is enough to tell you whether
            anything further is worth requesting, and occasionally it is enough to tell you the
            answer outright.
          </p>
          <p>
            If the notes are worth obtaining, we confirm which access route applies to you before
            anything is filed, and we tell you what it involves and what it costs. If they are not
            worth obtaining, we say so. And if the honest reading is that the route you applied
            under was never going to fit you, we will tell you that too — that conversation is
            cheaper than a second refusal on your record.
          </p>
          <p>
            Once you know the reason, compare{' '}
            <Link href="/canada-visa-refused" className="font-semibold text-accent-500 link-underline">
              your options after a refusal
            </Link>
            , or read{' '}
            <Link href="/refusals/re-applying" className="font-semibold text-accent-500 link-underline">
              what to change before you apply again
            </Link>
            .
          </p>
          <p>
            We cannot guarantee an outcome on any application, and no consultant can.{' '}
            <Link href="/no-guarantee-policy" className="font-semibold text-accent-500 link-underline">
              Read our no-guarantee policy
            </Link>
            .
          </p>
        </Prose>
      </Section>

      {/* ===================== FAQ ===================== */}
      <Section tone="alt">
        <SectionHeading eyebrow="Straight answers" title="Questions about GCMS notes" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
        <div className="mx-auto mt-10 max-w-3xl">
          <ReviewedBy updated="31 December 2026" />
        </div>
      </Section>

      <CTASection
        eyebrow="Before you reapply"
        title="Find out what your refusal actually said"
        subtitle="Send us the refusal letter and anything that came with it. We’ll tell you what it does and doesn’t establish, whether the officer’s notes are worth obtaining, and whether reapplying makes sense at all."
        page={PAGE}
        service={SERVICE.JR_RESUBMISSION}
        waMessage="Hi, my Canada application was refused and I’d like to understand the real reason before I reapply."
      />
    </>
  );
}
