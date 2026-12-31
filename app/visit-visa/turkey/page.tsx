import type { Metadata } from 'next';
import Link from 'next/link';
import { CompareTable } from '@/components/CompareTable';
import { MidPagePrompt } from '@/components/MidPagePrompt';
import { OnThisPage } from '@/components/OnThisPage';
import { Out, textLink as a } from '@/components/Out';
import { OtherVisits, VisitButtons, VisitCta, VisitHelp, VisitSources } from '@/components/VisitGuide';
import { PageHero, Section, SectionHeading, Callout, FAQ, Prose, ShortAnswer } from '@/components/ui';
import { TURKEY_FEE as F, VISIT_CHECKED, VISIT_SRC as S, rs } from '@/lib/visit-fees';

/**
 * Turkey visit visa from Pakistan (28 December 2026, batch 51). Sources and re-check
 * rules are in lib/visit-fees.ts. The centre’s checklist and its questions page
 * disagree about applying again after a refusal; both are quoted until they agree.
 * Our own advice: ask in writing, and answer the last refusal first.
 */
export const metadata: Metadata = {
  title: { absolute: 'Turkey Visa Price in Pakistan: Fee, Online Form, PNR' },
  description:
    'Turkey visa from Pakistan: price from PKR 52,200, the online form and PNR needed from 1 January 2027, documents, who can get an e-visa and the 8 visa centres.',
  alternates: { canonical: '/visit-visa/turkey' },
};

const PAGE = 'turkey-visit-visa';

const FAQS = [
  {
    q: 'What is a PNR for a Turkey visa?',
    a: 'It is the reference code you get after filling in the online application form on the official visa centre’s website. From 1 January 2027 the centres in Pakistan do not accept a Turkey visa application without one.',
  },
  {
    q: 'Turkey ka visa kitne ka hai?',
    a: `Pakistani passport par Turkey ka 3 mahine tak ka single entry visa ${rs(F.single3)} ka hai, GST alag hai. 12 mahine ka multiple entry visa ${rs(F.multi12)} ka hai. Fees visa centre par cash mein deni hoti hai aur visa reject hone par wapas nahi milti.`,
  },
  {
    q: 'What is the Turkey visit visa price in Pakistan?',
    a: `${rs(F.single3)} for a single-entry visa of up to 3 months, before GST. A 12-month multiple-entry visa costs ${rs(F.multi12)}. You pay in cash at the visa centre, and it is not returned if you are refused.`,
  },
  {
    q: 'Can Pakistanis get a Turkey e-visa?',
    a: 'Only if you hold a valid visa or residence permit from a Schengen country, the USA, the UK or Ireland. Then you can get a one-month, single-entry e-visa online. A Canadian visa does not count. Everyone else needs a sticker visa.',
  },
  {
    q: 'Is there a Turkey visa on arrival for Pakistanis?',
    a: 'Not on an ordinary passport. You need the visa before you travel. Official passport holders are exempt for up to 90 days.',
  },
  {
    q: 'How much bank statement is required for a Turkey visa?',
    a: 'The checklist asks for at least the last 3 months, stamped by the bank and no more than 30 days old, plus an account maintenance certificate. It gives no minimum balance. It asks for enough money for your planned trip.',
  },
  {
    q: 'How long does a Turkey visa take from Pakistan?',
    a: 'Generally at least about a month, in working days, says the visa centre. You must travel within 90 days of applying, so aim to apply two to three months before your trip. The centre’s questions page also says your travel date must be at least 15 days away. Every application now needs approval from Türkiye, and nobody can sell you a faster service.',
  },
  {
    q: 'How can I check my Turkey visa status in Pakistan?',
    a: 'Enter your passport number in the tracker on the home page of Anatolia Travel Services, the official visa centre. It also sends an SMS when your passport is ready. Collect it within 30 days.',
  },
  {
    q: 'Do I need an appointment for a Turkey visa?',
    a: 'Not normally for a visit visa, but you need the online form’s PNR code from 1 January 2027. Centres take applications from Monday to Friday, 9 am to 3 pm. In busy seasons they may ask for appointments. Everyone aged 12 or over must go in person to give fingerprints.',
  },
  {
    q: 'Can I work in Turkey on a visit visa?',
    a: 'No. Work needs a work visa, which is a separate application with its own checklist. Do not travel on a visit visa for a job that someone has promised you.',
  },
];

export default function TurkeyVisitVisaPage() {
  return (
    <>
      <PageHero
        eyebrow="Türkiye · Visit visa"
        title={
          <>
            Turkey visa from Pakistan: <span className="text-gold-300">the official price, the documents and who can use the e-visa</span>
          </>
        }
        subtitle={`Prices and rules from Turkey’s official visa centre in Pakistan and its foreign ministry, read on ${VISIT_CHECKED}.`}
      >
        <VisitButtons page={PAGE} country="Turkey" />
      </PageHero>
      <ShortAnswer question="How do you get a Turkey visit visa from Pakistan?">
        Fill in the online form and get a PNR code first: it is required from 1 January 2027. Then apply in person at an Anatolia visa centre, no more than 90 days before
        you travel. Allow at least a month. A single-entry visa costs {rs(F.single3)} plus GST, in cash. The e-visa is only for holders of a valid Schengen, US, UK or Irish visa or permit.
      </ShortAnswer>
      <OnThisPage path="/visit-visa/turkey" />

      <Section tone="paper">
        <SectionHeading eyebrow="New from 1 January 2027" title="Do you need an online form and PNR for a Turkey visa?" />
        <Prose>
          <p>
            Yes. From <strong className="text-ink-900">1 January 2027</strong>, every Turkey visa applicant in Pakistan must fill in the form online before going to a visa
            centre. The form gives you a reference code, called a PNR. The centre says it will not accept an application without a valid PNR.
          </p>
          <ol>
            <li>Open the official visa centre’s website, Anatolia Travel Services, and choose “Apply online” on its home page.</li>
            <li>Fill in the form for each person who is travelling, and submit it.</li>
            <li>Keep the PNR and take it to the centre with your papers.</li>
          </ol>
          <p>
            Go in person as before: you still give fingerprints and pay at the counter. The rule is on the centre’s{' '}
            <Out href={S.trRules}>important information page</Out>, which we read on 31 December 2026. Use only that site. A copy that asks for money for a PNR is not the
            official one.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading
          eyebrow="Price"
          title="What is the Turkey visa price in Pakistan?"
          subtitle="For Pakistani passport holders, from the visa centre’s 2026 fee sheet. GST is added on top."
        />
        <CompareTable
          caption="Turkey visa prices for Pakistani passport holders, in rupees before GST"
          columns={['Visa', 'Up to 3 months', 'Up to 6 months', 'Up to 12 months']}
          rows={[
            { label: 'Single entry', cells: [<strong key="s" className="text-ink-900">{rs(F.single3)}</strong>, rs(F.single6), rs(F.single12)] },
            { label: 'Multiple entry', cells: ['Not offered', 'Not offered', rs(F.multi12)] },
          ]}
        />
        <Prose>
          <p>
            The prices are on the <Out href={S.trFees}>centre’s fee page</Out>. Pay in rupees, in cash, and only against a computer-printed receipt. Nothing is returned if
            you are refused.
          </p>
          <p>
            The multiple-entry visa is only for people who have already entered Turkey at least once. The <Out href={S.trRules}>centre’s rule</Out> dates from 25 November 2025
            and asks for proof, such as entry and exit stamps. If one family member applying with you has it, the others may also apply.
          </p>
          <p>
            Travel insurance of at least $60,000 is also required. Only the policy sold through the visa centre is accepted, so do not buy one elsewhere. Ask at the
            counter for the full total before you pay.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="e-Visa or sticker" title="Can Pakistanis get a Turkey e-visa online?" />
        <CompareTable
          caption="Which Turkish visa a Pakistani ordinary passport holder needs"
          columns={['What you hold now', 'What you can use']}
          rows={[
            { label: 'A valid Schengen, US, UK or Irish visa or residence permit', cells: ['A one-month, single-entry e-visa, online'] },
            { label: 'A Canadian visa or residence permit', cells: ['A sticker visa'] },
            { label: 'None of these', cells: ['A sticker visa'] },
            { label: 'An official Pakistani passport', cells: ['No visa for up to 90 days'] },
          ]}
        />
        <Prose>
          <p>
            This is the rule of the <Out href={S.trMfa}>Turkish foreign ministry</Out>. Apply for the e-visa only at <Out href={S.trEvisa}>evisa.gov.tr</Out>. Many sites
            that look similar are agents who add their own charge.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading
          eyebrow="Documents"
          title="Which documents do you need for a Turkey visit visa?"
          subtitle="From the official tourism checklist. Which ones you need depends on your work and family."
        />
        <CompareTable
          caption="Documents on the official checklist for a Turkish tourist visa in Pakistan"
          columns={['Document', 'What the checklist asks']}
          rows={[
            { label: 'Passport', cells: ['Valid for 180 days from travel for one entry, 365 days for multiple entry, with old passports'] },
            { label: 'Two photos', cells: ['White background, 50 x 60 mm'] },
            { label: 'Cover letter', cells: ['One typed page: who you are, why you are going, the dates, and who pays'] },
            { label: 'NADRA family certificate', cells: [<>The <Link href="/canada-immigration-from-pakistan/nadra-frc" className={a}>FRC</Link>, or a marriage certificate if you married in the last 90 days</>] },
            { label: 'Bank papers', cells: ['At least 3 months of stamped statements and an account maintenance certificate, no more than 30 days old'] },
            { label: 'Tax papers', cells: ['NTN and last year’s FBR return'] },
            { label: 'If you have a job', cells: ['A signed job letter and 3 months of salary slips'] },
            { label: 'If you own a business', cells: ['Letterhead, NTN, and registration papers or a chamber certificate'] },
            { label: 'If someone else pays', cells: ['Their affidavit on stamp paper, CNIC and proof of income'] },
            { label: 'Hotel and return flight', cells: ['Reservations only. Do not pay for them before the visa comes'] },
          ]}
        />
        <Prose>
          <p>
            Download the <Out href={S.trChecklist}>current checklist</Out> before you start. Anyone aged 18 or over also fills in a handwritten interview form at the
            centre. Give copies, not originals, unless the list asks for an original: papers are not returned.
          </p>
        </Prose>
      </Section>

      <MidPagePrompt />

      <Section tone="paper">
        <SectionHeading
          eyebrow="Where to go"
          title="Where do you apply for a Turkey visa in Pakistan?"
          subtitle="Since 11 March 2026 you must use the right region: where you work, or the address on your CNIC."
        />
        <CompareTable
          caption="Turkish visa centres in Pakistan by region"
          columns={['You work or live in', 'Apply in']}
          rows={[
            { label: 'Islamabad, Rawalpindi, KPK or Azad Kashmir', cells: ['Islamabad or Peshawar'] },
            { label: 'Punjab', cells: ['Lahore, Sialkot, Faisalabad or Gujranwala'] },
            { label: 'Attock, Hazro, Kamra, Chakwal or Mianwali', cells: ['Islamabad, or a Punjab centre'] },
            { label: 'Sindh or Balochistan', cells: ['Karachi or Hyderabad'] },
          ]}
        />
        <Prose>
          <p>
            The Lahore centre is in High Q Tower on Jail Road. The Islamabad centre is in ISE Tower, Blue Area. All{' '}
            <Out href={S.trContact}>addresses and phone numbers</Out> are on the centre’s site. It says it has <strong className="text-ink-900">no agents</strong> and warns
            people not to pay anyone outside its offices.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Refusals" title="Can you apply again after a Turkey visa refusal?" />
        <Prose>
          <p>
            Yes, but check how soon. The centre’s own pages disagree. Its <Out href={S.trChecklist}>tourism checklist</Out> says you cannot apply within 6 months of a
            refusal. Its <Out href={S.trFaq}>questions page</Out> says you can apply at any time with fresh documents.
          </p>
          <p>
            So ask the centre by email, and keep the answer, before you pay a second fee. Then change what was weak. The same file usually gets the same answer.
          </p>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <Callout title="Never add a false paper">
            <p>
              The centre says the embassy may keep the passport and send a file with forged papers to Pakistan’s foreign ministry for legal action. A missing document can be
              fixed. A false one can follow you for years.
            </p>
          </Callout>
        </div>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Our part" title="How do we help with a Turkey visit visa?" subtitle="You can apply without us. People come to us when their papers are not simple." />
        <VisitHelp>
          <li>You still go to the visa centre yourself, to give fingerprints and sign.</li>
        </VisitHelp>
        <OtherVisits path="/visit-visa/turkey" />
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about the Turkey visa?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
      </Section>

      <Section tone="paper" size="sm">
        <SectionHeading eyebrow="Read it at the source" title="Where does this information come from?" subtitle={`We read these on ${VISIT_CHECKED}. If one has changed, follow it, not us.`} />
        <VisitSources>
          <li>
            Anatolia Travel Services: <Out href={S.trFees}>fees</Out>, <Out href={S.trChecklist}>checklists</Out>, <Out href={S.trRules}>rules</Out> and{' '}
            <Out href={S.trFaq}>questions</Out>
          </li>
          <li>
            Turkish foreign ministry: <Out href={S.trMfa}>visa information for foreigners</Out>
          </li>
          <li>
            Studying instead? See our{' '}
            <Link href="/study-visa-ratio-pakistan" className={a}>
              study visa ratio page
            </Link>
          </li>
        </VisitSources>
      </Section>
      <VisitCta page={PAGE} country="Turkey" />
    </>
  );
}
