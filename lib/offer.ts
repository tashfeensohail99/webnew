/**
 * The New Year offer, in one place: the homepage bar, the welcome card and the terms page
 * all read it. Owner's terms of 20 December 2026: half our own fee on every service, new
 * agreements only, until 15 January 2027. Each part switches itself off after the last day.
 *
 * Zara (the WhatsApp assistant) has the same terms in the CRM:
 * tafai, apps/backend/src/modules/service-prices/offer.ts. Change both together.
 */
export const OFFER = {
  name: 'New Year offer',
  code: 'NEW YEAR',
  percent: 50,
  startsText: '20 December 2026',
  lastDayText: '15 January 2027',
  /** The first moment after the offer: midnight in Pakistan. */
  endsAt: Date.parse('2027-01-16T00:00:00+05:00'),
  termsPath: '/new-year-offer',
  waMessage: 'Hi, I’d like to use the New Year offer. My promo code is NEW YEAR.',
} as const;

export const offerIsOn = (now = Date.now()): boolean => now < OFFER.endsAt;
