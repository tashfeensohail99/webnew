'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { PromoCode } from '@/components/PromoCode';
import { WhatsAppGlyph } from '@/components/WhatsAppCta';
import { OFFER, offerIsOn } from '@/lib/offer';

/**
 * The New Year banner across the top of the homepage: a family setting off on one side,
 * fireworks over Toronto on the other. It is in the page's HTML at a fixed height, so
 * nothing moves when it loads. The browser checks the date as well, because a saved copy
 * of the page can be a few hours old on the day the offer ends.
 *
 * The pictures are our own drawings (public/offer, made by scripts/build-offer-art.py).
 * They move for about twelve seconds and then rest, and not at all for people who asked
 * their device for less movement. data-nosnippet keeps a price
 * offer out of the text Google shows for the homepage.
 */
export function OfferBar({ href }: { href: string }) {
  const [on, setOn] = useState(true);
  useEffect(() => setOn(offerIsOn()), []);
  if (!on) return null;

  return (
    <aside aria-label={OFFER.name} data-nosnippet="" className="offer-sky relative overflow-hidden text-[#fff]">
      <div className="relative mx-auto flex max-w-7xl flex-col px-3 sm:px-4 lg:h-36 lg:flex-row lg:items-center lg:justify-center lg:gap-8">
        <div className="flex items-end gap-2 lg:contents">
          <img
            src="/offer/new-year-family-cutout.svg"
            alt=""
            width={540}
            height={418}
            className="!h-[6.6rem] !w-auto shrink-0 self-end sm:!h-32 lg:!h-[8.6rem] lg:self-end"
          />
          <div className="min-w-0 self-center py-3 lg:py-0">
            <p className="text-sm font-semibold text-[#ffd98e]">Happy New Year!</p>
            <p className="mt-0.5 font-serif text-[1.45rem] leading-[1.12] max-[360px]:text-[1.2rem] sm:text-3xl">
              {OFFER.percent}% off our fee <span className="lg:block">on all services</span>
            </p>
            <p className="mt-1.5 text-xs leading-snug text-[#e9e3ff] sm:text-sm">
              Until {OFFER.lastDayText}.{' '}
              <Link href={OFFER.termsPath} prefetch={false} className="whitespace-nowrap underline underline-offset-2">
                Offer terms
              </Link>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 pb-3.5 lg:pb-0">
          <PromoCode className="h-12 shrink-0" />
          <a
            href={href}
            rel="noopener"
            className="offer-glow inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full px-4 text-[0.95rem] font-semibold text-[#fff] [background-image:linear-gradient(180deg,#1b9a4e,#157a3d)] lg:flex-none lg:px-6"
          >
            <WhatsAppGlyph className="h-5 w-5 shrink-0" />
            <span className="whitespace-nowrap sm:hidden">Send code</span>
            <span className="hidden sm:inline">Use it on WhatsApp</span>
          </a>
        </div>
        <img
          src="/offer/new-year-toronto.svg"
          alt=""
          width={560}
          height={418}
          className="hidden shrink-0 self-end lg:block lg:!h-[8.6rem] lg:!w-auto"
        />
      </div>
    </aside>
  );
}
