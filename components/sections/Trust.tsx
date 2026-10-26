'use client';

import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { MQ } from '@/lib/motion';
import { commitments } from '@/lib/content';
import { SplitText } from '@/components/ui/SplitText';

export function Trust() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref.current);
      const mm = gsap.matchMedia();
      mm.add([MQ.desk, MQ.mob].join(', '), () => {
        // each commitment opens its detail while it sits in the middle of the screen
        q('.trust__list li').forEach((li) => {
          ScrollTrigger.create({ trigger: li, start: 'top 68%', end: 'bottom 32%', toggleClass: 'is-open' });
        });
        gsap.fromTo(q('.quote-slot'), { rotation: -4, scale: 0.92 }, {
          rotation: 0, scale: 1, ease: 'none',
          scrollTrigger: { trigger: q('.quote-slot')[0], start: 'top 95%', end: 'top 45%', scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="trust" id="trust" data-nav="auto" aria-labelledby="trust-title">
      <SplitText as="h2" id="trust-title" className="display" lines={['Proof, when', "it's real."]} />
      <div className="trust__grid">
        <figure className="quote-slot">
          <blockquote><p>This space is saved for a client who would say it in their own words.</p></blockquote>
          <figcaption><i aria-hidden="true" />Verified testimonials appear here, with permission, as projects go live.</figcaption>
        </figure>
        <div>
          <ul className="trust__list">
            {commitments.map((c) => (
              <li key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <div className="trust__more"><p>{c.more}</p></div>
              </li>
            ))}
          </ul>
          <div className="trust__logos" aria-label="Client logo placeholders"><span>Approved client logo</span><span>Approved client logo</span><span>Approved client logo</span></div>
        </div>
      </div>
    </section>
  );
}
