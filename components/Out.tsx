import type { ReactNode } from 'react';

/** The link style used inside body text. */
export const textLink = 'font-semibold text-accent-500 link-underline';

/** A link to an official source, opened in a new tab. */
export function Out({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} rel="noopener noreferrer" target="_blank" className={textLink}>
      {children}
    </a>
  );
}
