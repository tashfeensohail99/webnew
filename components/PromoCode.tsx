import { OFFER } from '@/lib/offer';

/** The promo code, drawn as a gold ticket. The notches and the passing shine are in globals.css. */
export function PromoCode({ className = '' }: { className?: string }) {
  return (
    <span className={`promo-ticket inline-flex flex-col items-center justify-center whitespace-nowrap px-5 max-[360px]:px-3.5 sm:px-6 text-[#2a1a05] ${className}`}>
      <span className="text-[0.62rem] font-semibold uppercase leading-none tracking-[0.16em]">Promo code</span>
      <strong className="mt-1 text-lg font-bold leading-none tracking-[0.1em]">{OFFER.code}</strong>
    </span>
  );
}
