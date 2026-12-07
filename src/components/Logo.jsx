'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** FlexStream IPTV mark: a teal tile with a white F whose middle bar ends in an amber play arrow. */
export function LogoMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="mi-logo__mark">
      <rect width="64" height="64" rx="14" fill="#0d8a7e" />
      <path fill="#fff" d="M18 15h30v8H27v7h8v8h-8v11h-9z" />
      <path fill="#f5b942" d="M38 27l13 7.5L38 42z" />
    </svg>
  );
}

/** FlexStream IPTV logo → homepage (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="mi-logo" aria-label="FlexStream IPTV home" onClick={onClick}>
      <LogoMark />
      <span className="mi-logo__text">
        <span className="mi-logo__name">Flex<span>Stream</span></span>
      </span>
    </Link>
  );
}
