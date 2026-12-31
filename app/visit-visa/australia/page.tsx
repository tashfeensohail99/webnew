import type { Metadata } from 'next';
import Link from 'next/link';
import { CompareTable } from '@/components/CompareTable';
import { MidPagePrompt } from '@/components/MidPagePrompt';
import { OnThisPage } from '@/components/OnThisPage';
import { Out, textLink as a } from '@/components/Out';
import { OtherVisits, VisitButtons, VisitCta, VisitHelp, VisitSources } from '@/components/VisitGuide';
import { PageHero, Section, SectionHeading, Callout, FAQ, Prose, ShortAnswer } from '@/components/ui';
import { AUSTRALIA_FEE as FEE, VISIT_CHECKED, VISIT_SRC as S, audInPkr } from '@/lib/visit-fees';

/**
 * Australia visit visa (subclass 600, tourist stream, applied for overseas) from
 * Pakistan, 28 December 2026, batch 51. From the Department of Home Affairs pages
 * read that day. No Pakistan-only waiting time is printed: we did not find one on an
 * official page. The grant rates for Pakistani citizens are from Home Affairs report
 * BR0112 to 30 June 2026, table 3.02 (checked 1 January 2027). Home Affairs says who may give immigration assistance, so
 * the help section stays with papers and says so plainly.
 */
export const metadata: Metadata = {
  title: { absolute: 'Australia Visit Visa from Pakistan: Fee, Documents, Rules' },
  description:
    'Australia visit visa from Pakistan (subclass 600): the AUD 250 fee in rupees, documents, 3-month bank statements, how to apply online and how long you can stay.',
  alternates: { canonical: '/visit-visa/australia' },
};

const PAGE = 'australia-visit-visa';

const FAQS = [
  {
    q: 'Australia ka visa kitne ka hai?',
    a: `Australia ke visit visa ki sarkari fee har shakhs ke liye AUD ${FEE} hai, yani taqreeban ${audInPkr(FEE).replace('about ', '')}. Yeh fee online card se ada hoti hai. Medical, police certificate aur biometrics ke paise alag lag sakte hain.`,
  },
  {
    q: 'What is the Australia visit visa fee from Pakistan?',
    a: `AUD ${FEE} for each person, ${audInPkr(FEE)}, when you apply from outside Australia. Every family member needs a separate application and fee. Health checks, police certificates and biometrics can cost extra.`,
  },
  {
    q: 'How much bank statement is required for an Australia visit visa?',
    a: 'Home Affairs suggests itemised personal bank statements for 3 months, with payslips or tax records. It gives no minimum balance. You must have enough for your stay and to leave Australia.',
  },
  {
    q: 'How long can I stay in Australia on a visit visa?',
    a: 'Usually up to 3 months. The department decides case by case and can allow up to 12 months. Your grant letter gives the exact dates. You cannot extend this visa.',
  },
  {
    q: 'How long does an Australia visit visa take from Pakistan?',
    a: 'Home Affairs gives no fixed time. Its online guide shows how long recent cases took, and it changes often. Apply well before you travel, and do not book flights until the visa is granted.',
  },
  {
    q: 'Do I need an invitation letter for an Australia visit visa?',
    a: 'Only if you are visiting someone. Then a letter from them helps. It should say how you are related, why you are coming, for how long and where you will stay. If they are paying, add proof of their money.',
  },
  {
    q: 'Is there an Australia lottery visa for Pakistanis?',
    a: 'Not for visits. The visitor visa is subclass 600, and you apply for it online yourself. Be very careful with anyone who sells an “Australia lottery visa” or asks for money to enter your name.',
  },
  {
    q: 'Can I work in Australia on a visit visa?',
    a: 'No. You cannot work at all. You can study or train for up to 3 months. Most visitors also get a “No Further Stay” condition, so they cannot apply for most other visas while they are there.',
  },
];

export default function AustraliaVisitVisaPage() {
  return (
    <>
      <PageHero
        eyebrow="Australia · Visit visa"
        title={
          <>
            Australia visit visa from Pakistan: <span className="text-gold-300">the fee, the papers that prove you will return, and the rules</span>
          </>
        }
        subtitle={`The official name is the Visitor visa (subclass 600). From Australia’s Department of Home Affairs, read on ${VISIT_CHECKED}.`}
      >
        <VisitButtons page={PAGE} country="Australia" />
      </PageHero>
      <ShortAnswer question="How do you get an Australia visit visa from Pakistan?">
        Apply online in ImmiAccount for the Visitor visa, subclass 600, while you are outside Australia. It costs AUD {FEE}, {audInPkr(FEE)}, for each person. Show that you
        have enough money, a reason to visit and reasons to come home. Most visitors may stay for up to 3 months.
      </ShortAnswer>
      <OnThisPage path="/visit-visa/australia" />

      <Section tone="paper">
        <SectionHeading eyebrow="Price" title="What is the Australia visit visa price in Pakistan?" subtitle="One price for a tourist, a family visit or a short business trip." />
        <CompareTable
          caption="Australia visitor visa fee for people applying from Pakistan"
          columns={['What you pay for', 'Amount']}
          rows={[
            { label: 'Visitor visa, each person', cells: [<strong key="f" className="text-ink-900">{`AUD ${FEE}, ${audInPkr(FEE)}`}</strong>] },
            { label: 'A family of four', cells: [`AUD ${FEE * 4}, ${audInPkr(FEE * 4)}`] },
            { label: 'Health checks, police certificate, biometrics', cells: ['Extra, if you are asked for them'] },
          ]}
        />
        <Prose>
          <p>
            The fee is on the <Out href={S.auPrices}>Home Affairs price list</Out>. You pay it online by card, and the department does not start until you have paid. The rupee
            amount is our guide. Your bank’s rate will be a little different.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Requirements" title="What are the requirements for an Australia visit visa?" subtitle="The department asks whether you are a genuine visitor." />
        <Prose>
          <ul>
            <li>You plan to visit only, and to leave on time.</li>
            <li>You have, or can use, enough money for the whole stay.</li>
            <li>You will not work.</li>
            <li>You meet the health and character requirements.</li>
            <li>You owe no money to the Australian government.</li>
            <li>You are outside Australia when you apply and when the decision is made.</li>
          </ul>
          <p>
            Going to study for more than 3 months? That needs a student visa. See the{' '}
            <Link href="/study-visa-ratio-pakistan/australia" className={a}>
              Australia visa ratio for Pakistani students
            </Link>
            .
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading
          eyebrow="Documents"
          title="Which documents do you need for an Australia visit visa from Pakistan?"
          subtitle="Send everything the first time. The department can decide without asking you for more."
        />
        <CompareTable
          caption="Documents for an Australian visitor visa and what they show"
          columns={['What you must show', 'Papers that help']}
          rows={[
            { label: 'Who you are', cells: ['Passport pages, CNIC, and proof of any change of name'] },
            { label: 'That you can pay', cells: ['3 months of itemised bank statements, payslips, tax records or term deposits'] },
            { label: 'That work brings you home', cells: ['A letter from your employer that says you will return to your job'] },
            { label: 'That study brings you home', cells: ['Proof that you are enrolled'] },
            { label: 'That family brings you home', cells: ['Papers for close family who stay in Pakistan'] },
            { label: 'That property brings you home', cells: ['Papers for a house or other large asset'] },
            { label: 'Why you are going', cells: ['Your plan, or a letter from the person you will visit'] },
            { label: 'For a child under 18', cells: ['Birth certificate, and Form 1229 signed by any parent who is not travelling'] },
          ]}
        />
        <Prose>
          <p>
            Scan everything in colour. Papers in Urdu need an English translation with the translator’s name, address, phone number and qualifications. The{' '}
            <Out href={S.au600}>official page</Out> has the full list.
          </p>
        </Prose>
      </Section>

      <MidPagePrompt />

      <Section tone="alt">
        <SectionHeading eyebrow="Step by step" title="How do you apply for an Australia visit visa from Pakistan?" />
        <Prose>
          <ol>
            <li>Collect and scan your documents.</li>
            <li>
              Open an ImmiAccount on the <Out href={S.au600}>Home Affairs website</Out> and fill in one application for each person. You can submit a family’s applications together.
            </li>
            <li>Attach the papers and pay.</li>
            <li>Do biometrics or a health check if they write and ask you to.</li>
            <li>Wait for the decision by email. There is no sticker: the visa is linked to your passport.</li>
            <li>Read the conditions in the grant letter before you book.</li>
          </ol>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Waiting time" title="How long does an Australia visit visa take from Pakistan?" />
        <Prose>
          <p>
            Home Affairs does not promise a time. Its <Out href={S.auTimes}>processing time guide</Out> shows how long recent visitor cases took, for all countries together. We found
            no official figure for Pakistan alone, so treat an agent’s “15 days” as a guess.
          </p>
          <p>A complete application is the only thing that you control. Missing papers are the usual cause of delay, and there may be no second chance to add them.</p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Refusals" title="What if your Australia visit visa is refused?" />
        <Prose>
          <p>
            The department tells you in writing why, and whether you have a right to a review. Keep that letter. A new application has to answer each reason in it, with new
            evidence, and must declare the refusal.
          </p>
          <p>
            Refusals are common. Australia <Out href="https://www.homeaffairs.gov.au/research-and-stats/files/visitor-visa-june-2026.pdf">approved 55.2%</Out> of its tourist
            visa decisions for Pakistanis from April to June 2026, and 42.5% in the three months before. The{' '}
            <Link href="/visit-visa-ratio-pakistan" className={a}>
              visit visa ratio by country
            </Link>{' '}
            shows other countries. These are past results, not your chance.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Our part" title="How do we help with an Australia visit visa?" subtitle="You can do all of this yourself online." />
        <VisitHelp>
          <li>We help you put the papers together and check that nothing on the department’s list is missing.</li>
        </VisitHelp>
        <div className="mx-auto mt-10 max-w-3xl">
          <Callout title="Who may advise you on an Australian visa">
            <p>
              Australia says that immigration assistance must come from a registered migration agent, a lawyer or an exempt person. Read{' '}
              <Out href={S.auHelp}>who can help you</Out>, and ask anyone you plan to pay, including us, who will advise you and what registration they hold.
            </p>
          </Callout>
        </div>
        <OtherVisits path="/visit-visa/australia" />
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about the Australia visa?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
      </Section>

      <Section tone="paper" size="sm">
        <SectionHeading eyebrow="Read it at the source" title="Where does this information come from?" subtitle={`We read these on ${VISIT_CHECKED}. If one has changed, follow it, not us.`} />
        <VisitSources>
          <li>
            Department of Home Affairs: <Out href={S.au600}>Visitor visa, tourist stream</Out>
          </li>
          <li>
            Department of Home Affairs: <Out href={S.auPrices}>current visa prices</Out>
          </li>
        </VisitSources>
      </Section>
      <VisitCta page={PAGE} country="Australia" />
    </>
  );
}
