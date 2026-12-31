import type { Metadata } from 'next';
import Link from 'next/link';
import { CompareTable } from '@/components/CompareTable';
import { MidPagePrompt } from '@/components/MidPagePrompt';
import { NumberTable } from '@/components/NumberTable';
import { OnThisPage } from '@/components/OnThisPage';
import { Out, textLink as a } from '@/components/Out';
import { ReviewedBy } from '@/components/ReviewedBy';
import { WhatsAppCta } from '@/components/WhatsAppCta';
import { PageHero, Section, SectionHeading, Callout, FAQ, CTASection, Prose, ShortAnswer } from '@/components/ui';
import { SERVICE } from '@/lib/site';
import { US_FEE, US_REFUSED, US_SRC, US_WAIT, usd, usdInPkr } from '@/lib/us-visas';

/**
 * US visa refused under section 214(b), for people applying in Pakistan
 * (batch 57, 31 December 2026).
 *
 * Read that day: the Foreign Affairs Manual, which is the State Department's own
 * rulebook for visa officers (9 FAM 302.1-2 on 214(b), 9 FAM 403.10-3 with the fixed
 * wording of the 214(b) letter, 9 FAM 306.2-2 on reopening, 9 FAM 402.2-2 on visitors);
 * the appointment service for Pakistan (FAQs, step 2, step 3 and its 221(g) page, a
 * script-rendered site that answers scripts with 404); and the US Embassy in Pakistan's
 * visa pages. travel.state.gov shows a human check, so its visa denials page was read
 * from the Wayback Machine copy of 11 July 2026 and the refusal rates from copies of
 * 1 and 8 May 2026. Pakistan's rates come from lib/us-visas.ts; the neighbours' rates
 * below are from the same two PDFs.
 *
 * On slip colours: no page above gives a colour any meaning, so we say that and send
 * the reader to the section number. Do not add meanings from agents or forums.
 *
 * Ours: the "what can show it" column, the list to do on the day, and the advice to
 * wait when nothing has changed. /blog/us-visa-221g-islamabad keeps the 221(g) detail;
 * /usa/visit-visa-pakistan keeps the documents, the wait and the interview.
 * Re-check monthly with lib/us-visas.ts. Fiscal year 2026 rates are due in 2027.
 */
export const metadata: Metadata = {
  title: { absolute: '214(b) Visa Refusal: What It Means and How to Reapply' },
  description:
    'US visa refused under 214(b)? It is not permanent and has no appeal. What it means, when to apply again from Pakistan, the new $185 fee and 214(b) or 221(g).',
  alternates: { canonical: '/usa/214b-refusal' },
};

const PAGE = 'usa-214b';
const READ = '31 December 2026';
const FAM_214B = 'https://fam.state.gov/fam/09FAM/09FAM030201.html';
const FAM_LETTER = 'https://fam.state.gov/fam/09FAM/09FAM040310.html';
const FAM_REOPEN = 'https://fam.state.gov/fam/09FAM/09FAM030602.html';
const FAM_VISITOR = 'https://fam.state.gov/fam/09FAM/09FAM040202.html';
const UTD_FAQ = 'https://www.ustraveldocs.com/pk/en/general-information';
const UTD_221G = 'https://www.ustraveldocs.com/pk/en/221g';

/** B visa refusal rates by nationality, FY2025 and FY2024, same PDFs as US_REFUSED. */
const NEIGHBOURS: [string, string, string][] = [
  ['Bangladesh', '61.45%', '46.09%'],
  ['India', '22.04%', '16.32%'],
  ['Nepal', '69.47%', '49.47%'],
  ['Sri Lanka', '33.35%', '29.76%'],
];

const FEE = `${usd(US_FEE.visitor)}, ${usdInPkr(US_FEE.visitor)}`;
const WA = {
  service: SERVICE.VISIT_VISA,
  page: PAGE,
  targetCountry: 'United States',
  message: 'Hi, my US visa was refused under 214(b). Can you look at it and tell me what to do next?',
};

const FAQS = [
  {
    q: 'Is a 214b visa rejection permanent?',
    a: 'No. A 214(b) refusal covers that one application only. It is not a ban, and you may apply again. It is also not a finding that you lied, which is a different section and is permanent.',
  },
  {
    q: 'How many times can I apply after a 214(b) refusal?',
    a: 'The refusal letter sets no limit. But applying often does not help by itself. The appointment service for Pakistan says some people will not qualify until their personal, work and money situation changes considerably.',
  },
  {
    q: 'Do I get the US visa fee back after a refusal?',
    a: `No. The ${usd(US_FEE.visitor)} (${usdInPkr(US_FEE.visitor)}) pays for processing, so it is not returned after a refusal. You pay it again each time you apply.`,
  },
  {
    q: 'I have a government job in Pakistan. Why was I refused under 214(b)?',
    a: 'A job is one of the State Department’s examples of a strong tie, but it is not enough alone. The officer also looks at your travel plan, who is paying, your family and your home. Be ready to show approved leave and a clear reason for these dates.',
  },
  {
    q: 'Can a US student visa be refused under 214(b)?',
    a: 'Yes. It applies to student visas as well as visit visas. The officers’ manual gives an example: a student who cannot show enough money for the course is refused under 214(b).',
  },
  {
    q: 'Can my family in the United States get the decision changed?',
    a: 'No. The appointment service says only new, convincing evidence of strong ties can change a 214(b) result, and it must come from you. Visa records are confidential too, with few exceptions.',
  },
  {
    q: 'Must I mention a 214(b) refusal on my next DS-160?',
    a: 'Yes, wherever the form asks about past refusals. When you sign the DS-160 you certify that every answer is true. A false statement can make you ineligible for a US visa, which is much worse than a 214(b) refusal.',
  },
  {
    q: 'US visa reject ho jaye to dobara kab apply kar sakte hain?',
    a: `214(b) refusal ke baad koi waiting time muqarrar nahi, aap jab chahein dobara apply kar sakte hain. Naya DS-160 form, nayi fee ${usd(US_FEE.visitor)} (taqreeban ${usdInPkr(US_FEE.visitor).replace('about ', '')}) aur naya interview zaroori hain. Pehle dekhein ke aap ke halaat mein kya badla hai.`,
  },
];

export default function Us214bRefusalPage() {
  return (
    <>
      <PageHero
        eyebrow="Refused · US visa"
        title={
          <>
            US visa refused under 214(b): <span className="text-gold-300">what it means and when to apply again</span>
          </>
        }
        subtitle={`From the State Department’s rulebook for visa officers and the official appointment service for Pakistan, read on ${READ}.`}
      >
        <Link href="/book-consultation" className="btn btn-gold">
          Have your refusal read, free <span aria-hidden="true">→</span>
        </Link>
        <WhatsAppCta variant="ghost" intent={WA}>
          Send your refusal letter
        </WhatsAppCta>
      </PageHero>
      <ShortAnswer question="What does a 214(b) US visa refusal mean?">
        A 214(b) refusal means the US officer was not satisfied that you qualify for a temporary visa, usually because your ties to Pakistan looked too weak. There is no
        appeal, but it is not permanent. You can apply again at any time with a new DS-160 form, a new {usd(US_FEE.visitor)} fee ({usdInPkr(US_FEE.visitor)}) and a new interview.
      </ShortAnswer>
      <OnThisPage path="/usa/214b-refusal" />

      <Section tone="paper">
        <SectionHeading eyebrow="Meaning" title="Why was my US visa refused under section 214(b)?" />
        <Prose>
          <p>
            A 214(b) refusal in Islamabad or Karachi means you did not show the US officer that you qualify for the temporary visa you asked for. The law starts by
            assuming that you want to stay for good, and you must show that you do not. The <Out href={US_SRC.denials}>State Department</Out> gives two reasons:
          </p>
          <ul>
            <li>you did not show that you meet the rules for that kind of visa; or</li>
            <li>you did not show strong ties at home that will bring you back when the visit ends.</li>
          </ul>
          <p>
            The <Out href={FAM_214B}>officers’ manual</Out> says 214(b) is the usual ground for refusing a temporary visa, and the second reason is the most common one. It
            covers visit visas (B1/B2) and student visas, but never immigrant visas.
          </p>
          <p>
            It is <strong>not</strong> a ban, and it is not a finding that you lied. The manual’s <Out href={FAM_LETTER}>chapter on refusals</Out> says that being young or single
            is not a ground for refusal. The decision must rest on your own situation.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Appeal or apply again" title="Can you appeal a 214(b) refusal, and when can you apply again?" />
        <Prose>
          <p>
            No, you cannot appeal a 214(b) refusal in Pakistan, but you may apply for a US visa again at any time. That is in the{' '}
            <Out href={FAM_LETTER}>fixed wording of the refusal letter</Out>, and it sets no waiting period. To apply again you need:
          </p>
          <ol>
            <li>a new DS-160 form, with a new photo;</li>
            <li>a new fee of {FEE}, because the first one is not returned;</li>
            <li>a new appointment and a new interview.</li>
          </ol>
          <p>
            You cannot send more papers to the old case. The State Department says the consular section can do nothing more once it is closed. The{' '}
            <Out href={FAM_REOPEN}>manual</Out> lets officers reopen a 214(b) refusal only in unusual cases, such as a clear mistake.
          </p>
          <p>
            In practice the queue sets your date. In the last State Department table we could read, in a copy of {US_WAIT.date}, the next visitor interview in Islamabad was
            about {US_WAIT.islamabadNext} away. See{' '}
            <Link href="/usa/visit-visa-pakistan#how-long-is-the-wait-for-a-us-visit-visa-in-pakistan" className={a}>
              the wait in Pakistan
            </Link>
            .
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading
          eyebrow="What must change"
          title="How do you overcome a 214(b) visa rejection?"
          subtitle="You overcome a 214(b) rejection in a new application. Show the US officer a real change in your life in Pakistan, or true facts the last officer did not hear."
        />
        <CompareTable
          caption="What a US officer must be satisfied of for a visit visa, and what helps to show it"
          columns={['The officer must believe', 'What can show it', 'What does not settle it']}
          rows={[
            {
              label: 'You have a home in Pakistan and will return to it',
              cells: ['Your job, business, studies, home and close family', 'Offering to leave a husband, wife or child behind. The manual says so directly'],
            },
            {
              label: 'The visit is short and has an end',
              cells: ['A specific, realistic plan for the whole stay, and leave from work that matches it', 'No dates, or a stay that does not fit the reason for going'],
            },
            {
              label: 'You will do only what a visitor may do',
              cells: ['A clear purpose: family, tourism, treatment or meetings', 'Plans that look like work or full-time study'],
            },
            {
              label: 'The trip is paid for',
              cells: ['Your income, or proof that the person paying can afford it', 'An invitation letter. The State Department says it is not a factor in the decision'],
            },
          ]}
        />
        <Prose>
          <p>
            The first column follows the <Out href={FAM_VISITOR}>officers’ manual</Out> on visitors. The examples are our own guide, except where we name a source.
          </p>
          <p>
            Before you apply again, the <Out href={UTD_FAQ}>appointment service</Out> suggests asking yourself three questions. Did I explain my situation accurately? Did
            the officer miss something? What new proof can I bring?
          </p>
          <p>
            <strong>On the day of the refusal,</strong> write down every question and what you answered. Then compare it with your DS-160. If the two do not match, that is
            the first thing to put right.
          </p>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <Callout title="If nothing has changed, wait">
            <p>
              A second application with the same facts is likely to buy the same answer for another {usd(US_FEE.visitor)}. Never invent a job, a trip or a bank balance to
              look different. A false statement is a separate refusal, and that one is permanent.
            </p>
          </Callout>
        </div>
      </Section>

      <MidPagePrompt kind="refusal" />

      <Section tone="alt">
        <SectionHeading
          eyebrow="Two kinds of refusal"
          title="What is the difference between a 214(b) and a 221(g) refusal?"
          subtitle="A 214(b) refusal closes your US visa application. A 221(g) refusal means the officer still needs a document or more checks, and you have one year to send missing papers."
        />
        <CompareTable
          caption="A 214(b) and a 221(g) US visa refusal compared"
          columns={['Question', '214(b)', '221(g)']}
          rows={[
            { label: 'What does it say?', cells: ['You did not show that you qualify', 'A paper is missing, or the case needs more checks'] },
            { label: 'Can this application still be approved?', cells: ['No, except in unusual cases', 'Yes'] },
            { label: 'What do you do?', cells: [`Apply again: new form, new ${usd(US_FEE.visitor)} fee, new interview`, 'Send only what the letter asks for, or wait'] },
            { label: 'Time limit', cells: ['None', 'One year to send missing papers. After that, a new application and fee'] },
            { label: 'Is it a refusal on your record?', cells: ['Yes', 'Yes. The letter must say that it counts as a denial of a visa'] },
          ]}
        />
        <Prose>
          <p>
            Holding a 221(g) letter? Our article on the{' '}
            <Link href="/blog/us-visa-221g-islamabad" className={a}>
              221(g) slip in Islamabad
            </Link>{' '}
            explains the checks and the status page.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading
          eyebrow="The paper you were given"
          title="What does a yellow or white US visa refusal paper mean?"
          subtitle="The colour of a US visa refusal letter in Pakistan has no official meaning that we could find. Read the section number printed on it instead."
        />
        <CompareTable
          caption="What the section number on a US visa refusal letter means"
          columns={['Printed on the paper', 'What it means', 'What you can do']}
          rows={[
            { label: 'Section 214(b)', cells: ['You did not show that you qualify, or that you will return', 'Apply again when something has changed'] },
            {
              label: 'Section 221(g), with a list',
              cells: ['Documents are missing', <>Send them the way the letter says. The appointment service sends you to its <Out key="g" href={UTD_221G}>document offices</Out></>],
            },
            { label: 'Section 221(g), administrative processing', cells: ['The officer is waiting for more checks', 'Wait. The embassy contacts you when they end'] },
            {
              label: 'Section 212(a)(6)(C)(i)',
              cells: ['The officer decided that you gave false information. It is permanent', 'Get legal advice, and ask the officer whether you can apply for a waiver'],
            },
          ]}
        />
        <Prose>
          <p>
            On {READ} we read the US Embassy in Pakistan’s visa pages, the appointment service’s pages and the officers’ rules on refusal letters. None of them mentions
            a yellow, white or other coloured paper, so do not trust a colour chart from a forum.
          </p>
          <p>
            Officers must give a <Out href={FAM_LETTER}>written refusal</Out> for every temporary visa they refuse. Keep yours, because it names the section.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading
          eyebrow="Official results"
          title="What is the B1/B2 visa refusal rate for Pakistan?"
          subtitle={`The United States refused ${US_REFUSED.pakistan2025}% of Pakistani B1/B2 visa applicants in fiscal year 2025, up from ${US_REFUSED.pakistan2024}% in 2024.`}
        />
        <NumberTable
          caption="US B visa refusal rate by nationality, State Department figures"
          columns={['Nationality', '2025 refused', '2024 refused']}
          rows={[
            {
              label: 'Pakistan',
              cells: [<strong key="p" className="text-ink-900">{US_REFUSED.pakistan2025}%</strong>, `${US_REFUSED.pakistan2024}%`],
            },
            ...NEIGHBOURS.map(([label, y25, y24]) => ({ label, cells: [y25, y24] })),
          ]}
        />
        <Prose>
          <p>
            These are the State Department’s adjusted rates for <Out href={US_SRC.refusals2025}>2025</Out> and <Out href={US_SRC.refusals2024}>2024</Out>. The 2025 year ran
            from October 2024 to September 2025. We found no 2026 figure yet.
          </p>
          <p>They cover refusals for every reason, not only 214(b). They describe past applicants, not your own chances.</p>
          <p>
            For other countries, see the{' '}
            <Link href="/visit-visa-ratio-pakistan" className={a}>
              visit visa ratio for Pakistan
            </Link>
            .
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Our part" title="How do we help after a 214(b) refusal?" subtitle="You can apply again without us. All the forms are on the official websites." />
        <Prose>
          <ul>
            <li>We read your refusal, your old DS-160 and what you remember of the interview, and tell you what looks weak.</li>
            <li>If nothing has changed since then, we say so before you pay another fee.</li>
            <li>We check that the new form, your papers and your answers tell the same true story.</li>
            <li>The officer decides. Nobody can promise you a visa.</li>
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
            , or start by phone. The documents, the price and the interview are in our{' '}
            <Link href="/usa/visit-visa-pakistan" className={a}>
              USA visit visa guide
            </Link>
            .
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about a US visa refusal?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
      </Section>

      <Section tone="paper" size="sm">
        <SectionHeading eyebrow="Read it at the source" title="Where does this information come from?" subtitle={`We read these on ${READ}. If one has changed, follow it, not us.`} />
        <Prose>
          <ul>
            <li>
              State Department, Foreign Affairs Manual: <Out href={FAM_214B}>section 214(b)</Out>, <Out href={FAM_LETTER}>refusal letters</Out>,{' '}
              <Out href={FAM_REOPEN}>reopening a refusal</Out> and <Out href={FAM_VISITOR}>visitor visas</Out>
            </li>
            <li>
              State Department: <Out href={US_SRC.denials}>visa denials</Out>. The live page shows a human check, so we read an Internet Archive copy of 11 July 2026
            </li>
            <li>
              State Department, B visa refusal rates: <Out href={US_SRC.refusals2025}>fiscal year 2025</Out> and <Out href={US_SRC.refusals2024}>fiscal year 2024</Out>, from
              archive copies of May 2026
            </li>
            <li>
              The appointment service for Pakistan: <Out href={UTD_FAQ}>questions and answers</Out>, <Out href={US_SRC.fees}>fees</Out> and{' '}
              <Out href={UTD_221G}>221(g)</Out>
            </li>
            <li>
              US Embassy in Pakistan: <Out href={US_SRC.embassy}>visas</Out> and <Out href={US_SRC.embassyNiv}>nonimmigrant visas</Out>
            </li>
          </ul>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <ReviewedBy updated={READ} />
        </div>
      </Section>

      <CTASection
        title="Refused a US visa under 214(b)?"
        subtitle="Send us the letter and tell us what the officer asked. We will tell you what looks weak and whether it is time to apply again."
        page={PAGE}
        service={SERVICE.VISIT_VISA}
        targetCountry="United States"
        waMessage={WA.message}
      />
    </>
  );
}
