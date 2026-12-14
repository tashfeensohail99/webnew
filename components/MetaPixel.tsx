import Script from 'next/script';

/**
 * Meta (Facebook) pixel, so the firm's ads are measured and can reach people who
 * read the site. Loads for everyone, on the owner's decision of 14 Dec 2026.
 *
 * It reports page views, taps on a WhatsApp or phone link (Contact) and a sent
 * consultation form (Lead, from LeadForm). Nothing else: `autoConfig` is off, so
 * Meta's script does not watch other buttons or read what is typed into forms.
 * app/privacy/page.tsx tells visitors exactly this; change both together.
 */
const PIXEL_ID = '1106027524695261';

export function MetaPixel() {
  if (process.env.NODE_ENV !== 'production') return null;
  return (
    <Script id="meta-pixel" strategy="afterInteractive">
      {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('set','autoConfig',false,'${PIXEL_ID}');
fbq('init','${PIXEL_ID}');
fbq('track','PageView');
document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href^="https://wa.me/"],a[href^="tel:"]');if(a)fbq('track','Contact',{content_category:a.protocol==='tel:'?'phone':'whatsapp'})},true);`}
    </Script>
  );
}

/** Tell the pixel that a consultation form was received. Safe when it is blocked. */
export function trackLead() {
  (window as unknown as { fbq?: (...args: unknown[]) => void }).fbq?.('track', 'Lead');
}
