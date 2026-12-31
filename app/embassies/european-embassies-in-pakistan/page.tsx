import type { Metadata } from 'next';
import Link from 'next/link';
import { CompareTable } from '@/components/CompareTable';
import { MidPagePrompt } from '@/components/MidPagePrompt';
import { OnThisPage } from '@/components/OnThisPage';
import { Out, textLink as a } from '@/components/Out';
import { OtherVisits, VisitButtons, VisitCta, VisitHelp } from '@/components/VisitGuide';
import { ReviewedBy } from '@/components/ReviewedBy';
import { PageHero, Section, SectionHeading, FAQ, Prose, ShortAnswer } from '@/components/ui';
import { SCHENGEN_FEE, SCHENGEN_SRC } from '@/lib/abroad-fees';
import { eurInPkr } from '@/lib/visit-fees';

/**
 * European countries with no embassy in Pakistan, and the office that takes a visit
 * visa for each (batch 57, 31 December 2026).
 *
 * The backbone is the EU's own list of visa offices and representation, an Excel file
 * dated 10 December 2026. Its Pakistan rows say: Islamabad EE and LT = HU, LV and SI =
 * DE, LI = CH, LU = BE, MT = IT, SK = CZ, IS = DK; Karachi LV and SI = DE, MT = IT, LU =
 * BE; Croatia is blank in every city. Each line was then read again on the country's own
 * site or the acting embassy's (links in SRC, all opened on 31 December 2026).
 *
 * Two traps. (1) The EU list still shows a Finnish office in Islamabad; Finland closed it
 * on 16 June 2026 and names the Netherlands. (2) The Lithuanian and Slovak foreign
 * ministry sites refused our visit, so those two rows rest on the acting embassies (Hungary
 * and the Czech Republic) and the EU list; the page says so.
 *
 * Croatia: its ministry's Pakistan page gives Tehran, and a Karachi phone number with no
 * address. The Croatian gazette (NN 103/2022, nos. 1505 and 1507) set up a consulate in
 * Karachi under an honorary consul for Sindh and Balochistan. Neither mentions visas.
 *
 * Not on the page because no official page we could open settled it: which office an Irish
 * visa file goes to (the online form decides), and how Italy or Germany want a Malta,
 * Latvia or Slovenia file handed in. Ours: the rupee guide for €90.
 * RE-CHECK MONTHLY: the EU list (same link, new date in cell A1), Hungary's rupee fees and
 * the Czech registration dates.
 *
 * Searches (Ahrefs, Pakistan, monthly): luxembourg 600, lithuania 500, estonia 400, ireland
 * 400, malta, slovakia, croatia and finland 300 each, slovenia 250, iceland 150, norway 70.
 */
const CHECKED = '31 December 2026';
const PAGE = 'european-embassies';
const PATH = '/embassies/european-embassies-in-pakistan';

const SRC = {
  euList: 'https://home-affairs.ec.europa.eu/document/download/0a7b7e97-075c-4c1a-ba13-2be7532972c1_en',
  euNote:
    'https://home-affairs.ec.europa.eu/document/download/b4626219-fa37-4650-8216-0c2bda466c74_en?filename=visa_statistics_-_quality_and_metadata_reporting.pdf',
  luxembourg:
    'https://mae.gouvernement.lu/en/missions-diplomatiques/missions-diplomatiques-et-consulaires-luxembourgeoises/pakistan.html',
  belgiumCentres:
    'https://pakistan.diplomatie.belgium.be/en/travel-belgium/visa-belgium-and-grand-duchy-luxembourg/addresses-vfsgerrys-international-visa-drop-box',
  hungary: 'https://islamabad.mfa.gov.hu/en/general-information-c',
  hungaryLong: 'https://islamabad.mfa.gov.hu/en/general-consular-information',
  hungaryCentres: 'https://islamabad.mfa.gov.hu/en/announcement-visa-registration-to-be-outsorced',
  hungaryFees: 'https://islamabad.mfa.gov.hu/en/consular-fees',
  hungaryVfs: 'https://visa.vfsglobal.com/pak/en/hun/',
  estonia: 'https://vm.ee/en/consular-visa-and-travel-information/visa-information/countries-where-estonia-represented-another',
  estoniaConsuls: 'https://vm.ee/en/consular-visa-and-travel-information/estonian-honorary-consuls',
  latvia: 'https://www.mfa.gov.lv/en/diplomatic-and-consular-missions-other-schengen-member-states-issuing-visas-enter-latvia',
  latviaAmbassador:
    'https://www.mfa.gov.lv/en/article/non-resident-ambassador-latvia-dana-goldfinca-submits-credentials-president-pakistan',
  slovenia: 'https://www.gov.si/en/representations/embassy-tehran/visa-information/',
  sloveniaOffices: 'https://www.gov.si/en/countries/pakistan/representations-pakistan/',
  malta: 'https://identita.gov.mt/wp-content/uploads/2025/09/VISA-Representation-Agreements.pdf',
  slovakia: 'https://mzv.gov.cz/islamabad/en/visa_1/index.html',
  czechDates: 'https://mzv.gov.cz/islamabad/en/visa_1/appointments/appointments_for_short_term_schengen.html',
  croatia:
    'https://mvep.gov.hr/services-for-citizens/consular-information-22802/visas-22807/visa-requirements-overview-22879/22879?country=102',
  croatiaApply:
    'https://mvep.gov.hr/services-consular-portal/consular-information-22802/visas-22807/issuance-procedure/applying-for-a-schengen-visa-for-croatia/262010',
  croatiaKarachi: 'https://narodne-novine.nn.hr/clanci/sluzbeni/2022_09_103_1505.html',
  finland:
    'https://finlandabroad.fi/web/pak/current-affairs/-/asset_publisher/h5w4iTUJhNne/content/suomen-islamabadin-suurlahetysto-sulkeutuu-16.6.2026/384951',
  finlandCentres: 'https://www.netherlandsworldwide.nl/visa-the-netherlands/schengen-visa/apply-pakistan',
  iceland: 'https://island.is/en/get-a-visa/where-to-apply-schengen',
  icelandVisa: 'https://island.is/en/get-a-visa',
  norway: 'https://www.norway.no/en/pakistan/services-info/central-visa-handling/',
  norwayCentres: 'https://www.norway.no/en/pakistan/norway-pakistan/news-events/resuming-visa-operations-in-pakistan-24.03.2026/',
  ireland: 'https://www.ireland.ie/en/pakistan/',
  irelandAddress: 'https://www.ireland.ie/en/pakistan/islamabad/about/embassy-information/',
  irelandVisa: 'https://www.ireland.ie/en/pakistan/islamabad/services/visas/visas-for-ireland/',
} as const;

/** Rupees, Hungarian embassy fee list as of 1 August 2026 (one price for every short-stay Schengen visa it issues). */
const HUNGARY_FEE = { adult: '27,159', child: '13,580', appeal: '48,280' } as const;
/** Euros, cash, on the centre's own pages for Islamabad and Lahore, read on 1 January 2027. */
const HUNGARY_SERVICE_FEE = 15;

export const metadata: Metadata = {
  title: { absolute: 'European Embassies in Pakistan: Luxembourg, Lithuania, Malta' },
  description:
    'Luxembourg, Lithuania, Estonia, Latvia, Malta and Slovakia have no embassy in Pakistan. See which embassy in Islamabad takes your visa instead.',
  alternates: { canonical: PATH },
};

const FAQS = [
  {
    q: 'Which European countries do have a visa office in Islamabad?',
    a: 'The EU’s list of 10 December 2026 shows Austria, Belgium, Bulgaria, the Czech Republic, Denmark, France, Germany, Greece, Hungary, Italy, the Netherlands, Poland, Portugal, Romania, Spain and Switzerland. It shows Sweden and Norway with a visa centre only.',
  },
  {
    q: 'Is a visa from the Belgian embassy valid for Luxembourg?',
    a: 'Yes. The Belgian embassy takes visit visa applications for Luxembourg in Pakistan, and a Schengen visa is normally valid in all 29 Schengen countries. Apply this way when Luxembourg is where you will spend the most time.',
  },
  {
    q: 'Can an honorary consul in Pakistan give me a visa?',
    a: 'Do not count on it. Finland says its honorary consuls cannot grant visas. Slovenia says its honorary consuls have no direct consular powers and only give advice. Estonia has an honorary consul in Islamabad, but its ministry sends visa applicants to Hungary.',
  },
  {
    q: 'How much is the visit visa fee when another embassy acts for the country?',
    a: `The same as for any Schengen visa: €${SCHENGEN_FEE.adult} for an adult, ${eurInPkr(SCHENGEN_FEE.adult)} at our rate. Hungary’s embassy, which also decides for Lithuania and Estonia, charges PKR ${HUNGARY_FEE.adult} from 1 August 2026, and its visa centre adds €${HUNGARY_SERVICE_FEE}.`,
  },
  {
    q: 'What if I will visit Malta and Italy on one trip?',
    a: 'Apply to the country where you will stay the longest. If the days are equal, apply to the first one you will enter. In Pakistan Italy decides for both, but your form must still name the right main country.',
  },
  {
    q: 'Is there a Croatia visa centre in Lahore, Karachi or Islamabad?',
    a: 'We found none. Croatia’s foreign ministry lists the countries where VFS visa centres take its applications, and Pakistan was not on that list on 31 December 2026. Be careful with anyone who offers to hand in a Croatia file here.',
  },
  {
    q: 'Lithuania ka visa kitne ka hai?',
    a: `Lithuania ke visit visa ki fee €${SCHENGEN_FEE.adult} hai. Lithuania ki embassy Pakistan mein nahi hai, is liye visit visa ki darkhwast Hungary ki embassy leti hai. Us ki fee 1 August 2026 se PKR ${HUNGARY_FEE.adult} hai, jo rupay mein cash deni hoti hai. Visa centre ki service fee €${HUNGARY_SERVICE_FEE} is ke ilawa hai.`,
  },
];

export default function EuropeanEmbassiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Embassies in Pakistan · Europe"
        title={
          <>
            European embassies in Pakistan: <span className="text-gold-300">which countries have none, and where you apply</span>
          </>
        }
        subtitle={`From the EU’s list of visa offices and each country’s own site, read on ${CHECKED}. We are a private firm, not an embassy.`}
      >
        <VisitButtons page={PAGE} country="Europe" />
      </PageHero>
      <ShortAnswer question="Where do you apply if a European country has no embassy in Pakistan?">
        There is no Luxembourg, Lithuania, Estonia, Latvia, Malta, Slovakia or Slovenia embassy in Pakistan; another embassy takes your visit visa. Apply at Belgium for
        Luxembourg, Hungary for Lithuania and Estonia, Germany for Latvia and Slovenia, Italy for Malta, and the Czech Republic for Slovakia. Croatia has no visa office in
        Pakistan at all.
      </ShortAnswer>
      <OnThisPage path="/embassies/european-embassies-in-pakistan" />

      <Section tone="paper">
        <SectionHeading
          eyebrow="The full list"
          title="Which European countries have no embassy in Pakistan?"
          subtitle="Eleven Schengen countries have no embassy in Pakistan: Luxembourg, Lithuania, Estonia, Latvia, Slovenia, Malta, Slovakia, Croatia, Finland, Iceland and Liechtenstein."
        />
        <CompareTable
          caption="European countries without an embassy in Pakistan and the office that takes a visit visa application"
          columns={['You are visiting', 'Embassy in Pakistan?', 'Apply for a visit visa at', 'Who says so']}
          rows={[
            { label: 'Luxembourg', cells: ['No. Its Beijing embassy covers Pakistan', 'Belgium. Centres in Islamabad, Lahore and Karachi', <Out key="s" href={SRC.luxembourg}>Luxembourg foreign ministry</Out>] },
            { label: 'Lithuania', cells: ['No', 'Hungary. Centres in Islamabad, Lahore and Karachi', <Out key="s" href={SRC.hungary}>Hungarian embassy</Out>] },
            { label: 'Estonia', cells: ['No. An honorary consul only', 'Hungary. Centres in Islamabad, Lahore and Karachi', <Out key="s" href={SRC.estonia}>Estonian foreign ministry</Out>] },
            { label: 'Latvia', cells: ['No. Its ambassador lives in Abu Dhabi', 'Germany, Islamabad or Karachi', <Out key="s" href={SRC.latvia}>Latvian foreign ministry</Out>] },
            { label: 'Slovenia', cells: ['No. Its Tehran embassy covers Pakistan', 'Germany, Islamabad or Karachi', <Out key="s" href={SRC.slovenia}>Slovenian embassy, Tehran</Out>] },
            { label: 'Malta', cells: ['No', 'Italy, Islamabad or Karachi', <Out key="s" href={SRC.malta}>Malta’s visa agency</Out>] },
            { label: 'Slovakia', cells: ['No', 'Czech Republic, Islamabad', <Out key="s" href={SRC.slovakia}>Czech embassy</Out>] },
            { label: 'Croatia', cells: ['No. Its Tehran embassy covers Pakistan, and Karachi has an honorary consul', 'No visa office in Pakistan', <Out key="s" href={SRC.croatia}>Croatian foreign ministry</Out>] },
            { label: 'Finland', cells: ['No. It closed on 16 June 2026', 'The Netherlands. Centres in Islamabad, Lahore and Karachi', <Out key="s" href={SRC.finland}>Finnish foreign ministry</Out>] },
            { label: 'Iceland', cells: ['No', 'Denmark, Islamabad', <Out key="s" href={SRC.iceland}>Iceland’s government</Out>] },
            { label: 'Liechtenstein', cells: ['No', 'Switzerland, Islamabad', <Out key="s" href={SRC.euList}>EU list</Out>] },
            { label: 'Norway', cells: ['Yes, in Islamabad', 'Visa centres here; Abu Dhabi decides', <Out key="s" href={SRC.norway}>Norwegian embassy</Out>] },
            { label: 'Ireland', cells: ['Yes, since 2024', 'Online first; the form names the office', <Out key="s" href={SRC.irelandVisa}>Irish embassy</Out>] },
          ]}
        />
        <Prose>
          <p>
            We checked each line against the <Out href={SRC.euList}>EU’s list of visa offices</Out>, an Excel file dated 10 December 2026. We could not open the Lithuanian
            and Slovak ministries’ own pages. Those two lines rest on that list and on the embassy that acts for each country.
          </p>
          <p>
            Norway and Ireland are here because people search for them, and their visas work differently. This is all for visits of up to 90 days. For a study, work or
            family visa, ask the country’s own embassy, unless a section below says otherwise.
          </p>
          <p>
            Greece has an embassy in Islamabad. For people in Karachi, the EU list shows Italy’s consulate acting for Greece, but Greece’s own visa centre does not mention
            this. Ask before you book: our{' '}
            <Link href="/europe/greece-visa-pakistan" className={a}>
              Greece visa guide
            </Link>{' '}
            has the contacts.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading
          eyebrow="Apply at Belgium"
          title="Is there a Luxembourg embassy in Pakistan?"
          subtitle="There is no Luxembourg embassy in Pakistan; apply at the Belgian embassy in Islamabad."
        />
        <Prose>
          <p>
            <Out href={SRC.luxembourg}>Luxembourg’s foreign ministry</Out> covers Pakistan from its embassy in Beijing. It sends both short-stay and long-stay visa
            applications to Belgium’s embassy.
          </p>
          <p>
            Most people do not hand the file in at the embassy itself. Belgium takes papers at the VFS/Gerry’s centres in Islamabad, Lahore and Karachi. The Lahore centre moved to
            8 Queens Road on 29 June 2026. All three addresses are on the <Out href={SRC.belgiumCentres}>Belgian embassy’s page</Out>.
          </p>
          <p>
            Documents and price are in our{' '}
            <Link href="/europe/belgium-visa-pakistan" className={a}>
              Belgium visa guide
            </Link>
            .
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading
          eyebrow="Apply at Hungary"
          title="Is there a Lithuania or Estonia embassy in Pakistan?"
          subtitle="There is no Lithuania or Estonia embassy in Pakistan; apply at the Hungarian embassy in Islamabad for a visit visa to either."
        />
        <Prose>
          <p>
            The <Out href={SRC.hungary}>Hungarian embassy</Out> says it issues short-stay visas for both countries to people living in Pakistan. Estonia’s foreign ministry
            says the same.
          </p>
          <ul>
            <li>
              <strong>Where:</strong> hand in your papers at a Gerry’s Visa office in Islamabad, Lahore or Karachi. The embassy{' '}
              <Out href={SRC.hungaryCentres}>moved applications there</Out> in November 2024. Book on the <Out href={SRC.hungaryVfs}>centre’s site</Out>, which says it also
              represents Lithuania and Estonia.
            </li>
            <li>
              <strong>Price:</strong> PKR {HUNGARY_FEE.adult}, or PKR {HUNGARY_FEE.child} for a child of 6 to 11, on the embassy’s{' '}
              <Out href={SRC.hungaryFees}>fee list of 1 August 2026</Out>. The centre adds a service fee of €{HUNGARY_SERVICE_FEE}, {eurInPkr(HUNGARY_SERVICE_FEE)}. Pay in
              cash on the day. The embassy says not to pay anything before.
            </li>
            <li>
              <strong>Time:</strong> 15 calendar days as a rule, and up to 45 in some cases.
            </li>
            <li>
              <strong>If refused:</strong> you have eight calendar days to appeal, in person and by appointment. You must also pay the appeal fee, PKR {HUNGARY_FEE.appeal},
              within those days.
            </li>
          </ul>
          <p>
            For study or work in Lithuania or Estonia, Hungary cannot help. It <Out href={SRC.hungaryLong}>tells applicants</Out> to contact the nearest embassy of that
            country.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading
          eyebrow="Apply at Italy or the Czech Republic"
          title="Is there a Malta or Slovakia embassy in Pakistan?"
          subtitle="There is no Malta or Slovakia embassy in Pakistan; apply at Italy’s offices for Malta and at the Czech embassy for Slovakia."
        />
        <Prose>
          <h3>Malta: apply through Italy</h3>
          <p>
            Malta’s <Out href={SRC.malta}>list of agreements</Out> names Italy for both Islamabad and Karachi. The Italian visa pages we read do not mention Malta, so ask
            Italy’s office how to hand in a Malta file before you book. Our{' '}
            <Link href="/europe/italy-visa-pakistan" className={a}>
              Italy visa guide
            </Link>{' '}
            says which office covers your city.
          </p>
          <h3>Slovakia: apply at the Czech embassy</h3>
          <p>
            The <Out href={SRC.slovakia}>Czech embassy</Out> in Islamabad takes visit visas for Slovakia from Pakistani citizens. It has only 10 short-stay places a week,
            and it picks people at random.
          </p>
          <ol>
            <li>
              Send one email on the last working day of the month, between 12:00 and 18:00 Pakistan time. The next dates are 29 January and 26 February 2027.
            </li>
            <li>
              Put only your passport number in the subject line. In the email give your full name, visa type, purpose, travel dates and phone number. Attach a PDF scan of your
              passport’s data page.
            </li>
            <li>Send it once. A second email for the same person gets you removed from the draw.</li>
            <li>Wait up to 14 days. No reply means you were not picked, so try again next month.</li>
          </ol>
          <p>
            The email address and full rules are on the <Out href={SRC.czechDates}>embassy’s appointment page</Out>. Places are free, and it does not work with people who
            sell them.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading
          eyebrow="Apply at Germany"
          title="Is there a Latvia or Slovenia embassy in Pakistan?"
          subtitle="There is no Latvia or Slovenia embassy in Pakistan; apply at the German embassy in Islamabad or the German consulate in Karachi."
        />
        <Prose>
          <p>
            <strong>Latvia.</strong> The <Out href={SRC.latvia}>Latvian foreign ministry</Out> sends residents of Punjab and Khyber Pakhtunkhwa to Islamabad, and residents of
            Sindh and Balochistan to Karachi. Latvia’s own <Out href={SRC.latviaAmbassador}>ambassador to Pakistan</Out> lives in Abu Dhabi. More is in our{' '}
            <Link href="/europe/latvia-visa-pakistan" className={a}>
              Latvia visa guide
            </Link>
            .
          </p>
          <p>
            <strong>Slovenia.</strong> Its embassy for Pakistan is in Tehran, and <Out href={SRC.slovenia}>that embassy</Out> names the two German offices for visit visas.
            There is an <Out href={SRC.sloveniaOffices}>honorary consul in Karachi</Out>, but Slovenia says honorary consuls only give advice.
          </p>
          <p>
            Germany gives appointments from a free waiting list, explained in our{' '}
            <Link href="/europe/germany-visa-pakistan" className={a}>
              Germany visa guide
            </Link>
            . The German pages we read do not mention Latvia or Slovenia, so tell the office your real destination when you register.
          </p>
        </Prose>
      </Section>

      <MidPagePrompt />

      <Section tone="alt">
        <SectionHeading
          eyebrow="Nobody acts for it here"
          title="Is there a Croatia embassy in Pakistan?"
          subtitle="There is no Croatia embassy in Pakistan, and no other embassy here takes its visa; Croatia’s embassy in Tehran covers Pakistan."
        />
        <Prose>
          <p>
            The EU list is blank for Croatia in every Pakistani city. Croatia set up a <Out href={SRC.croatiaKarachi}>consulate in Karachi</Out> in 2022, led by an honorary
            consul. We found no official page that says it takes visa files. <Out href={SRC.croatia}>Croatia’s foreign ministry</Out> gives its Tehran embassy for Pakistan. It
            says that if your country has no Croatian office or visa centre, <Out href={SRC.croatiaApply}>you may apply</Out> at the nearest one in another country.
          </p>
          <p>
            Write to its visa department at <a href="mailto:vize@mvep.hr" className={a}>vize@mvep.hr</a> first. Ask which office will accept a file from someone living in
            Pakistan. Do not travel or pay anyone before you have that answer.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading
          eyebrow="Netherlands, Denmark, Switzerland"
          title="Is there a Finland, Iceland or Liechtenstein embassy in Pakistan?"
          subtitle="There is no Finland, Iceland or Liechtenstein embassy in Pakistan; apply at the Dutch, Danish or Swiss embassy instead."
        />
        <Prose>
          <ul>
            <li>
              <strong>Finland:</strong> its embassy in Islamabad <Out href={SRC.finland}>closed on 16 June 2026</Out>. The Netherlands now acts for visit visas, at its <Out href={SRC.finlandCentres}>three visa
              centres</Out>, and the Finnish embassy in Doha handles residence permits. The EU list still shows the old office. See our{' '}
              <Link href="/europe/finland-visa-pakistan" className={a}>
                Finland visa guide
              </Link>
              .
            </li>
            <li>
              <strong>Iceland:</strong> the Danish embassy and its visa centre take applications. Iceland <Out href={SRC.icelandVisa}>issues visas itself</Out> in only five
              cities, and none is in Pakistan. The steps are in our{' '}
              <Link href="/europe/denmark-visit-visa" className={a}>
                Denmark visit visa guide
              </Link>
              .
            </li>
            <li>
              <strong>Liechtenstein:</strong> it does not process short-stay visas at all, says the <Out href={SRC.euNote}>European Commission</Out>. Switzerland acts for
              it. See our{' '}
              <Link href="/europe/switzerland-visit-visa-pakistan" className={a}>
                Switzerland visit visa guide
              </Link>
              .
            </li>
          </ul>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading
          eyebrow="These two are here"
          title="Do Ireland and Norway have an embassy in Islamabad?"
          subtitle="Yes, both do. Ireland opened its embassy in Pakistan in 2024. Norway has one too, but its visas are decided in Abu Dhabi."
        />
        <CompareTable
          caption="The Irish and Norwegian embassies in Islamabad and how their visas work"
          columns={['Detail', 'Ireland', 'Norway']}
          rows={[
            {
              label: 'Address',
              cells: ['Level 06, West Wing, Serena Business Complex, Khayaban-e-Suhrwardy Road, G-5/1, Islamabad', '7th Floor Centre, Serena Business Complex, Khayaban-e-Suhrawardy, G-5/1, Islamabad'],
            },
            { label: 'Visits', cells: ['By appointment only. Another page of its site says Level 1, so confirm the floor', 'Monday to Thursday 8:00 am to 4:00 pm, Friday to 1:00 pm. Not for visas'] },
            { label: 'How to apply', cells: ['Fill in the Irish form online. Its summary page says where to send your passport and papers', 'Book online and pay the service fee, then go to VFS/Gerry’s in Islamabad, Lahore or Karachi'] },
            { label: 'In Schengen?', cells: ['No. A Schengen visa does not let you into Ireland', 'Yes. A visit visa follows the Schengen rules'] },
          ]}
        />
        <Prose>
          <p>
            Sources: the Irish embassy’s <Out href={SRC.irelandAddress}>address</Out> and <Out href={SRC.irelandVisa}>visa</Out> pages, and Norway’s{' '}
            <Out href={SRC.norway}>visa page</Out> and <Out href={SRC.norwayCentres}>notice of 24 March 2026</Out> on its centres.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Our part" title="How do we help when the embassy is not in Pakistan?" subtitle="You can apply without us. We help with visit visas, not with embassy appointments." />
        <VisitHelp>
          <li>We tell you which office your trip belongs to. Choosing one because its figures look better is not allowed.</li>
        </VisitHelp>
        <p className="mx-auto max-w-3xl text-ink-600 text-pretty">
          Want to compare results? See the{' '}
          <Link href="/europe/easiest-schengen-visa-pakistan" className={a}>
            official Schengen visa ratios for Pakistan
          </Link>
          .
        </p>
        <OtherVisits path={PATH} />
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about European embassies in Pakistan?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
      </Section>

      <Section tone="paper" size="sm">
        <SectionHeading eyebrow="Read it at the source" title="Where does this embassy list come from?" subtitle={`We read these on ${CHECKED}. If one has changed, follow it, not us.`} />
        <Prose>
          <ul>
            <li>
              European Commission: <Out href={SRC.euList}>visa offices and who acts for whom</Out>, 10 December 2026, and{' '}
              <Out href={SCHENGEN_SRC.apply}>applying for a Schengen visa</Out>
            </li>
            <li>
              Luxembourg: <Out href={SRC.luxembourg}>foreign ministry, Pakistan page</Out>, 1 December 2026. Belgium:{' '}
              <Out href={SRC.belgiumCentres}>visa centre addresses</Out>, 8 July 2026
            </li>
            <li>
              Hungary: <Out href={SRC.hungary}>visas for Hungary, Lithuania and Estonia</Out> and its <Out href={SRC.hungaryVfs}>visa centre</Out> (1 January 2027). Estonia: <Out href={SRC.estonia}>who acts for it</Out> and{' '}
              <Out href={SRC.estoniaConsuls}>honorary consuls</Out>
            </li>
            <li>
              Latvia: <Out href={SRC.latvia}>who acts for it</Out>, 25 June 2026. Slovenia: <Out href={SRC.slovenia}>Tehran embassy</Out>, 7 July 2026
            </li>
            <li>
              Malta: <Out href={SRC.malta}>representation agreements</Out>, file of September 2025. Czech embassy: <Out href={SRC.czechDates}>registration dates</Out>, 2
              December 2026
            </li>
            <li>
              <Out href={SRC.croatia}>Croatia</Out>, <Out href={SRC.finland}>Finland</Out> (26 May 2026), <Out href={SRC.iceland}>Iceland</Out> (13 October 2026),{' '}
              <Out href={SRC.norway}>Norway</Out> and <Out href={SRC.ireland}>Ireland</Out>
            </li>
          </ul>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <ReviewedBy updated={CHECKED} />
        </div>
      </Section>
      <VisitCta page={PAGE} country="Europe" />
    </>
  );
}
