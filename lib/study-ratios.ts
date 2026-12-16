/**
 * Student visa decisions for Pakistani nationals, from each government's own data.
 *
 * Counts are the governments'; the shares are ours: approved / (approved + refused).
 * Withdrawn and expired cases are left out of the share and shown beside it. All files
 * were read on 16 December 2026 and recounted from the raw records. Copies and every
 * filter: D:\tafsheen-website-records\study-visa-ratios\2026-12-16 (NOTES.txt).
 *
 * - UK: Home Office, entry clearance visa outcomes, data to September 2026 (published
 *   26 November 2026; 2026 is provisional). Nationality Pakistan, Student route, main
 *   applicants. Dependants, extensions and short-term study are not in it.
 * - Australia: Department of Home Affairs, BP0015 grant rates to 31 October 2026.
 *   Citizenship Pakistan, primary applicants outside Australia, all sectors, by the
 *   month of decision. The department's own rate also counts family members and people
 *   already in Australia (56.2% in 2025); the page says so.
 * - Finland: Finnish Immigration Service statistics, first residence permits for
 *   studies, citizenship Pakistan, to November 2026.
 * - New Zealand: Immigration New Zealand, offshore student visa decisions, calendar
 *   years. Its printed rate (45%, 24%) divides by all applications, including a few
 *   with neither result.
 * - Eurostat migr_ressrath: study authorisations newly granted to Pakistanis (grants
 *   only, reason EDUC_STU, updated 22 October 2026). Never turn this into a ratio.
 *
 * Next: UK, quarterly (late February 2027); Australia and Finland, monthly; New
 * Zealand's 2026 table, about February 2027; Eurostat, yearly.
 */
export const STUDY_CHECKED = '16 December 2026';

export type Row = { period: string; approved: number; refused: number; other?: number };

export const UK: Row[] = [
  { period: '2022', approved: 27862, refused: 342, other: 70 },
  { period: '2023', approved: 30971, refused: 1309, other: 377 },
  { period: '2024', approved: 35165, refused: 2935, other: 1851 },
  { period: '2025', approved: 30464, refused: 3611, other: 829 },
  { period: 'Jan to Sep 2026', approved: 7457, refused: 2949, other: 3377 },
];

export const AUSTRALIA: Row[] = [
  { period: '2022', approved: 5853, refused: 6222 },
  { period: '2023', approved: 9219, refused: 8846 },
  { period: '2024', approved: 2923, refused: 7003 },
  { period: '2025', approved: 1556, refused: 1540 },
  { period: 'Jan to Oct 2026', approved: 1875, refused: 1411 },
];

/** Australia, 2025, the same group by type of course. */
export const AUSTRALIA_SECTORS: Row[] = [
  { period: 'Research degree', approved: 266, refused: 10 },
  { period: 'Other university courses', approved: 1202, refused: 1072 },
  { period: 'Vocational courses', approved: 39, refused: 441 },
];

export const FINLAND: Row[] = [
  { period: '2024', approved: 950, refused: 11, other: 2 },
  { period: '2025', approved: 989, refused: 48, other: 14 },
  { period: 'Jan to Nov 2026', approved: 429, refused: 99, other: 214 },
];

export const NEW_ZEALAND: Row[] = [
  { period: '2024', approved: 153, refused: 487 },
  { period: '2025', approved: 185, refused: 216 },
];

/** Study permits granted to Pakistanis, 2024 and 2025. Eurostat, grants only. */
export const EU_GRANTS: [string, number, number][] = [
  ['Germany', 5287, 7027],
  ['Cyprus', 317, 2122],
  ['France', 855, 1069],
  ['Lithuania', 857, 938],
  ['Hungary', 1063, 926],
  ['Finland', 889, 921],
  ['Sweden', 368, 673],
  ['Belgium', 448, 580],
  ['Austria', 477, 296],
  ['Netherlands', 176, 207],
  ['Poland', 152, 176],
  ['Portugal', 162, 150],
  ['Latvia', 130, 126],
  ['Spain', 176, 111],
  ['Romania', 76, 93],
  ['Czechia', 76, 77],
  ['Estonia', 43, 49],
  ['Malta', 17, 49],
];

export const STUDY_SRC = {
  uk: 'https://www.gov.uk/government/statistical-data-sets/immigration-system-statistics-data-tables',
  australia: 'https://data.gov.au/data/dataset/student-visas',
  finland: 'https://statistics.migri.fi/#decisions/21205/59/3?start=660&end=671',
  newZealand:
    'https://www.immigration.govt.nz/study/for-education-providers/data-and-processing-times-for-international-student-visas/offshore-student-visa-application-decision-data/overseas-student-visa-application-decisions-for-2025/',
  eurostat: 'https://ec.europa.eu/eurostat/databrowser/view/migr_ressrath/default/table?lang=en',
  germany: 'https://dserver.bundestag.de/btd/21/004/2100415.pdf',
  norway: 'https://www.udi.no/statistikk-og-analyse/statistikk/utdanningstillatelser-etter-statsborgerskap-og-type-tillatelse-2025/',
  finlandDoha:
    'https://finlandabroad.fi/web/qat/current-affairs/-/asset_publisher/h5w4iTUJhNne/content/ajankohtaista-tietoa-pakistanin-kansalaisten-oleskelulupapalveluista-dohassa/384951',
} as const;

/** Whole per cent: these groups are small enough that a decimal would mislead. */
export const share = (r: Row) => Math.round((100 * r.approved) / (r.approved + r.refused));
export const num = (v: number) => v.toLocaleString('en-GB');
export const last = (rows: Row[]) => rows[rows.length - 1];
