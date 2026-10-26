'use client';

import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { MQ, centreSplit } from '@/lib/motion';
import { aboutCaps } from '@/lib/content';

const ORB_START = 'circle(9% at 58px 58px)';
const ORB_END = 'circle(160% at 58px 58px)';

export function About() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = ref.current!;
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      mm.add({ desk: MQ.desk, mob: MQ.mob }, (ctx) => {
        const desk = !!ctx.conditions?.desk;
        const caps = q('.cap');
        if (desk) {
          // centre split → statement → each capability orb opens into its card
          const tl = gsap.timeline({ scrollTrigger: { trigger: q('.about__stage')[0], start: 'top top', end: '+=230%', pin: true, scrub: true } });
          centreSplit(tl, q('.about__panel--l'), q('.about__panel--r'), { position: 0 });
          tl.fromTo(q('.about__statement'), { scale: 0.9, autoAlpha: 0.2 }, { scale: 1, autoAlpha: 1, duration: 1, ease: 'power1.out' }, 0);
          caps.forEach((cap, i) => {
            const at = 1.1 + i * 0.75;
            tl.fromTo(cap, { clipPath: ORB_START }, { clipPath: ORB_END, duration: 0.9, ease: 'power2.inOut' }, at)
              .fromTo(cap.querySelectorAll('.cap__body > *'), { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5, stagger: 0.08 }, at + 0.35);
          });
          tl.fromTo(q('.about__closer'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.5 }, '>-0.2').to({}, { duration: 0.4 });
        } else {
          const tl = gsap.timeline({ scrollTrigger: { trigger: q('.about__stage')[0], start: 'top 85%', end: 'top 5%', scrub: true } });
          centreSplit(tl, q('.about__panel--l'), q('.about__panel--r'), { position: 0 });
          caps.forEach((cap) => {
            gsap.timeline({ scrollTrigger: { trigger: cap, start: 'top 85%', end: 'top 45%', scrub: true } })
              .fromTo(cap, { clipPath: ORB_START }, { clipPath: ORB_END, ease: 'power2.inOut' })
              .fromTo(cap.querySelectorAll('.cap__body > *'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, stagger: 0.1 }, 0.4);
          });
        }
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="about" id="about" data-nav="auto" aria-labelledby="about-title">
      <div className="about__stage">
        <div className="about__content">
          <h2 id="about-title" className="sr-only">Creative minds. Digital results.</h2>
          <p className="about__statement">pixalean is one team for everything your brand needs to be seen: the shoot, the styling, the press, the celebrities and influencers, the website and the ads.</p>
          <div className="caps">
            {aboutCaps.map((c) => (
              <article key={c.title} className={`cap cap--${c.tone}`}>
                <span className="cap__orb" aria-hidden="true" />
                <div className="cap__body">
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="about__closer">One brief, one team, one point of contact.</p>
        </div>
        <div className="about__panel about__panel--l" aria-hidden="true"><span>Creative</span><span>minds.</span><i className="about__half" /></div>
        <div className="about__panel about__panel--r" aria-hidden="true"><span>Digital</span><span>results.</span><i className="about__half" /></div>
      </div>
    </section>
  );
}
