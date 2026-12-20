'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PromoCode } from '@/components/PromoCode';
import { WhatsAppGlyph } from '@/components/WhatsAppCta';
import { OFFER, offerIsOn } from '@/lib/offer';

const SEEN = 'offer-seen';
const SCENE = '/offer/new-year-family.svg';
/** Long enough for the page itself to be seen first. */
const DELAY_MS = 1500;

/**
 * The New Year welcome message: a drawn scene of a family setting off for Canada, the promo
 * code and a WhatsApp button.
 *
 * On a computer it opens in the middle of the screen. On a phone it is a card along the
 * bottom that leaves the page readable and usable, on purpose: Google marks down phone
 * pages that open behind a full-screen pop-up, and most visitors are on phones.
 *
 * Shown once a day for each browser. The day is kept in the browser and never sent to us;
 * app/privacy/page.tsx says so. The picture is fetched only when the card is due.
 */
export function WelcomeOffer({ href }: { href: string }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDialogElement>(null);
  const shown = open && path !== OFFER.termsPath;

  useEffect(() => {
    if (!offerIsOn()) return;
    const today = new Date().toDateString();
    try {
      if (localStorage.getItem(SEEN) === today) return;
    } catch {
      // Storage is blocked: the card shows on each full page load.
    }
    new Image().src = SCENE;
    const timer = setTimeout(() => {
      setOpen(true);
      try {
        localStorage.setItem(SEEN, today);
      } catch {
        // As above.
      }
    }, DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const dialog = box.current;
    if (!shown || !dialog) return;
    if (window.matchMedia('(min-width: 640px)').matches) {
      // The browser keeps the keyboard inside and closes it on Escape.
      dialog.showModal();
      // Start on the message itself, not with a ring around the close button.
      dialog.focus();
      return;
    }
    // On a phone the page behind stays in use, so nothing takes the focus.
    dialog.setAttribute('open', '');
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [shown]);

  if (!shown) return null;
  const close = () => setOpen(false);

  return (
    <dialog
      ref={box}
      tabIndex={-1}
      onClose={close}
      onClick={(e) => e.target === e.currentTarget && close()}
      aria-labelledby="welcome-offer-title"
      data-nosnippet=""
      className="welcome-offer fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] top-auto z-[45] m-0 w-auto max-w-none overflow-hidden rounded-3xl bg-[#141f45] p-0 text-[#fff] shadow-[0_30px_80px_-20px_rgba(6,13,28,0.85)] outline-none ring-1 ring-[#ffd98e]/50 backdrop:bg-[#060d1c]/70 print:hidden sm:inset-0 sm:m-auto sm:h-fit sm:w-[38rem]"
    >
      <img
        src={SCENE}
        alt="A happy family with suitcases and balloons under New Year fireworks, with Toronto behind them"
        width={1200}
        height={600}
        className="!h-36 w-full max-[360px]:!h-28 bg-[#2c2f6b] object-cover object-[50%_78%] sm:!h-auto"
      />
      <button
        type="button"
        onClick={close}
        aria-label="Close the welcome message"
        className="absolute right-2 top-2 flex h-11 w-11 items-center justify-center rounded-full bg-[#0c1838]/70 text-[#fff] transition-colors hover:bg-[#0c1838]"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>

      <div className="offer-sky px-4 pb-4 pt-3 text-center sm:px-10 sm:pb-8 sm:pt-6">
        <p className="hidden text-base font-semibold text-[#ffd98e] sm:block">Happy New Year from Tashfeen Immigration!</p>
        <h2 id="welcome-offer-title" className="font-serif text-[1.35rem] leading-tight max-[360px]:text-[1.15rem] sm:mt-1 sm:text-[2.35rem] sm:leading-[1.1]">
          {OFFER.percent}% off our fee this New Year
        </h2>
        <p className="mx-auto hidden max-w-md text-base leading-relaxed text-[#e9e3ff] sm:mt-3 sm:block">
          Is this the year for your family’s dream? Visit, work, study or settle abroad: the offer covers all our services.
        </p>
        <div className="mt-2.5 flex items-center gap-2.5 sm:mt-6 sm:justify-center sm:gap-4">
          <PromoCode className="h-12 shrink-0 sm:h-14" />
          <a
            href={href}
            rel="noopener"
            onClick={close}
            className="offer-glow inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full px-3 text-[0.95rem] font-semibold text-[#fff] [background-image:linear-gradient(180deg,#1b9a4e,#157a3d)] sm:min-h-14 sm:flex-none sm:px-7 sm:text-base"
          >
            <WhatsAppGlyph />
            <span className="whitespace-nowrap sm:hidden">Send code</span>
            <span className="hidden sm:inline">Send the code on WhatsApp</span>
          </a>
        </div>
        <p className="mt-2.5 text-xs leading-snug text-[#e9e3ff] sm:mt-5 sm:text-[0.8rem]">
          New agreements signed by {OFFER.lastDayText}. Government fees are separate.{' '}
          <Link href={OFFER.termsPath} prefetch={false} className="whitespace-nowrap underline underline-offset-2">
            Offer terms
          </Link>
        </p>
      </div>
    </dialog>
  );
}
