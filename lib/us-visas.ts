/**
 * US visa fees, refusal rates and waiting times, as printed on /usa/visit-visa-pakistan.
 *
 * Dated official figures are allowed by decision D3 (16 December 2026). Sources:
 * - fees: the official appointment service for Pakistan, ustraveldocs.com/pk/en/step-3,
 *   read in a browser on 28 December 2026 (the site answers scripts with 404);
 * - refusal rates: State Department, "Adjusted Refusal Rate - B-Visas Only by
 *   Nationality", FY2025 and FY2024 PDFs, from Wayback Machine copies of 1 and 8 May
 *   2026. Read them row by row (pdftotext -raw): the layout mode shifts rows on the
 *   last page;
 * - waiting times: State Department table, Wayback copy of 9 July 2026. "Average" is
 *   fee payment to interview in the month before; "next" is the next open date;
 * - reciprocity schedule for Pakistan (B1/B2: no issuance fee, multiple entries,
 *   60 months): Wayback copy of 2 July 2026;
 * - rupees: HMRC monthly rates for December 2026, 363.6878 PKR and 1.3158 USD to
 *   the pound. Our conversion, for scale only.
 *
 * travel.state.gov shows a human check, so a person should open its live pages.
 * RE-CHECK MONTHLY with lib/official-fees.ts. FY2026 refusal rates are due in 2027.
 */
export const US_CHECKED = '28 December 2026';

export const US_SRC = {
  embassy: 'https://pk.usembassy.gov/visas/',
  embassyNiv: 'https://pk.usembassy.gov/nonimmigrant-visas/',
  ds160: 'https://ceac.state.gov/genniv/',
  fees: 'https://www.ustraveldocs.com/pk/en/step-3',
  appointment: 'https://www.ustraveldocs.com/pk/en/step-4',
  interview: 'https://www.ustraveldocs.com/pk/en/step-5',
  visitor: 'https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html',
  denials: 'https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/visa-denials.html',
  waits: 'https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/global-visa-wait-times.html',
  reciprocity: 'https://travel.state.gov/content/travel/en/us-visas/Visa-Reciprocity-and-Civil-Documents-by-Country/Pakistan.html',
  refusals2025: 'https://travel.state.gov/content/dam/visas/Statistics/Non-Immigrant-Statistics/RefusalRates/FY25.pdf',
  refusals2024: 'https://travel.state.gov/content/dam/visas/Statistics/Non-Immigrant-Statistics/RefusalRates/FY24.pdf',
} as const;

/** US dollars, one person. */
export const US_FEE = { visitor: 185, student: 185, work: 205, treaty: 315, fiance: 265 } as const;

/** Per cent of B visa applicants refused, by nationality, US fiscal years. */
export const US_REFUSED = { pakistan2025: 52.32, pakistan2024: 45.65 } as const;

export const US_WAIT = {
  date: '9 July 2026',
  islamabadNext: '6.5 months',
  islamabadAverage: '7 months',
  reciprocityDate: '2 July 2026',
} as const;

export const PKR_PER_USD = 363.6878 / 1.3158;
export const usd = (n: number) => `$${n}`;
/** Rounded to the nearest 500 rupees, because the rate moves. */
export const usdInPkr = (n: number) => `about PKR ${(Math.round((n * PKR_PER_USD) / 500) * 500).toLocaleString('en-GB')}`;
