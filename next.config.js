/**
 * The old WordPress site is a cloned shop-theme demo carrying another firm's
 * branding alongside its theme's demo pages. Only the URLs that are genuinely
 * ours are worth their PageRank; everything else is left to 404 rather than
 * redirected — bulk-redirecting unrelated pages to the homepage reads to Google
 * as a soft 404 and transfers nothing. (Search Console, 2026-10-29: none of the
 * ~216 legacy 404s has an external link pointing at it.)
 *
 * [oldPath, newPath] — one hop each, no chains.
 *
 * EVERY TARGET MUST BE A PAGE THAT EXISTS. A redirect into a 404 is worse than
 * no redirect: it burns the old URL's equity and dead-ends a real person who
 * clicked a Google result. So entries point at the deepest page built SO FAR,
 * and get re-pointed to their spoke as each one ships — see PENDING below.
 */
const LEGACY_REDIRECTS = [
  // Merged on the owner's decision, 9 November 2026.
  ['/visitor-visa', '/canada-visit-visa'],
  ['/immigration-programs', '/canada-immigration-from-pakistan'],
  ['/what-is-c11-entrepreneur-work-permit', '/work-permit-canada'],
  ['/the-canadian-c11-work-permit-everything-you-need-to-know', '/work-permit-canada'],
  ['/what-is-judicial-review', '/refusals/judicial-review'],
  // The C10 article became the C10 service page on 1 January 2027.
  ['/blog/c10-visa-canada', '/work-permit-canada/c10'],
  ['/reasons-behind-visa-rejection', '/canada-visa-refused'],
  ['/canada-immigration', '/'],
  ['/canadian-programs', '/'],
  ['/migrate-to-canada-from-dubai-and-be-a-part-of-a-vibrant-culture', '/'],
  ['/migrate-to-canada-from-uae-in-2022', '/'],
  ['/best-immigration-lawyers-in-pakistan', '/canadian-immigration-lawyer-pakistan'],
  ['/enquiry-consultation', '/book-consultation'],
  ['/privacy-policy-2', '/privacy'],
  // The full slugs of these two posts aren't recorded anywhere (Search Console
  // truncates them), so match on the stem.
  ['/how-to-raise-your-express-entry-crs-score:rest(.*)', '/tools/crs-calculator'],
  ['/importance-of-crs-for-canadian-immigration:rest(.*)', '/tools/crs-calculator'],
  // Old articles whose topic a live page now covers, from Search Console's 404
  // list on 10 November 2026, approved by the owner. Each goes to the page on its
  // own topic, never the homepage, for the reason in the note above.
  ['/dual-intent-in-canadian-immigration', '/canada-visit-visa'],
  ['/crucial-facts-about-financing-proof', '/study-in-canada/proof-of-funds'],
  ['/the-role-of-visa-and-immigration-lawyers-in-canadian-immigration', '/canadian-immigration-lawyer-pakistan'],
  ['/what-is-intra-company-transfer', '/work-permits/intra-company-transfer'],
  ['/the-best-canadian-immigration-programs', '/canada-immigration-from-pakistan'],
  ['/immigration-point-system-for-canada', '/tools/crs-calculator'],
  ['/video/labour-market-impact-assessment-how-you-can-get-yourself-a-work-permit-through-this-route', '/work-permits/lmia'],
  ['/create-a-job-for-yourself-in-canada', '/work-permit-canada'],
  ['/how-to-invest-in-a-business-and-immigrate-to-canada', '/business-immigration'],
  ['/citizenship-by-investment/investing-in-canada', '/business-immigration'],
  ['/canadian-immigration/investing-in-canada', '/business-immigration'],
  ['/citizenship-by-investment/judicial-review', '/refusals/judicial-review'],
  ['/citizenship-by-investment/entrepreneur', '/business-immigration'],
  ['/canadian-immigration/global-skilled-strategy', '/work-permits/global-talent-stream'],
  ['/united-states-of-america', '/usa'],
  ['/united-states-of-america/us-eb5-immigrant-investor-program', '/usa'],
  ['/united-kingdom', '/uk'],
  ['/united-kingdom/united-kingdom-expansion-worker', '/uk'],
  ['/portugal-golden-visa-program', '/europe'],
  ['/steps-to-prepare-a-pr-application', '/canada-immigration-from-pakistan'],
  ['/how-to-qualify-for-the-start-up-visa', '/business-immigration'],
  ['/video/owner-operator-immigration-business-immigration-series-1english-version', '/business-immigration'],
  ['/employment-openings-in-canada', '/work-permits'],
  // Two more from Search Console's 404 list on 24 November 2026, by the same
  // rule. The second slug is cut short in WordPress itself, not in the report.
  ['/invite-your-family-to-canada-while-studying', '/study-in-canada/bringing-family'],
  ['/everyone-desires-a-secure-healthy-tomorrow-for-their-family-children-but-how-far-will-you-go-to-achieve-it-the-applicant-filed-for-permanent-residence-in-canada-which-was-refused-by-a-visa-offi', '/refusals/judicial-review'],
];

/**
 * PENDING — add these back the moment their target page ships:
 *   /approved-cases                       → /success-stories
 *   /reasons-behind-visa-rejection        → a common-refusal-reasons spoke
 */

/** @type {import('next').NextConfig} */
/**
 * Security headers on every response (batch 31, 15 Dec 2026).
 *
 * The content policy is deliberately narrow: it stops other sites framing our
 * pages, plug-ins and a changed <base>, and says nothing about scripts. A script
 * policy would have to allow the Meta pixel, YouTube and Next's inline scripts, and
 * a mistake there would silently break the pixel or the consultation form.
 *
 * HSTS covers this host only. `includeSubDomains` is left out because nobody has
 * checked that every subdomain answers over HTTPS, and browsers remember the rule
 * for as long as max-age says (180 days).
 */
const SECURITY_HEADERS = [
  { key: 'Strict-Transport-Security', value: 'max-age=15552000' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Content-Security-Policy', value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'" },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Styles go inside the page instead of in a separate file. Phones showed a blank
  // screen until that file arrived (measured 15 Dec 2026). Experimental in Next 15:
  // re-check the first paint after a Next upgrade.
  experimental: { inlineCss: true },
  // NOTE: `output: 'standalone'` was removed. Railway builds this with Railpack
  // (there is no Dockerfile) and starts it with `next start`, which warns and
  // misbehaves under standalone output — the runtime served a stale build. If a
  // Docker image is reintroduced, re-add standalone AND set the start command to
  // `node .next/standalone/server.js`, copying public/ and .next/static in.
  typescript: { ignoreBuildErrors: true },
  eslint: { ignoreDuringBuilds: true },
  // Keep the HTML off long-lived CDN caches. Next's default for fully static
  // pages is `s-maxage=31536000`, which Railway's edge honoured for a year and
  // made deploys appear not to land. Revalidate hourly, serve stale briefly.
  async headers() {
    return [
      { source: '/:path*', headers: SECURITY_HEADERS },
      {
        // Everything except the build's own files. From 22 Oct to Dec 2026 this rule
        // covered those too, so phones re-checked every font, script and style file
        // on each page view. Their names change with every build, so Next's own
        // one-year immutable rule is right for them.
        source: '/((?!_next/static/).*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400' },
        ],
      },
      // Photos and the logo keep their names when replaced, so a week, not a year.
      // Give a replacement photo a new file name and it shows at once.
      ...['/home/:file*', '/team/:file*', '/logo.:ext(webp|png)'].map((source) => ({
        source,
        headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }],
      })),
    ];
  },

  // Crawlers and older browsers request /favicon.ico directly, whatever the
  // <link rel="icon"> says. Serve the generated app/icon.tsx PNG there rather
  // than a 404 (which was also the console error Lighthouse flagged).
  async rewrites() {
    return [{ source: '/favicon.ico', destination: '/icon' }];
  },

  async redirects() {
    // permanent:true emits 308, not 301. Google treats the two identically for
    // ranking signals, and 308 additionally preserves the request method — so
    // this is correct, just not the status people expect to see.
    //
    // www → the main address. Both hosts are attached to the Railway service,
    // so without this the whole site answers twice. The canonical tags already
    // point at the main address; this makes visitors and links land there too.
    // Legacy paths requested on www go straight to their final page — still one
    // hop, per the rule above. Query strings are carried through by Next.
    const MAIN = 'https://tashfeenimmigrationsolutions.com';
    const WWW = [{ type: 'host', value: 'www.tashfeenimmigrationsolutions.com' }];
    return [
      ...LEGACY_REDIRECTS.map(([source, destination]) => ({
        source,
        has: WWW,
        destination: `${MAIN}${destination}`,
        permanent: true,
      })),
      { source: '/:path*', has: WWW, destination: `${MAIN}/:path*`, permanent: true },
      ...LEGACY_REDIRECTS.map(([source, destination]) => ({
        source,
        destination,
        permanent: true,
      })),
      // The New Year offer was withdrawn on 29 December 2026. Its page is gone; old links
      // land on the fees page. Temporary, so the address stays free for a later offer.
      { source: '/new-year-offer', destination: '/fees', permanent: false },
    ];
  },
};

module.exports = nextConfig;
