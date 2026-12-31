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
import { Out } from '@/components/Out';
import { ReviewedBy } from '@/components/ReviewedBy';
import { FEE, FEES_CHECKED, TIME, cad } from '@/lib/official-fees';
import { SERVICE } from '@/lib/site';

/**
 * Extending a study permit.
 *
 * The one thing this page has to land: a study permit is a deadline, not a
 * document. Almost every serious problem in this area comes from applying late
 * — or not at all — and everything else on the page is downstream of that.
 *
 * Since 16 December 2026 (batch 38, decision D3) it prints IRCC's dated time and
 * fees, from lib/official-fees.ts. Source: IRCC's extend-study-permit pages (main
 * page dated 2026-09-17 with the 1 December 2026 restoration fee; the three
 * sub-pages dated 2024-08-09) and guide 5552, all read on 16 December 2026. Re-check monthly.
 *
 * The time: IRCC's page and its processing times tool ("Study permit extension in Canada",
 * "If you apply today") both show 6 weeks, from flpt-by-week-en.json, key current-flpt/SP-EXT,
 * updated 12 December 2026 and re-read 1 January 2027. It is a forward estimate. The 54 days
 * under study_extension in data-ptime-non-country-en.json is an older field that neither
 * page shows any more: do not use it.
 */
export const metadata: Metadata = {
  title: 'Study Permit Extension Canada: Time, Fee, Steps',
  description:
    'Study permit extension in Canada: IRCC’s current processing time, the C$150 fee, when to apply, documents, maintained status and restoration if it expired.',
  alternates: { canonical: '/study-in-canada/study-permit-extension' },
};

const PAGE = 'study-permit-extension';
const GUIDE_5552 =
  'https://www.canada.ca/en/immigration-refugees-citizenship/services/application/application-forms-guides/guide-5552-applying-change-conditions-extend-your-stay-canada-student.html';
const IRCC_EXTEND = 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/extend-study-permit';

const WHEN_TO_EXTEND = [
  {
    icon: 'doc' as const,
    kicker: 'Programme runs longer',
    title: 'Your studies outlast the permit',
    body: 'A study permit is issued with an expiry date, not for “the length of your degree”. If your programme, a failed course, a co-op term or a thesis extension pushes you past that date, you need a new permit.',
  },
  {
    icon: 'building' as const,
    kicker: 'Change of institution',
    title: 'You are moving school or level',
    body: 'Moving to a different designated learning institution, or from one level of study to another, generally means applying for a new study permit — and current IRCC guidance expects that application to be approved before you begin at the new school. It is not something the permit you already hold simply absorbs. Confirm the current rule and the exceptions on IRCC’s change-schools page before you commit to a transfer.',
  },
  {
    icon: 'refresh' as const,
    kicker: 'Change of conditions',
    title: 'The conditions on your permit no longer fit',
    body: 'Conditions printed on the permit — the institution named, or restrictions on where and whether you may study — bind you. Changing what you actually do without changing the permit is a compliance problem.',
  },
  {
    icon: 'plane' as const,
    kicker: 'Onward plans',
    title: 'Your studies are ending and nothing is lined up',
    body: 'Graduating does not extend anything — a study permit becomes invalid 90 days after you complete your studies, or on its printed expiry date if that comes first. Staying on means holding some other status. That is usually a work permit or visitor status rather than an extension, which is why this is a planning conversation to have before the permit runs down, not after.',
  },
];

const STEPS = [
  {
    title: 'Work out when your permit actually ends',
    body: 'Start with the expiry date printed on the permit itself — not on your visa, not on your letter of acceptance. Then check it against your programme end date, because a study permit can stop being valid a set period after you complete your studies even if the printed date is later. The earlier of the two is the date that governs you.',
  },
  {
    title: 'Confirm you still meet the requirements',
    body: 'You must still be enrolled at a designated learning institution, still actively pursuing your studies, and still able to support yourself. An extension is not a formality — it is a fresh assessment.',
  },
  {
    title: 'Gather the enrolment and funds evidence',
    body: 'A current letter of enrolment or acceptance for the continuing programme, evidence of how the remaining period is funded, and identity documents valid for the period you are asking for.',
  },
  {
    title: 'Apply from inside Canada, before expiry',
    body: 'Extensions are filed online through IRCC. The single most important thing about the application is that it is received before your current permit expires.',
  },
  {
    title: 'Keep studying under maintained status',
    body: 'If your application was received in time and you stay in Canada, you may continue on the terms of the expired permit until a decision is made. That protection is conditional — see below.',
  },
  {
    title: 'Act on the decision',
    body: 'If approved, check the new permit line by line for the institution named, the expiry date, and any conditions on working. If refused, your status ends and the clock starts running immediately.',
  },
];

const FAQS = [
  {
    q: 'How early should I apply to extend?',
    a: 'IRCC says at least 30 days before your permit expires. Earlier is safer, so that a missing document, a slow enrolment letter or a payment problem does not push you past the date. Maintained status depends on IRCC receiving the application while your permit is still valid.',
  },
  {
    q: 'What exactly is maintained status?',
    a: 'If you applied to extend before your permit expired and you remain in Canada, you may generally continue under the conditions of your expired permit while the application is pending. It is a continuation of what you already had — not an upgrade. It does not let you start studying at an institution the old permit did not authorise, and it does not give you conditions you did not previously hold.',
  },
  {
    q: 'Can I travel while my extension is pending?',
    a: 'This is where students most often get caught. Maintained status depends on remaining in Canada. If you leave, you may well be able to re-enter — assuming your travel document or visa is valid — but the protection that let you keep studying does not come back with you. The usual outcome is that you are in Canada lawfully and cannot resume studying until a decision is made. Do not treat a pending extension as travel insurance. Take advice before booking.',
  },
  {
    q: 'My permit expired before I applied. What now?',
    a: 'You are out of status, and you should get advice the same week rather than the same month. Section 182 of the Immigration and Refugee Protection Regulations provides for restoration, but you must apply within 90 days after losing status. An officer must restore status if, after examining your application, you meet the initial requirements for your stay, have not breached other conditions and are not subject to a declaration under section 22.1 of the Act. A student who is not complying with the conditions in section 220.1(1) cannot be restored. Nobody can promise it will succeed.',
  },
  {
    q: 'Can I keep studying or working while out of status?',
    a: 'No. Once status is lost, the authorisation to study and any work authorisation attached to it end with it. Continuing to study or work after that point is a further breach, and it makes the restoration application materially harder. Stop, then get advice.',
  },
  {
    q: 'Does an extension application affect my post-graduation work permit?',
    a: 'It can. Eligibility for a post-graduation work permit depends heavily on holding valid status at the right moments and on studying at an eligible institution under a valid permit throughout. A gap in status during your studies is one of the things that most reliably causes problems later, long after the gap itself is closed.',
  },
  {
    q: 'How long does a study permit extension take?',
    a: 'IRCC’s estimate was 6 weeks for someone who applies now, updated 12 December 2026. IRCC updates the figure every week and it is not a promise, so look again before you plan anything. If you applied before your permit expired and stay in Canada, you can keep studying under the same conditions while you wait.',
  },
  {
    q: 'How much does it cost to extend a study permit?',
    a: 'C$150 for each person, on IRCC’s page on 16 December 2026. If your permit has already expired, restoring your status and getting a new permit costs C$400.50 together.',
  },
  {
    q: 'Do I need a new attestation letter to extend?',
    a: 'If you are changing school or level of study, yes, unless you meet one of IRCC’s exceptions. That has been the rule since 22 January 2025. If you are staying at the same school and level, IRCC asks for your school’s letter of enrolment instead.',
  },
  {
    q: 'Can you guarantee my extension will be approved?',
    a: 'No. An extension is a fresh decision by an officer, assessed against the same requirements as the original permit. We can tell you honestly whether your file is in reasonable shape and what is likely to be questioned. We publish a no-guarantee policy for precisely this reason.',
  },
];

export default function StudyPermitExtensionPage() {
  return (
    <>
      <PageHero
        eyebrow="Canada · Study permit extension"
        title={
          <>
            Extending a study permit: your permit has an expiry date.{' '}
            <span className="text-gold-300">Everything depends on it</span>
          </>
        }
        subtitle={
          <>
            Applying in time keeps your options open. Applying late closes most of them. This page
            explains the sequence, what maintained status actually protects, and what happens if a
            permit expires first — not whether any particular application will be approved.
          </>
        }
      >
        <Link href="/book-consultation" className="btn btn-gold">
          Talk to a lawyer — free
          <span aria-hidden="true">→</span>
        </Link>
      </PageHero>
      <ShortAnswer question="How do I extend my study permit in Canada?">
        Apply online to IRCC from inside Canada at least 30 days before your permit expires. The fee is
        C$150, and IRCC’s estimate was 6 weeks on 12 December 2026. If you apply in time and stay
        in Canada, you can keep studying under the same conditions until IRCC decides.
      </ShortAnswer>
      <OnThisPage path="/study-in-canada/study-permit-extension" />

      {/* ===================== TIME AND FEE ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Time and cost"
          title="How long does a study permit extension take, and what does it cost?"
          subtitle={`From IRCC’s own page, read on ${FEES_CHECKED}.`}
        />
        <CompareTable
          caption="IRCC’s processing time, fees and deadlines for extending a study permit"
          columns={['What you want to know', 'IRCC’s answer']}
          rows={[
            { label: 'Processing time', cells: [<span key="t"><strong className="text-ink-900">{TIME.studyExtension}</strong> if you apply now, updated 12 December 2026</span>] },
            { label: 'Extension fee', cells: [<strong key="f" className="text-ink-900">{cad(FEE.studyPermit)}</strong>] },
            { label: 'When to apply', cells: ['At least 30 days before the permit expires'] },
            { label: 'If the permit has already expired', cells: [`C$${FEE.restoreStudent.toFixed(2)}, which restores your status and pays for a new permit`] },
            { label: 'Changing to a new college or university', cells: ['IRCC aims for 60 days if you say so in the form'] },
          ]}
        />
        <Prose>
          <p>
            IRCC updates the time every week, so look at <Out href={`${IRCC_EXTEND}.html`}>its page</Out> again on the day you apply.
            Check your passport first: a permit cannot be extended past the date your passport expires.
          </p>
        </Prose>
      </Section>

      {/* ===================== WHY IT MATTERS ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="The point of the page"
          title="A study permit is a deadline, not a document"
        />
        <Prose>
          <p>
            A study permit authorises you to study in Canada until a stated point, under stated
            conditions. It does not stretch to fit your programme, it does not renew because you are
            still enrolled, and it does not pause because your university is slow with a letter. When
            that point passes without a decision or a valid application behind it, your legal status in
            Canada ends. And the point is not always the date printed on the permit — completing your
            studies can bring it forward.
          </p>
          <p>
            That matters more than students usually expect, because status is cumulative. A gap now is
            not a self-contained problem that closes when you get a new permit. It sits in your
            immigration history and resurfaces later — in a work permit application, in a permanent
            residence application, at a port of entry, sometimes years afterwards.
          </p>
          <p>
            Letting status lapse is one of the most damaging things an international student can do to
            their own file, and it is almost always avoidable. It is nearly always the result of
            leaving the extension too late rather than of any hard eligibility problem.
          </p>
        </Prose>
      </Section>

      {/* ===================== WHEN TO EXTEND ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Four situations"
          title="When do you need to extend a study permit?"
          id="four-situations-that-require-action"
          subtitle="Some of these are obvious. The ones that catch people are the changes that feel administrative rather than immigration-related."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHEN_TO_EXTEND.map((w) => (
            <FeatureCard key={w.title} icon={<Icon name={w.icon} />} kicker={w.kicker} title={w.title}>
              {w.body}
            </FeatureCard>
          ))}
        </div>

        <div className="mt-10">
          <Callout title="Two documents, and a date that can arrive early">
            <p>
              The document in your passport that let you travel to Canada and the study permit that
              authorises you to study here are two different things with two different dates. Students
              regularly plan around the visa. The permit is the one that governs your right to study.
            </p>
            <p>
              There is a second trap underneath that. A study permit does not always run to its printed
              date: under section 222 of the Regulations it becomes invalid 90 days after you complete
              your studies, whichever comes first — and completion can be triggered by something as
              ordinary as your school issuing final results.
            </p>
            <p>
              It also becomes invalid on the day you
              are no longer enrolled at the school named in the permit, other than by completing your
              studies. Students who finish early are the ones this catches. Check the current rule on{' '}
              <a
                href="https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/extend-study-permit.html"
                className="font-semibold text-accent-500 link-underline"
                rel="noopener noreferrer"
                target="_blank"
              >
                IRCC’s study permit extension page
              </a>{' '}
              rather than assuming the printed date is yours to use.
            </p>
          </Callout>
        </div>
      </Section>

      {/* ===================== THE SEQUENCE ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="The sequence"
          title="How do you extend a study permit?"
          id="how-an-extension-runs-in-order"
          subtitle="Step four is the one everything else depends on. Steps one to three exist to make sure step four happens on time."
        />
        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className="card flex flex-col p-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-500 font-serif text-lg font-medium text-ink-950">
                {i + 1}
              </span>
              <h3 className="mt-5 font-serif text-xl text-ink-900">{s.title}</h3>
              <p className="mt-2 flex-1 text-ink-600 text-pretty">{s.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* ===================== DOCUMENTS ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="Document checklist"
          title="What documents do you need to extend a study permit?"
          subtitle="IRCC builds a checklist from your answers online. These are the papers to have ready."
        />
        <CompareTable
          caption="Documents to prepare for a study permit extension"
          columns={['Document', 'What to check']}
          rows={[
            { label: 'Letter from your school', cells: ['A letter of enrolment if you are staying, or a letter of acceptance from a new school. The school must confirm it to IRCC'] },
            { label: 'Attestation letter (PAL or TAL)', cells: ['Needed if you change school or level of study, unless an exception applies'] },
            { label: 'Passport', cells: ['Copies of the main page and of your last Canadian entry stamp. It must be valid for longer than the permit you want'] },
            { label: 'Transcripts', cells: ['Proof of how your studies are going, from your last periods of study'] },
            { label: 'Proof of funds', cells: ['Enough for tuition, living costs and travel, without counting on work in Canada'] },
            { label: 'Quebec acceptance certificate (CAQ)', cells: ['If you study in Quebec. Some people do not need one'] },
          ]}
        />
        <Prose>
          <p>
            If your school does not confirm the letter by IRCC’s deadline, IRCC returns the application and the fee.
            Ask the school to watch for the request. IRCC’s{' '}
            <Out href={`${IRCC_EXTEND}/how-to-apply.html`}>how-to-apply page</Out> and{' '}
            <Out href={GUIDE_5552}>guide 5552</Out> have the rest, and our guide to the{' '}
            <Link href="/study-in-canada/provincial-attestation-letter" className="font-semibold text-accent-500 link-underline">
              attestation letter
            </Link>{' '}
            lists the exceptions.
          </p>
        </Prose>
      </Section>

      {/* ===================== MAINTAINED STATUS ===================== */}
      <Section tone="alt">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="While a decision is pending"
              title="What is maintained status?"
              id="what-maintained-status-is"
            />
            <Prose>
              <p>
                If IRCC receives your extension application before your current permit expires, and you
                remain in Canada, you may generally continue under the conditions of that expiring
                permit until a decision is made. This is usually called maintained status; older
                material calls it implied status.
              </p>
              <p>
                It is a continuation, not a new authorisation. It carries forward the conditions you
                already held — the institution named on the old permit, and any work authorisation that
                came with it — and nothing more. If you are asking IRCC for something different from
                what you had, maintained status does not give it to you early.
              </p>
              <p>
                The conditions attached to this protection have been adjusted by IRCC more than once.
                Check the current position on the IRCC page before relying on it, rather than on what a
                classmate did two intakes ago.
              </p>
            </Prose>
          </div>

          <div>
            <SectionHeading eyebrow="Its limits" title="What does maintained status not do?" id="what-it-does-not-do" />
            <ul className="mt-6 space-y-4">
              {[
                ['It does not survive a late application', 'The protection exists only if the application was received while the permit was still valid. A day late is not a technicality — it is the difference between having status and not having it.'],
                ['It does not survive leaving Canada', 'It depends on your physical presence in Canada. Departing generally ends it, and re-entry is a fresh examination.'],
                ['It does not expand your conditions', 'You cannot begin studying somewhere the old permit did not authorise, or start working on rights the old permit did not carry.'],
                ['It does not survive a refusal', 'If the extension is refused, the protection ends with the decision. There is no cushion afterwards.'],
                ['It is not a document', 'There is no card or letter proving it. Employers, institutions and border officers will ask for evidence — keep the application submission confirmation.'],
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
        </div>
      </Section>

      {/* ===================== RESTORATION ===================== */}
      <Section tone="paper">
        <SectionHeading
          eyebrow="Restoration, not a safety net"
          title="Can you restore your status after your permit expires?"
          id="restoration-and-why-it-is-not-a-safety-net"
        />
        <Prose>
          <p>
            If your permit expired and no valid application was in place, you are out of status. The
            Immigration and Refugee Protection Regulations provide a route back: an application to
            restore temporary resident status. It exists, it is real, and it should not be thought of as
            a fallback plan.
          </p>
          <p>
            Three features of restoration matter. It is <strong>time-limited</strong> — you must apply
            within 90 days after losing status, and once that window closes the route closes with it.
            It is <strong>conditional</strong> — you must still meet the requirements of the stay you
            are asking to have restored, you must not have breached other conditions imposed on you,
            and you must not be subject to a declaration under section 22.1 of the Act.
          </p>
          <p>
            And it is{' '}
            <strong>examined</strong> — an officer must restore status only if, after looking at your
            application, those conditions are met. A student who is not complying with the conditions
            in section 220.1(1) cannot be restored. A complete, timely restoration application is not
            the same thing as a restored status.
          </p>
          <p>
            While you are out of status you have no authorisation to study and no authorisation to work.
            Continuing to do either is a further breach, and it is one of the more common reasons a
            restoration application fails. If you have already lost status, stop studying and stop
            working first, then get advice — in that order, and quickly, because the window is short.
          </p>
          <CompareTable
            caption="Your status, and whether you can study and work, at each point of an extension, inside and outside the 90-day restoration window"
            columns={['Your situation', 'Your status', 'Studying and working']}
            rows={[
              {
                label: 'Applied before the permit expired, still in Canada',
                cells: ['Maintained status', 'Generally allowed on the old permit’s conditions until a decision'],
              },
              {
                label: 'Applied in time, then left Canada',
                cells: ['Maintained status generally ends', 'Studying usually cannot resume until a decision, even after re-entry'],
              },
              {
                label: 'Extension refused',
                cells: ['Status ends with the decision', 'No longer authorised'],
              },
              {
                label: 'Permit expired with nothing filed, within 90 days',
                cells: ['Out of status; you can apply for restoration', 'Not authorised: stop both, then get advice'],
              },
              {
                label: 'Permit expired with nothing filed, more than 90 days ago',
                cells: ['Out of status; the restoration route has closed', 'Not authorised'],
              },
            ]}
          />
          <p>
            The 90-day window was read at the source on 8 November 2026. The current fee and process are
            published by IRCC, and the rule itself is in{' '}
            <a
              href="https://laws-lois.justice.gc.ca/eng/regulations/SOR-2002-227/section-182.html"
              className="font-semibold text-accent-500 link-underline"
              rel="noopener noreferrer"
              target="_blank"
            >
              section 182 of the Regulations
            </a>
            . Read them at source on the day you need them.
          </p>
        </Prose>
      </Section>

      {/* ===================== WHAT GOES WRONG ===================== */}
      <Section tone="alt">
        <SectionHeading
          eyebrow="What commonly goes wrong"
          title="Where extensions go wrong"
        />
        <Prose>
          <p>
            <strong>Waiting for the university letter.</strong> Students delay applying because a
            department has not issued the enrolment confirmation. The permit expires while they wait.
            Chase the letter and file on time; a follow-up document is a smaller problem than a lapse.
          </p>
          <p>
            <strong>Reading the visa date instead of the permit date.</strong> Two documents, two dates.
            This mistake is common and entirely preventable.
          </p>
          <p>
            <strong>Assuming the printed expiry date is yours to use.</strong> Finishing your programme
            early can end the permit before the date on its face. Students who accelerate, transfer
            credits or complete over a summer term are the ones who lose status while still holding a
            permit that looks valid.
          </p>
          <p>
            <strong>Travelling while the extension is pending.</strong> A trip home over a break,
            booked before the application was filed, ends the protection that was doing the work.
          </p>
          <p>
            <strong>Changing institution quietly.</strong> A study permit becomes invalid on the day you
            are no longer enrolled at the school named in it, other than by completing your studies,
            so moving school is not a paperwork matter — and it surfaces later, at exactly the wrong
            moment. The requirements here have been
            tightened, and there are exceptions; read{' '}
            <a
              href="https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/change-schools.html"
              className="font-semibold text-accent-500 link-underline"
              rel="noopener noreferrer"
              target="_blank"
            >
              IRCC on changing your school or programme
            </a>{' '}
            before you accept an offer elsewhere, and check whether a{' '}
            <Link href="/study-in-canada/provincial-attestation-letter" className="font-semibold text-accent-500 link-underline">
              provincial attestation letter
            </Link>{' '}
            is required for the new application.
          </p>
          <p>
            <strong>Assuming a gap can be papered over.</strong> Restoration, where it succeeds, restores
            status. It does not erase the fact that status was lost. Later applications ask about it,
            and answering inaccurately turns a compliance problem into a misrepresentation problem —
            which is a far heavier consequence. See{' '}
            <Link href="/refusals/misrepresentation" className="font-semibold text-accent-500 link-underline">
              what misrepresentation means
            </Link>
            .
          </p>
        </Prose>
      </Section>

      {/* ===================== WHO IT DOES NOT SUIT ===================== */}
      <Section tone="paper">
        <SectionHeading eyebrow="Being honest about fit" title="When an extension is the wrong request" />
        <div className="mt-8">
          <Callout title="An extension will not fix a study plan that has stopped being one">
            <p>
              An extension asks an officer to accept that you are still a genuine student, actively
              pursuing studies, funded for the period ahead. If you have stopped attending, if you have
              been withdrawn, or if you are enrolled mainly to hold status while you work, an extension
              is not the right application — and filing it anyway invites a refusal that then sits on
              your record.
            </p>
            <p>
              It also does not suit students who have finished their programme and simply want to stay
              longer. Once studies are complete, the honest questions are about a{' '}
              <Link href="/work-permits/post-graduation" className="font-semibold text-accent-500 link-underline">
                post-graduation work permit
              </Link>{' '}
              or another route entirely, not about extending a permit whose purpose has ended. And if
              you have already been refused, extending is not the remedy —{' '}
              <Link href="/study-in-canada/refusals" className="font-semibold text-accent-500 link-underline">
                study permit refusals
              </Link>{' '}
              is the more useful starting point.
            </p>
            <p>
              We would rather tell you at the first consultation that the application you are asking for
              is the wrong one than take a fee for it. That is also why we publish a{' '}
              <Link href="/no-guarantee-policy" className="font-semibold text-accent-500 link-underline">
                no-guarantee policy
              </Link>
              .
            </p>
          </Callout>
        </div>
      </Section>

      {/* ===================== SOURCES ===================== */}
      <Section tone="alt">
        <SectionHeading eyebrow="Where the current details live" title="Where does IRCC publish the current rules?" id="fees-timelines-and-requirements" />
        <Prose>
          <p>
            Fees, processing times and the rules on maintained status all change. The figures on this page were
            read on {FEES_CHECKED}. If IRCC’s page says something different today, follow IRCC.
          </p>
          <p>
            IRCC publishes the current requirements for extending a study permit on{' '}
            <a
              href="https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/extend-study-permit.html"
              className="font-semibold text-accent-500 link-underline"
              rel="noopener noreferrer"
              target="_blank"
            >
              canada.ca
            </a>
            , and the underlying rules sit in the{' '}
            <a
              href="https://laws-lois.justice.gc.ca/eng/regulations/SOR-2002-227/"
              className="font-semibold text-accent-500 link-underline"
              rel="noopener noreferrer"
              target="_blank"
            >
              Immigration and Refugee Protection Regulations
            </a>
            . Your institution’s international student office is also a legitimate first stop and costs
            you nothing.
          </p>
          <p>
            Related pages:{' '}
            <Link href="/study-in-canada/study-permit" className="font-semibold text-accent-500 link-underline">
              the study permit itself
            </Link>
            ,{' '}
            <Link href="/study-in-canada/working-while-studying" className="font-semibold text-accent-500 link-underline">
              working while studying
            </Link>
            , and{' '}
            <Link href="/study-in-canada/study-to-permanent-residence" className="font-semibold text-accent-500 link-underline">
              from studying to permanent residence
            </Link>
            .
          </p>
        </Prose>
      </Section>

      {/* ===================== FAQ ===================== */}
      <Section tone="paper">
        <SectionHeading eyebrow="Straight answers" title="Questions students ask about extending a permit" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
        <div className="mx-auto mt-10 max-w-3xl">
          <ReviewedBy updated="1 January 2027" />
        </div>
      </Section>

      <CTASection
        eyebrow="Before your permit expires"
        title="Get the extension filed in time"
        subtitle="Tell us your permit expiry date, your programme end date and whether anything has changed since the permit was issued. If you have already lost status, say so on the first message — the window for restoration is short."
        page={PAGE}
        service={SERVICE.STUDY_VISA}
        waMessage="Hi, I need help extending my Canadian study permit."
      />
    </>
  );
}
