'use client';

import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { MQ } from '@/lib/motion';
import { reach } from '@/lib/content';

export interface ReachStat { value: number | null; suffix: string; label: string }

/** Audience numbers. A stat without a value is simply not shown. */
export function Reach({ stats }: { stats: ReachStat[] }) {
  const ref = useRef<HTMLElement>(null);
  const shown = stats.filter((s): s is ReachStat & { value: number } => s.value !== null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add([MQ.desk, MQ.mob].join(', '), () => {
        ref.current!.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
          const target = Number(el.dataset.count);
          const decimals = Number.isInteger(target) ? 0 : 1;
          const o = { v: 0 };
          gsap.to(o, {
            v: target, duration: 1.8, ease: 'power2.out',
            onUpdate: () => { el.textContent = o.v.toFixed(decimals); },
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          });
        });
        gsap.fromTo(ref.current!.querySelectorAll('.stat'), { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.1, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true } });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  if (!shown.length) return null;
  return (
    <section ref={ref} className="reach on-dark" id="reach" data-nav="dark" aria-labelledby="reach-title">
      <div className="reach__head">
        <h2 id="reach-title" className="display">{reach.heading}</h2>
        <p className="lede">{reach.lede}</p>
      </div>
      <dl className="reach__grid">
        {shown.map((s) => (
          <div key={s.label} className="stat">
            <dt>{s.label}</dt>
            <dd><span data-count={s.value}>{s.value}</span><span className="stat__suffix">{s.suffix}</span></dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
