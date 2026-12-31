import type { Metadata } from 'next';
import Link from 'next/link';
import { CompareTable } from '@/components/CompareTable';
import { MidPagePrompt } from '@/components/MidPagePrompt';
import { OnThisPage } from '@/components/OnThisPage';
import { Out } from '@/components/Out';
import { OtherVisits, VisitButtons, VisitCta, VisitHelp, VisitSources } from '@/components/VisitGuide';
import { PageHero, Section, SectionHeading, Callout, FAQ, Prose, ShortAnswer } from '@/components/ui';
import { VISIT_CHECKED, VISIT_SRC as S } from '@/lib/visit-fees';

/**
 * Japan visit visa from Pakistan (28 December 2026, batch 51). From the Japanese
 * embassy’s visa page and its one-page document table (copy of 17 February 2026,
 * read by eye), and the news on VFS Global’s home page for Japan. The visa fee is
 * left out on purpose: no official page we could open showed it, and agents quote
 * anything from nothing to PKR 28,300. Add it once someone reads VFS’s fee page.
 */
export const metadata: Metadata = {
  title: { absolute: 'Japan Visit Visa from Pakistan: Documents, Time, Rules' },
  description:
    'Japan visit visa from Pakistan: the embassy’s document list for holidays and family visits, 6 working days, where to apply, price warning and refusal rules.',
  alternates: { canonical: '/visit-visa/japan' },
};

const PAGE = 'japan-visit-visa';

const FAQS = [
  {
    q: 'Japan ka visa kitne ka hai?',
    a: 'Japan ke visa ki sarkari fee hum kisi official page par confirm nahi kar sake, is liye yahan koi raqam nahi likhi. Agents mukhtalif raqam batate hain. Paise dene se pehle VFS Global se +92 51 843 9346 par pooch lein.',
  },
  {
    q: 'What is the Japan visa price in Pakistan?',
    a: 'We could not confirm the current fee on an official page, and agents quote very different amounts, some of them zero. Ask VFS Global, the embassy’s visa partner, on +92 51 843 9346 before you pay anyone. VFS adds its own service charge.',
  },
  {
    q: 'How long does a Japan visa take from Pakistan?',
    a: 'Six working days at the earliest, if your papers are complete and there is no problem. The embassy says some cases need several months, so apply well before you travel. It never issues a visa on the same day.',
  },
  {
    q: 'How much bank statement is required for a Japan visa?',
    a: 'The embassy asks for a copy of your bank statement for the last 3 months. Its list gives no minimum balance. It must show enough for the whole trip. If someone else pays, add proof of how you are related.',
  },
  {
    q: 'Do I need an invitation letter for a Japan visit visa?',
    a: 'Not for a holiday. You need one if you are visiting relatives, friends or a company. If the person in Japan is paying, they also send a letter of guarantee and proof of their income.',
  },
  {
    q: 'Can I apply for a Japan visa again after a refusal?',
    a: 'After 6 months. The embassy says so on its visa page, and it also says that the reason for a refusal is never given. So get the file right the first time.',
  },
  {
    q: 'Can an agent apply for my Japan tourist visa?',
    a: 'Not in Karachi. VFS Global says agents and other representatives cannot submit Japan tourist visa applications at its Karachi centre since 24 June 2026. Go yourself, and ask VFS about Islamabad.',
  },
  {
    q: 'Can I work in Japan on a visit visa?',
    a: 'No. Work needs a different visa, usually with a Certificate of Eligibility that your employer gets in Japan. Nobody can turn a holiday visa into a job.',
  },
];

export default function JapanVisitVisaPage() {
  return (
    <>
      <PageHero
        eyebrow="Japan · Visit visa"
        title={
          <>
            Japan visit visa from Pakistan: <span className="text-gold-300">what the embassy asks for, and why the first try matters most</span>
          </>
        }
        subtitle={`Japan calls it a temporary visitor’s visa. From the Japanese embassy in Islamabad, read on ${VISIT_CHECKED}.`}
      >
        <VisitButtons page={PAGE} country="Japan" />
      </PageHero>
      <ShortAnswer question="How do you get a Japan visit visa from Pakistan?">
        Apply through VFS Global, not at the embassy. For a holiday you need your passport, form, photo, CNIC copy, flight plan, day-by-day itinerary and 3 months of bank
        statements. The fastest decision takes 6 working days. If you are refused, you get no reason and must wait 6 months.
      </ShortAnswer>
      <OnThisPage path="/visit-visa/japan" />

      <Section tone="paper">
        <SectionHeading
          eyebrow="Documents"
          title="Which documents do you need for a Japan visit visa?"
          subtitle="The embassy’s own table. Put them in this order before you go to the counter."
        />
        <CompareTable
          caption="Documents for a Japanese temporary visitor’s visa in Pakistan, by reason for the visit"
          columns={['Document', 'Holiday', 'Relatives or friends']}
          rows={[
            { label: 'Passport', cells: ['Yes', 'Yes'] },
            { label: 'Application form and one photo, 4.5 x 4.5 cm', cells: ['Yes', 'Yes'] },
            { label: 'Copy of your CNIC', cells: ['Yes', 'Yes'] },
            { label: 'Student card copy', cells: ['If you are a college student', 'If you are a college student'] },
            { label: 'Flight itinerary from an airline or travel agency', cells: ['Yes', 'Yes'] },
            { label: 'Itinerary: where you will go and stay', cells: ['Yes', 'Yes'] },
            { label: 'Bank statement for the last 3 months', cells: ['Yes', 'Yes, if you or someone in Pakistan pays'] },
            { label: 'Family papers', cells: ['If you apply as a group', 'If you apply as a group'] },
            { label: 'Proof that you know the person', cells: ['No', 'Family papers, or photos and letters for friends'] },
            { label: 'Invitation letter', cells: ['No', 'Yes'] },
            { label: 'Letter of guarantee, income proof and residence certificate', cells: ['No', 'If the person in Japan pays'] },
          ]}
        />
        <Prose>
          <p>
            For a business visit you also need a certificate of employment, a letter from your company about the trip, and papers about the company in Japan. The forms and
            the <Out href={S.jpDocs}>full table</Out> are on the <Out href={S.jpEmbassy}>embassy’s visa page</Out>. It can ask for more.
          </p>
          <p>
            Our advice, not the embassy’s: add a job letter or business papers for a holiday too. The list does not ask for them, but they show what brings you home.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Price" title="What is the Japan visa price in Pakistan?" />
        <Prose>
          <p>
            <strong className="text-ink-900">Ask VFS Global on the day.</strong> We could not open an official page that shows the current fee, so we will not print a number.
            Agents’ sites disagree widely, from no visa fee at all to more than PKR 28,000.
          </p>
          <p>
            Call +92 51 843 9346 or write to the address on <Out href={S.jpVfs}>VFS Global’s Japan page</Out>. Ask for two amounts: the visa fee and the service charge. If an
            agent’s price is much higher, ask what the difference is for.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Where to go" title="Where do you apply for a Japan visa in Pakistan?" />
        <CompareTable
          caption="Where to apply for a Japanese visa in Pakistan"
          columns={['You live in', 'Who decides', 'How to apply']}
          rows={[
            { label: 'Sindh or Balochistan', cells: ['Consulate General of Japan, Karachi', 'VFS Global, Karachi. No appointment needed'] },
            { label: 'Everywhere else', cells: [<Link key="e" href="/embassies/japan-embassy-islamabad" className="font-semibold text-accent-500 link-underline">Embassy of Japan, Islamabad</Link>, 'VFS Global. Check its page for the centre and appointment'] },
          ]}
        />
        <Prose>
          <p>The embassy takes only diplomatic and official applications itself. It asks people not to request special treatment, because that only slows things down.</p>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <Callout title="Agents cannot submit it for you in Karachi">
            <p>
              Since 24 June 2026, <Out href={S.jpVfs}>VFS Global</Out> does not accept Japan tourist visa applications from agents or representatives at its Karachi centre. It
              also warns people about agents who claim to work for it.
            </p>
          </Callout>
        </div>
      </Section>

      <MidPagePrompt />

      <Section tone="alt">
        <SectionHeading eyebrow="Waiting time" title="How long does a Japan visa take from Pakistan?" />
        <Prose>
          <ul>
            <li>
              <strong className="text-ink-900">6 working days</strong> from the day you apply is the fastest, if nothing is missing.
            </li>
            <li>Missing papers make it longer.</li>
            <li>A case that needs a careful look can take several months.</li>
          </ul>
          <p>So apply early, and hold a flight reservation rather than a paid ticket until you have the visa.</p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Refusals" title="What happens if Japan refuses your visa?" />
        <Prose>
          <p>
            The embassy says two things that surprise people. <strong className="text-ink-900">It never gives the reason,</strong> and you can apply again only{' '}
            <strong className="text-ink-900">after 6 months</strong>.
          </p>
          <p>You have to find the weak point yourself. Look at these first:</p>
          <ul>
            <li>an itinerary that is copied, too full, or does not match the flights;</li>
            <li>a bank balance that arrived just before you applied;</li>
            <li>a trip that costs far more than your income explains;</li>
            <li>papers from Japan that say something different from yours.</li>
          </ul>
          <p>That list is our own advice, not the embassy’s.</p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Our part" title="How do we help with a Japan visit visa?" subtitle="A second look is worth most before the first application." />
        <VisitHelp>
          <li>We go through the itinerary with you, day by day, so it makes sense to a stranger.</li>
          <li>You submit the application yourself where the centre does not accept representatives.</li>
        </VisitHelp>
        <OtherVisits path="/visit-visa/japan" />
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about the Japan visa?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
      </Section>

      <Section tone="alt" size="sm">
        <SectionHeading eyebrow="Read it at the source" title="Where does this information come from?" subtitle={`We read these on ${VISIT_CHECKED}. If one has changed, follow it, not us.`} />
        <VisitSources>
          <li>
            Embassy of Japan in Pakistan: <Out href={S.jpEmbassy}>visa information</Out>
          </li>
          <li>
            Its <Out href={S.jpDocs}>table of required documents</Out>, from an archived copy of 17 February 2026
          </li>
          <li>
            <Out href={S.jpVfs}>VFS Global, Japan in Pakistan</Out>: notices of 23 June and 20 August 2026
          </li>
        </VisitSources>
      </Section>
      <VisitCta page={PAGE} country="Japan" />
    </>
  );
}
