import type { Metadata } from 'next';
import Link from 'next/link';
import { CompareTable } from '@/components/CompareTable';
import { MidPagePrompt } from '@/components/MidPagePrompt';
import { OnThisPage } from '@/components/OnThisPage';
import { Out, textLink as a } from '@/components/Out';
import { OtherVisits, VisitButtons, VisitCta, VisitHelp, VisitSources } from '@/components/VisitGuide';
import { PageHero, Section, SectionHeading, Callout, FAQ, Prose, ShortAnswer } from '@/components/ui';
import { SCHENGEN_FEE } from '@/lib/abroad-fees';
import { SCHENGEN_RESULT, VISIT_CHECKED, VISIT_SRC as S, eurInPkr } from '@/lib/visit-fees';

const R = SCHENGEN_RESULT.switzerland;

/**
 * Switzerland visit visa from Pakistan (28 December 2026, batch 51). Sources and
 * re-check rules are in lib/visit-fees.ts. The embassy’s current checklist (1 July
 * 2025) and rupee fee sheet (1 April 2026) would not download, so the page links
 * them and marks the rupee figure as our own conversion.
 */
export const metadata: Metadata = {
  title: { absolute: 'Switzerland Visa Price in Pakistan: Fee, Documents, Time' },
  description:
    'Switzerland visit visa from Pakistan: the €90 fee in rupees, the visa centres in Islamabad, Lahore and Karachi, documents, 15-day decision and appeal rules.',
  alternates: { canonical: '/europe/switzerland-visit-visa-pakistan' },
};

const PAGE = 'switzerland-visit-visa';

const FAQS = [
  {
    q: 'Switzerland ka visa kitne ka hai?',
    a: `Switzerland ke visit visa ki sarkari fee €${SCHENGEN_FEE.adult} hai, yani taqreeban ${eurInPkr(SCHENGEN_FEE.adult).replace('about ', '')}. 6 se 11 saal ke bachon ke liye €${SCHENGEN_FEE.child} hai, yani taqreeban ${eurInPkr(SCHENGEN_FEE.child).replace('about ', '')}. Rupay mein asal raqam embassy tay karti hai, aur visa centre ke charges alag hain.`,
  },
  {
    q: 'What is the Switzerland visa price in Pakistan?',
    a: `€${SCHENGEN_FEE.adult} for an adult and €${SCHENGEN_FEE.child} for a child from 6 to 11, ${eurInPkr(SCHENGEN_FEE.adult)} and ${eurInPkr(SCHENGEN_FEE.child)} at our rate. The embassy sets its own rupee amount, and the visa centre adds a service charge. Neither comes back after a refusal.`,
  },
  {
    q: 'How long does a Switzerland visa take from Pakistan?',
    a: 'The embassy normally decides within 15 days, and some cases take longer. Apply up to 6 months before you travel, and no later than 15 days before.',
  },
  {
    q: 'What is the Switzerland visa ratio for Pakistan?',
    a: `${R.y2025} of decisions at the Swiss embassy in Pakistan were approvals in 2025, down from ${R.y2024} in 2024, on European Commission figures. There were ${R.applied} applications in 2025.`,
  },
  {
    q: 'How much bank balance do I need for a Switzerland visa?',
    a: 'The embassy’s pages give no fixed balance. Switzerland is expensive, so show enough for every day of your plan. We suggest six months of stamped statements, because the EU’s list for Pakistan asks for that.',
  },
  {
    q: 'Can I appeal a Switzerland visa refusal?',
    a: 'Yes. The refusal comes on a standard form that names the reasons, and you have 30 days from the day you receive it to appeal. If the file was simply weak, a better new application is often the more useful step.',
  },
  {
    q: 'Do I need to give fingerprints again?',
    a: 'Not if you gave them for a Schengen visa in the last 59 months. Children under 12 do not give them.',
  },
  {
    q: 'Can I work in Switzerland on a visit visa?',
    a: 'No. A Swiss employer must first get permission from the canton, and only then is a work visa issued. A visit visa is for up to 90 days in any 180.',
  },
];

export default function SwitzerlandVisitVisaPage() {
  return (
    <>
      <PageHero
        eyebrow="Switzerland · Visit visa"
        title={
          <>
            Switzerland visit visa from Pakistan: <span className="text-gold-300">the price, the documents and what changed in the approval figures</span>
          </>
        }
        subtitle={`A Schengen visa for up to 90 days. From the Swiss embassy in Islamabad and the European Commission, read on ${VISIT_CHECKED}.`}
      >
        <VisitButtons page={PAGE} country="Switzerland" />
      </PageHero>
      <ShortAnswer question="How do you get a Switzerland visit visa from Pakistan?">
        Book at the Switzerland Visa Application Centre in Islamabad, Lahore or Karachi, up to 6 months before you travel. The fee is €{SCHENGEN_FEE.adult},{' '}
        {eurInPkr(SCHENGEN_FEE.adult)}, plus a service charge. The embassy normally decides within 15 days. In 2025 it approved {R.y2025} of the cases it decided.
      </ShortAnswer>
      <OnThisPage path="/europe/switzerland-visit-visa-pakistan" />

      <Section tone="paper">
        <SectionHeading eyebrow="Price" title="What is the Switzerland visa price in Pakistan?" subtitle="The euro fee is the same for every Schengen country." />
        <CompareTable
          caption="Switzerland visit visa fee, with a rupee guide"
          columns={['Applicant', 'Fee', 'Rupee guide']}
          rows={[
            { label: 'Aged 12 or over', cells: [`€${SCHENGEN_FEE.adult}`, eurInPkr(SCHENGEN_FEE.adult)] },
            { label: 'Aged 6 to 11', cells: [`€${SCHENGEN_FEE.child}`, eurInPkr(SCHENGEN_FEE.child)] },
            { label: 'Under 6', cells: ['Free', 'Free'] },
          ]}
        />
        <Prose>
          <p>
            The rupee column is our own conversion at the January 2027 rate. The embassy sets the amount you really pay and can change it at any time, so expect a little
            more. Its <Out href={S.chFees}>fees page</Out> has the current sheet. The visa centre charges for its service on top.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Where to go" title="Where do you apply for a Switzerland visa in Pakistan?" subtitle="At a Gerry’s and VFS Global centre. You must book first." />
        <CompareTable
          caption="Switzerland visa application centres in Pakistan"
          columns={['City', 'Address']}
          rows={[
            { label: 'Islamabad', cells: ['Park Road, Chatta Bakhtawar, Chak Shahzad'] },
            { label: 'Lahore', cells: ['20 Ex American Centre Building, opposite Ganga Ram Hospital, Queens Road'] },
            { label: 'Karachi', cells: ['Bahria Complex IV, 4th Floor, Chaudhary Khaliq-uz-Zaman Road, Gizri, Clifton'] },
          ]}
        />
        <Prose>
          <p>
            These are the <Out href={S.chWhere}>addresses the embassy gives</Out>. To book, call +92 51 848 5836 or use the link on that page. For urgent medical treatment or a
            death in the family, the embassy has a faster route. Close family of Swiss or EU citizens can apply at the embassy itself.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Documents" title="Which documents do you need for a Switzerland visit visa?" subtitle="The embassy has separate checklists for tourists, family visits and business." />
        <CompareTable
          caption="Documents for a Swiss Schengen visa from Pakistan"
          columns={['Document', 'What it should be']}
          rows={[
            { label: 'Passport, form, photo and CNIC copy', cells: ['Two empty pages, and valid for 3 months after you leave the Schengen area. Add copies of old visas and refusals'] },
            { label: 'Flights and hotel', cells: ['A return reservation, travel between countries, and a booking for the whole stay'] },
            { label: 'NADRA family certificate', cells: [<>The <Link href="/canada-immigration-from-pakistan/nadra-frc" className={a}>FRC</Link>, in English</>] },
            { label: 'Bank statements', cells: ['The balance and movements, signed and stamped by the bank. We suggest 6 months'] },
            { label: 'Tax papers', cells: ['NTN certificate and two years of FBR returns'] },
            { label: 'If you have a job', cells: ['A letter with your job, salary and approved leave, and 3 months of payslips'] },
            { label: 'If you own a business', cells: ['The company registration certificate'] },
            { label: 'Travel medical insurance', cells: ['At least €30,000, valid in the whole Schengen area'] },
          ]}
        />
        <Prose>
          <p>
            Download the current checklist from the <Out href={S.chProcedure}>embassy’s procedure page</Out>, because it is the one the counter uses. Anything not in English,
            German, French or Italian needs a translation. The embassy suggests insurance that starts on your first entry, so it still works if your dates move.
          </p>
          <p>
            Staying with family or friends? Use the visitor checklist. Your host writes an invitation, and the Swiss authorities may ask them for a declaration of sponsorship.
          </p>
        </Prose>
      </Section>

      <MidPagePrompt />

      <Section tone="alt">
        <SectionHeading eyebrow="Official results" title="What is the Switzerland visa ratio from Pakistan?" />
        <CompareTable
          caption="Schengen visa decisions at the Swiss embassy in Pakistan"
          columns={['Year', 'Approved']}
          rows={[
            { label: '2025', cells: [<strong key="n" className="text-ink-900">{R.y2025}</strong>] },
            { label: '2024', cells: [R.y2024] },
          ]}
        />
        <Prose>
          <p>
            That is a large fall in one year. The figures do not say why. They do mean that a file that would have passed before may not pass now. Compare every country on our page about the{' '}
            <Link href="/europe/easiest-schengen-visa-pakistan" className={a}>
              easiest Schengen visa from Pakistan
            </Link>
            .
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Refusals" title="What can you do if Switzerland refuses your visa?" />
        <Prose>
          <p>
            Read the form first: it ticks the exact reasons. You have <strong className="text-ink-900">30 days</strong> from the day you receive it to{' '}
            <Out href={S.chProcedure}>appeal</Out>. An appeal argues that the decision was wrong. A new application lets you fix what was missing.
          </p>
          <p>
            Our article on{' '}
            <Link href="/blog/schengen-visa-refusals-pakistan-2025" className={a}>
              Schengen refusals
            </Link>{' '}
            goes through each reason on the form. Always declare the refusal next time.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Our part" title="How do we help with a Switzerland visit visa?" subtitle="You can apply without us. People come to us after a refusal, or when their papers are not simple." />
        <VisitHelp>
          <li>If you were refused, we read the form with you and say whether to appeal or apply again.</li>
        </VisitHelp>
        <OtherVisits path="/europe/switzerland-visit-visa-pakistan" />
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about the Switzerland visa?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
      </Section>

      <Section tone="alt" size="sm">
        <SectionHeading eyebrow="Read it at the source" title="Where does this information come from?" subtitle={`We read these on ${VISIT_CHECKED}. If one has changed, follow it, not us.`} />
        <VisitSources>
          <li>
            Embassy of Switzerland in Pakistan: <Out href={S.chWhere}>where to apply</Out>, <Out href={S.chProcedure}>procedure and checklists</Out> and{' '}
            <Out href={S.chFees}>fees</Out>
          </li>
          <li>
            European Commission: Schengen fees and the 2025 consulate figures, linked from our{' '}
            <Link href="/europe/schengen-visa-pakistan" className={a}>
              Schengen visa page
            </Link>
          </li>
          <li>
            The <Out href={S.euDocs}>EU list of documents</Out> for applicants in Pakistan
          </li>
        </VisitSources>
      </Section>
      <VisitCta page={PAGE} country="Switzerland" />
    </>
  );
}
