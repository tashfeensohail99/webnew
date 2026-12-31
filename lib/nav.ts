/**
 * The site's information architecture.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * WHY THIS FILE EXISTS, AND THE RULE THAT GOVERNS IT
 *
 * The site is deliberately BROAD and EVERGREEN. An earlier version was scoped
 * narrowly around the firm's recent case mix, which was a mistake: the mix
 * changes, and a site built around last quarter's clients is stale the moment it
 * ships. Someone arriving with a spousal sponsorship question should find a
 * spousal sponsorship page, whether or not that is this month's busy service.
 *
 * EVERGREEN IS DEFINED STRUCTURALLY, NOT NUMERICALLY. Pages explain who a
 * programme is for, what it requires in kind, and how the process runs. They
 * carry NO volatile numbers — no fees, no draw cut-offs, no processing times, no
 * quotas, no per-country approval rates. Those are exactly the facts that go
 * stale fastest AND that get invented most easily, and this project has already
 * had to remove a fabricated approval-rate statistic once. Volatile facts link
 * out to the official source instead of being copied here.
 *
 * That rule is what makes broad coverage safe. Without it, breadth is just
 * surface area for being wrong.
 * ─────────────────────────────────────────────────────────────────────────────
 *
 * STATUS. Nothing renders in the menu until the page exists. `planned` entries
 * are the build queue, kept here so the intended shape is visible and so nobody
 * has to reconstruct it. The site has never shipped a dead link and should not
 * start now.
 */

export type NavStatus = 'live' | 'planned';

export type NavItem = {
  href: string;
  label: string;
  status: NavStatus;
  /** One line, shown in the mega-menu under wider entries. */
  blurb?: string;
};

export type NavGroup = {
  label: string;
  /** Optional landing page for the whole section. */
  href?: string;
  status: NavStatus;
  columns: { heading?: string; items: NavItem[] }[];
};

export const NAV: NavGroup[] = [
  {
    // "Immigration Programs" was 190px on one line and the single biggest cause
    // of the header wrapping onto two rows. It also said nothing: every group in
    // this menu is an immigration programme. "Canada PR" is 107px and names the
    // outcome the visitor actually wants.
    label: 'Canada PR',
    href: '/canada-immigration-from-pakistan',
    status: 'live',
    columns: [
      {
        heading: 'Express Entry',
        items: [
          { href: '/express-entry', label: 'Express Entry overview', status: 'live' },
          { href: '/express-entry/draws', label: 'Latest Express Entry draws', status: 'live', blurb: 'Every round and cut-off, from IRCC’s data' },
          { href: '/express-entry/federal-skilled-worker', label: 'Federal Skilled Worker', status: 'live' },
          { href: '/express-entry/canadian-experience-class', label: 'Canadian Experience Class', status: 'live' },
          { href: '/express-entry/federal-skilled-trades', label: 'Federal Skilled Trades', status: 'live' },
          { href: '/express-entry/category-based-draws', label: 'Category-based draws', status: 'live' },
          { href: '/express-entry/noc-codes', label: 'NOC codes and TEER', status: 'live', blurb: 'Pakistani job titles matched to their codes' },
          { href: '/express-entry/credential-assessment', label: 'Credential assessment (ECA)', status: 'live' },
        ],
      },
      {
        heading: 'Provincial Nominee Programs',
        items: [
          { href: '/pnp', label: 'How the PNP works', status: 'live' },
          { href: '/pnp/ontario', label: 'Ontario (OINP)', status: 'live' },
          { href: '/pnp/british-columbia', label: 'British Columbia (BC PNP)', status: 'live' },
          { href: '/pnp/alberta', label: 'Alberta (AAIP)', status: 'live' },
          { href: '/pnp/saskatchewan', label: 'Saskatchewan (SINP)', status: 'live' },
          { href: '/pnp/manitoba', label: 'Manitoba (MPNP)', status: 'live' },
          { href: '/pnp/nova-scotia', label: 'Nova Scotia (NSNP)', status: 'live' },
          { href: '/pnp/new-brunswick', label: 'New Brunswick (NBPNP)', status: 'live' },
          { href: '/pnp/prince-edward-island', label: 'Prince Edward Island (PEI PNP)', status: 'live' },
          { href: '/pnp/newfoundland-labrador', label: 'Newfoundland & Labrador (NLPNP)', status: 'live' },
        ],
      },
      {
        // Family sponsorship used to live here as the third column. It is a
        // major service and was two hovers deep, so it is now its own group.
        heading: 'Other permanent routes',
        items: [
          { href: '/canada-immigration-from-pakistan', label: 'Immigrating from Pakistan: start here', status: 'live' },
          { href: '/canada-immigration-from-pakistan/visa-fees', label: 'Canada visa fees and times', status: 'live' },
          { href: '/canada-immigration-from-pakistan/police-certificate', label: 'Police character certificate', status: 'live' },
          { href: '/canada-immigration-from-pakistan/medical-exam', label: 'Medical exam in Pakistan', status: 'live' },
          { href: '/canada-immigration-from-pakistan/biometrics', label: 'Biometrics in Pakistan', status: 'live' },
          { href: '/canada-immigration-from-pakistan/pr-card-residency', label: 'Keeping your PR from Pakistan', status: 'live' },
          { href: '/canada-immigration-from-pakistan/mofa-lahore', label: 'MOFA attestation in Lahore', status: 'live' },
          { href: '/canada-immigration-from-pakistan/nadra-frc', label: 'NADRA family certificate (FRC)', status: 'live' },
          { href: '/canada-immigration-from-pakistan/ibcc-attestation', label: 'IBCC offices and attestation', status: 'live' },
          { href: '/canada-immigration-from-pakistan/hec-degree-attestation', label: 'HEC degree attestation', status: 'live' },
          { href: '/embassies/us-embassy-islamabad', label: 'US embassy, Islamabad', status: 'live' },
          { href: '/embassies/german-embassy-islamabad', label: 'German embassy, Islamabad', status: 'live' },
          { href: '/embassies/japan-embassy-islamabad', label: 'Japan embassy, Islamabad', status: 'live' },
          { href: '/embassies/uae-embassy-islamabad', label: 'UAE embassy, Islamabad', status: 'live' },
          { href: '/embassies/saudi-embassy-islamabad', label: 'Saudi embassy, Islamabad', status: 'live' },
          { href: '/canada-immigration-from-pakistan/karachi', label: 'Applying from Karachi', status: 'live' },
          { href: '/canada-immigration-statistics-pakistan', label: 'Pakistan to Canada: official figures', status: 'live', blurb: 'Yearly counts from IRCC’s own tables' },
          { href: '/atlantic-immigration-program', label: 'Atlantic Immigration Program', status: 'live' },
          { href: '/rural-community-immigration', label: 'Rural & northern immigration', status: 'live' },
          { href: '/caregivers', label: 'Caregiver routes', status: 'live' },
          { href: '/business-immigration', label: 'Business & investment', status: 'live' },
          { href: '/quebec-immigration', label: 'Quebec programs', status: 'live' },
        ],
      },
    ],
  },

  {
    label: 'Work',
    href: '/work-permits',
    status: 'live',
    columns: [
      {
        heading: 'With an employer',
        items: [
          { href: '/work-permits/canada-work-visa-pakistan', label: 'Canada work visa: price and jobs', status: 'live' },
          { href: '/work-permits/lmia', label: 'LMIA-based work permits', status: 'live' },
          { href: '/work-permits/global-talent-stream', label: 'Global Talent Stream', status: 'live' },
          { href: '/work-permits/intra-company-transfer', label: 'Intra-company transfer', status: 'live' },
          { href: '/work-permits/post-graduation', label: 'Post-graduation work permit', status: 'live' },
          { href: '/work-permits/caregivers', label: 'Caregiver work permits', status: 'live' },
        ],
      },
      {
        heading: 'Without a Canadian employer',
        items: [
          { href: '/work-permit-canada', label: 'C11 work permit', status: 'live', blurb: 'Run your own business — no job offer or LMIA' },
          { href: '/work-permit-canada/c10', label: 'C10 work permit', status: 'live', blurb: 'A job that brings a significant benefit to Canada' },
          { href: '/work-permit-canada/business-plan', label: 'C11 business plan', status: 'live' },
          { href: '/work-permit-canada/processing-time', label: 'C11 and C10 time and cost', status: 'live' },
          { href: '/work-permit-canada/refusals', label: 'C11 refusals', status: 'live' },
          { href: '/work-permits/lmia-exempt', label: 'LMIA-exempt work permits', status: 'live' },
          { href: '/work-permits/spousal-open-work-permit', label: 'Spousal open work permit', status: 'live' },
          { href: '/work-permits/international-experience-canada', label: 'International Experience Canada', status: 'live' },
          { href: '/work-permits/bridging-open-work-permit', label: 'Bridging open work permit', status: 'live' },
        ],
      },
    ],
  },

  {
    label: 'Study',
    href: '/study-in-canada',
    status: 'live',
    columns: [
      {
        heading: 'Getting there',
        items: [
          { href: '/study-in-canada/study-permit', label: 'Canadian study permit', status: 'live' },
          { href: '/study-in-canada/provincial-attestation-letter', label: 'Provincial attestation letter', status: 'live' },
          { href: '/study-in-canada/designated-learning-institutions', label: 'Designated learning institutions', status: 'live' },
          { href: '/study-in-canada/proof-of-funds', label: 'Proving your funds', status: 'live' },
          { href: '/study-in-canada/refusals', label: 'Study permit refusals', status: 'live' },
          { href: '/study-visa-ratio-pakistan', label: 'Study visa ratio by country', status: 'live' },
          { href: '/study-visa-ratio-pakistan/uk', label: 'UK student visa ratio', status: 'live' },
          { href: '/study-visa-ratio-pakistan/australia', label: 'Australia student visa ratio', status: 'live' },
        ],
      },
      {
        heading: 'While you are there, and after',
        items: [
          { href: '/study-in-canada/working-while-studying', label: 'Working while studying', status: 'live' },
          { href: '/study-in-canada/study-permit-extension', label: 'Extending a study permit', status: 'live' },
          { href: '/work-permits/post-graduation', label: 'Post-graduation work permit', status: 'live' },
          { href: '/study-in-canada/bringing-family', label: 'Bringing your family', status: 'live' },
          { href: '/study-in-canada/study-to-permanent-residence', label: 'From study to permanent residence', status: 'live' },
        ],
      },
    ],
  },

  {
    // Promoted out of "Immigration Programs" column 3. Sponsorship is a whole
    // service line and someone arriving to bring their spouse over should not
    // have to guess that it lives under a generic programmes menu.
    //
    // The second column deliberately crosses service boundaries: a person
    // asking "how do I get my family here" does not know or care that a Super
    // Visa is a visitor route and a spousal open work permit is a work route.
    // Those pages are reachable from their home groups too — nothing is moved,
    // only additionally surfaced where the question is actually asked.
    label: 'Family',
    href: '/family-sponsorship',
    status: 'live',
    columns: [
      {
        heading: 'Sponsor a relative',
        items: [
          { href: '/family-sponsorship', label: 'How sponsorship works', status: 'live' },
          { href: '/family-sponsorship/spouse-partner', label: 'Spouse or partner', status: 'live' },
          { href: '/family-sponsorship/parents-grandparents', label: 'Parents & grandparents', status: 'live' },
          { href: '/family-sponsorship/dependent-children', label: 'Dependent children', status: 'live' },
        ],
      },
      {
        heading: 'Bring family temporarily',
        items: [
          { href: '/visitor-visa/super-visa', label: 'Super Visa for parents & grandparents', status: 'live' },
          { href: '/work-permits/spousal-open-work-permit', label: 'Spousal open work permit', status: 'live' },
          { href: '/study-in-canada/bringing-family', label: 'Bringing family while you study', status: 'live' },
          { href: '/visitor-visa/invitation-letter', label: 'Invitation letters', status: 'live' },
        ],
      },
    ],
  },

  {
    label: 'Visit',
    href: '/canada-visit-visa',
    status: 'live',
    columns: [
      {
        heading: 'Visit Canada',
        items: [
          { href: '/canada-visit-visa', label: 'Canada visit visa', status: 'live' },
          { href: '/canada-visit-visa/processing-time', label: 'Visit visa processing time', status: 'live' },
          { href: '/canada-visa-ratio-pakistan', label: 'Canada visa ratio for Pakistan', status: 'live' },
          { href: '/canada-visa-from-uae', label: 'Applying from the UAE', status: 'live' },
          { href: '/canada-visa-from-saudi-arabia', label: 'Applying from Saudi Arabia', status: 'live' },
          { href: '/canada-visa-from-gulf', label: 'From Qatar, Kuwait, Oman, Bahrain', status: 'live' },
          { href: '/visitor-visa/super-visa', label: 'Super Visa for parents & grandparents', status: 'live' },
          { href: '/visitor-visa/eta', label: 'Electronic Travel Authorisation', status: 'live' },
          { href: '/visitor-visa/extension', label: 'Visitor record: extend a visit', status: 'live' },
          { href: '/visitor-visa/business-visitor', label: 'Business visitors', status: 'live' },
          { href: '/visitor-visa/invitation-letter', label: 'Invitation letters', status: 'live' },
          { href: '/visitor-visa/bank-statement', label: 'Bank statements and cover letter', status: 'live' },
        ],
      },
      {
        heading: 'Visit other countries',
        items: [
          { href: '/visit-visa', label: 'Visa prices, all countries', status: 'live' },
          { href: '/visit-visa-ratio-pakistan', label: 'Visit visa ratio by country', status: 'live' },
          { href: '/uk/visit-visa-pakistan', label: 'UK visit visa', status: 'live' },
          { href: '/uk/visa-tracking-pakistan', label: 'UK visa tracking', status: 'live' },
          { href: '/usa/visit-visa-pakistan', label: 'USA visit visa', status: 'live' },
          { href: '/visit-visa/turkey', label: 'Turkey visit visa', status: 'live' },
          { href: '/visit-visa/australia', label: 'Australia visit visa', status: 'live' },
          { href: '/visit-visa/japan', label: 'Japan visit visa', status: 'live' },
          { href: '/free-visa-pakistan', label: 'Free and lottery visas: what is real', status: 'live' },
        ],
      },
      {
        heading: 'Visit Europe',
        items: [
          { href: '/europe/easiest-schengen-visa-pakistan', label: 'Easiest Schengen visa', status: 'live' },
          { href: '/europe/schengen-visa-pakistan', label: 'Schengen visa', status: 'live' },
          { href: '/europe/germany-visa-pakistan', label: 'Germany visa', status: 'live' },
          { href: '/europe/italy-visa-pakistan', label: 'Italy visa', status: 'live' },
          { href: '/europe/france-visa-pakistan', label: 'France visa', status: 'live' },
          { href: '/europe/spain-visit-visa-pakistan', label: 'Spain visit visa', status: 'live' },
          { href: '/europe/switzerland-visit-visa-pakistan', label: 'Switzerland visit visa', status: 'live' },
          { href: '/europe/portugal-visa-pakistan', label: 'Portugal visa', status: 'live' },
          { href: '/europe/greece-visa-pakistan', label: 'Greece visa', status: 'live' },
          { href: '/europe/finland-visa-pakistan', label: 'Finland visa', status: 'live' },
          { href: '/europe/latvia-visa-pakistan', label: 'Latvia visa', status: 'live' },
          { href: '/embassies/european-embassies-in-pakistan', label: 'European embassies in Pakistan', status: 'live' },
        ],
      },
    ],
  },

  {
    label: 'Refused?',
    href: '/canada-visa-refused',
    status: 'live',
    columns: [
      {
        items: [
          { href: '/canada-visa-refused', label: 'What to do after a refusal', status: 'live' },
          { href: '/refusals/visitor-visa-appeal', label: 'Visitor visa refused: can you appeal?', status: 'live' },
          { href: '/usa/214b-refusal', label: 'US visa refused: 214(b)', status: 'live' },
          { href: '/refusals/gcms-notes', label: 'GCMS notes (the officer’s notes)', status: 'live' },
          { href: '/refusals/reconsideration', label: 'Reconsideration requests', status: 'live' },
          { href: '/refusals/judicial-review', label: 'Judicial review', status: 'live' },
          { href: '/refusals/re-applying', label: 'Re-applying after a refusal', status: 'live' },
          { href: '/refusals/misrepresentation', label: 'Misrepresentation findings', status: 'live' },
        ],
      },
    ],
  },

  {
    label: 'Tools',
    href: '/tools',
    status: 'live',
    columns: [
      {
        heading: 'Calculators',
        items: [
          { href: '/tools/processing-times', label: 'Processing times by country', status: 'live' },
          { href: '/tools/visa-approval-rates', label: 'Visa approval rate by country', status: 'live' },
          { href: '/tools/crs-calculator', label: 'Express Entry CRS calculator', status: 'live' },
          { href: '/tools/fsw-67-calculator', label: 'FSW 67-point calculator', status: 'live' },
          { href: '/tools/citizenship-calculator', label: 'Citizenship residency calculator', status: 'planned' },
          { href: '/tools/clb-converter', label: 'Language score to CLB converter', status: 'live' },
        ],
      },
      {
        heading: 'Eligibility checks',
        items: [
          { href: '/tools/work-permit-eligibility', label: 'Work permit without a job offer', status: 'live' },
          { href: '/tools/visit-visa-refusal-risk', label: 'Visit visa refusal risk', status: 'live' },
          { href: '/tools/super-visa-eligibility', label: 'Super Visa eligibility', status: 'planned' },
          { href: '/tools/refusal-decoder', label: 'Refusal letter decoder', status: 'planned' },
        ],
      },
    ],
  },

  {
    label: 'About',
    href: '/about',
    status: 'live',
    columns: [
      {
        items: [
          { href: '/about', label: 'About the firm', status: 'live' },
          { href: '/about/our-team', label: 'Our people', status: 'live' },
          { href: '/canadian-immigration-lawyer-pakistan', label: 'How to check a lawyer in Pakistan', status: 'live' },
          { href: '/updates', label: 'Latest updates & videos', status: 'live' },
          { href: '/blog', label: 'Blog', status: 'live' },
          { href: '/fees', label: 'Fees', status: 'live' },
          { href: '/no-guarantee-policy', label: 'No-guarantee policy', status: 'live' },
          { href: '/book-consultation', label: 'Book a consultation', status: 'live' },
          { href: '/immigration-consultant-lahore', label: 'Lahore office', status: 'live' },
          { href: '/immigration-consultant-islamabad', label: 'Islamabad office', status: 'live' },
        ],
      },
    ],
  },
];

/**
 * The four destinations the firm actually serves.
 *
 * These used to be a nav group called "Other countries", sitting seventh of
 * eight behind a hover menu, and it was the ONLY group with no landing page of
 * its own. Meanwhile the homepage hero leads with four flags — Canada, UK, USA,
 * Europe — so the site promised four destinations and then hid three of them
 * behind a vague label. That is an information-architecture contradiction, and
 * no amount of restyling the dropdown would have fixed it.
 *
 * So they stop being a menu item you have to find and become the site's SCOPE:
 * rendered as a persistent strip in the utility bar on every page, and pinned
 * above the accordion in the mobile drawer.
 *
 * Order matches the homepage DestinationGrid deliberately — two surfaces
 * disagreeing about which countries matter, and in what order, is exactly the
 * kind of drift that makes a site feel assembled rather than designed.
 */
export const DESTINATIONS: NavItem[] = [
  { href: '/canada-immigration-from-pakistan', label: 'Canada', status: 'live' },
  { href: '/uk', label: 'United Kingdom', status: 'live' },
  { href: '/usa', label: 'United States', status: 'live' },
  { href: '/europe', label: 'Europe', status: 'live' },
];

/** The three non-Canada destinations, for the "Not Canada?" line under each panel. */
export const OTHER_DESTINATIONS = DESTINATIONS.filter((d) => d.href !== '/canada-immigration-from-pakistan');

/**
 * Only what actually exists. The menu never renders a link to a 404.
 *
 * A group's own landing page ("All work permits →") is governed by the GROUP's
 * status, not by whether that href also appears as an item — hub pages are
 * usually not listed among their own children.
 */
export function liveNav(): NavGroup[] {
  return NAV.map((g) => ({
    ...g,
    href: g.status === 'live' ? g.href : undefined,
    columns: g.columns
      .map((c) => ({ ...c, items: c.items.filter((i) => i.status === 'live') }))
      .filter((c) => c.items.length > 0),
  })).filter((g) => g.columns.length > 0);
}

/** Every route the nav claims exists — used to keep the sitemap honest. */
export function liveHrefs(): string[] {
  const items = NAV.flatMap((g) => g.columns.flatMap((c) => c.items))
    .filter((i) => i.status === 'live')
    .map((i) => i.href);
  const hubs = NAV.filter((g) => g.status === 'live' && g.href).map((g) => g.href!);
  // DESTINATIONS is not part of NAV, so it must be added explicitly. Without
  // this line, retiring the "Other countries" group would silently drop /usa,
  // /uk and /europe from the sitemap — three real service pages de-indexed by a
  // navigation change.
  const destinations = DESTINATIONS.filter((d) => d.status === 'live').map((d) => d.href);
  return [...new Set([...hubs, ...items, ...destinations])].sort();
}

/** The build queue, in order. Useful for tracking how much of the IA is real. */
export function plannedPages(): NavItem[] {
  const seen = new Set<string>();
  return NAV.flatMap((g) => g.columns.flatMap((c) => c.items))
    .filter((i) => i.status === 'planned')
    .filter((i) => (seen.has(i.href) ? false : (seen.add(i.href), true)));
}

export function navCoverage(): { live: number; planned: number } {
  const all = NAV.flatMap((g) => g.columns.flatMap((c) => c.items));
  const uniq = new Map(all.map((i) => [i.href, i]));
  const items = [...uniq.values()];
  return {
    live: items.filter((i) => i.status === 'live').length,
    planned: items.filter((i) => i.status === 'planned').length,
  };
}
