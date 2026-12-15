/**
 * The homepage's picture on phones: a dusk Toronto skyline, with the flags of
 * Pakistan and Canada (official proportions) and a plane flying between them. Drawn for this site; it traces no photo and
 * uses no stock art.
 *
 * It is inline so that phones download no image here. The photo it stands in for
 * was the page's largest paint and the last slow item in Search Console's mobile
 * report (Dec 2026). Desktops keep the photo. Decorative, so hidden from screen
 * readers, and it makes no claim about an office or staff. Keep it small: it is
 * sent with every homepage visit.
 */
export function HeroSkyline({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMin slice" aria-hidden="true" focusable="false" className={className}>
      <defs>
        <linearGradient id="hs-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#12294a" />
          <stop offset=".45" stopColor="#3d4d78" />
          <stop offset=".78" stopColor="#b9808a" />
          <stop offset="1" stopColor="#f0bd78" />
        </linearGradient>
        <linearGradient id="hs-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9936f" />
          <stop offset=".35" stopColor="#4c527a" />
          <stop offset="1" stopColor="#12294a" />
        </linearGradient>
        <radialGradient id="hs-sun">
          <stop offset="0" stopColor="#ffe3a8" stopOpacity=".95" />
          <stop offset="1" stopColor="#ffe3a8" stopOpacity="0" />
        </radialGradient>
        <pattern id="hs-win" width="5" height="7" patternUnits="userSpaceOnUse">
          <path d="M1 1.5h1.4v2H1zM3.4 4.6h1v1.6h-1z" fill="#f6cf85" />
        </pattern>
        <linearGradient id="hs-gold">
          <stop offset="0" stopColor="#fbe7b4" />
          <stop offset="1" stopColor="#a97f35" />
        </linearGradient>
        <linearGradient id="hs-fold">
          <stop offset="0" stopColor="#000" stopOpacity=".22" />
          <stop offset=".2" stopColor="#fff" stopOpacity=".26" />
          <stop offset=".48" stopColor="#000" stopOpacity=".2" />
          <stop offset=".74" stopColor="#fff" stopOpacity=".24" />
          <stop offset="1" stopColor="#000" stopOpacity=".16" />
        </linearGradient>
      </defs>
      <path fill="url(#hs-sky)" d="M0 0h400v167H0z" />
      <circle cx="196" cy="164" r="92" fill="url(#hs-sun)" />
      <path fill="#5a608a" opacity=".75" d="M0 166V128h20V166zM18 166V122h4.8v-6h6.4v6h4.8V166zM36 166V132h22V166zM60 166V116l7-8 7 8V166zM76 166V124h24V166zM102 166V118h4.8v-6h6.4v6h4.8V166zM120 166V126h20V166zM142 166V104h16V166zM160 166V128l11-8 11 8V166zM262 166V108h18V166zM282 166V102h6v-6h8v6h6V166zM304 166V114h16V166zM322 166V112l11-8 11 8V166zM346 166V120h16V166zM364 166V116h5.4v-6h7.2v6h5.4V166zM382 166V126h18V166z" />
      <g transform="translate(54 46)">
        <path fill="url(#hs-gold)" d="M-2.6-5h2.2v125h-2.2z" /><circle cx="-1.5" cy="-7" r="2.6" fill="#f3d48f" />
        <path fill="#01411c" d="M0 -0C4.4 -0.5 8.8 -1.2 13.2 -1.5C17.6 -1.8 22 -1.6 26.4 -0.9C30.8 -0.3 35.2 0.9 39.6 1.7C44 2.5 48.4 2.9 52.8 2.4C57.2 1.8 61.6 0.4 66 -1V43C61.6 44.4 57.2 45.8 52.8 46.4C48.4 46.9 44 46.5 39.6 45.7C35.2 44.9 30.8 43.7 26.4 43.1C22 42.4 17.6 42.2 13.2 42.5C8.8 42.8 4.4 43.5 0 44z" />
        <path fill="#fff" d="M0 -0C5.5 -0.6 11 -1.5 16.5 -1.6V42.4C11 42.5 5.5 43.4 0 44z" />
        <g fill="#fff" transform="translate(41.2 2) skewY(9.1) translate(-41.2 0)">
          <circle cx="41.2" cy="22" r="13.2" />
          <circle cx="44.7" cy="18.9" r="12.1" fill="#01411c" />
          <path d="M51.1 13.2L49.5 16L51.6 18.4L48.5 17.7L46.9 20.5L46.6 17.3L43.4 16.6L46.4 15.3L46.1 12.1L48.2 14.5z" />
        </g>
        <path fill="url(#hs-fold)" d="M0 -0C4.4 -0.5 8.8 -1.2 13.2 -1.5C17.6 -1.8 22 -1.6 26.4 -0.9C30.8 -0.3 35.2 0.9 39.6 1.7C44 2.5 48.4 2.9 52.8 2.4C57.2 1.8 61.6 0.4 66 -1V43C61.6 44.4 57.2 45.8 52.8 46.4C48.4 46.9 44 46.5 39.6 45.7C35.2 44.9 30.8 43.7 26.4 43.1C22 42.4 17.6 42.2 13.2 42.5C8.8 42.8 4.4 43.5 0 44z" />
      </g>
      <g transform="translate(264 44)">
        <path fill="url(#hs-gold)" d="M-2.6-5h2.2v125h-2.2z" /><circle cx="-1.5" cy="-7" r="2.6" fill="#f3d48f" />
        <path fill="#fff" d="M0 -0C4.2 -0.4 8.4 -0.8 12.6 -1.1C16.8 -1.5 21 -1.7 25.1 -1.6C29.3 -1.6 33.5 -1.2 37.7 -0.6C41.9 -0.1 46.1 0.7 50.3 1.4C54.5 2 58.7 2.5 62.9 2.6C67 2.7 71.2 2.4 75.4 1.7C79.6 1 83.8 -0 88 -1V43C83.8 44 79.6 45 75.4 45.7C71.2 46.4 67 46.7 62.9 46.6C58.7 46.5 54.5 46 50.3 45.4C46.1 44.7 41.9 43.9 37.7 43.4C33.5 42.8 29.3 42.4 25.1 42.4C21 42.3 16.8 42.5 12.6 42.9C8.4 43.2 4.2 43.6 -0 44z" />
        <path fill="#d52b1e" d="M0 -0C3.7 -0.3 7.3 -0.7 11 -1C14.7 -1.3 18.3 -1.6 22 -1.6V42.4C18.3 42.4 14.7 42.7 11 43C7.3 43.3 3.7 43.7 0 44zM66 2.6C69.7 2.5 73.3 2.1 77 1.4C80.7 0.8 84.3 -0.1 88 -1V43C84.3 43.9 80.7 44.8 77 45.4C73.3 46.1 69.7 46.5 66 46.6z" />
        <path fill="#d52b1e" transform="translate(44 0.3) skewY(9.3) translate(-44 0) translate(44 22) scale(.39) translate(-64 -50)" d="M64 8l-5.5 10.3c-.6 1.1-1.7 1-2.9.4l-4-2.1 3 15.8c.6 2.9-1.4 2.9-2.4 1.7l-6.9-7.7-1.1 3.9c-.1.5-.7 1.1-1.6.9l-8.8-1.8 2.3 8.4c.5 1.9.9 2.7-.5 3.2l-3.1 1.5 15 12.2c.6.5.9 1.3.7 2.1l-1.3 4.3 14.2-1.6c.4 0 .9.4.9 1l-.4 14.6h2.6l-.4-14.6c0-.6.4-1 .9-1l14.2 1.6-1.3-4.3c-.2-.8.1-1.6.7-2.1l15-12.2-3.1-1.5c-1.4-.5-1-1.3-.5-3.2l2.3-8.4-8.8 1.8c-.9.2-1.5-.4-1.6-.9l-1.1-3.9-6.9 7.7c-1 1.2-3 1.2-2.4-1.7l3-15.8-4 2.1c-1.2.6-2.3.7-2.9-.4z" />
        <path fill="url(#hs-fold)" d="M0 -0C4.2 -0.4 8.4 -0.8 12.6 -1.1C16.8 -1.5 21 -1.7 25.1 -1.6C29.3 -1.6 33.5 -1.2 37.7 -0.6C41.9 -0.1 46.1 0.7 50.3 1.4C54.5 2 58.7 2.5 62.9 2.6C67 2.7 71.2 2.4 75.4 1.7C79.6 1 83.8 -0 88 -1V43C83.8 44 79.6 45 75.4 45.7C71.2 46.4 67 46.7 62.9 46.6C58.7 46.5 54.5 46 50.3 45.4C46.1 44.7 41.9 43.9 37.7 43.4C33.5 42.8 29.3 42.4 25.1 42.4C21 42.3 16.8 42.5 12.6 42.9C8.4 43.2 4.2 43.6 -0 44z" />
      </g>
      <path fill="#142745" d="M-2 166V140h16V166zM12 166V138l9-8 9 8V166zM34 166V142h14V166zM50 166V128h5.4v-6h7.2v6h5.4V166zM72 166V136h14V166zM90 166V126h20V166zM114 166V146l7-8 7 8V166zM130 166V124h4.8v-6h6.4v6h4.8V166zM150 166V134h18V166zM246 166V122h16V166zM264 166V110h6v-6h8v6h6V166zM288 166V126h14V166zM304 166V120l10-8 10 8V166zM328 166V130h16V166zM346 166V124h6v-6h8v6h6V166zM370 166V134h14V166zM386 166V124h16V166z" />
      <path fill="url(#hs-win)" opacity=".85" d="M-2 166V140h16V166zM12 166V138l9-8 9 8V166zM34 166V142h14V166zM50 166V128h5.4v-6h7.2v6h5.4V166zM72 166V136h14V166zM90 166V126h20V166zM114 166V146l7-8 7 8V166zM130 166V124h4.8v-6h6.4v6h4.8V166zM150 166V134h18V166zM246 166V122h16V166zM264 166V110h6v-6h8v6h6V166zM288 166V126h14V166zM304 166V120l10-8 10 8V166zM328 166V130h16V166zM346 166V124h6v-6h8v6h6V166zM370 166V134h14V166zM386 166V124h16V166z" />
      <path fill="#1b3152" d="M178 166q0-17 21-17t21 17z" />
      <path fill="none" stroke="#8fa0c4" strokeWidth=".8" d="M184 160q15-11 30 0M191 153q8 5 8 13M207 153q-8 5-8 13" />
      <path fill="#0f2039" d="M223.6 166l2.9-68h3l2.9 68zM220 92q8-7 16 0l-2 8q-6 4-12 0zM226.8 88l.6-18h1.2l.6 18zM227.6 70l.4-32 .4 32zM225 76h6l-1 4h-4z" />
      <path fill="#f6cf85" d="M222 94h12v1.6h-12z" />
      <path fill="url(#hs-water)" d="M0 166h400v74H0z" />
      <path stroke="#ffdf9e" strokeWidth="1.3" strokeLinecap="round" opacity=".6" d="M170 173h52M182 180h30M160 187h44M188 195h24M54 174h16M128 176h14M268 174h18M308 179h14M352 173h16M92 183h12M330 189h10M36 188h10" />
      <path fill="none" stroke="#f3d48f" strokeWidth="2" strokeLinecap="round" strokeDasharray=".1 6.2" d="M60 34C110 8 205 4 258 32" />
      <path fill="#fff" transform="translate(163 14) scale(.95)" d="M12 0c0 .9-1 1.4-2.2 1.4H4.6L-1.4 9h-2.4l2.7-7.6h-5.2L-8.6 4.4h-1.9L-9.2 0l-1.3-4.4h1.9l2.3 3h5.2L-3.8-9h2.4l6 7.6h5.2C11-1.4 12-.9 12 0z" />
    </svg>
  );
}
