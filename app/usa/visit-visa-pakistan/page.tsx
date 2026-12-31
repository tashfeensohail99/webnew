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
import { US_CHECKED, US_FEE, US_REFUSED, US_SRC, US_WAIT, usd, usdInPkr } from '@/lib/us-visas';

/**
 * The US visit visa guide for people applying from Pakistan (28 December 2026, batch 50).
 *
 * Read that day in a browser: the US Embassy in Pakistan's visa and nonimmigrant
 * visa pages, and the official appointment service for Pakistan (ustraveldocs.com:
 * visa types, fees, appointment and interview pages).
 *
 * travel.state.gov shows a human check, so its pages were read from the last
 * readable Wayback Machine copies: visitor visas and visa denials (11 July 2026),
 * wait times (9 July 2026), Pakistan's reciprocity schedule (2 July 2026) and the
 * B-visa refusal rates for fiscal years 2024 and 2025. Dates are printed where a
 * figure can move.
 *
 * Our own words, not the State Department's: the "what it can show" column, the
 * advice to answer the last refusal first, and the advice to match the DS-160 to
 * your papers. Never print a bank balance: there is no official one.
 *
 * /usa stays the page for every US route; /blog/us-visa-rules-pakistan-2026 for the
 * 2026 rule changes; /blog/us-visa-221g-islamabad for a 221(g) slip. Re-check
 * monthly with lib/us-visas.ts.
 */
export const metadata: Metadata = {
  title: { absolute: 'USA Visit Visa from Pakistan: Price, Documents, Wait' },
  description:
    'USA visit visa from Pakistan (B1/B2): the $185 fee in rupees, documents, interview in Islamabad or Karachi, waiting time and official refusal rate.',
  alternates: { canonical: '/usa/visit-visa-pakistan' },
};

const PAGE = 'usa-visit-visa';

const CAN = [
  {
    title: 'On a B1/B2 visa you can',
    items: [
      'have a holiday, or visit family and friends',
      'have medical treatment',
      'meet business contacts, attend a conference or negotiate a contract',
      'take a short hobby course that gives no credit towards a degree',
    ],
  },
  {
    title: 'You cannot',
    items: [
      'work or accept a job',
      'study, apart from a short hobby course',
      'live in the United States permanently',
      'travel mainly to give birth so that the child gets US citizenship',
    ],
  },
];

const FAQS = [
  {
    q: 'What is the America visit visa price in Pakistan?',
    a: `${usd(US_FEE.visitor)} for each person, ${usdInPkr(US_FEE.visitor)}. Children pay the same. You do not get it back if you are refused, and you pay again if you apply again.`,
  },
  {
    q: 'How much bank statement is required for a USA visit visa?',
    a: 'There is no official amount. The officer wants to know that you, or someone else, can pay for the whole trip. Your job, home and family in Pakistan matter as well, so a large balance alone does not win a visa.',
  },
  {
    q: 'Do I need an invitation letter for a US visit visa?',
    a: 'No. The State Department says a letter of invitation or an Affidavit of Support is not needed for a visitor visa, and is not a factor in the decision. You must qualify on your own ties to Pakistan.',
  },
  {
    q: 'How long is a US visit visa valid for Pakistanis?',
    a: `Up to 60 months (5 years) with multiple entries, on the State Department’s schedule for Pakistan as we last read it, in a copy of ${US_WAIT.reciprocityDate}. That is how long you can use the visa to travel. How long you may stay each time is decided by the officer at the US airport.`,
  },
  {
    q: 'Can I get a US visa in Lahore?',
    a: 'Interviews are at the US Embassy in Islamabad or the US Consulate General in Karachi. Those are the two places the embassy lists for visa services in Pakistan, so people in Lahore travel to one of them.',
  },
  {
    q: 'What is the US visit visa refusal rate for Pakistan?',
    a: `${US_REFUSED.pakistan2025}% in fiscal year 2025, up from ${US_REFUSED.pakistan2024}% in 2024, on the State Department’s figures for B visas by nationality. That is an average. Your own answers and ties decide your case.`,
  },
  {
    q: 'Can I appeal a US visit visa refusal?',
    a: 'Not for a 214(b) refusal, which is the usual kind for visitors. There is no appeal. You can apply again with a new form, a new fee and a new interview, and you should be able to show what has changed.',
  },
  {
    q: 'Can I renew my US visit visa without an interview?',
    a: 'Sometimes. The embassy says a B1/B2 applicant may qualify if their last full-validity visa was issued when they were at least 18, and they renew within 12 months of it expiring. An officer can still ask for an interview.',
  },
  {
    q: 'Do I need to make my social media public for a US visit visa?',
    a: 'B1/B2 visitor visas are not on the embassy’s list of visas whose applicants must set their accounts to public. Students and exchange visitors are. Keep your profiles honest and in line with your form.',
  },
];

export default function UsaVisitVisaPage() {
  return (
    <>
      <PageHero
        eyebrow="United States · Visit visa"
        title={
          <>
            USA visit visa from Pakistan: <span className="text-gold-300">price, documents, interview and waiting time</span>
          </>
        }
        subtitle={`The official name is the B1/B2 visitor visa. Fees and rules from the US Embassy in Pakistan and its appointment service, read on ${US_CHECKED}.`}
      >
        <WhatsAppCta
          intent={{
            service: SERVICE.VISIT_VISA,
            page: PAGE,
            targetCountry: 'United States',
            message: 'Hi, I’d like to ask about a USA visit visa.',
          }}
        >
          Ask about a USA visit visa
        </WhatsAppCta>
        <Link href="/usa" className="btn btn-ghost">
          All US visa routes
        </Link>
      </PageHero>
      <ShortAnswer question="How do you get a USA visit visa from Pakistan?">
        Fill in the DS-160 form online, pay {usd(US_FEE.visitor)} ({usdInPkr(US_FEE.visitor)}), and book an interview in Islamabad or Karachi. There you must show a
        real reason for the trip, a way to pay for it, and ties that will bring you back to Pakistan. No invitation letter is needed.
      </ShortAnswer>
      <OnThisPage path="/usa/visit-visa-pakistan" />

      {/* ===================== PRICE ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Price"
          title="What is the USA visa price in Pakistan?"
          subtitle="The fee depends on the visa. Each person pays, children included, and it is not returned after a refusal."
        />
        <CompareTable
          caption="US visa application fees for people applying in Pakistan, in dollars with a rupee guide"
          columns={['Visa', 'Fee for one person', 'In rupees']}
          rows={[
            { label: 'Visit or business (B1/B2)', cells: [<strong key="b" className="text-ink-900">{usd(US_FEE.visitor)}</strong>, usdInPkr(US_FEE.visitor)] },
            { label: 'Student (F, M) or exchange visitor (J)', cells: [usd(US_FEE.student), usdInPkr(US_FEE.student)] },
            { label: 'Work (H, L, O, P, Q)', cells: [usd(US_FEE.work), usdInPkr(US_FEE.work)] },
            { label: 'Trader or investor (E1, E2)', cells: [usd(US_FEE.treaty), usdInPkr(US_FEE.treaty)] },
            { label: 'Fiancé(e) or spouse of a US citizen (K)', cells: [usd(US_FEE.fiance), usdInPkr(US_FEE.fiance)] },
          ]}
        />
        <Prose>
          <p>
            Fees are from the <Out href={US_SRC.fees}>official appointment service for Pakistan</Out>. You can pay in cash at Bank Alfalah, by electronic transfer or
            by card. The rupee amounts are our guide, not the bank’s rate, so pay the amount the service shows you on the day.
          </p>
          <ul>
            <li>The payment lasts 365 days. You must book your interview within that time.</li>
            <li>The State Department’s schedule for Pakistan lists no extra fee when a B1/B2 visa is issued.</li>
            <li>
              A 2025 law created a “visa integrity fee” on top. The fee page for Pakistan did not list it on {US_CHECKED}. Check that page before you pay, because
              this can change.
            </li>
          </ul>
        </Prose>
      </Section>

      {/* ===================== REQUIREMENTS ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Requirements"
          title="What are the requirements for a USA visit visa from Pakistan?"
          subtitle="US law starts by assuming that you want to stay. It is for you to show that you will not."
        />
        <Prose>
          <p>The officer is looking for three things:</p>
          <ul>
            <li>
              <strong className="text-ink-900">The purpose of your trip.</strong> A clear plan that makes sense for someone in your position.
            </li>
            <li>
              <strong className="text-ink-900">That you will leave.</strong> Your job, your home and your family in Pakistan are the State Department’s own examples of
              strong ties.
            </li>
            <li>
              <strong className="text-ink-900">That the costs are covered.</strong> By you, or by someone else who can show it.
            </li>
          </ul>
        </Prose>
        <div className="mx-auto mt-10 grid max-w-3xl gap-5 sm:grid-cols-2">
          {CAN.map((c) => (
            <div key={c.title} className="rounded-2xl border border-rule bg-paper p-6">
              <h3 className="font-serif text-xl">{c.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {c.items.map((item) => (
                  <li key={item} className="flex gap-3 text-ink-600 text-pretty">
                    <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* ===================== DOCUMENTS ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Documents"
          title="Which documents do you need for a US visit visa?"
          subtitle="Four are required. The rest are your proof, and the officer may or may not look at them."
        />
        <CompareTable
          caption="Documents for a US visit visa interview and what each one is for"
          columns={['Document', 'Needed?', 'What it can show']}
          rows={[
            { label: 'Passport', cells: ['Required', 'Who you are. Valid for at least six months beyond your stay'] },
            { label: 'DS-160 confirmation page', cells: ['Required', 'That your online form was submitted'] },
            { label: 'Fee receipt', cells: ['Required', 'That you paid'] },
            { label: 'Photo', cells: ['Required', 'Uploaded with the form. Bring a printed one if the upload fails'] },
            { label: 'Job letter or business papers', cells: ['Your choice', 'Work to come back to, and leave for these dates'] },
            { label: 'Bank statements', cells: ['Your choice', 'That you can pay for the trip, and where the money comes from'] },
            { label: 'Property and family papers', cells: ['Your choice', 'A home and people who stay in Pakistan'] },
            { label: 'Papers from whoever is paying', cells: ['If someone else pays', 'That they can cover the costs'] },
          ]}
        />
        <Prose>
          <p>
            The <Out href={US_SRC.embassyNiv}>US mission in Pakistan</Out> says it has no fixed list of supporting documents for most applicants. It asks you to bring
            what shows your position in Pakistan and the purpose of your travel.
          </p>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <Callout title="An invitation letter does not win a US visa">
            <p>
              The <Out href={US_SRC.visitor}>State Department</Out> says you qualify on your ties to your own country, not on promises from family in the United States.
              A letter of invitation or an Affidavit of Support is not needed, and is not one of the factors in the decision.
            </p>
          </Callout>
        </div>
      </Section>

      {/* ===================== STEPS ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Step by step"
          title="How do you apply for a US visit visa from Pakistan?"
          subtitle="You can do all of this yourself on the official websites."
        />
        <Prose>
          <ol>
            <li>
              Fill in the <Out href={US_SRC.ds160}>DS-160 form</Out> online and upload your photo. Print the confirmation page. Each family member needs their own.
            </li>
            <li>
              Pay the fee through the <Out href={US_SRC.fees}>appointment service</Out>. Keep the receipt.
            </li>
            <li>
              <Out href={US_SRC.appointment}>Book the interview</Out> online, in Islamabad or Karachi. The call centre cannot book it for you. Addresses and the shuttle rule are on our page about the{' '}
              <Link href="/embassies/us-embassy-islamabad" className={a}>
                US embassy in Islamabad
              </Link>
              .
            </li>
            <li>Check the booking site often. New dates are added, and you can move to an earlier one.</li>
            <li>
              Go to the interview with your passport, confirmation page, receipt and papers. Fingerprints are usually taken there.
            </li>
            <li>If you are approved, your passport comes back with the visa in it. Do not buy fixed tickets before that.</li>
          </ol>
          <p>
            Everything on the DS-160 must be true, and it should match your papers and what you say. A false statement can bar you from the United States, which is far
            worse than a refusal.
          </p>
        </Prose>
      </Section>

      <MidPagePrompt />

      {/* ===================== TIME ===================== */}
      <Section tone="paper">
        <SectionHeading eyebrow="Waiting time" title="How long is the wait for a US visit visa in Pakistan?" />
        <Prose>
          <p>
            <strong className="text-ink-900">Months, and most of it is the wait for an interview.</strong> On the State Department’s table of {US_WAIT.date}, the next
            visitor interview in Islamabad was about {US_WAIT.islamabadNext} away. People interviewed the month before had waited {US_WAIT.islamabadAverage} on average.
            The table showed no figure for Karachi.
          </p>
          <p>
            That is the newest copy we could read, so look at the <Out href={US_SRC.waits}>current wait times</Out> before you plan. The US Consulate in Karachi asks people
            to apply at least six months before they travel.
          </p>
          <ul>
            <li>After the interview, processing typically takes five working days, on the appointment service’s page.</li>
            <li>
              Some cases need more checks, called administrative processing. The US Consulate in Karachi says most are finished within 60 days, though times vary. See{' '}
              <Link href="/blog/us-visa-221g-islamabad" className={a}>
                what a 221(g) slip means
              </Link>
              .
            </li>
            <li>For an emergency, such as urgent medical treatment, you can ask for an earlier appointment. The rules are strict.</li>
          </ul>
        </Prose>
      </Section>

      {/* ===================== INTERVIEW ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="The interview"
          title="What happens at the US visa interview in Islamabad or Karachi?"
          subtitle="Since 11 August 2025, almost every applicant in Pakistan has an interview, including children and older people."
        />
        <Prose>
          <p>It is short, so answer the question you are asked, plainly and truthfully. Be ready to say:</p>
          <ul>
            <li>why you are going, for how long, and why now;</li>
            <li>who you will stay with, and what they do there;</li>
            <li>what you do in Pakistan, and who is waiting for you to come back;</li>
            <li>who is paying, and how;</li>
            <li>where you have travelled before, and any refusal you have had.</li>
          </ul>
          <p>
            Leave your phone, smart watch, electronics, large bags and sealed envelopes at home or in the car. <Out href={US_SRC.interview}>They are not allowed in</Out>,
            and there is nowhere to store them. Carry your papers in a plastic bag. In Islamabad, children under 14 must come with a parent.
          </p>
        </Prose>
      </Section>

      {/* ===================== RESULTS ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Official results"
          title="What is the USA visit visa ratio for Pakistan?"
          subtitle={`The US refused ${US_REFUSED.pakistan2025}% of Pakistani visitor visa applicants in fiscal year 2025, so a little under half were approved.`}
        />
        <CompareTable
          caption="US B visa refusal rate for Pakistani nationals, State Department figures"
          columns={['Fiscal year', 'Refused', 'Not refused']}
          rows={[
            { label: 'October 2024 to September 2025', cells: [`${US_REFUSED.pakistan2025}%`, `${(100 - US_REFUSED.pakistan2025).toFixed(2)}%`] },
            { label: 'October 2023 to September 2024', cells: [`${US_REFUSED.pakistan2024}%`, `${(100 - US_REFUSED.pakistan2024).toFixed(2)}%`] },
          ]}
        />
        <Prose>
          <p>
            These are the State Department’s <Out href={US_SRC.refusals2025}>adjusted refusal rates for B visas</Out>. They count by nationality, so they include
            Pakistanis who applied in other countries. A person refused first and approved later in the same year counts as approved. We found no table for fiscal year
            2026 yet.
          </p>
          <p>
            Comparing countries? See the{' '}
            <Link href="/uk/visit-visa-pakistan" className={a}>
              UK visit visa results
            </Link>{' '}
            and our{' '}
            <Link href="/canada-visa-ratio-pakistan" className={a}>
              Canada visa ratio page
            </Link>
            . Each government counts differently, so the figures are not a ranking.
          </p>
        </Prose>
      </Section>

      {/* ===================== REFUSALS ===================== */}
      <Section tone="alt">
        <SectionHeading eyebrow="Refusals" title="Why are US visit visas refused, and can you apply again?" />
        <Prose>
          <p>
            Most visitors are refused under <strong className="text-ink-900">section 214(b)</strong>. It means you did not show that you qualify as a visitor, or that
            your ties at home are strong enough to bring you back.
          </p>
          <ul>
            <li>
              <strong className="text-ink-900">It is not permanent.</strong> It covers that one application.
            </li>
            <li>
              <strong className="text-ink-900">There is no appeal.</strong> You apply again with a new form, a new fee and a new interview.
            </li>
            <li>
              <strong className="text-ink-900">Something should be different.</strong> The State Department asks for significant changes since last time, or new
              information. Without either, you are likely paying for the same answer.
            </li>
          </ul>
          <p>
            A <Out href={US_SRC.denials}>221(g) refusal</Out> is different. The officer needs a document or more checks, and the same application can still be approved.
          </p>
        </Prose>
      </Section>

      {/* ===================== RULES 2026 ===================== */}
      <Section tone="paper">
        <SectionHeading eyebrow="Rules in 2026" title="Is Pakistan banned from US visit visas?" />
        <Prose>
          <p>
            <strong className="text-ink-900">No.</strong> Pakistan is not among the 39 countries in the US travel ban that began on 1 January 2026. The embassy’s visa
            pages showed no visa bond notice for Pakistanis on {US_CHECKED} either.
          </p>
          <p>
            These rules changed several times this year. Our article on{' '}
            <Link href="/blog/us-visa-rules-pakistan-2026" className={a}>
              US visa rules for Pakistanis in 2026
            </Link>{' '}
            covers the ban, the bond and the social media checks. Look at the <Out href={US_SRC.embassy}>embassy’s visa page</Out> in the week you apply.
          </p>
        </Prose>
      </Section>

      {/* ===================== HELP ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Our part"
          title="How do we help with a USA visit visa?"
          subtitle="You can apply without us. People come to us after a refusal, or when their story is not simple."
        />
        <Prose>
          <ul>
            <li>We look at your trip, your ties and any refusal, and tell you what is weak before you pay the fee.</li>
            <li>We check that the DS-160 and your papers tell the same true story.</li>
            <li>We help you prepare for the interview. The officer decides, and nobody can promise you a visa.</li>
          </ul>
          <p>
            What we charge is on our{' '}
            <Link href="/fees" className={a}>
              fees page
            </Link>
            . Come to our{' '}
            <Link href="/immigration-consultant-lahore" className={a}>
              Lahore office
            </Link>{' '}
            or{' '}
            <Link href="/immigration-consultant-islamabad" className={a}>
              Islamabad office
            </Link>
            , or do it all by phone. Thinking about Canada instead? See the{' '}
            <Link href="/canada-visit-visa" className={a}>
              Canada visit visa guide
            </Link>
            .
          </p>
        </Prose>
      </Section>

      {/* ===================== FAQ ===================== */}
      <Section tone="paper">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about the US visit visa?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
      </Section>

      {/* ===================== SOURCES ===================== */}
      <Section tone="alt" size="sm">
        <SectionHeading
          eyebrow="Read it at the source"
          title="Where does this information come from?"
          subtitle="If one of these has changed since we read it, follow it, not us."
        />
        <Prose>
          <ul>
            <li>
              US Embassy in Pakistan: <Out href={US_SRC.embassy}>visas</Out> and <Out href={US_SRC.embassyNiv}>nonimmigrant visas</Out>, read on {US_CHECKED}
            </li>
            <li>
              The official appointment service for Pakistan: <Out href={US_SRC.fees}>fees</Out>, <Out href={US_SRC.appointment}>appointments</Out> and{' '}
              <Out href={US_SRC.interview}>interview rules</Out>, read on {US_CHECKED}
            </li>
            <li>
              US State Department: <Out href={US_SRC.visitor}>visitor visas</Out> and <Out href={US_SRC.denials}>visa denials</Out> (archived copies of 11 July 2026),{' '}
              <Out href={US_SRC.waits}>wait times</Out> ({US_WAIT.date}) and <Out href={US_SRC.reciprocity}>Pakistan’s visa schedule</Out> ({US_WAIT.reciprocityDate})
            </li>
            <li>
              US State Department, refusal rates for B visas: <Out href={US_SRC.refusals2025}>fiscal year 2025</Out> and{' '}
              <Out href={US_SRC.refusals2024}>fiscal year 2024</Out>
            </li>
          </ul>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <ReviewedBy updated="December 2026" />
        </div>
      </Section>

      <CTASection
        title="Planning a visit to the USA?"
        subtitle="Tell us why you are going, who is paying and whether you have been refused before. We will tell you what your file needs."
        page={PAGE}
        service={SERVICE.VISIT_VISA}
        targetCountry="United States"
        waMessage="Hi, I’d like to ask about a USA visit visa."
      />
    </>
  );
}
