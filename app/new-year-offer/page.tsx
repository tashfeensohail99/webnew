import type { Metadata } from 'next';
import Link from 'next/link';
import { PromoCode } from '@/components/PromoCode';
import { Prose } from '@/components/ui';
import { WhatsAppCta } from '@/components/WhatsAppCta';
import { OFFER, offerIsOn } from '@/lib/offer';

/** Re-read every six hours, so the page says the offer has ended without a new release. */
export const revalidate = 21600;

/**
 * The terms behind the promo code. Kept out of Google and the sitemap: it is a short-lived
 * page, and the homepage bar and the welcome card both link to it. Not in lib/routes.ts.
 */
export const metadata: Metadata = {
  title: 'New Year Offer: 50% Off Our Fee',
  description: 'What the promo code NEW YEAR gives you, who can use it, and when it ends.',
  alternates: { canonical: OFFER.termsPath },
  robots: { index: false, follow: true },
};

export default function NewYearOfferPage() {
  const on = offerIsOn();
  return (
    <>
      <section className="offer-sky relative overflow-hidden text-[#fff]">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 pb-14 pt-8 sm:pt-12 lg:grid-cols-[1fr_1.15fr] lg:gap-12 lg:py-20">
          <div className="lg:order-2">
            <img
              src="/offer/new-year-family.svg"
              alt="A happy family with suitcases and balloons under New Year fireworks, with Toronto behind them"
              width={1200}
              height={600}
              className="w-full rounded-3xl bg-[#2c2f6b] shadow-[0_30px_70px_-25px_rgba(0,0,0,0.7)] ring-1 ring-[#ffd98e]/40"
            />
          </div>
          <div>
            <p className="font-semibold text-[#ffd98e]">{on ? 'Happy New Year!' : OFFER.name}</p>
            <h1 className="display-1 mt-3 lg:!text-[3.1rem]">
              {on ? `${OFFER.percent}% off our fee on all services` : 'The New Year offer has ended'}
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-[#e9e3ff]">
              {on
                ? `Is this the year for your family’s dream? Use the promo code on a new agreement signed by ${OFFER.lastDayText}.`
                : `It ran until ${OFFER.lastDayText}. The first consultation is still free.`}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              {on ? <PromoCode className="h-14" /> : null}
              <WhatsAppCta
                intent={{
                  service: 'GENERAL',
                  page: 'new-year-offer',
                  message: on ? OFFER.waMessage : 'Hi, I’d like to speak with your team.',
                }}
              >
                {on ? 'Send the code on WhatsApp' : 'Ask us on WhatsApp'}
              </WhatsAppCta>
            </div>
          </div>
        </div>
      </section>

      <Prose>
        <h2>How to use it</h2>
        <ol>
          <li>Send us the code {OFFER.code} on WhatsApp, or give it to us by phone or at our office.</li>
          <li>Tell us about your case. This costs nothing.</li>
          <li>We tell you the reduced fee before you decide, and it is written in your agreement.</li>
          <li>Sign the agreement by {OFFER.lastDayText}.</li>
        </ol>

        <h2>What is included</h2>
        <ul>
          <li>
            <strong>All our services</strong>, for Canada, the UK, the USA and Europe.
          </li>
          <li>
            <strong>Our own fee.</strong> You pay half of it, and each payment stage is halved too.
          </li>
        </ul>

        <h2>What is not included</h2>
        <ul>
          <li>
            <strong>Government fees</strong> and other outside costs, such as fingerprints, medical tests and
            translations. We do not set them and cannot reduce them.
          </li>
          <li>
            <strong>Agreements we had already prepared or signed</strong> before {OFFER.startsText}.
          </li>
        </ul>

        <h2>It does not change the decision</h2>
        <p>
          A visa officer decides every application, and nobody can guarantee the result. Read our{' '}
          <Link href="/no-guarantee-policy">no-guarantee policy</Link>.
        </p>
      </Prose>
    </>
  );
}
