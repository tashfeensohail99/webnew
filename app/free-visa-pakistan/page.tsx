import type { Metadata } from 'next';
import Link from 'next/link';
import { CompareTable } from '@/components/CompareTable';
import { MidPagePrompt } from '@/components/MidPagePrompt';
import { NumberTable } from '@/components/NumberTable';
import { OnThisPage } from '@/components/OnThisPage';
import { Out, textLink as a } from '@/components/Out';
import { ReviewedBy } from '@/components/ReviewedBy';
import { PageHero, Section, SectionHeading, Callout, FAQ, CTASection, Prose, ShortAnswer } from '@/components/ui';
import { SCHENGEN_FEE, UK_FEE, gbp, gbpInPkr } from '@/lib/abroad-fees';
import { FEE, PKR_PER_CAD, cad, pkr } from '@/lib/official-fees';
import { US_FEE, usd, usdInPkr } from '@/lib/us-visas';
import { AUSTRALIA_FEE, audInPkr, eurInPkr } from '@/lib/visit-fees';

/**
 * "Free visa" and "lottery visa" searches from Pakistan (batch 57). A guide that
 * protects people from fraud; the firm sells nothing on this page.
 *
 * Every page in SRC was opened on 31 December 2026:
 * - Australia: the Work and Holiday (462) country list and its ballot note, and the
 *   ballot eligibility pages for MATES, Pacific Engagement and the Tuvalu treaty stream.
 * - USA: travel.state.gov and dvprogram.state.gov refused us, so the country list is
 *   from the DV-2026 notice in the Federal Register (1 October 2024). A Federal Register
 *   search that day, and again on 1 January 2027, found no DV-2027 entry notice. The rule
 *   of 11 March 2026 says the DV-2027 opening was deferred. Law firms wrote in December
 *   that courts had ordered an opening and that the orders were on hold: news only, so the
 *   page just says it can change at any time. RE-CHECK dvprogram.state.gov weekly.
 * - UK: the Youth Mobility and India Young Professionals pages.
 * - Canada: International Experience Canada's list and "ratings and numbers" page, the
 *   scams page and the Help Centre answer on fake websites. We did not find a current
 *   IRCC page that says "there is no lottery", so the page says what we checked instead.
 * - New Zealand: Immigration New Zealand showed a bot check, so the country list is from
 *   the foreign ministry's working holiday table.
 * - Italy: the ministry's written answer to the National Assembly, 20 August 2026.
 * - Spain: Royal Decree 316/2026.
 * - Pakistan: the FIA's complaint pages, and the Migrant Resource Centre, which works
 *   under the Ministry of Overseas Pakistanis. The NCCIA's site showed a bot check, so
 *   its helpline 1799 is from the Interior Ministry's press release on pid.gov.pk (3 June
 *   2025, read 1 January 2027); its role is from the National Assembly answers.
 *
 * Ours, not a source's: "stop paying, keep the messages, tell your bank" and the advice
 * to reach a visa centre from the embassy's page. Prices come from lib and their own
 * dates; the rupee figures are our conversion.
 *
 * Viral names people search for (websites and pages offering "free visas") are not named
 * here, because we could not verify who runs them.
 * RE-CHECK every three months, and when a DV-2027 or DV-2028 notice is published.
 */
export const metadata: Metadata = {
  title: { absolute: 'Free Visa and Lottery Visa for Pakistan: What Is Real' },
  description:
    'We found no free visa or visa lottery open to Pakistanis in Australia, the UK, the USA or Canada. See the country table, scam signs and where to report.',
  alternates: { canonical: '/free-visa-pakistan' },
};

const CHECKED = '31 December 2026';

const SRC = {
  au462: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/work-holiday-462/first-work-holiday-462',
  auBallot: 'https://immi.homeaffairs.gov.au/what-we-do/whm-program/latest-news/new-work-and-holiday-subclass-462-visa-pre-application-process',
  auMates: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/temporary-work-403/mates/ballot-registration/ballot-eligibility',
  auPacific:
    'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/pacific-engagement/subclass-192-pacific-engagement-stream/ballot-registration/ballot-eligibility',
  auScams: 'https://immi.homeaffairs.gov.au/help-support/visa-scams/what-you-need-to-know',
  auReport: 'https://www.homeaffairs.gov.au/help-and-support/departmental-forms/online-forms/border-watch',
  dv2026: 'https://www.federalregister.gov/documents/2024/10/01/2024-22482/diversity-visa-instructions-for-dv-2026',
  dvRule: 'https://www.federalregister.gov/documents/2026/03/11/2026-04737/visas-enhancing-vetting-and-combatting-fraud-in-the-diversity-immigrant-visa-program',
  dvFee: 'https://www.federalregister.gov/documents/2025/09/16/2025-17851/schedule-of-fees-for-consular-services-department-of-state-and-overseas-embassies-and',
  dvScam: 'https://www.usa.gov/dv-lottery-results',
  ukYouth: 'https://www.gov.uk/youth-mobility/eligibility',
  ukIndia: 'https://www.gov.uk/india-young-professionals-scheme-visa',
  ukFraud: 'https://www.gov.uk/government/publications/frauds-tricks-and-scams/fraud-tricks-and-scams',
  caIec: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/iec/eligibility.html',
  caRandom: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/iec/become-candidate/chances.html',
  caScams: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/protect-fraud/internet-email-telephone.html',
  caSites: 'https://ircc.canada.ca/english/helpcentre/answer.asp?qnum=1206&top=31',
  caReport: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/protect-fraud/report-fraud.html',
  cafc: 'https://antifraudcentre-centreantifraude.ca/report-signalez-eng.htm',
  nz: 'https://www.mfat.govt.nz/en/countries-and-regions',
  italy: 'https://www.na.gov.pk/uploads/documents/questions/6a86d94e55187_302.pdf',
  spain: 'https://www.boe.es/buscar/doc.php?id=BOE-A-2026-8284',
  mrcFree: 'https://www.mrc.org.pk/en/faq/recruitment-system-in-pakistan/free-visa',
  mrcComplaints: 'https://www.mrc.org.pk/en/complaint-support/complaint-mechanism',
  fiaPortal: 'https://complaint.fia.gov.pk/',
  fiaCells: 'https://www.fia.gov.pk/fia-new/public/complaints_dept',
  fiaLahore: 'https://www.fia.gov.pk/fia-new/public/contact',
  nccia: 'https://www.nccia.gov.pk/',
  nccia1799: 'https://pid.gov.pk/site/press_detail/29307',
} as const;

const CANADA_VISIT = FEE.visitorVisa + FEE.biometrics;
/** The same rounded rupee guide as pkr(), without the English words, for the Urdu block. */
const canadaVisitRupees = (Math.round((CANADA_VISIT * PKR_PER_CAD) / 500) * 500).toLocaleString('en-US');

const FAQS = [
  {
    q: 'Kya Pakistan ke liye free visa milta hai?',
    a: `Nahi. Humein Australia, New Zealand, UK, America, Canada, Italy aur Spain ki sarkari websites par Pakistaniyon ke liye koi free visa ya lottery visa nahi mila. Canada ke visit visa ki sarkari fee biometrics ke saath ${cad(CANADA_VISIT)} hai, yani taqreeban ${pkr(CANADA_VISIT).replace('about ', '')}. Free visa ke naam par kisi ko paise na dein.`,
  },
  {
    q: 'When does the Australia lottery visa open for Pakistan?',
    a: 'It does not. Australia opens its ballots only for the countries on its lists, such as China, India, Indonesia, the Philippines and Vietnam.',
  },
  {
    q: 'Is the DV-2027 lottery open?',
    a: `We found no official notice opening it when we searched the US Federal Register on ${CHECKED}. People born in Pakistan were not eligible for DV-2026, the last lottery with published rules. The dates can be announced at any time, so check the State Department’s own site, not an advert.`,
  },
  {
    q: 'Is a free work visa for Europe real?',
    a: 'No. Pakistan’s Migrant Resource Centre says there is no such thing as a free work visa. A work visa has a government fee, and it normally starts with an employer in that country.',
  },
  {
    q: 'Is “visa free” the same as a free visa?',
    a: 'No. Visa free means a country lets you in with only your passport, usually for a short visit. Adverts mix the two words, so ask which visa it is and which government page shows it.',
  },
  {
    q: 'I already paid someone for a free visa. What now?',
    a: 'Stop paying and keep every message and receipt. Tell your bank the same day, then report it to the FIA online or on helpline 1991. If it happened online, the cyber crime helpline is 1799. Do not pay a second person who offers to get your money back.',
  },
];

export default function FreeVisaPage() {
  return (
    <>
      <PageHero
        eyebrow="Free guide · Visa scams"
        title={
          <>
            Free visa and lottery visa for Pakistan: <span className="text-gold-300">what is real and what is a scam</span>
          </>
        }
        subtitle={`Checked country by country on official government pages, ${CHECKED}.`}
      />
      <ShortAnswer question="Is there a free visa or a lottery visa for Pakistan?">
        No. On {CHECKED} we checked official pages for seven countries and found no free visa or visa lottery open to Pakistanis. Australia, the UK, the USA and Canada do run
        ballots or draws, but Pakistan is not on their lists. Italy’s worker quota is real, but only an employer in Italy can apply.
      </ShortAnswer>
      <OnThisPage path="/free-visa-pakistan" />

      <Section tone="paper">
        <SectionHeading
          eyebrow="Country by country"
          title="Which countries have a free visa or lottery visa for Pakistan?"
          subtitle={`None of the seven countries below had one that Pakistanis can enter on ${CHECKED}.`}
        />
        <CompareTable
          caption={`Free visas, lotteries and ballots by country, and whether Pakistanis can enter, read on ${CHECKED}`}
          columns={['Country', 'Is there a lottery or ballot?', 'Can Pakistanis enter?', 'Official page']}
          rows={[
            {
              label: 'Australia',
              cells: ['Yes, for some work and Pacific visas', 'No. Pakistan is on none of the lists', <Out key="au" href={SRC.au462}>Home Affairs list</Out>],
            },
            {
              label: 'United States',
              cells: ['Yes, the Diversity Visa or “green card lottery”', 'No, if you were born in Pakistan (DV-2026 rules)', <Out key="us" href={SRC.dv2026}>DV-2026 notice</Out>],
            },
            {
              label: 'United Kingdom',
              cells: ['Yes, two youth ballots', 'No. They are for India, Hong Kong and Taiwan', <Out key="uk" href={SRC.ukYouth}>GOV.UK list</Out>],
            },
            {
              label: 'Canada',
              cells: ['A random draw for young people on working holidays', 'No. Pakistan is not on the country list', <Out key="ca" href={SRC.caIec}>IRCC list</Out>],
            },
            {
              label: 'New Zealand',
              cells: ['Working holiday places for over 40 countries', 'No. Pakistan is not on the list', <Out key="nz" href={SRC.nz}>Foreign ministry list</Out>],
            },
            {
              label: 'Italy',
              cells: ['No. It has a yearly quota for workers', 'Not by yourself. An employer in Italy applies', <Out key="it" href={SRC.italy}>Ministry’s answer</Out>],
            },
            {
              label: 'Spain',
              cells: ['None that we found', 'A 2026 residence scheme was only for people already in Spain, and it has closed', <Out key="es" href={SRC.spain}>Royal Decree 316/2026</Out>],
            },
          ]}
        />
        <Prose>
          <p>
            We found no “free visa” for Pakistanis on these pages either. A ballot only decides who may apply. The winners still pay the visa fee and must meet every rule.
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Australia" title="Is there an Australia lottery visa for Pakistan in 2026?" />
        <Prose>
          <p>
            No. Australia runs real visa ballots, but on {CHECKED} none of them was open to people with a Pakistani passport. The fee to enter is AUD 25,{' '}
            {audInPkr(25)}, so an agent asking for lakhs is not selling this.
          </p>
        </Prose>
        <CompareTable
          caption="Australia’s visa ballots and who can enter them"
          columns={['Ballot', 'Who can enter', 'Official page']}
          rows={[
            {
              label: 'Work and Holiday visa (subclass 462)',
              cells: ['Passport holders of China, India, Indonesia, the Philippines and Vietnam', <Out key="b1" href={SRC.auBallot}>Ballot notice</Out>],
            },
            { label: 'MATES, for young professionals (subclass 403)', cells: ['Indian nationals aged 18 to 30', <Out key="b2" href={SRC.auMates}>MATES ballot</Out>] },
            {
              label: 'Pacific Engagement visa (subclass 192)',
              cells: ['People from Pacific island countries and Timor-Leste. A separate ballot is for Tuvalu', <Out key="b3" href={SRC.auPacific}>Pacific ballot</Out>],
            },
          ]}
        />
        <Prose>
          <p>
            Pakistan is not on the Work and Holiday list for countries without a ballot either. To visit Australia, you apply for the normal{' '}
            <Link href="/visit-visa/australia" className={a}>
              Australia visit visa
            </Link>
            .
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="United States" title="Can Pakistanis enter the US green card lottery?" />
        <Prose>
          <p>
            No. People born in Pakistan could not enter the US Diversity Visa lottery for 2026, called DV-2026. The <Out href={SRC.dv2026}>official notice</Out> lists
            Pakistan because more than 50,000 people born there had moved to the US in the previous five years.
          </p>
          <p>
            The rule looks at where you were <strong>born</strong>, not your passport. A husband’s, wife’s or parent’s birthplace can count in narrow cases, which the notice
            explains.
          </p>
          <p>
            <strong>DV-2027.</strong> A <Out href={SRC.dvRule}>US rule of 11 March 2026</Out> says the opening was put off, and that the person who enters will need a valid
            passport. We found no entry notice in the Federal Register on {CHECKED}, so its country list is not known yet. The dates can come at any time. The official
            entry fee is <Out href={SRC.dvFee}>US$1</Out>.
          </p>
          <p>
            The US government does not write to winners. <Out href={SRC.dvScam}>USAGov</Out> says you check the result yourself, and nobody asks for payment in advance. An
            email that says you won is a scam. To visit, see our{' '}
            <Link href="/usa/visit-visa-pakistan" className={a}>
              US visit visa guide
            </Link>
            .
          </p>
        </Prose>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="United Kingdom" title="Is there a UK lottery visa for Pakistanis?" />
        <Prose>
          <p>
            No. The UK had no lottery or ballot that a Pakistani citizen could enter on {CHECKED}. It runs two, and both are for named countries:
          </p>
          <ul>
            <li>
              the <Out href={SRC.ukIndia}>India Young Professionals Scheme</Out>, for Indian citizens aged 18 to 30;
            </li>
            <li>
              the <Out href={SRC.ukYouth}>Youth Mobility Scheme</Out> ballot, for Hong Kong and Taiwan. Pakistan is not on that scheme at all.
            </li>
          </ul>
          <p>
            For a real trip, see our{' '}
            <Link href="/uk/visit-visa-pakistan" className={a}>
              UK visit visa guide
            </Link>
            .
          </p>
        </Prose>
      </Section>

      <MidPagePrompt />

      <Section tone="paper">
        <SectionHeading eyebrow="Canada" title="Does Canada have a free visa or a visa lottery for Pakistan?" />
        <Prose>
          <p>
            No. We found no free visa and no lottery for Pakistanis on Canada’s immigration website on {CHECKED}. A visit visa costs {cad(FEE.visitorVisa)} and a work
            permit {cad(FEE.workPermit)}, {pkr(FEE.visitorVisa)} and {pkr(FEE.workPermit)}. Biometrics cost {cad(FEE.biometrics)} more.
          </p>
          <p>
            Canada does <Out href={SRC.caRandom}>pick some young people at random</Out> for working holidays. Pakistan is not on that list. Our{' '}
            <Link href="/work-permits/international-experience-canada" className={a}>
              International Experience Canada page
            </Link>{' '}
            explains the two exceptions.
          </p>
          <p>
            An ad for “free visa jobs in Canada” may be a fake job offer. We show how to check one in{' '}
            <Link href="/blog/fake-canada-job-offers-2026" className={a}>
              fake Canada job offers
            </Link>
            . Who may charge you is in{' '}
            <Link href="/blog/canada-fines-unauthorised-immigration-agents" className={a}>
              fines for unauthorised agents
            </Link>
            .
          </p>
        </Prose>
        <div lang="ur" dir="rtl" className="mx-auto mt-4 max-w-3xl rounded-2xl border border-rule bg-paper-alt p-6 text-right text-lg leading-loose text-ink-700 sm:p-8">
          <p className="font-semibold text-ink-900">کیا پاکستانیوں کے لیے کینیڈا کا فری ویزا ہے؟</p>
          <p className="mt-3">
            جی نہیں۔ ہمیں کینیڈا کی سرکاری ویب سائٹ پر پاکستانیوں کے لیے کوئی فری ویزا، مفت ورک ویزا یا لاٹری ویزا نہیں ملا۔ وزٹ ویزے کی سرکاری فیس {FEE.visitorVisa} کینیڈین ڈالر ہے
            اور بائیومیٹرکس کے {FEE.biometrics} ڈالر الگ ہیں۔ دونوں ملا کر تقریباً {canadaVisitRupees} روپے بنتے ہیں۔ آپ <span dir="ltr">canada.ca</span> پر خود درخواست دے سکتے ہیں،
            اور فارم مفت ہیں۔ جو شخص فری ویزا، پکی نوکری یا قرعہ اندازی کے نام پر پیسے مانگے، اسے پیسے نہ دیں۔ ایف آئی اے کی ہیلپ لائن <span dir="ltr">1991</span> پر اطلاع دیں۔
          </p>
        </div>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Italy and Spain" title="Can you apply online for an Italy or Spain free visa?" />
        <Prose>
          <p>
            No. There is no online form where a Pakistani can apply for a free Italy or Spain visa. Posts about both twist a real government programme.
          </p>
          <p>
            <strong>Italy</strong> has a yearly quota for foreign workers, the <em>decreto flussi</em>. Up to 10,500 work permits are set aside for
            Pakistanis until 2028, the ministry told the <Out href={SRC.italy}>National Assembly on 20 August 2026</Out>. Employers in Italy choose the workers and apply. No
            office in Pakistan gives out these places. See the dates in{' '}
            <Link href="/blog/italy-click-days-2027-pakistan" className={a}>
              Italy’s 2027 click days
            </Link>
            .
          </p>
          <p>
            <strong>Spain</strong> opened a special residence permit in April 2026. <Out href={SRC.spain}>Royal Decree 316/2026</Out> gave it only to people who were in
            Spain before 1 January 2026, and applications ended on 30 June 2026. See the real price on our{' '}
            <Link href="/europe/spain-visit-visa-pakistan" className={a}>
              Spain visit visa page
            </Link>
            .
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Warning signs" title="How does a free visa scam work?" />
        <Prose>
          <p>
            A free visa scam in Pakistan starts with something free and ends with a payment. The <Out href={SRC.mrcFree}>Migrant Resource Centre</Out>, which works under the
            overseas ministry, says a free work visa does not exist. People who travel on a so-called “free visa” can arrive with no job, and be sent back.
          </p>
        </Prose>
        <CompareTable
          caption="What visa scammers say, and what governments say about it"
          columns={['What you are told', 'What the government says']}
          rows={[
            { label: '“Your visa is guaranteed”', cells: [<>Nobody can guarantee you a job or a visa to Canada, says <Out key="s1" href={SRC.caScams}>IRCC</Out></>] },
            { label: '“Only a few visas are left, pay today”', cells: [<>Pressure to pay quickly is on <Out key="s2" href={SRC.auScams}>Australia’s list of scam signs</Out></>] },
            { label: '“The company has your job letter, just pay the visa fee”', cells: [<>A real employer does not ask for payment to get you a visa, says <Out key="s3" href={SRC.ukFraud}>GOV.UK</Out></>] },
            { label: '“Pay for the form or the guide”', cells: [<>Canada’s forms and guides are free, says <Out key="s4" href={SRC.caSites}>IRCC’s Help Centre</Out></>] },
            { label: '“Send it to this personal account”', cells: [<>GOV.UK says it never asks for payment to a personal bank account</>] },
          ]}
        />
        <Prose>
          <p>
            <strong>Check the web address.</strong> UK government sites end in .gov.uk. Canada’s are Canada.ca or end in .gc.ca. Some real visa centres use .com, so open them
            from the embassy’s own page.
          </p>
          <p>
            <strong>Know the real price.</strong> These are the government fees for one adult to visit. The rupees are our own conversion.
          </p>
        </Prose>
        <NumberTable
          caption="Government fees for one adult’s visit visa, with a rupee guide, December 2026"
          columns={['Visit visa', 'Official fee', 'In rupees']}
          rows={[
            { label: 'Europe (Schengen)', cells: [`€${SCHENGEN_FEE.adult}`, eurInPkr(SCHENGEN_FEE.adult)] },
            { label: 'Canada, with biometrics', cells: [cad(CANADA_VISIT), pkr(CANADA_VISIT)] },
            { label: 'Australia', cells: [`AUD ${AUSTRALIA_FEE}`, audInPkr(AUSTRALIA_FEE)] },
            { label: 'UK, up to 6 months', cells: [gbp(UK_FEE.visit6m), gbpInPkr(UK_FEE.visit6m)] },
            { label: 'USA', cells: [usd(US_FEE.visitor), usdInPkr(US_FEE.visitor)] },
          ]}
        />
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Report it" title="Where do you report a visa scam in Pakistan?" />
        <Prose>
          <p>
            Report a visa scam in Pakistan to the Federal Investigation Agency (FIA), on its <Out href={SRC.fiaPortal}>online portal</Out> or on helpline 1991. You do not need
            an agent. The portal is in English and Urdu.
          </p>
        </Prose>
        <CompareTable
          caption="Where to report a visa scam from Pakistan"
          columns={['What happened', 'Who to tell', 'How']}
          rows={[
            {
              label: 'An agent sold you a fake visa, job or route',
              cells: [
                'FIA, Anti Human Trafficking and Smuggling Wing',
                <><Out key="f" href={SRC.fiaCells}>FIA contacts</Out>: 1991 or 051-111-345-786, dir.ahs@fia.gov.pk. The <Out key="l" href={SRC.fiaLahore}>Lahore circle</Out> is on 042-99203686</>,
              ],
            },
            {
              label: 'A website, page or WhatsApp number cheated you',
              cells: [
                'National Cyber Crime Investigation Agency (NCCIA)',
                <>Helpline <Out key="n1" href={SRC.nccia1799}>1799</Out>, or its <Out key="n" href={SRC.nccia}>website</Out>. Tell your bank as well</>,
              ],
            },
            {
              label: 'A licensed overseas employment promoter cheated you',
              cells: ['Bureau of Emigration and Overseas Employment, Islamabad', <>051-9107272, or a Protector’s office. See the <Out key="m" href={SRC.mrcComplaints}>complaint list</Out></>],
            },
            {
              label: 'The scam used Canada’s name',
              cells: [
                'Canadian Anti-Fraud Centre, and the Border Watch Line for fake papers',
                <><Out key="c" href={SRC.cafc}>Online report</Out> and <Out key="r" href={SRC.caReport}>IRCC’s steps</Out></>,
              ],
            },
            { label: 'The scam used Australia’s name', cells: ['Border Watch, Australia', <><Out key="b" href={SRC.auReport}>Online form</Out>. You can stay anonymous</>] },
          ]}
        />
        <Prose>
          <p>
            Keep your receipts, account numbers, screenshots and any “offer letter”. Going abroad for a real job? You also need a stamp from the Protector of Emigrants, who checks the contract first.
          </p>
        </Prose>
        <div className="mx-auto mt-4 max-w-3xl">
          <Callout title="If someone uses our name">
            <p>
              We do not sell free visas, lottery entries or job offers. If a message says we do, do not pay. Call the office number at the bottom of this page and ask.
            </p>
          </Callout>
        </div>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Straight answers" title="What else do people ask about free visas?" />
        <div className="mt-10">
          <FAQ items={FAQS} />
        </div>
      </Section>

      <Section tone="alt" size="sm">
        <SectionHeading eyebrow="Read it at the source" title="Where does this information come from?" subtitle={`We read these on ${CHECKED}. If one has changed, follow it, not us.`} />
        <Prose>
          <ul>
            <li>
              Australia: <Out href={SRC.au462}>Work and Holiday countries</Out>, <Out href={SRC.auBallot}>its ballot</Out> and <Out href={SRC.auScams}>visa scams</Out>
            </li>
            <li>
              USA: the <Out href={SRC.dv2026}>DV-2026 notice</Out> of 1 October 2024 and the <Out href={SRC.dvRule}>rule of 11 March 2026</Out>. The State Department’s own
              pages did not open for us
            </li>
            <li>
              UK: <Out href={SRC.ukYouth}>Youth Mobility</Out> and the <Out href={SRC.ukFraud}>fraud guidance</Out>, updated 13 November 2026
            </li>
            <li>
              Canada: <Out href={SRC.caIec}>IEC countries</Out> (7 December 2026) and <Out href={SRC.caScams}>scams</Out> (1 September 2026)
            </li>
            <li>
              <Out href={SRC.nz}>New Zealand’s foreign ministry</Out>, <Out href={SRC.spain}>Spain’s gazette</Out> and Pakistan’s{' '}
              <Out href={SRC.italy}>National Assembly</Out>, <Out href={SRC.fiaCells}>FIA</Out>, <Out href={SRC.mrcFree}>Migrant Resource Centre</Out> and{' '}
              <Out href={SRC.nccia1799}>interior minister’s notice</Out> of the cyber crime helpline, 3 June 2025
            </li>
          </ul>
        </Prose>
        <div className="mx-auto mt-10 max-w-3xl">
          <ReviewedBy updated={CHECKED} />
        </div>
      </Section>

      <CTASection
        eyebrow="Not sure about an offer?"
        title="Ask us before you pay anyone"
        subtitle="Send us the advert or the letter. The first consultation is free, and we will tell you which official page to check it against."
        page="free-visa-pakistan"
        waMessage="Hi, I saw a visa offer and I’d like to check it before I pay."
      />
    </>
  );
}
