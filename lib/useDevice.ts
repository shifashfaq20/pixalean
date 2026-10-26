'use client';

import { useEffect, useState, type RefObject } from 'react';

export interface DeviceFlags { reduce: boolean; low: boolean; desk: boolean; webgl: boolean; ready: boolean }

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

/** Capability flags used to pick lighter fallbacks (resolved after mount). */
export function useDevice(): DeviceFlags {
  const [flags, setFlags] = useState<DeviceFlags>({ reduce: false, low: false, desk: true, webgl: true, ready: false });
  useEffect(() => {
    const nav = navigator as Navigator & { deviceMemory?: number };
    const desk = window.matchMedia('(min-width: 900px)').matches;
    const low = !desk || (nav.hardwareConcurrency || 8) <= 4 || (nav.deviceMemory || 8) <= 4;
    setFlags({
      reduce: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      low,
      desk,
      webgl: hasWebGL(),
      ready: true,
    });
  }, []);
  return flags;
}

/** True while the element is on (or near) screen. */
export function useInView<T extends Element>(ref: RefObject<T | null>, rootMargin = '10% 0px') {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) { setInView(true); return; }
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);
  return inView;
}
