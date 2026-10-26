'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from 'react';
import { scrollToElement } from '@/lib/motion';
import { track } from '@/lib/analytics';

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  href: string;
  children: ReactNode;
  /** pre-select this service in the contact form */
  service?: string;
  /** analytics event name */
  event?: string;
  onNavigate?: () => void;
};

export const SERVICE_EVENT = 'px:service';

/**
 * Link that smooth-scrolls to on-page anchors ("/#about" while on "/"),
 * and falls back to normal Next.js navigation everywhere else.
 */
export function SmartLink({ href, children, service, event, onNavigate, onClick, ...rest }: Props) {
  const pathname = usePathname();
  const hashIndex = href.indexOf('#');
  const path = hashIndex >= 0 ? href.slice(0, hashIndex) || '/' : href;
  const hash = hashIndex >= 0 ? href.slice(hashIndex + 1) : '';
  const samePage = !!hash && path === pathname;

  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (event) track(event, { label: typeof children === 'string' ? children : href });
    if (service) window.dispatchEvent(new CustomEvent(SERVICE_EVENT, { detail: service }));
    onNavigate?.();
    if (!samePage || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const target = document.getElementById(hash);
    if (!target) return;
    e.preventDefault();
    scrollToElement(target);
    history.replaceState(null, '', `#${hash}`);
  };

  const finalHref = service && !samePage ? `${path}?service=${encodeURIComponent(service)}${hash ? `#${hash}` : ''}` : href;

  return (
    <Link href={finalHref} onClick={handle} {...rest}>
      {children}
    </Link>
  );
}
