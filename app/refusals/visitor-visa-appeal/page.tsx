import type { Metadata } from 'next';
import Link from 'next/link';
import { CompareTable } from '@/components/CompareTable';
import { MidPagePrompt } from '@/components/MidPagePrompt';
import { OnThisPage } from '@/components/OnThisPage';
import { Out, textLink as a } from '@/components/Out';
import { ReviewedBy } from '@/components/ReviewedBy';
import { WhatsAppCta } from '@/components/WhatsAppCta';
import { PageHero, Section, SectionHeading, Callout, FAQ, CTASection, Prose, ShortAnswer } from '@/components/ui';
import { SERVICE } from '@/lib/site';

/**
 * "Can I appeal a Canada visitor visa refusal?" (batch 56, 31 December 2026).
 *
 * Kept to VISITOR visas and to the appeal question, so it does not repeat the hub at
 * /canada-visa-refused or the three route guides it links to.
 *
 * Read on 31 December 2026: IRCC Help Centre answers 422 and 1485 (both dated 14
 * December 2026) and the Federal Court's procedural chart for immigration (3 December
 * 2026), which gives the 15 and 60 days and the later steps. The Justice Laws site was
 * not readable that day, so nothing here rests on it alone.
 *
 * Added 1 January 2027, from IRCC's report to Parliament of 2 October 2024: a request to
 * look again has no fee and, "anecdotally", a large portion are refused; and the 40% figure,
 * which must always carry its limits (see /refusals/re-applying).
 *
 * Ours: the "which route fits" table, the five-day plan and the 70-day sum, which adds
 * the chart's own 30, 30 and 10 days.
 */
export const metadata: Metadata = {
  title: 'Appeal a Canada Visitor Visa Refusal',
  description:
    'You cannot appeal a Canada visitor visa refusal in the usual way. What you can do instead: apply again, ask IRCC to look again, or go to the Federal Court.',
  alternates: { canonical: '/refusals/visitor-visa-appeal' },
};

const PAGE = 'visitor-visa-appeal';
const HELP = 'https://ircc.canada.ca/english/helpcentre/answer.asp?qnum=422';
const AGAIN = 'https://ircc.canada.ca/english/helpcentre/answer.asp?qnum=1485';
const REPORT =
  'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/publications-manuals/report-on-super-visa-income-requirement-appeal-process-special-circumstances-temp-resident-visas.html';
const COURT = 'https://www.fct-cf.ca/en/pages/representing-yourself/procedural-charts/application-for-leave-and-for-judicial-review-immigration';
const WA = {
  service: SERVICE.JR_RESUBMISSION,
  page: PAGE,
  targetCountry: 'Canada',
  message: 'Hi, my Canada visitor visa was refused. Can you look at the letter and tell me my options?',
};

const FAQS = [
  {
    q: 'Can I appeal a Canada visitor visa refusal?',
    a: 'No. IRCC says there is no formal process to appeal a decision on a temporary residence application, which includes a visitor visa. You can apply again, or ask the Federal Court of Canada to review the decision.',
  },
  {
    q: 'How long do I have to go to the Federal Court?',
    a: 'The Court’s chart gives 15 days if you are in Canada and 60 days if you are outside Canada, from the day you were told of the decision. The Court can be asked for more time, but do not rely on it. Ask a Canadian lawyer to confirm your date.',
  },
  {
    q: 'How long does a judicial review take?',
    a: 'There is no fixed time. On the Court’s chart, the written steps alone can take about 70 days after filing. Then a judge decides whether to allow a hearing. Plan in months, not weeks.',
  },
  {
    q: 'How soon can I apply again after a refusal?',
    a: 'IRCC’s guidance sets no waiting period. It says to apply again only if your situation has changed significantly or you have new information that answers the reason for the refusal.',
  },
  {
    q: 'What are my chances of getting a visa after a refusal?',
    a: 'Nobody can tell you your own chances. IRCC told Parliament that about 40% of people who applied again within 12 months of a temporary resident visa refusal were later approved, from 2018 to 2023. That is for all countries, and IRCC says unusual events in those years may skew it. What matters is whether you can answer the officer’s reason with proof.',
  },
  {
    q: 'Can my family in Canada appeal for me?',
    a: 'No. The refusal is of your application, so an invitation gives your host no right of appeal. They can help with better proof of the visit, of their own status and income, and of who is paying.',
  },
  {
    q: 'Will the Federal Court give me the visa?',
    a: 'The usual result of winning is a new decision by a different officer. That officer can still refuse.',
  },
  {
    q: 'Must I mention the refusal next time?',
    a: 'Yes, always, for Canada and for any other country that asks. Hiding a refusal can be treated as misrepresentation, which is far worse than the refusal.',
  },
];

export default function VisitorVisaAppealPage() {
  return (
    <>
      <PageHero
        eyebrow="Refused · Canada visitor visa"
        title={
          <>
            Can you appeal a Canada visitor visa refusal? <span className="text-gold-300">Not in the usual way. Here is what you can do.</span>
          </>
        }
        subtitle="From IRCC’s Help Centre and the Federal Court’s own chart of steps, read on 31 December 2026."
      >
        <Link href="/book-consultation" className="btn btn-gold">
          Have your refusal read, free <span aria-hidden="true">→</span>
        </Link>
        <WhatsAppCta variant="ghost" intent={WA}>
          Send your refusal letter
        </WhatsAppCta>
      </PageHero>
      <ShortAnswer question="How do you appeal a Canada visitor visa refusal?">
        You cannot. IRCC says there is no formal appeal for visitor visas. You can apply again with new proof, ask the same office to look again, or ask the Federal
        Court to review the decision. The Court’s time limit is 15 days inside Canada and 60 days outside, so check your date first.
      </ShortAnswer>
      <OnThisPage path="/refusals/visitor-visa-appeal" />

      <Section tone="paper">
        <SectionHeading eyebrow="Your three routes" title="What can you do instead of an appeal?" />
        <CompareTable
          caption="Applying again, asking for reconsideration and judicial review of a visitor visa refusal, compared"
          columns={['Route', 'Fits when', 'Can you add new proof?', 'Time limit']}
          rows={[
            {
              label: 'Apply again',
              cells: ['You can answer the officer’s reason with something new', 'Yes', 'None, but you pay the fee again'],
            },
            {
              label: 'Ask IRCC to look again',
              cells: ['Something already in your file was plainly missed', 'Rarely', 'None set and no fee, but it does not stop the Court’s clock'],
            },
            {
              label: 'Federal Court review',
              cells: ['The decision was unreasonable, unfair or wrong in law', 'Generally no', '15 days in Canada, 60 days outside'],
            },
          ]}
        />
        <Prose>
          <p>
            For most visitors the honest answer is the first one. IRCC <Out href={AGAIN}>says</Out> that applying again with the same information, even with a
            consultant, will likely not change the decision. So the new proof is what counts, not the new form.
          </p>
          <p>
            Asking IRCC to look again is free. IRCC’s <Out href={REPORT}>report to Parliament</Out> says there is no fee, but that “anecdotally” a large portion of these
            requests are refused.
          </p>
          <p>
            Each route has its own guide: <Link href="/refusals/re-applying" className={a}>applying again</Link>,{' '}
            <Link href="/refusals/reconsideration" className={a}>reconsideration</Link> and{' '}
            <Link href="/refusals/judicial-review" className={a}>judicial review</Link>.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Read the reason" title="Which route fits the reason in your letter?" subtitle="A guide from us, not a rule. The officer’s own note matters more than the standard words in the letter." />
        <CompareTable
          caption="Common reasons for a Canada visitor visa refusal and what usually answers them"
          columns={['The letter says', 'What usually answers it', 'Where to start']}
          rows={[
            {
              label: 'You will not leave Canada at the end of your stay',
              cells: ['Proof of what you must come back to: a job with approved leave, a running business, close family, property', 'Apply again, if the proof is new'],
            },
            {
              label: 'Your money or assets are not enough',
              cells: [<>Statements that show where the money came from, in line with your income. See <Link key="b" href="/visitor-visa/bank-statement" className={a}>bank statements</Link></>, 'Apply again'],
            },
            {
              label: 'The purpose of your visit does not make sense',
              cells: [<>A clear plan, and a host letter that matches it. See <Link key="i" href="/visitor-visa/invitation-letter" className={a}>invitation letters</Link></>, 'Apply again'],
            },
            {
              label: 'A document you did send is called missing',
              cells: ['Proof that you uploaded it, with the date', 'Reconsideration or the Court. Watch the time limit'],
            },
            {
              label: 'You gave false or misleading information',
              cells: [<>Stop and get legal advice before you send anything. See <Link key="m" href="/refusals/misrepresentation" className={a}>misrepresentation</Link></>, 'A Canadian lawyer'],
            },
          ]}
        />
      </Section>

      <MidPagePrompt kind="refusal" />

      <Section tone="paper">
        <SectionHeading eyebrow="The Court route" title="How long does a Federal Court review take?" subtitle="The steps and days are from the Court’s own chart for immigration cases, dated 3 December 2026." />
        <CompareTable
          caption="Steps in an application for leave and judicial review, with the Court’s time for each"
          columns={['Step', 'Who', 'Time']}
          rows={[
            { label: 'File the application', cells: ['You', '15 days in Canada or 60 days outside, from being told of the decision'] },
            { label: 'File your full record', cells: ['You', '30 days, from filing or from getting the officer’s reasons'] },
            { label: 'Answer it', cells: ['The government', '30 days'] },
            { label: 'Reply, if you want to', cells: ['You', '10 days'] },
            { label: 'Decide whether to allow a hearing', cells: ['A judge', 'No time given'] },
            { label: 'Hearing, if allowed', cells: ['A judge', 'The Court sets the date'] },
          ]}
        />
        <Prose>
          <p>
            Those middle steps add up to about 70 days before a judge looks at the papers. If the judge says no to a hearing, the Court’s{' '}
            <Out href={COURT}>chart</Out> says that decision cannot be appealed.
          </p>
          <p>
            A consultant or agent cannot run a Court case for you. You need a Canadian lawyer, or you must represent yourself.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="This week" title="What should you do first after a visitor visa refusal?" />
        <Prose>
          <ol>
            <li>
              <strong>Write down the date</strong> you were told of the refusal. The Court’s time runs from it.
            </li>
            <li>
              <strong>Read everything IRCC sent,</strong> not only the letter. Most refusals now come with a note from the officer.
            </li>
            <li>
              <strong>Compare the reason with what you filed.</strong> Was the proof missing, weak, or there and ignored?
            </li>
            <li>
              <strong>Decide the route</strong> before you order more papers. Asking for the officer’s{' '}
              <Link href="/refusals/gcms-notes" className={a}>
                full notes
              </Link>{' '}
              does not stop the clock.
            </li>
            <li>
              <strong>Do not send the same file again.</strong> You would pay the{' '}
              <Link href="/canada-immigration-from-pakistan/visa-fees" className={a}>
                visa fee
              </Link>{' '}
              twice for the same answer.
            </li>
          </ol>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <Callout title="Be careful who you pay">
            <p>
              IRCC says a consultant or agent does not raise the chance of approval and cannot change a decision already made. It adds that anyone who promises you a
              better chance because they represent you is not being truthful. That applies to us too: we can tell you what is weak, not what the officer will decide.
            </p>
          </Callout>
        </div>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about visitor visa refusals?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
      </Section>

      <Section tone="alt" size="sm">
        <SectionHeading eyebrow="Read it at the source" title="Where does this information come from?" subtitle="We read these on 31 December 2026. If one has changed, follow it, not us." />
        <Prose>
          <ul>
            <li>
              IRCC Help Centre, <Out href={HELP}>How do I get help if my temporary residence application is refused?</Out> (14 December 2026)
            </li>
            <li>
              IRCC Help Centre, <Out href={AGAIN}>My application for a visitor visa was refused. Should I apply again?</Out> (14 December 2026)
            </li>
            <li>
              IRCC, <Out href={REPORT}>report to Parliament on temporary resident visas</Out> (2 October 2024), read on 1 January 2027
            </li>
            <li>
              Federal Court, <Out href={COURT}>Application for leave and for judicial review (immigration)</Out> (3 December 2026)
            </li>
          </ul>
          <p>
            Refused a study or work permit instead? Start with{' '}
            <Link href="/canada-visa-refused" className={a}>
              what to do after a Canada refusal
            </Link>
            .
          </p>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <ReviewedBy updated="31 December 2026" />
        </div>
      </Section>

      <CTASection
        eyebrow="Start with the letter"
        title="Was your visitor visa refused?"
        subtitle="Send us the letter and the date you got it. We will tell you which route looks open, and say so if the answer is to apply again or to stop."
        page={PAGE}
        service={SERVICE.JR_RESUBMISSION}
        targetCountry="Canada"
        waMessage={WA.message}
      />
    </>
  );
}
