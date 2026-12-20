/**
 * Home Office results for UK visitor visas, as printed on /uk/visit-visa-pakistan.
 *
 * Source: Immigration system statistics, year ending September 2026, published
 * 26 November 2026, read 20 December 2026. The year to September 2026 is table
 * Vis_06 of the entry clearance visas summary tables (Pakistan: 147,738
 * applications, 86,994 granted, 70,741 refused, 55%). The year to September 2025
 * and the three months July to September 2026 are our own sums of the detailed
 * datasets (Vis_D01, Vis_D02; nationality "Pakistan", visa type group "Visitor"),
 * with the Home Office's method: grants / (grants + refusals), withdrawn left out.
 * The same sums reproduce Vis_06 exactly.
 *
 * They count by nationality, so Pakistanis who applied in another country are
 * included. Figures from January 2026 are provisional.
 *
 * RE-CHECK when the next release comes out, late February 2027. The post
 * /blog/uk-visit-visa-refused-pakistan stays dated to the year to June 2026.
 */
export const UK_VISIT_STATS = {
  published: '26 November 2026',
  year: 'September 2026',
  before: 'September 2025',
  pakistan: {
    now: { applied: 147_738, granted: 86_994, refused: 70_741 },
    before: { applied: 158_084, granted: 92_926, refused: 62_521 },
    /** July to September 2026, and the same months of 2025. */
    quarter: { granted: 27_049, refused: 23_157 },
    quarterBefore: { granted: 25_805, refused: 17_591 },
  },
  all: {
    now: { granted: 2_240_271, refused: 558_693 },
    before: { granted: 2_230_774, refused: 558_926 },
  },
  source: 'https://www.gov.uk/government/statistical-data-sets/immigration-system-statistics-data-tables',
} as const;

export const grantRate = (x: { granted: number; refused: number }) => Math.round((100 * x.granted) / (x.granted + x.refused));
