import DATA from './ircc-approvals.json';

/**
 * Temporary-residence applications IRCC finalized and approved, by nationality.
 *
 * Built by scripts/ircc-approvals.py from IRCC's monthly open data; refresh monthly.
 * IRCC publishes the two counts, not a rate: the share is our division, and the pages
 * say so. It mixes visitor visas, study permits, work permits and extensions, because
 * IRCC does not split the approved file by type. "Finalized" also includes applications
 * people withdrew. IRCC calls the rows "source countries"; they follow nationality, not
 * where someone lives (the UAE row is tiny, though many people apply from there).
 */
export type Row = { p: (number | null)[]; a: (number | null)[]; v: (number | null)[]; s: (number | null)[] };
const d = DATA as unknown as {
  asOf: string;
  years: string[];
  months: string[];
  countries: Record<string, Row>;
  recent: Record<string, [string, number, number][]>;
};

export const YEARS = d.years;
export const LATEST = d.years[d.years.length - 1];
const FULL: Record<string, string> = {
  Jan: 'January', Feb: 'February', Mar: 'March', Apr: 'April', May: 'May', Jun: 'June',
  Jul: 'July', Aug: 'August', Sep: 'September', Oct: 'October', Nov: 'November', Dec: 'December',
};
/** "October 2026": the last month in the data. */
export const THROUGH = `${FULL[d.months[d.months.length - 1]]} ${LATEST}`;
/** "January to October 2026", or just the year once it is complete. */
export const SO_FAR = d.months.length === 12 ? LATEST : `January to ${THROUGH}`;
export const yearLabel = (y: string) => (y === LATEST && d.months.length < 12 ? `${y} (Jan–${d.months[d.months.length - 1]})` : y);
export const AS_OF = d.asOf;

export const DATASET = 'https://open.canada.ca/data/en/dataset/9b34e712-513f-44e9-babf-9df4f7256550';

/** IRCC's file uses old or inverted names. Same countries, plainer names. */
const NAMES: Record<string, string> = {
  'Bahama Islands, The': 'Bahamas', 'Bosnia-Hercegovina': 'Bosnia and Herzegovina', 'Botswana, Republic of': 'Botswana',
  'Burkina-Faso': 'Burkina Faso', 'Cape Verde Islands': 'Cabo Verde', 'Chad, Republic of': 'Chad',
  'Congo, Democratic Republic of the': 'Congo (Democratic Republic)', "Congo, People's Republic of the": 'Congo (Republic)',
  Curacao: 'Curaçao', 'Democratic Republic of Sudan': 'Sudan', 'East Timor, Democratic Republic of': 'Timor-Leste',
  'Federal Republic of Cameroon': 'Cameroon', 'Federal Republic of Germany': 'Germany', 'Federated States of Micronesia': 'Micronesia',
  'Gabon Republic': 'Gabon', 'Guinea, Republic of': 'Guinea', "Korea, People's Democratic Republic of": 'North Korea',
  'Korea, Republic of': 'South Korea', 'Kosovo, Republic of': 'Kosovo', Macedonia: 'North Macedonia', 'Maldives, Republic of': 'Maldives',
  'Mali, Republic of': 'Mali', "Mongolia, People's Republic of": 'Mongolia', 'Montenegro, Republic of': 'Montenegro',
  'Panama, Republic of': 'Panama', "People's Republic of China": 'China', 'Peoples Republic of Benin': 'Benin',
  'Republic of Djibouti': 'Djibouti', 'Republic of Indonesia': 'Indonesia', 'Republic of Ireland': 'Ireland',
  'Republic of Ivory Coast': 'Côte d’Ivoire', 'Republic of Palau': 'Palau', 'Republic of South Africa': 'South Africa',
  'Republic of The Marshall Islands': 'Marshall Islands', 'Republic of the Niger': 'Niger', 'Samoa, Independent State Of': 'Samoa',
  'Serbia, Republic of': 'Serbia', 'Slovak Republic': 'Slovakia', 'Socialist Republic of Vietnam': 'Vietnam', 'Solomons, The': 'Solomon Islands',
  'Somalia, Democratic Republic of': 'Somalia', 'South Sudan, Republic Of': 'South Sudan', 'St. Kitts-Nevis': 'St. Kitts and Nevis',
  Surinam: 'Suriname', Swaziland: 'Eswatini', 'The Netherlands': 'Netherlands', 'The Netherlands Antilles': 'Netherlands Antilles',
  'Togo, Republic of': 'Togo', 'Trinidad and Tobago, Republic of': 'Trinidad and Tobago', Turkey: 'Türkiye',
  'United Kingdom and Overseas Territories': 'United Kingdom', 'United Republic of Tanzania': 'Tanzania',
  'United States of America': 'United States', 'Yemen, Republic of': 'Yemen',
};

export const ALL = 'All nationalities';
export const countries: Record<string, Row> = Object.fromEntries(
  Object.entries(d.countries)
    .map(([k, v]) => [NAMES[k] ?? k, v] as const)
    .sort(([x], [y]) => (x === ALL ? -1 : y === ALL ? 1 : x.localeCompare(y, 'en'))),
);
export const recentPakistan = d.recent.Pakistan;

/** Whole-number share. Null under 100 decisions, where rounding to 5 and chance swamp it. */
export const share = (a: number | null, p: number | null) => (a === null || p === null || p < 100 ? null : Math.round((100 * a) / p));
export const shareOf = (name: string, year: string) => {
  const i = YEARS.indexOf(year);
  return share(countries[name].a[i], countries[name].p[i]);
};
export const n = (x: number | null) => (x === null ? 'Under 5' : x.toLocaleString('en-CA'));
/** Nationalities with at least this many decisions this year are ranked. */
export const RANK_MIN = 1000;
export const ranked = Object.entries(countries)
  .filter(([k, r]) => k !== ALL && (r.p[YEARS.length - 1] ?? 0) >= RANK_MIN)
  .map(([k, r]) => ({ name: k, decided: r.p[YEARS.length - 1]!, approved: r.a[YEARS.length - 1]!, pct: (100 * r.a[YEARS.length - 1]!) / r.p[YEARS.length - 1]! }))
  .sort((x, y) => y.pct - x.pct);
