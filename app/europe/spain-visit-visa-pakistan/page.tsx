import type { Metadata } from 'next';
import Link from 'next/link';
import { CompareTable } from '@/components/CompareTable';
import { MidPagePrompt } from '@/components/MidPagePrompt';
import { OnThisPage } from '@/components/OnThisPage';
import { Out, textLink as a } from '@/components/Out';
import { OtherVisits, VisitButtons, VisitCta, VisitHelp, VisitSources } from '@/components/VisitGuide';
import { PageHero, Section, SectionHeading, Callout, FAQ, Prose, ShortAnswer } from '@/components/ui';
import { SCHENGEN_FEE } from '@/lib/abroad-fees';
import { SCHENGEN_RESULT, SPAIN_CHECKED, SPAIN_FEE as F, VISIT_CHECKED, VISIT_SRC as S, rs } from '@/lib/visit-fees';

const R = SCHENGEN_RESULT.spain;

/**
 * Spain visit visa from Pakistan (28 December 2026, batch 51). Sources and re-check
 * rules are in lib/visit-fees.ts. Spain’s centre announced a fee change that week:
 * re-read its tourist page in January 2027. General Schengen rules, refusal grounds
 * and appeals belong to /europe/schengen-visa-pakistan and the refusals article.
 */
export const metadata: Metadata = {
  title: { absolute: 'Spain Visit Visa from Pakistan: Price, Documents, Ratio' },
  description:
    'Spain visit visa from Pakistan: the official price in rupees, the real visa centre and its addresses, documents, waiting time and the 2025 approval figure.',
  alternates: { canonical: '/europe/spain-visit-visa-pakistan' },
};

const PAGE = 'spain-visit-visa';

const FAQS = [
  {
    q: 'Spain ka visa kitne ka hai?',
    a: `Spain ke visit visa ki sarkari fee €${SCHENGEN_FEE.adult} hai. Visa centre is ke ${rs(F.adult)} leta hai, aur apni service ke ${rs(F.service)} alag. Dono cash mein dene hote hain. Rate badalta rehta hai, is liye jaane se pehle centre ki website dekh lein.`,
  },
  {
    q: 'What is the Spain visit visa price in Pakistan?',
    a: `On ${SPAIN_CHECKED} the visa centre’s page showed ${rs(F.adult)} for the visa and ${rs(F.service)} for its service: ${rs(F.adult + F.service)} for an adult. The rupee fee went down at the end of December 2026 and can change again, so check the centre’s page on the day.`,
  },
  {
    q: 'What is the official website for a Spain visa in Pakistan?',
    a: 'thespainvisa.com. It is run by Intiana, the company that takes applications for the Spanish embassy. The centre warns that fake websites copy it, so type the address yourself and pay only through that site or at the centre.',
  },
  {
    q: 'What is the Spain visa ratio for Pakistan?',
    a: `${R.y2025} of decisions at the Spanish embassy in Pakistan were approvals in 2025, against ${R.y2024} in 2024, on European Commission figures. There were ${R.applied} applications in 2025. More people were refused than approved.`,
  },
  {
    q: 'Is there a free visa for Spain for Pakistanis?',
    a: 'Not for adults. Only children under 6 and a few special groups, such as close family of EU citizens, pay nothing. Posts about a “free Spain visa” or a free work visa are a common way to collect money and documents.',
  },
  {
    q: 'How much bank statement is required for a Spain visit visa?',
    a: 'The EU’s list for Pakistan asks for the last 6 months, stamped by the bank, with your NTN certificate and two years of tax returns. Spain also sets an amount per day that can change each year. Ask the centre for the current one.',
  },
  {
    q: 'Can I go to France or Italy on a Spain visa?',
    a: 'Yes. A Schengen visa covers 29 countries. But Spain must be your main destination, or the first country you enter if you stay equally long in each. Do not apply to Spain for a trip that is really to somewhere else.',
  },
  {
    q: 'Can I work in Spain on a visit visa?',
    a: 'No. Work needs a national visa, and it starts with an employer in Spain who gets permission first. A visit visa lets you stay for up to 90 days in any 180.',
  },
];

export default function SpainVisitVisaPage() {
  return (
    <>
      <PageHero
        eyebrow="Spain · Visit visa"
        title={
          <>
            Spain visit visa from Pakistan: <span className="text-gold-300">the price, the real visa centre and how many are approved</span>
          </>
        }
        subtitle={`A Schengen visa for up to 90 days. From Spain’s visa centre in Pakistan and the European Commission, read on ${VISIT_CHECKED}.`}
      >
        <VisitButtons page={PAGE} country="Spain" />
      </PageHero>
      <ShortAnswer question="How do you get a Spain visit visa from Pakistan?">
        Book at the Spain Visa Application Centre in Islamabad, Lahore or Karachi, 15 days to 6 months before you travel, and go in person. The fee is €{SCHENGEN_FEE.adult} plus a
        service charge, paid in cash. A decision usually takes 15 days and can take 45. In 2025, {R.y2025} of decisions were approvals.
      </ShortAnswer>
      <OnThisPage path="/europe/spain-visit-visa-pakistan" />

      <Section tone="paper">
        <SectionHeading
          eyebrow="Price"
          title="What is the Spain visa price in Pakistan?"
          subtitle={`Rupee amounts on the visa centre’s page on ${SPAIN_CHECKED}.`}
        />
        <CompareTable
          caption="Spain visit visa fee and service charge in Pakistan"
          columns={['Applicant', 'Visa fee', 'Service charge']}
          rows={[
            { label: 'Adult', cells: [`€${SCHENGEN_FEE.adult}, ${rs(F.adult)}`, rs(F.service)] },
            { label: 'Child from 6 to 11', cells: [`€${SCHENGEN_FEE.child}, ${rs(F.child)}`, rs(F.service)] },
            { label: 'Child under 6', cells: ['Free', 'Free'] },
          ]}
        />
        <div className="mx-auto mt-10 max-w-3xl">
          <Callout title="Spain’s rupee fee changed at the end of December 2026">
            <p>
              On {SPAIN_CHECKED} the centre’s page showed {rs(F.adult)} for an adult, less than before. Check the <Out href={S.esTourist}>fee on its page</Out> before you go,
              and look for an email if you had booked 29 to 31 December, because the centre moved those appointments.
            </p>
          </Callout>
        </div>
        <Prose>
          <p>Both amounts are paid in cash, and neither comes back if you are refused. Insurance is separate.</p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading
          eyebrow="Where to go"
          title="Where is the Spain visa centre in Pakistan?"
          subtitle="Open Monday to Friday, 9 am to 4 pm. Hours are shorter in Ramadan."
        />
        <CompareTable
          caption="Spain visa application centres in Pakistan"
          columns={['City', 'Address']}
          rows={[
            { label: 'Islamabad', cells: ['2nd Floor, Plot 3-A, G-7 Markaz. It moved here on 6 July 2026'] },
            { label: 'Lahore', cells: ['58-D/1, Gulberg III'] },
            { label: 'Karachi', cells: ['1/37/E, Block 6, PECHS'] },
          ]}
        />
        <Prose>
          <p>
            Book online at <Out href={S.esCentre}>thespainvisa.com</Out>. The helpline is 051 260 7123. The centre says fraudsters run copies of its site, so do not follow a
            link from a message. It takes your file to the embassy. It does not decide, and it cannot tell you which visa to choose.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Documents" title="Which documents do you need for a Spain visit visa from Pakistan?" subtitle="The EU has one list for people applying in Pakistan. The embassy may ask for more." />
        <CompareTable
          caption="Documents for a Spanish Schengen visa from Pakistan"
          columns={['Document', 'What it should be']}
          rows={[
            { label: 'Passport, form, photo and CNIC copy', cells: ['The form in English or Spanish, and one recent photo on a white background'] },
            { label: 'Flights and hotel', cells: ['A return reservation, travel between countries, and a booking for the whole stay'] },
            { label: 'NADRA family certificate', cells: [<>The <Link href="/canada-immigration-from-pakistan/nadra-frc" className={a}>FRC</Link>, in English</>] },
            { label: 'Bank statements', cells: ['The last 6 months, stamped by the bank'] },
            { label: 'Tax papers', cells: ['NTN certificate and two years of FBR returns'] },
            { label: 'If you have a job', cells: ['A letter with your job, salary and approved leave, and 3 months of payslips'] },
            { label: 'If you own a business', cells: ['The company registration certificate'] },
            { label: 'Travel medical insurance', cells: ['At least €30,000, valid in the whole Schengen area'] },
          ]}
        />
        <Prose>
          <p>
            Read the <Out href={S.euDocs}>EU list for Pakistan</Out> and the checklist on the <Out href={S.esTourist}>centre’s tourist page</Out>. Give copies, because papers are
            not returned, and keep a set for yourself. Hold a reservation, not a paid ticket.
          </p>
        </Prose>
      </Section>

      <MidPagePrompt />

      <Section tone="alt">
        <SectionHeading eyebrow="Waiting time" title="How long does a Spain visa take from Pakistan?" />
        <Prose>
          <ul>
            <li>
              <strong className="text-ink-900">Usually 15 days</strong> after your file is accepted, and up to 45 if the embassy looks closer.
            </li>
            <li>The earliest you can apply is 6 months before the trip. The latest is 15 days before.</li>
            <li>The wait for an appointment comes on top, so look for one as soon as you know your dates.</li>
          </ul>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Official results" title="What is the Spain visit visa ratio from Pakistan?" />
        <CompareTable
          caption="Schengen visa decisions at the Spanish embassy in Pakistan"
          columns={['Year', 'Approved']}
          rows={[
            { label: '2025', cells: [<strong key="n" className="text-ink-900">{R.y2025}</strong>] },
            { label: '2024', cells: [R.y2024] },
          ]}
        />
        <Prose>
          <p>
            Spain had {R.applied} applications in Pakistan in 2025, the third most after Germany and the Netherlands. Every country’s figure, and the source, is on our page about the{' '}
            <Link href="/europe/easiest-schengen-visa-pakistan" className={a}>
              easiest Schengen visa from Pakistan
            </Link>
            . Do not choose a country by its ratio: you must apply to the one where you will really spend the most time.
          </p>
          <p>
            Refused already? The letter names the reason, and you can appeal. Our article on{' '}
            <Link href="/blog/schengen-visa-refusals-pakistan-2025" className={a}>
              Schengen refusals
            </Link>{' '}
            explains both.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Our part" title="How do we help with a Spain visit visa?" subtitle="With more refusals than approvals, the file has to be clear." />
        <VisitHelp>
          <li>You still go to the visa centre in person. That is compulsory.</li>
        </VisitHelp>
        <OtherVisits path="/europe/spain-visit-visa-pakistan" />
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about the Spain visa?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
      </Section>

      <Section tone="alt" size="sm">
        <SectionHeading eyebrow="Read it at the source" title="Where does this information come from?" subtitle={`We read these on ${VISIT_CHECKED}. If one has changed, follow it, not us.`} />
        <VisitSources>
          <li>
            Spain Visa Application Centre: <Out href={S.esTourist}>tourist visa and fees</Out>, <Out href={S.esContact}>addresses</Out> and <Out href={S.esFaq}>questions</Out>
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
      <VisitCta page={PAGE} country="Spain" />
    </>
  );
}
