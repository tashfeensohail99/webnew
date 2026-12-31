import type { Metadata } from 'next';
import Link from 'next/link';
import { CompareTable } from '@/components/CompareTable';
import { MidPagePrompt } from '@/components/MidPagePrompt';
import { OnThisPage } from '@/components/OnThisPage';
import { Out, textLink as a } from '@/components/Out';
import { OtherVisits, VisitButtons, VisitCta, VisitHelp } from '@/components/VisitGuide';
import { ReviewedBy } from '@/components/ReviewedBy';
import { PageHero, Section, SectionHeading, Callout, FAQ, Prose, ShortAnswer } from '@/components/ui';
import { GERMANY_CHECKED, GERMANY_FEE as F, GERMANY_RESULT as R, GERMANY_SRC as S, eurInPkr } from '@/lib/visit-fees';

/**
 * Germany visa from Pakistan (batch 56, 31 December 2026).
 *
 * Everything about the process is from the German missions' own site, read that day;
 * sources, fees and results are in lib/visit-fees.ts. The Opportunity Card points are
 * from section 20a of the Residence Act. The firm sells visit visas, so the work and
 * study sections only say where to apply and do not claim we handle them.
 *
 * Ours: the rupee guide, and the approval shares, which are visas issued divided by
 * visas issued plus not issued in the European Commission's file.
 */
export const metadata: Metadata = {
  title: { absolute: 'Germany Visa from Pakistan: Appointment, Price, Documents' },
  description:
    'Germany visa from Pakistan: how the Islamabad and Karachi appointment waiting lists work, the €90 and €75 fees in rupees, documents and approval figures.',
  alternates: { canonical: '/europe/germany-visa-pakistan' },
};

const PAGE = 'germany-visa';

const FAQS = [
  {
    q: 'Germany ka visa kitne ka hai?',
    a: `Germany ke visit visa ki sarkari fee €${F.short} hai, yani taqreeban ${eurInPkr(F.short).replace('about ', '')}. Work, study ya family ke long-stay visa ki fee €${F.long} hai, yani taqreeban ${eurInPkr(F.long).replace('about ', '')}. Yeh fee counter par rupay mein cash di jati hai.`,
  },
  {
    q: 'How do I get a Germany visa appointment in Karachi?',
    a: 'Register on the consulate’s online waiting list. You cannot pick a date yourself. The consulate gives out appointments in the order people registered. It is free, and it is for people living in Sindh and Balochistan.',
  },
  {
    q: 'What is the Germany visa price in Pakistan?',
    a: `€${F.short} for a visit visa of up to 90 days, ${eurInPkr(F.short)} at our rate. A long-stay visa for work, study or family is €${F.long}, ${eurInPkr(F.long)}. You pay in rupees, in cash, at the counter.`,
  },
  {
    q: 'How long does a Germany visit visa take from Pakistan?',
    a: 'The embassy says usually about 14 calendar days from the day you apply. That does not include the wait for an appointment. You can apply up to six months before you travel.',
  },
  {
    q: 'What is the Germany visa ratio for Pakistan?',
    a: `In 2025 Germany approved ${R.all.y2025} of the short-stay visas it decided in Pakistan, up from ${R.all.y2024} in 2024. That is our sum from the European Commission’s figures. It covers visit visas only, not study or work.`,
  },
  {
    q: 'How much bank balance do I need for a Germany visa?',
    a: 'The embassy’s visit and tourist lists name no fixed balance. They ask for at least six months of bank statements and three months of salary slips. Your statements should cover the trip and match your income.',
  },
  {
    q: 'Can I appeal a Germany visa refusal from Pakistan?',
    a: 'Not by writing to the embassy. Germany ended that objection process, called remonstration, on 1 July 2025. Read the refusal letter for the legal step that is still open, or fix the problem and apply again.',
  },
  {
    q: 'Is there a VFS or visa centre for Germany in Pakistan?',
    a: 'The German missions’ pages send visit visa applicants to the embassy in Islamabad and the consulate in Karachi, not to a visa centre. Lahore applicants use Islamabad.',
  },
];

export default function GermanyVisaPage() {
  return (
    <>
      <PageHero
        eyebrow="Germany · Visas from Pakistan"
        title={
          <>
            Germany visa from Pakistan: <span className="text-gold-300">the appointment list, the price and the documents</span>
          </>
        }
        subtitle={`From the German embassy in Islamabad, the consulate in Karachi and the European Commission, read on ${GERMANY_CHECKED}.`}
      >
        <VisitButtons page={PAGE} country="Germany" />
      </PageHero>
      <ShortAnswer question="How do you get a Germany visa from Pakistan?">
        For a visit, register on the free waiting list of the embassy in Islamabad or the consulate in Karachi, then bring your papers to the appointment they send. The
        fee is €{F.short}, {eurInPkr(F.short)}, and a decision usually takes about 14 days. Work and study visas start on Germany’s online portal instead.
      </ShortAnswer>
      <OnThisPage path="/europe/germany-visa-pakistan" />

      <Section tone="paper">
        <SectionHeading eyebrow="Appointments" title="How do you book a Germany visa appointment in Islamabad or Karachi?" subtitle="Both offices use a waiting list. Where you live decides which one is yours." />
        <CompareTable
          caption="Which German office in Pakistan takes your visit visa application"
          columns={['Office', 'You live in', 'How to register']}
          rows={[
            {
              label: <Link href="/embassies/german-embassy-islamabad" className={a}>Embassy, Islamabad</Link>,
              cells: ['Islamabad, Punjab, Khyber Pakhtunkhwa or Azad Jammu and Kashmir', <Out key="i" href={S.bookIslamabad}>Islamabad waiting list</Out>],
            },
            { label: 'Consulate General, Karachi', cells: ['Sindh or Balochistan', <Out key="k" href={S.bookKarachi}>Karachi appointment page</Out>] },
          ]}
        />
        <Prose>
          <ol>
            <li>Register once for each traveller. A second registration for the same person is cancelled.</li>
            <li>You get an email with your number on the list.</li>
            <li>The office sends the appointment later, in the order people registered.</li>
            <li>Print that email and bring it. It is on the list of required papers.</li>
          </ol>
          <p>
            Fill in the travel details carefully. Karachi says it gives an appointment only when they are correct and complete. The Karachi office is at 92-A/7, Block 5,
            Clifton, and its visa section opens Monday to Friday, 8:00 am to 12:30 pm.
          </p>
          <p>
            Germany also decides visit visas for Latvia and Slovenia. Our list shows{' '}
            <Link href="/embassies/european-embassies-in-pakistan" className={a}>
              which embassy acts for each country with none here
            </Link>
            .
          </p>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <Callout title="The waiting list is free">
            <p>
              The embassy warns about agents who sell false registrations or “faster” appointments. You do not need an agent to register, and anyone who asks for money at
              this stage is a fraud, it says. That includes anyone using our name.
            </p>
          </Callout>
        </div>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Price" title="What is the Germany visa price in Pakistan?" subtitle="Fees are set in euros. You pay in rupees, in cash, at that day’s rate." />
        <CompareTable
          caption="Germany visa fees, with a rupee guide"
          columns={['Visa', 'Fee', 'Rupee guide']}
          rows={[
            { label: 'Visit, tourist or business, up to 90 days', cells: [`€${F.short}`, eurInPkr(F.short)] },
            { label: 'The same, for a child aged 6 to 11', cells: [`€${F.shortChild}`, eurInPkr(F.shortChild)] },
            { label: 'Long stay: work, study, job search or family', cells: [`€${F.long}`, eurInPkr(F.long)] },
            { label: 'Long stay to join family, under 18', cells: [`€${F.longChild.toFixed(2)}`, eurInPkr(F.longChild)] },
          ]}
        />
        <Prose>
          <p>
            The rupee column is our own conversion at the January 2027 rate, so expect a slightly different amount at the counter. Insurance, translations and any
            tuition or bank deposit are extra.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Documents" title="Which documents do you need for a Germany visit visa?" subtitle="From the embassy’s lists for tourists and for visits to family or friends." />
        <CompareTable
          caption="Documents for a German visit visa from Pakistan"
          columns={['Document', 'What the embassy asks for']}
          rows={[
            { label: 'Passports', cells: ['The current one and all old ones. Valid for three months after the visa ends, and signed by you'] },
            { label: 'Application form', cells: [<>Filled in on <Out key="v" href={S.videx}>Videx</Out>, printed and signed, with two photos under six months old</>] },
            { label: 'Appointment email', cells: ['Printed, showing your email address'] },
            { label: 'Travel insurance', cells: ['At least €30,000, for all Schengen countries'] },
            { label: 'Flights', cells: ['A round-trip reservation for the whole stay'] },
            { label: 'Where you will stay', cells: ['Hotel bookings and a day-by-day plan. For family or friends, the host’s letter or a formal obligation letter'] },
            { label: 'Job or university letter', cells: ['Your position, how long you have been there, and permission for the trip'] },
            { label: 'Money', cells: ['Bank statements for at least six months and salary slips for three'] },
            { label: 'NADRA papers', cells: [<>CNIC copy and the <Link key="f" href="/canada-immigration-from-pakistan/nadra-frc" className={a}>FRC</Link>, with a marriage certificate if you are married</>] },
            { label: 'Family lists', cells: ['Your children, and your relatives living abroad, on the embassy’s templates'] },
            { label: 'Old visas and refusals', cells: ['Copies of all of them'] },
          ]}
        />
        <Prose>
          <p>
            Put the papers in the order of the embassy’s list for <Out href={S.tourist}>tourists</Out> or for <Out href={S.visitor}>family and friends</Out>. It says a
            missing paper can mean an immediate refusal.
          </p>
          <p>
            <strong>Declare every old refusal.</strong> The embassy checks its system, and it says hiding one is fraud and an automatic ground for refusal.
          </p>
          <p>
            A host in Germany can give a formal letter of obligation, the <em>Verpflichtungserklärung</em>, from their local foreigners’ office. It must be under six
            months old. A signed informal invitation with copies of their papers is the other choice.
          </p>
        </Prose>
      </Section>

      <MidPagePrompt />

      <Section tone="alt">
        <SectionHeading eyebrow="Work" title="How do you apply for a Germany work visa from Pakistan?" />
        <Prose>
          <p>
            Online, through Germany’s Consular Services Portal, for both Islamabad and Karachi. The <Out href={S.work}>embassy’s work page</Out> links to it. It covers
            the EU Blue Card, skilled workers with a degree or a trade, vocational training and the Opportunity Card.
          </p>
          <p>
            Most of these need a job offer and a recognised qualification. The <strong>Opportunity Card</strong> is the job seeker route. Under{' '}
            <Out href={S.law20a}>section 20a of the Residence Act</Out>:
          </p>
          <ul>
            <li>it is given for up to one year to look for work;</li>
            <li>you must be a recognised skilled worker, or have enough points;</li>
            <li>on the points route you need a degree or a trade of at least two years that is recognised in the country you earned it, and basic German or B2 English;</li>
            <li>you must show you can pay your own living costs;</li>
            <li>you may work up to 20 hours a week while you search.</li>
          </ul>
          <p>
            Portugal had a job seeker visa too, but its embassy in Islamabad now says it is closed. The details are in our{' '}
            <Link href="/europe/portugal-visa-pakistan" className={a}>
              Portugal visa guide
            </Link>
            .
          </p>
          <p>
            There is no “free” Germany work visa to buy. A real employer does not sell a job offer, and the government fee is the €{F.long} above.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Study and family" title="Where do you apply for a Germany study or spouse visa?" />
        <Prose>
          <p>
            <strong>Study.</strong> Student visas also go through the Consular Services Portal. You answer questions, upload your papers, and a visa officer checks them
            before you get an appointment. Past degrees and transcripts are required, even where the portal marks them as optional. The{' '}
            <Out href={S.study}>embassy says</Out> demand is above what it can handle, so apply as soon as you have your admission.
          </p>
          <p>
            <strong>Husband or wife.</strong> The rules, the German language test and the papers are in our article on the{' '}
            <Link href="/blog/germany-spouse-visa-pakistan" className={a}>
              Germany spouse visa
            </Link>
            .
          </p>
          <p>
            Comparing countries for study? See the{' '}
            <Link href="/study-visa-ratio-pakistan" className={a}>
              study visa figures by country
            </Link>
            .
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Official results" title="What is the Germany visa ratio from Pakistan?" subtitle="Short-stay visas only. The share approved out of those decided." />
        <CompareTable
          caption="Short-stay visas approved at the German offices in Pakistan"
          columns={['Office', '2025', '2024']}
          rows={[
            { label: 'Islamabad', cells: [R.islamabad.y2025, R.islamabad.y2024] },
            { label: 'Karachi', cells: [R.karachi.y2025, R.karachi.y2024] },
            { label: 'Both together', cells: [<strong key="n" className="text-ink-900">{R.all.y2025}</strong>, R.all.y2024] },
          ]}
        />
        <Prose>
          <p>
            Germany had {R.all.applied} applications in 2025, the most of any Schengen country in Pakistan, and the best approval share among those with over 1,000. That
            describes past applicants, not your chances. You must apply to the country where you will spend the most time. All 17 are compared on our page about
            the{' '}
            <Link href="/europe/easiest-schengen-visa-pakistan" className={a}>
              easiest Schengen visa from Pakistan
            </Link>
            .
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Refusals" title="What can you do if Germany refuses your visa?" />
        <Prose>
          <p>
            The old step was a letter of objection to the embassy. Germany <Out href={S.general}>stopped that process</Out> on 1 July 2025, so do not pay anyone to write
            one. The refusal letter tells you the reason and what legal step remains.
          </p>
          <p>
            For most visitors, a better new application is more useful. Fix the exact reason, and include a copy of the refusal. Our article on{' '}
            <Link href="/blog/schengen-visa-refusals-pakistan-2025" className={a}>
              Schengen refusals
            </Link>{' '}
            explains each reason on the form.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Our part" title="How do we help with a Germany visit visa?" subtitle="You can apply without us. People come to us after a refusal, or when their papers are not simple." />
        <VisitHelp>
          <li>We do not sell appointments. You register on the free list yourself, and we prepare the file while you wait.</li>
        </VisitHelp>
        <OtherVisits path="/europe/germany-visa-pakistan" />
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about the Germany visa?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
      </Section>

      <Section tone="alt" size="sm">
        <SectionHeading eyebrow="Read it at the source" title="Where does this information come from?" subtitle={`We read these on ${GERMANY_CHECKED}. If one has changed, follow it, not us.`} />
        <Prose>
          <ul>
            <li>
              German missions in Pakistan: <Out href={S.short}>short-stay visas</Out>, <Out href={S.general}>fees, times and refusals</Out>, <Out href={S.work}>work</Out>,{' '}
              <Out href={S.study}>study</Out> and the <Out href={S.karachi}>Karachi consulate</Out>
            </li>
            <li>
              German law: <Out href={S.law20a}>Residence Act, section 20a</Out> and <Out href={S.law46}>Residence Ordinance, section 46</Out> on fees
            </li>
            <li>
              European Commission: the 2024 and 2025 consulate figures, linked from our{' '}
              <Link href="/europe/schengen-visa-pakistan" className={a}>
                Schengen visa page
              </Link>
            </li>
          </ul>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <ReviewedBy updated={GERMANY_CHECKED} />
        </div>
      </Section>
      <VisitCta page={PAGE} country="Germany" />
    </>
  );
}
