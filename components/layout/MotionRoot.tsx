'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { MQ, revealWords } from '@/lib/motion';

/**
 * Mounted after all page content, so it runs once every section has created
 * its triggers. It adds the shared heading reveals, sorts and refreshes
 * ScrollTrigger after fonts settle, and honours a #hash in the URL (pins add
 * scroll distance, so the browser's own jump would land in the wrong place).
 */
export function MotionRoot() {
  const pathname = usePathname();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add([MQ.desk, MQ.mob].join(', '), () => {
        document.querySelectorAll('[data-split="auto"]').forEach((el) => revealWords(el));
      });
      return () => mm.revert();
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  useEffect(() => {
    window.__pxReady = true;
    ScrollTrigger.sort();
    ScrollTrigger.refresh();

    const toHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const el = id ? document.getElementById(id) : null;
      if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY);
    };
    let cancelled = false;
    (document.fonts?.ready ?? Promise.resolve()).then(() => {
      if (cancelled) return;
      ScrollTrigger.refresh();
      toHash();
    });
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    return () => { cancelled = true; window.removeEventListener('load', onLoad); };
  }, [pathname]);

  return null;
}
