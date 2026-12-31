/**
 * UK, Schengen and Italian government fees, as printed on this site.
 *
 * The owner allowed dated official figures on 16 December 2026 (decision D3).
 * Every number was read that day:
 * - UK: Home Office immigration and nationality fees, 8 October 2026 (GOV.UK);
 * - UK health surcharge and processing times: GOV.UK pages (times updated 9 September 2026);
 * - UK TB test: GOV.UK list of clinics in Pakistan, updated 20 February 2026;
 * - Schengen: European Commission, Applying for a Schengen visa;
 * - Italy: Consulate General in Karachi, fees for October to December 2026. The
 *   Islamabad embassy's page stopped at September 2026 and showed the same amounts.
 * - rupees per pound: HMRC's monthly rate for January 2027.
 *
 * RE-CHECK MONTHLY with lib/official-fees.ts. Italy changes its rupee amounts every
 * three months (next: January 2027). When a number changes, update it here, then the
 * sentences that repeat it as text: the short answers, FAQs and metadata of
 * /uk/visa-fees-pakistan, /europe/schengen-visa-pakistan and /europe/italy-visa-pakistan.
 */
export const ABROAD_CHECKED = '16 December 2026';
export const UK_FEES_DATE = '8 October 2026';
export const UK_TIMES_DATE = '9 September 2026';

export const UK_SRC = {
  fees: 'https://www.gov.uk/government/publications/visa-regulations-revised-table/home-office-immigration-and-nationality-fees-8-october-2026',
  surcharge: 'https://www.gov.uk/healthcare-immigration-application/how-much-pay',
  times: 'https://www.gov.uk/guidance/visa-processing-times-applications-outside-the-uk',
  faster: 'https://www.gov.uk/faster-decision-visa-settlement/applying-from-outside-the-uk',
  tb: 'https://www.gov.uk/government/publications/tuberculosis-test-for-a-uk-visa-clinics-in-pakistan/tuberculosis-testing-in-pakistan',
  family: 'https://www.gov.uk/uk-family-visa',
  visitor: 'https://www.gov.uk/standard-visitor/apply-standard-visitor-visa',
  student: 'https://www.gov.uk/student-visa',
  rate: 'https://www.trade-tariff.service.gov.uk/exchange_rates/view/2027-1',
} as const;

/** Pounds, one person, applying from outside the UK. */
export const UK_FEE = {
  visit6m: 135,
  visit2y: 506,
  visit5y: 903,
  visit10y: 1128,
  student: 558,
  skilledUpTo3: 819,
  skilledOver3: 1618,
  healthUpTo3: 324,
  healthOver3: 628,
  family: 2064,
  globalTalent: 766,
  priority: 500,
  superPriority: 1000,
  surchargeStudent: 776,
  surchargeAdult: 1035,
} as const;

/** HMRC's monthly rate for January 2027 (December 2026 was 363.6878). Update with the pages that name the month: search "January 2027 rate". */
export const PKR_PER_GBP = 352.4211;
export const gbp = (n: number) => `£${n.toLocaleString('en-GB')}`;
/** Rounded to the nearest 500 rupees, because the rate moves. */
export const gbpInPkr = (n: number) => `about PKR ${(Math.round((n * PKR_PER_GBP) / 500) * 500).toLocaleString('en-GB')}`;

export const SCHENGEN_SRC = {
  apply: 'https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en',
  stats: 'https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/eu-visa-policy/statistics-short-stay-visas_en',
} as const;

export const SCHENGEN_FEE = { adult: 90, child: 45 } as const;

/** Italy's consular fees, euros and the rupee amount it charges. */
export const ITALY_FEE = {
  shortStay: { eur: 90, pkr: '29,240' },
  shortStayChild: { eur: 45, pkr: '14,620' },
  longStay: { eur: 116, pkr: '37,690' },
  study: { eur: 50, pkr: '16,250' },
} as const;
