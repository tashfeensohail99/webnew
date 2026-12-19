'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

/**
 * The code of the post whose link was followed. Links in our own posts on other sites end
 * in ?p=<code>; the code names the post, not the reader. It is held in memory until the
 * page is closed or reloaded, so a WhatsApp tap or a sent form can be credited to the post.
 */
let post = '';

/**
 * Counts page views, visits and taps on WhatsApp or the phone number, with no cookie
 * and nothing saved on the device (growth plan, approved by the owner 16 Dec 2026).
 *
 * Each event sends four things to /api/visit: the page, what happened, the kind of
 * site the visitor came from (its host name only, or a utm_source tag), and the
 * device's time-zone name, which tells us the region. A WhatsApp tap also sends the
 * button's own code, the one in its ready-made message. A "visit" is the first page
 * opened from outside this site. It cannot recognise the same person twice, so it
 * counts visits, not people. app/privacy/page.tsx says exactly this; change both
 * together.
 */
export function VisitCounter() {
  const path = usePathname() || '/';
  const landed = useRef(false);

  useEffect(() => {
    let host = '';
    let tag = '';
    let entry = false;
    if (!landed.current) {
      landed.current = true;
      try {
        host = document.referrer ? new URL(document.referrer).hostname : '';
      } catch {
        // An unreadable referrer counts as a direct visit.
      }
      const query = new URLSearchParams(window.location.search);
      tag = query.get('utm_source') ?? '';
      post = query.get('p') ?? '';
      entry = host !== window.location.hostname;
    }
    send({ event: entry ? 'visit' : 'view', path, host: entry ? host : '', tag: entry ? tag : '' });
  }, [path]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href^="https://wa.me/"],a[href^="tel:"]');
      if (!link) return;
      const path = window.location.pathname;
      if (link.protocol === 'tel:') return send({ event: 'phone', path });
      // Names the button (lib/wa.ts), not the person: everyone who taps it sends the same code.
      const button = /\[Ref: ([A-Z]{2,3}-[A-Z0-9]{4})\]/.exec(new URLSearchParams(link.search).get('text') ?? '')?.[1] ?? '';
      send({ event: 'whatsapp', path, button });
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  return null;
}

function send(data: Record<string, string>) {
  if (process.env.NODE_ENV !== 'production' || navigator.webdriver) return;
  let zone = '';
  try {
    zone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? '';
  } catch {
    // Old browsers: the region is simply unknown.
  }
  try {
    navigator.sendBeacon('/api/visit', JSON.stringify({ ...data, zone, post }));
  } catch {
    // Counting must never get in a visitor's way.
  }
}

/** Count a consultation form that the CRM accepted. */
export function countForm() {
  send({ event: 'form', path: window.location.pathname });
}
