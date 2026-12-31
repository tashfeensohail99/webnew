/**
 * Short-stay visa decisions at Schengen consulates in Pakistan, 2024 and 2025.
 *
 * Counted from the European Commission's consulate files for each year (copies in
 * D:\tafsheen-website-records\content-audit\blog-tooling\2026-11-18-schengen-data).
 * `issued` includes visas limited to one country. `refused` is the file's "not issued".
 * The share is ours: issued / (issued + refused), the same method as the results table
 * on /europe/schengen-visa-pakistan. `multi` is the share of issued uniform visas that
 * allowed more than one entry.
 *
 * Counted by the country whose office decided, so a visa for Latvia or Finland sits
 * under the country that handles it. These describe past applicants, not anyone's
 * chances. NEXT: the 2026 file, about May 2027.
 */
export type SchengenYear = { applied: number; issued: number; refused: number; multi: number };
export type SchengenCountry = { name: string; offices: string; y2024: SchengenYear; y2025: SchengenYear };

export const SCHENGEN_PK = {
  austria: { name: 'Austria', offices: 'Islamabad', y2024: { applied: 3604, issued: 593, refused: 3011, multi: 28 }, y2025: { applied: 2543, issued: 640, refused: 1758, multi: 13 } },
  belgium: { name: 'Belgium', offices: 'Islamabad', y2024: { applied: 4783, issued: 1837, refused: 2888, multi: 26 }, y2025: { applied: 4987, issued: 2080, refused: 2807, multi: 25 } },
  bulgaria: { name: 'Bulgaria', offices: 'Islamabad', y2024: { applied: 294, issued: 190, refused: 121, multi: 43 }, y2025: { applied: 393, issued: 197, refused: 173, multi: 31 } },
  czechia: { name: 'Czech Republic', offices: 'Islamabad', y2024: { applied: 426, issued: 326, refused: 100, multi: 22 }, y2025: { applied: 398, issued: 350, refused: 48, multi: 52 } },
  denmark: { name: 'Denmark', offices: 'Islamabad', y2024: { applied: 3963, issued: 813, refused: 2988, multi: 50 }, y2025: { applied: 5539, issued: 1174, refused: 4325, multi: 31 } },
  france: { name: 'France', offices: 'Islamabad', y2024: { applied: 7694, issued: 4367, refused: 3123, multi: 32 }, y2025: { applied: 9503, issued: 6023, refused: 3575, multi: 35 } },
  germany: { name: 'Germany', offices: 'Islamabad and Karachi', y2024: { applied: 20570, issued: 14051, refused: 6491, multi: 80 }, y2025: { applied: 18792, issued: 14409, refused: 4597, multi: 74 } },
  greece: { name: 'Greece', offices: 'Islamabad', y2024: { applied: 794, issued: 248, refused: 539, multi: 26 }, y2025: { applied: 631, issued: 402, refused: 226, multi: 30 } },
  hungary: { name: 'Hungary', offices: 'Islamabad', y2024: { applied: 1172, issued: 552, refused: 627, multi: 21 }, y2025: { applied: 1701, issued: 544, refused: 1114, multi: 21 } },
  italy: { name: 'Italy', offices: 'Islamabad and Karachi', y2024: { applied: 3433, issued: 2344, refused: 1089, multi: 51 }, y2025: { applied: 10809, issued: 6784, refused: 4370, multi: 34 } },
  netherlands: { name: 'Netherlands', offices: 'Islamabad', y2024: { applied: 10158, issued: 4800, refused: 5005, multi: 29 }, y2025: { applied: 13108, issued: 6030, refused: 6914, multi: 18 } },
  poland: { name: 'Poland', offices: 'Islamabad', y2024: { applied: 573, issued: 167, refused: 406, multi: 18 }, y2025: { applied: 690, issued: 229, refused: 480, multi: 21 } },
  portugal: { name: 'Portugal', offices: 'Islamabad', y2024: { applied: 1717, issued: 896, refused: 749, multi: 32 }, y2025: { applied: 2300, issued: 1212, refused: 1119, multi: 36 } },
  romania: { name: 'Romania', offices: 'Islamabad', y2024: { applied: 468, issued: 237, refused: 228, multi: 7 }, y2025: { applied: 801, issued: 238, refused: 563, multi: 18 } },
  spain: { name: 'Spain', offices: 'Islamabad', y2024: { applied: 15396, issued: 5251, refused: 6686, multi: 16 }, y2025: { applied: 12296, issued: 4490, refused: 5600, multi: 19 } },
  sweden: { name: 'Sweden', offices: 'Islamabad', y2024: { applied: 215, issued: 202, refused: 4, multi: 36 }, y2025: { applied: 97, issued: 88, refused: 6, multi: 26 } },
  switzerland: { name: 'Switzerland', offices: 'Islamabad', y2024: { applied: 3102, issued: 2018, refused: 1084, multi: 13 }, y2025: { applied: 4682, issued: 2331, refused: 2351, multi: 14 } },
} as const satisfies Record<string, SchengenCountry>;

export type SchengenKey = keyof typeof SCHENGEN_PK;

/** Approved as a share of decisions, one decimal, e.g. "46.6%". */
export const approved = (y: SchengenYear) => `${((100 * y.issued) / (y.issued + y.refused)).toFixed(1)}%`;
export const count = (n: number) => n.toLocaleString('en-GB');

/** All 17 countries, highest 2025 approval share first. */
export const byApproval = (Object.keys(SCHENGEN_PK) as SchengenKey[])
  .map((key) => ({ key, ...(SCHENGEN_PK[key] as SchengenCountry) }))
  .sort((a, b) => b.y2025.issued / (b.y2025.issued + b.y2025.refused) - a.y2025.issued / (a.y2025.issued + a.y2025.refused));

/** Every Schengen office in Pakistan together. */
export const total = (year: 'y2024' | 'y2025'): SchengenYear =>
  byApproval.reduce(
    (t, c) => ({ applied: t.applied + c[year].applied, issued: t.issued + c[year].issued, refused: t.refused + c[year].refused, multi: 0 }),
    { applied: 0, issued: 0, refused: 0, multi: 0 },
  );
