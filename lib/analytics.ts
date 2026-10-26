// Analytics integration point. Events go to window.dataLayer (GTM / GA4 compatible)
// and to gtag when NEXT_PUBLIC_GA_ID is configured (see components/layout/Analytics.tsx).
type Props = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __pxReady?: boolean;
  }
}

export function track(event: string, props: Props = {}) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...props });
  if (typeof window.gtag === 'function') window.gtag('event', event, props);
}
