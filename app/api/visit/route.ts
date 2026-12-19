/**
 * Receives components/VisitCounter.tsx and writes one JSON line to the server log.
 *
 * Nothing about the visitor is kept: no IP address, no browser details, no cookie. The
 * browser's user-agent is looked at only to drop known robots, then forgotten. Every
 * field is checked against a fixed shape, so the log cannot be filled with anything
 * else. scripts/site-visits.mjs reads the lines back and adds them up.
 */
export const dynamic = 'force-dynamic';

const EVENTS = new Set(['visit', 'view', 'whatsapp', 'phone', 'form']);
// "Cubot" is a phone brand, not a robot.
const BOT = /(?<!cu)bot|crawl|spider|slurp|headless|lighthouse|preview|facebookexternalhit|whatsapp\/|python|curl|monitor/i;

/** Where a visit came from. Anything not named here is kept as its host name. */
const SOURCES: [string, RegExp][] = [
  ['Google', /(^|\.)google\.[a-z.]+$|^com\.google\.android\.|^google$/i],
  ['Bing', /(^|\.)bing\.com$/i],
  ['Other search', /(^|\.)(duckduckgo|yahoo|yandex|ecosia|brave|baidu)\.[a-z.]+$/i],
  ['Facebook', /(^|\.)(facebook|fb|messenger)\.com$|^fb$|^facebook$/i],
  ['Instagram', /(^|\.)instagram\.com$|^ig$|^instagram$/i],
  ['YouTube', /(^|\.)youtube\.com$|^youtu\.be$|^youtube$/i],
  ['WhatsApp', /(^|\.)(whatsapp\.com|wa\.me)$|^whatsapp$/i],
  ['TikTok', /(^|\.)tiktok\.com$|^tiktok$/i],
  ['LinkedIn', /(^|\.)(linkedin\.com|lnkd\.in)$|^linkedin$/i],
  ['X', /^(t\.co|x\.com|twitter\.com)$|^twitter$/i],
  ['AI tools', /(^|\.)(chatgpt|openai|perplexity|claude|deepseek|grok|meta)\.(com|ai)$|^gemini\.google\.com$|^copilot\.microsoft\.com$/i],
];

const text = (v: unknown, re: RegExp, max: number) => (typeof v === 'string' && v.length <= max && re.test(v) ? v : '');

export async function POST(req: Request) {
  const done = new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });
  const site = req.headers.get('sec-fetch-site');
  if (site && site !== 'same-origin') return done;
  if (BOT.test(req.headers.get('user-agent') ?? '')) return done;

  let d: Record<string, unknown>;
  try {
    const raw = await req.text();
    if (raw.length > 600) return done;
    d = JSON.parse(raw);
  } catch {
    return done;
  }
  const event = typeof d?.event === 'string' && EVENTS.has(d.event) ? d.event : '';
  const path = text(d?.path, /^\/[a-z0-9\-/]*$/, 140);
  if (!event || !path) return done;

  const line: Record<string, string> = { geo: 'site-visit', event, path, zone: text(d.zone, /^[A-Za-z_]+(\/[A-Za-z_+\-0-9]+){0,2}$/, 40) };
  // The code of the post whose link was followed (?p=fb1). It names our post, not the reader.
  const post = text(d.post, /^[a-z0-9-]+$/, 20);
  if (post && event !== 'view') line.post = post;
  // Which WhatsApp button was tapped: the code in its ready-made message.
  const button = text(d.button, /^[A-Z]{2,3}-[A-Z0-9]{4}$/, 8);
  if (button && event === 'whatsapp') line.button = button;
  if (event === 'visit') {
    const host = text(d.host, /^[a-z0-9.\-]+$/i, 100).toLowerCase();
    const tag = text(d.tag, /^[a-z0-9._\-]+$/i, 40).toLowerCase();
    // AI tools first: gemini.google.com would otherwise read as Google search.
    const named = (s: string) => (s ? [SOURCES[SOURCES.length - 1], ...SOURCES].find(([, re]) => re.test(s))?.[0] : undefined);
    line.source = named(tag) ?? named(host) ?? (tag || host || 'Direct or unknown');
  }
  console.log(JSON.stringify(line));
  return done;
}
