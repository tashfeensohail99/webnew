/**
 * Canadian government fees and IRCC processing times, as printed on this site.
 *
 * The owner allowed dated official figures on 16 December 2026 (decision D3).
 * Every number was read that day:
 * - fees: IRCC fee list, page dated 2026-12-01; re-read 17 December 2026, when the page was dated 2026-12-16 and no fee had changed;
 * - times for people applying from Pakistan and in-Canada extensions: the data
 *   behind IRCC's processing times tool, updated 9 December 2026. The study permit
 *   extension time is in a separate file, flpt-by-week-en.json (SP-EXT, 12 December 2026);
 * - permanent residence times: the same tool, updated 7 December 2026 (monthly);
 * - centre charges: VFS Global's Canada page for Pakistan, effective 1 November 2026;
 * - extending a study permit, and restoring status: IRCC's extend-study-permit page.
 *
 * RE-CHECK MONTHLY. When a number changes, update it here, then the sentences
 * that repeat it as text: the visa-fees guide (short answer, FAQs, metadata),
 * the cost FAQs on the Gulf guides and the C10 article (/canada-visit-visa reads this file),
 * /work-permit-canada (also its cost cards), /family-sponsorship/spouse-partner and
 * /study-in-canada/study-permit-extension (short answer, FAQ and metadata). Then move the dates below.
 */
export const FEES_CHECKED = '16 December 2026';
export const FEES_PAGE_DATE = '16 December 2026';
export const TIMES_UPDATED = '9 December 2026';
export const PR_TIMES_UPDATED = '7 December 2026';

export const OFFICIAL = {
  fees: 'https://ircc.canada.ca/english/information/fees/fees.asp',
  times: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/application/check-processing-times.html',
  vac: 'https://visa.vfsglobal.com/pak/en/can/service-charges',
} as const;

/** Canadian dollars, one person unless the name says otherwise. */
export const FEE = {
  visitorVisa: 100,
  visitorVisaFamily: 500,
  visitorExtension: 100,
  studyPermit: 150,
  workPermit: 155,
  employerCompliance: 230,
  biometrics: 85,
  biometricsFamily: 170,
  economicPr: 1590,
  economicPrChild: 270,
  familySponsor: 1260,
  familyChild: 180,
  prRight: 600,
  /** Restoring status as a student, C$250.50 from 1 December 2026, with the C$150 new permit. */
  restoreStudent: 400.5,
} as const;

/**
 * Rupees per Canadian dollar implied by VFS Global's price list of 1 November
 * 2026 (C$41.45 = PKR 8,497; C$23.07 = PKR 4,729). Our conversion, for scale only.
 */
export const PKR_PER_CAD = 205;

export const cad = (n: number) => `C$${n.toLocaleString('en-CA')}`;
/** Rounded to the nearest 500 rupees, because the rate moves. */
export const pkr = (n: number) => `about PKR ${(Math.round((n * PKR_PER_CAD) / 500) * 500).toLocaleString('en-CA')}`;

export const TIME = {
  visitor: '45 days',
  superVisa: '127 days',
  study: '4 weeks',
  work: '10 weeks',
  studyExtension: '6 weeks',
  spouseAbroad: 'About 18 months',
  spouseAbroadQuebec: 'About 34 months',
  cec: 'About 6 months',
  fsw: 'About 9 months',
  pnpExpressEntry: 'About 7 months',
  pnpPaper: 'About 13 months',
} as const;
