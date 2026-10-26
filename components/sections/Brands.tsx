'use client';

import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { MQ } from '@/lib/motion';

interface Props { brands: { name: string; logo: string | null }[]; names: string[] }

/** Moving strips: the brands we've worked with (logo, or name until a logo is added) and the faces. */
export function Brands({ brands, names }: Props) {
  const ref = useRef<HTMLElement>(null);

  // Scrolling nudges the strips: they speed up with scroll velocity, then settle
  useGSAP(
    () => {
      const tracks = ref.current!.querySelectorAll<HTMLElement>('.marquee__track');
      const mm = gsap.matchMedia();
      mm.add([MQ.desk, MQ.mob].join(', '), () => {
        const anims = Array.from(tracks).map((t) => t.getAnimations?.()[0]).filter(Boolean) as Animation[];
        let raf = 0;
        let last = window.scrollY;
        let boost = 1;
        const tick = () => {
          const y = window.scrollY;
          const v = Math.min(6, Math.abs(y - last) / 12);
          last = y;
          boost += (1 + v - boost) * 0.08;
          anims.forEach((a) => { a.playbackRate = boost; });
          raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  if (!brands.length && !names.length) return null;
  const logos = brands.length >= 8 ? [...brands, ...brands] : [...brands, ...brands, ...brands, ...brands];
  const people = [...names, ...names, ...names];

  return (
    <section ref={ref} className="brands" data-nav="auto" aria-labelledby="brands-title">
      <h2 id="brands-title" className="brands__title">Brands and faces we&apos;ve worked with</h2>
      <ul className="sr-only">
        {brands.map((b) => <li key={b.name}>{b.name}</li>)}
        {names.map((n) => <li key={n}>{n}</li>)}
      </ul>
      {brands.length ? (
        <div className="marquee" aria-hidden="true">
          <div className="marquee__track">
            {logos.map((b, i) =>
              b.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={`${b.name}-${i}`} className="marquee__logo" src={b.logo} alt="" decoding="async" />
              ) : (
                <span key={`${b.name}-${i}`} className="marquee__brand">{b.name}</span>
              ),
            )}
          </div>
        </div>
      ) : null}
      {names.length ? (
        <div className="marquee marquee--names" aria-hidden="true">
          <div className="marquee__track marquee__track--rev">
            {people.map((n, i) => <span key={`${n}-${i}`} className="marquee__name">{n}<i /></span>)}
          </div>
        </div>
      ) : null}
    </section>
  );
}
