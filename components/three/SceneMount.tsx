'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useDevice, useInView } from '@/lib/useDevice';

// Heavy 3D code is split into its own chunks and never rendered on the server.
const HeroScene = dynamic(() => import('./HeroScene'), { ssr: false });
const CtaScene = dynamic(() => import('./CtaScene'), { ssr: false });

/**
 * Mounts a WebGL scene lazily, pauses it off-screen, and shows a CSS fallback
 * when WebGL is unavailable.
 */
export function SceneMount({ kind, className, fallback }: { kind: 'hero' | 'cta'; className: string; fallback: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const dev = useDevice();
  const near = useInView(ref, kind === 'cta' ? '120% 0px' : '0px');
  const visible = useInView(ref, '10% 0px');
  const [load, setLoad] = useState(kind === 'hero');
  useEffect(() => { if (near) setLoad(true); }, [near]);

  const Scene = kind === 'hero' ? HeroScene : CtaScene;
  return (
    <div ref={ref} className={className} aria-hidden="true">
      {dev.ready && !dev.webgl ? fallback : null}
      {dev.ready && dev.webgl && load ? <Scene low={dev.low} reduce={dev.reduce} active={visible} /> : null}
    </div>
  );
}
