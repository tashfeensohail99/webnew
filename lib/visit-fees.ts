/**
 * Visit visa fees and results for Turkey, Spain, Switzerland and Australia, as printed
 * on /visit-visa/* and /europe/*-visit-visa-pakistan (batch 51, 28 December 2026).
 *
 * Read that day:
 * - Turkey: the fee sheet and tourism checklist of Anatolia Travel Services, the
 *   visa centre the embassy uses (both are scanned images, read by eye), its
 *   questions and important-information pages, and the Turkish foreign ministry;
 * - Spain: thespainvisa.com, the centre run by Intiana for the embassy (BLS's own
 *   site sends Pakistan there). Its home page said that day that the embassy had
 *   ANNOUNCED NEW FEES and moved the appointments of 29 to 31 December: RE-READ in
 *   January 2027 before trusting the rupee amounts;
 * - Switzerland: the Swiss embassy's pages (27 April and 22 September 2026). Its
 *   rupee fee sheet and July 2025 checklist would not download; the documents here
 *   follow its older checklist (copy of December 2024) and the EU list for Pakistan;
 * - Australia: Home Affairs price list (subclass 600, tourist stream, overseas);
 * - Schengen results: European Commission 2025 file, as on /europe/schengen-visa-pakistan;
 * - rupees: HMRC monthly rates for January 2027 (352.4211 PKR, 1.9653 AUD, 1.1944 EUR
 *   to the pound). Our conversion, for scale only.
 *
 * Japan's fee is NOT here: no official page we could open showed it, and agents
 * disagree. RE-CHECK MONTHLY with lib/official-fees.ts.
 */
import { PKR_PER_GBP } from '@/lib/abroad-fees';
export const VISIT_CHECKED = '28 December 2026';

export const VISIT_SRC = {
  trMfa: 'https://www.mfa.gov.tr/visa-information-for-foreigners.en.mfa',
  trFees: 'https://www.anatoliatravelservices.com/en/turkiye-visa-fee-structure.html',
  trChecklist: 'https://www.anatoliatravelservices.com/en/turkiye-checklists-forms.html',
  trRules: 'https://www.anatoliatravelservices.com/en/turkiye-important-information.html',
  trFaq: 'https://www.anatoliatravelservices.com/en/turkiye-frequently-asked-questions.html',
  trContact: 'https://www.anatoliatravelservices.com/en/contact-us.html',
  trEvisa: 'https://www.evisa.gov.tr/en/',
  jpEmbassy: 'https://www.pk.emb-japan.go.jp/itpr_ja/VisaInfo.html',
  jpDocs: 'https://www.pk.emb-japan.go.jp/files/000437417.pdf',
  jpVfs: 'https://visa.vfsglobal.com/pak/en/jpn/',
  esCentre: 'https://thespainvisa.com/',
  esTourist: 'https://thespainvisa.com/short-term-visa-tourist.php',
  esContact: 'https://thespainvisa.com/contact.php',
  esFaq: 'https://thespainvisa.com/faq.php',
  chWhere: 'https://www.schweiz-pakistan.eda.admin.ch/en/where-to-apply-for-a-schengen-visa',
  chProcedure: 'https://www.schweiz-pakistan.eda.admin.ch/en/application-schengen-visa-procedure',
  chFees: 'https://www.schweiz-pakistan.eda.admin.ch/en/schengen-visa-fees',
  euDocs: 'https://ambislamabad.esteri.it/wp-content/uploads/2026/06/Pakistan_ENG.pdf',
  au600: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/visitor-600/tourist-stream-overseas',
  auPrices: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/fees-and-charges/current-visa-pricing',
  auTimes: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-processing-times/global-visa-processing-times',
  auHelp: 'https://immi.homeaffairs.gov.au/help-support/who-can-help-with-your-application',
} as const;

/**
 * Germany (batch 56). Read on 31 December 2026 on the German missions' own site: fees,
 * waiting lists, document lists and the end of remonstration on 1 July 2025. The €75
 * long-stay fee is also in section 46 of the Residence Ordinance. RE-CHECK MONTHLY.
 */
export const GERMANY_CHECKED = '31 December 2026';
export const GERMANY_SRC = {
  general: 'https://pakistan.diplo.de/pk-en/service/2208622-2208622',
  short: 'https://pakistan.diplo.de/pk-en/service/visa-shortterm-1673126',
  tourist: 'https://pakistan.diplo.de/pk-en/service/3-tourist-visa-seite-1673122',
  visitor: 'https://pakistan.diplo.de/pk-en/service/2-visitors-visa-seite-1673128',
  work: 'https://pakistan.diplo.de/pk-en/service/4-work-jobseeker-1676106',
  study: 'https://pakistan.diplo.de/pk-en/service/2-study-visa-seite-1676104',
  karachi: 'https://pakistan.diplo.de/pk-en/vertretungen/generalkonsulat1',
  bookIslamabad: 'https://service2.diplo.de/rktermin/extern/choose_category.do?locationCode=isla&realmId=108&categoryId=3102&request_locale=en',
  bookKarachi: 'https://service2.diplo.de/rktermin/extern/choose_realmList.do?locationCode=kara&request_locale=en',
  videx: 'https://videx.diplo.de/',
  law20a: 'https://www.gesetze-im-internet.de/aufenthg_2004/__20a.html',
  law46: 'https://www.gesetze-im-internet.de/aufenthv/__46.html',
} as const;
export const GERMANY_FEE = { short: 90, shortChild: 45, long: 75, longChild: 37.5 } as const;
/**
 * Visas issued out of visas issued plus not issued, European Commission consulate files:
 * 2025 Islamabad 7,290 and 2,107, Karachi 7,119 and 2,490; 2024 Islamabad 6,075 and
 * 2,537, Karachi 7,976 and 3,955.
 */
export const GERMANY_RESULT = {
  all: { applied: '18,792', y2025: '75.8%', y2024: '68.4%' },
  islamabad: { y2025: '77.6%', y2024: '70.5%' },
  karachi: { y2025: '74.1%', y2024: '66.9%' },
} as const;

/** Rupees, before GST. */
export const TURKEY_FEE = { single3: 52_200, single6: 58_000, single12: 63_800, multi12: 98_600 } as const;
/** Rupees charged by Spain's centre, re-read on 31 December 2026 and 1 January 2027 after its fee change (it was 29,578, 14,789 and 5,554 on 28 December). */
export const SPAIN_CHECKED = '1 January 2027';
export const SPAIN_FEE = { adult: 26_448, child: 13_224, service: 4_966 } as const;
export const AUSTRALIA_FEE = 250;

export const rs = (n: number) => `PKR ${n.toLocaleString('en-GB')}`;
const about = (n: number) => `about PKR ${(Math.round(n / 500) * 500).toLocaleString('en-GB')}`;
export const audInPkr = (n: number) => about((n * PKR_PER_GBP) / 1.9653);
export const eurInPkr = (n: number) => about((n * PKR_PER_GBP) / 1.1944);

/** Share of decisions that were approvals at the country's offices in Pakistan. */
export const SCHENGEN_RESULT = {
  spain: { applied: '12,296', y2025: '44.5%', y2024: '44.0%' },
  switzerland: { applied: '4,682', y2025: '49.8%', y2024: '65.1%' },
} as const;
