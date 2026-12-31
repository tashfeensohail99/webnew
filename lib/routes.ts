/**
 * The route table — one list, feeding both the sitemap and any nav that needs it.
 *
 * `reviewed` is the date a human last checked the page's CONTENT. It is
 * deliberately NOT the build timestamp, and an edit nobody has reviewed does not
 * move it. So: when a person has checked a page, bump its date here.
 *
 * The sitemap's lastmod and the WebPage dateModified answer a different question,
 * when the page last changed. Those come from lib/lastmod.json, which is built
 * from git by scripts/build-lastmod.mjs.
 */
export type Route = {
  path: string;
  /** ISO date a human last reviewed the content. */
  reviewed: string;
  /** Relative importance within THIS site. Not a ranking lever — a crawl hint. */
  priority: number;
  changeFrequency: 'daily' | 'weekly' | 'monthly' | 'yearly';
  /** Figures compiled from an official source, with no human review to claim. The structured data then omits lastReviewed and reviewedBy. */
  dataPage?: boolean;
};

export const ROUTES: Route[] = [
  { path: '/', reviewed: '2026-10-22', priority: 1.0, changeFrequency: 'monthly' },

  // Money pages. Ordered by what the business actually sells.
  { path: '/work-permit-canada', reviewed: '2026-12-31', priority: 0.9, changeFrequency: 'monthly' },
  // C11 spokes — the two questions the hub raises and cannot answer in full.
  { path: '/work-permit-canada/c10', reviewed: '2026-12-16', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/work-permit-canada/business-plan', reviewed: '2026-10-23', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/work-permit-canada/refusals', reviewed: '2026-10-23', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/canada-visa-refused', reviewed: '2026-07-17', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/canada-visit-visa', reviewed: '2026-12-31', priority: 0.8, changeFrequency: 'monthly' },

  // Linked from every page's footer, and the position the whole brand rests on.
  { path: '/no-guarantee-policy', reviewed: '2026-07-17', priority: 0.6, changeFrequency: 'yearly' },

  // Destinations. Rules here change often — these need re-checking, not re-writing.
  { path: '/usa', reviewed: '2026-10-24', priority: 0.8, changeFrequency: 'weekly' },
  { path: '/uk', reviewed: '2026-12-31', priority: 0.8, changeFrequency: 'weekly' },
  { path: '/europe', reviewed: '2026-07-17', priority: 0.8, changeFrequency: 'weekly' },
  // Written 17 Nov 2026 from Danish official pages with dated SIRI figures; no human review to claim yet.
  { path: '/europe/denmark-startup-visa', reviewed: '2026-11-17', priority: 0.7, changeFrequency: 'monthly', dataPage: true },
  // Batch 27, 22 Nov 2026: new guide, no human review to claim yet.
  { path: '/europe/denmark-visit-visa', reviewed: '2026-11-22', priority: 0.7, changeFrequency: 'monthly', dataPage: true },
  // Batch 38, 16 Dec 2026: official fees and figures, from lib/abroad-fees.ts. Re-check monthly.
  { path: '/europe/schengen-visa-pakistan', reviewed: '2026-12-31', priority: 0.8, changeFrequency: 'monthly', dataPage: true },
  { path: '/europe/italy-visa-pakistan', reviewed: '2026-12-16', priority: 0.8, changeFrequency: 'monthly', dataPage: true },
  { path: '/uk/visa-fees-pakistan', reviewed: '2026-12-31', priority: 0.8, changeFrequency: 'monthly', dataPage: true },
  // Batch 48, 20 Dec 2026: new guide, no human review to claim yet. Statistics next due late Feb 2027.
  { path: '/uk/visit-visa-pakistan', reviewed: '2026-12-31', priority: 0.9, changeFrequency: 'monthly', dataPage: true },
  // Batch 50, 28 Dec 2026: new guide, no human review to claim yet. Figures in lib/us-visas.ts, re-check monthly.
  { path: '/usa/visit-visa-pakistan', reviewed: '2026-12-31', priority: 0.9, changeFrequency: 'monthly', dataPage: true },
  // Batch 51, 28 Dec 2026: the owner confirmed the firm sells these. Figures in lib/visit-fees.ts, re-check monthly. No human review to claim yet.
  { path: '/visit-visa/turkey', reviewed: '2027-01-01', priority: 0.8, changeFrequency: 'monthly', dataPage: true },
  { path: '/visit-visa/australia', reviewed: '2026-12-28', priority: 0.8, changeFrequency: 'monthly', dataPage: true },
  { path: '/visit-visa/japan', reviewed: '2026-12-28', priority: 0.8, changeFrequency: 'monthly', dataPage: true },
  { path: '/europe/spain-visit-visa-pakistan', reviewed: '2026-12-28', priority: 0.8, changeFrequency: 'monthly', dataPage: true },
  { path: '/europe/switzerland-visit-visa-pakistan', reviewed: '2026-12-28', priority: 0.8, changeFrequency: 'monthly', dataPage: true },
  // Batch 56, 31 Dec 2026. Germany's facts are in lib/visit-fees.ts; the time page reads IRCC live; the appeal page rests on IRCC and Federal Court pages.
  { path: '/europe/germany-visa-pakistan', reviewed: '2026-12-31', priority: 0.8, changeFrequency: 'monthly', dataPage: true },
  { path: '/canada-visit-visa/processing-time', reviewed: '2026-12-31', priority: 0.9, changeFrequency: 'weekly', dataPage: true },
  { path: '/refusals/visitor-visa-appeal', reviewed: '2026-12-31', priority: 0.8, changeFrequency: 'monthly', dataPage: true },
  // Batch 59, 1 Jan 2027: from the keyword research of 31 December. Official pages only; Schengen figures in lib/schengen-pk.ts. Re-check monthly.
  { path: '/europe/latvia-visa-pakistan', reviewed: '2026-12-31', priority: 0.8, changeFrequency: 'monthly', dataPage: true },
  { path: '/europe/finland-visa-pakistan', reviewed: '2026-12-31', priority: 0.8, changeFrequency: 'monthly', dataPage: true },
  { path: '/europe/netherlands-visa-pakistan', reviewed: '2026-12-31', priority: 0.8, changeFrequency: 'monthly', dataPage: true },
  { path: '/europe/sweden-visa-pakistan', reviewed: '2026-12-31', priority: 0.8, changeFrequency: 'monthly', dataPage: true },
  { path: '/europe/portugal-visa-pakistan', reviewed: '2026-12-31', priority: 0.8, changeFrequency: 'monthly', dataPage: true },
  { path: '/europe/greece-visa-pakistan', reviewed: '2026-12-31', priority: 0.8, changeFrequency: 'monthly', dataPage: true },
  { path: '/europe/france-visa-pakistan', reviewed: '2026-12-31', priority: 0.8, changeFrequency: 'monthly', dataPage: true },
  { path: '/europe/belgium-visa-pakistan', reviewed: '2026-12-31', priority: 0.8, changeFrequency: 'monthly', dataPage: true },
  { path: '/europe/easiest-schengen-visa-pakistan', reviewed: '2026-12-31', priority: 0.9, changeFrequency: 'monthly', dataPage: true },
  { path: '/embassies/european-embassies-in-pakistan', reviewed: '2026-12-31', priority: 0.8, changeFrequency: 'monthly', dataPage: true },
  { path: '/visit-visa', reviewed: '2026-12-31', priority: 0.8, changeFrequency: 'monthly', dataPage: true },
  { path: '/visit-visa-ratio-pakistan', reviewed: '2026-12-31', priority: 0.9, changeFrequency: 'monthly', dataPage: true },
  { path: '/study-visa-ratio-pakistan/uk', reviewed: '2026-12-31', priority: 0.8, changeFrequency: 'monthly', dataPage: true },
  { path: '/study-visa-ratio-pakistan/australia', reviewed: '2026-12-31', priority: 0.8, changeFrequency: 'monthly', dataPage: true },
  { path: '/uk/visa-tracking-pakistan', reviewed: '2026-12-31', priority: 0.8, changeFrequency: 'monthly', dataPage: true },
  { path: '/work-permit-canada/processing-time', reviewed: '2026-12-31', priority: 0.8, changeFrequency: 'weekly', dataPage: true },
  { path: '/usa/214b-refusal', reviewed: '2026-12-31', priority: 0.8, changeFrequency: 'monthly', dataPage: true },
  { path: '/free-visa-pakistan', reviewed: '2026-12-31', priority: 0.8, changeFrequency: 'monthly', dataPage: true },
  { path: '/study-visa-ratio-pakistan', reviewed: '2026-12-31', priority: 0.8, changeFrequency: 'monthly', dataPage: true },

  // Trust. The team page is the highest-value page on the site once it has names.
  { path: '/about', reviewed: '2026-10-28', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/about/our-team', reviewed: '2026-07-17', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/book-consultation', reviewed: '2026-07-17', priority: 0.7, changeFrequency: 'monthly' },
  // Cost is the first thing this market searches and the last thing it answers.
  { path: '/fees', reviewed: '2026-12-20', priority: 0.7, changeFrequency: 'monthly' },
  // The blog index. Posts add themselves to the sitemap from lib/blog.ts.
  { path: '/blog', reviewed: '2026-10-23', priority: 0.7, changeFrequency: 'weekly' },
  // Rebuilt hourly from the YouTube feed (ISR), so 'daily' is the honest value.
  { path: '/updates', reviewed: '2026-10-23', priority: 0.7, changeFrequency: 'daily' },

  // Local search: "immigration consultant in Lahore / Islamabad". Each office's
  // NAP comes from site.offices, the same record the LocalBusiness JSON-LD uses.
  { path: '/immigration-consultant-lahore', reviewed: '2026-10-22', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/immigration-consultant-islamabad', reviewed: '2026-10-22', priority: 0.8, changeFrequency: 'monthly' },
  // "Best Canadian immigration lawyer in Pakistan": answered with IRCC's rule on
  // authorised representatives and the registers to check, not a self-ranking.
  { path: '/canadian-immigration-lawyer-pakistan', reviewed: '2026-10-29', priority: 0.9, changeFrequency: 'monthly' },

  // Free tools. High priority: they are the entry point most people search for,
  // and they qualify a lead better than any brochure page can.
  { path: '/tools', reviewed: '2026-07-18', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/tools/work-permit-eligibility', reviewed: '2026-07-18', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/tools/visit-visa-refusal-risk', reviewed: '2026-07-18', priority: 0.9, changeFrequency: 'monthly' },
  // IRCC's times for every country, read every six hours (ISR); history in public/data/ircc-times.json.
  { path: '/tools/processing-times', reviewed: '2026-12-16', priority: 0.9, changeFrequency: 'weekly', dataPage: true },
  // IRCC's finalized and approved counts by nationality, from lib/ircc-approvals.json. Refresh monthly with scripts/ircc-approvals.py.
  { path: '/tools/visa-approval-rates', reviewed: '2027-01-01', priority: 0.9, changeFrequency: 'monthly', dataPage: true },
  { path: '/canada-visa-ratio-pakistan', reviewed: '2027-01-01', priority: 0.9, changeFrequency: 'monthly', dataPage: true },
  // Applying from the Gulf: live times (ISR), centres and police certificates read 16 Dec 2026.
  { path: '/canada-visa-from-uae', reviewed: '2026-12-16', priority: 0.8, changeFrequency: 'weekly', dataPage: true },
  { path: '/canada-visa-from-saudi-arabia', reviewed: '2026-12-16', priority: 0.8, changeFrequency: 'weekly', dataPage: true },
  { path: '/canada-visa-from-gulf', reviewed: '2026-12-16', priority: 0.7, changeFrequency: 'weekly', dataPage: true },
  { path: '/canada-immigration-from-pakistan/karachi', reviewed: '2026-12-16', priority: 0.7, changeFrequency: 'monthly', dataPage: true },
  // Highest search volume of the three. changeFrequency is honest: IRCC can move the
  // grid by ministerial instruction, so this page genuinely does need re-checking.
  { path: '/tools/crs-calculator', reviewed: '2026-07-20', priority: 0.9, changeFrequency: 'weekly' },

  // ── Programme coverage ──────────────────────────────────────────────────
  // Broad by design. Someone arriving with a spousal sponsorship question should
  // find a spousal sponsorship page whether or not that is this month's busy
  // service — see the note at the top of lib/nav.ts.
  // The "start here" map for the audience's single biggest search.
  { path: '/canada-immigration-from-pakistan', reviewed: '2026-10-23', priority: 0.9, changeFrequency: 'monthly' },
  // The three practical steps nearly every file from Pakistan goes through —
  // each built from IRCC's own pages, with IRCC's links for anything that moves.
  { path: '/canada-immigration-from-pakistan/police-certificate', reviewed: '2026-12-31', priority: 0.8, changeFrequency: 'monthly', dataPage: true },
  { path: '/canada-immigration-from-pakistan/medical-exam', reviewed: '2026-10-23', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/canada-immigration-from-pakistan/biometrics', reviewed: '2026-10-23', priority: 0.8, changeFrequency: 'monthly' },
  // Batch 27, 22 Nov 2026: new guide, no human review to claim yet.
  { path: '/canada-immigration-from-pakistan/pr-card-residency', reviewed: '2026-11-22', priority: 0.7, changeFrequency: 'monthly', dataPage: true },
  // Official fees and times, from lib/official-fees.ts. Re-check monthly.
  { path: '/canada-immigration-from-pakistan/visa-fees', reviewed: '2026-12-31', priority: 0.8, changeFrequency: 'monthly', dataPage: true },
  // From MOFA's own pages, which contradict each other in places. Re-check monthly.
  { path: '/canada-immigration-from-pakistan/mofa-lahore', reviewed: '2026-12-16', priority: 0.8, changeFrequency: 'monthly', dataPage: true },
  { path: '/canada-immigration-from-pakistan/nadra-frc', reviewed: '2026-12-30', priority: 0.8, changeFrequency: 'monthly', dataPage: true },
  { path: '/canada-immigration-from-pakistan/ibcc-attestation', reviewed: '2026-12-31', priority: 0.8, changeFrequency: 'monthly', dataPage: true },
  { path: '/canada-immigration-from-pakistan/hec-degree-attestation', reviewed: '2026-12-31', priority: 0.8, changeFrequency: 'monthly', dataPage: true },
  { path: '/embassies/us-embassy-islamabad', reviewed: '2026-12-31', priority: 0.7, changeFrequency: 'monthly', dataPage: true },
  { path: '/embassies/german-embassy-islamabad', reviewed: '2026-12-31', priority: 0.7, changeFrequency: 'monthly', dataPage: true },
  { path: '/embassies/japan-embassy-islamabad', reviewed: '2026-12-30', priority: 0.7, changeFrequency: 'monthly', dataPage: true },
  { path: '/embassies/uae-embassy-islamabad', reviewed: '2026-12-30', priority: 0.7, changeFrequency: 'monthly', dataPage: true },
  { path: '/embassies/saudi-embassy-islamabad', reviewed: '2026-12-30', priority: 0.7, changeFrequency: 'monthly', dataPage: true },
  // IRCC's counts for Pakistani citizens, from lib/ircc-pakistan.json. Refreshed by hand with scripts/ircc-figures.py.
  { path: '/canada-immigration-statistics-pakistan', reviewed: '2026-11-09', priority: 0.7, changeFrequency: 'monthly', dataPage: true },
  { path: '/express-entry', reviewed: '2026-07-20', priority: 0.9, changeFrequency: 'monthly' },
  // Read hourly from IRCC's rounds feed (ISR) — a new round can land any weekday.
  { path: '/express-entry/draws', reviewed: '2026-10-23', priority: 0.9, changeFrequency: 'daily' },
  { path: '/express-entry/federal-skilled-worker', reviewed: '2026-07-20', priority: 0.8, changeFrequency: 'monthly' },
  // Batch 27, 22 Nov 2026: new guide, no human review to claim yet.
  { path: '/express-entry/noc-codes', reviewed: '2026-11-22', priority: 0.7, changeFrequency: 'monthly', dataPage: true },
  // Batch 27, 22 Nov 2026: new guide, no human review to claim yet.
  { path: '/express-entry/credential-assessment', reviewed: '2026-11-22', priority: 0.7, changeFrequency: 'monthly', dataPage: true },
  { path: '/express-entry/canadian-experience-class', reviewed: '2026-07-20', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/express-entry/federal-skilled-trades', reviewed: '2026-07-20', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/pnp', reviewed: '2026-07-20', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/family-sponsorship', reviewed: '2026-07-20', priority: 0.8, changeFrequency: 'monthly' },

  { path: '/study-in-canada', reviewed: '2026-07-20', priority: 0.8, changeFrequency: 'monthly' },

  // Batch 50, 28 Dec 2026: new guide, no human review to claim yet. Fees from lib/official-fees.ts, time live from IRCC (ISR).
  { path: '/work-permits/canada-work-visa-pakistan', reviewed: '2026-12-28', priority: 0.9, changeFrequency: 'weekly', dataPage: true },
  { path: '/work-permits', reviewed: '2026-07-20', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/work-permits/lmia', reviewed: '2026-07-20', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/work-permits/lmia-exempt', reviewed: '2026-07-20', priority: 0.8, changeFrequency: 'monthly' },

  { path: '/visitor-visa/super-visa', reviewed: '2026-12-31', priority: 0.8, changeFrequency: 'monthly' },

  { path: '/refusals/gcms-notes', reviewed: '2026-12-31', priority: 0.8, changeFrequency: 'monthly' },

  // Wave 2 programme coverage. Structural pages — no volatile numbers, so these
  // age slowly and the reviewed date means something.
  { path: '/atlantic-immigration-program', reviewed: '2026-07-20', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/business-immigration', reviewed: '2026-12-31', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/caregivers', reviewed: '2026-07-20', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/express-entry/category-based-draws', reviewed: '2026-07-20', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/family-sponsorship/dependent-children', reviewed: '2026-07-20', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/family-sponsorship/parents-grandparents', reviewed: '2026-07-20', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/family-sponsorship/spouse-partner', reviewed: '2026-07-20', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/pnp/alberta', reviewed: '2026-07-20', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/pnp/british-columbia', reviewed: '2026-07-20', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/pnp/manitoba', reviewed: '2026-07-20', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/pnp/new-brunswick', reviewed: '2026-07-20', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/pnp/newfoundland-labrador', reviewed: '2026-07-20', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/pnp/nova-scotia', reviewed: '2026-07-20', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/pnp/ontario', reviewed: '2026-07-20', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/pnp/prince-edward-island', reviewed: '2026-07-20', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/pnp/saskatchewan', reviewed: '2026-07-20', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/quebec-immigration', reviewed: '2026-07-20', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/refusals/judicial-review', reviewed: '2026-07-20', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/refusals/misrepresentation', reviewed: '2026-07-20', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/refusals/re-applying', reviewed: '2026-12-31', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/refusals/reconsideration', reviewed: '2026-12-31', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/rural-community-immigration', reviewed: '2026-07-20', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/study-in-canada/bringing-family', reviewed: '2026-07-20', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/study-in-canada/designated-learning-institutions', reviewed: '2026-07-20', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/study-in-canada/proof-of-funds', reviewed: '2026-07-20', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/study-in-canada/provincial-attestation-letter', reviewed: '2026-07-20', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/study-in-canada/refusals', reviewed: '2026-07-20', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/study-in-canada/study-permit', reviewed: '2026-07-20', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/study-in-canada/study-permit-extension', reviewed: '2026-12-31', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/study-in-canada/study-to-permanent-residence', reviewed: '2026-07-20', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/study-in-canada/working-while-studying', reviewed: '2026-07-20', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/visitor-visa/business-visitor', reviewed: '2026-07-20', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/visitor-visa/eta', reviewed: '2026-07-20', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/visitor-visa/extension', reviewed: '2026-12-31', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/visitor-visa/invitation-letter', reviewed: '2027-01-01', priority: 0.7, changeFrequency: 'monthly' },
  // Batch 27, 22 Nov 2026: new guide, no human review to claim yet.
  { path: '/visitor-visa/bank-statement', reviewed: '2026-11-22', priority: 0.7, changeFrequency: 'monthly', dataPage: true },
  { path: '/work-permits/bridging-open-work-permit', reviewed: '2026-07-20', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/work-permits/caregivers', reviewed: '2026-07-20', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/work-permits/global-talent-stream', reviewed: '2026-07-20', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/work-permits/international-experience-canada', reviewed: '2026-07-20', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/work-permits/intra-company-transfer', reviewed: '2026-07-20', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/work-permits/post-graduation', reviewed: '2026-07-20', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/work-permits/spousal-open-work-permit', reviewed: '2026-07-20', priority: 0.7, changeFrequency: 'monthly' },

  { path: '/tools/clb-converter', reviewed: '2026-07-20', priority: 0.8, changeFrequency: 'monthly' },

  { path: '/tools/fsw-67-calculator', reviewed: '2026-07-20', priority: 0.8, changeFrequency: 'monthly' },

  // Boilerplate to a crawler, but they must exist and be reachable.
  { path: '/privacy', reviewed: '2026-07-17', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/terms', reviewed: '2026-07-17', priority: 0.3, changeFrequency: 'yearly' },
];
