'use client';

import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { MQ } from '@/lib/motion';
import { processSteps } from '@/lib/content';
import { SplitText } from '@/components/ui/SplitText';
import { LineIcon } from '@/components/art/LineIcons';

const OPEN_FROM = 'circle(9% at 15% 50%)';
const OPEN_TO = 'circle(150% at 15% 50%)';

export function Process() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = ref.current!;
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      mm.add({ desk: MQ.desk, mob: MQ.mob }, (ctx) => {
        const desk = !!ctx.conditions?.desk;
        const cards = q('.pcard') as HTMLElement[];
        const stops = q('.proc__stop') as HTMLElement[];

        if (!desk) {
          gsap.fromTo(q('.proc__line i'), { scaleY: 0 }, { scaleY: 1, transformOrigin: '50% 0%', ease: 'none', scrollTrigger: { trigger: q('.proc__cards')[0], start: 'top 70%', end: 'bottom 70%', scrub: true } });
          cards.forEach((c) => {
            gsap.timeline({ scrollTrigger: { trigger: c, start: 'top 85%', end: 'top 40%', scrub: true } })
              .fromTo(c, { clipPath: 'circle(12% at 64px 64px)' }, { clipPath: 'circle(160% at 64px 64px)', ease: 'power2.inOut' }, 0)
              .fromTo(c.querySelectorAll('.pcard__body > *'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, stagger: 0.08 }, 0.4);
          });
          return;
        }

        // Each stage appears as an object, expands into a full card with its
        // details, then shrinks away into the rail as the next one opens.
        const tl: gsap.core.Timeline = gsap.timeline({
          scrollTrigger: {
            trigger: q('.proc__stage')[0], start: 'top top', end: '+=300%', pin: true, scrub: true,
            onUpdate: () => {
              const t = tl.time();
              stops.forEach((s, i) => s.classList.toggle('is-on', t >= (tl.labels[`p${i}`] ?? Infinity) + 0.3));
            },
          },
        });
        gsap.set(cards, { autoAlpha: 0 });
        cards.forEach((c, i) => {
          const body = c.querySelectorAll('.pcard__body > *');
          tl.addLabel(`p${i}`)
            .fromTo(c, { autoAlpha: 0, scale: 0.6, clipPath: OPEN_FROM, xPercent: 18 }, { autoAlpha: 1, scale: 1, xPercent: 0, duration: 0.6, ease: 'power2.out' }, `p${i}`)
            .fromTo(c.querySelector('.pcard__icon'), { rotation: -20, scale: 0.7 }, { rotation: 0, scale: 1, duration: 0.6, ease: 'back.out(1.6)' }, `p${i}`)
            .to(c, { clipPath: OPEN_TO, duration: 0.9, ease: 'power2.inOut' }, `p${i}+=0.5`)
            .fromTo(body, { autoAlpha: 0, x: 30 }, { autoAlpha: 1, x: 0, stagger: 0.07, duration: 0.5 }, `p${i}+=0.85`)
            .to(q('.proc__fill'), { scaleX: (i + 1) / cards.length, duration: 1.2, ease: 'none' }, `p${i}`)
            .to({}, { duration: 0.6 });
          if (i < cards.length - 1) {
            tl.to(c, { autoAlpha: 0, scale: 0.4, xPercent: -40, yPercent: -40, duration: 0.7, ease: 'power2.in' });
          }
        });
        tl.to({}, { duration: 0.3 });
        return () => stops.forEach((s) => s.classList.remove('is-on'));
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="proc" id="process" data-nav="auto" aria-labelledby="process-title">
      <header className="proc__head">
        <SplitText as="h2" id="process-title" className="display" lines={['How we', 'work with you']} />
        <p className="lede">Four simple steps, the same for a single shoot or a full launch, so you always know what happens next.</p>
      </header>
      <div className="proc__stage">
        <div className="proc__rail" aria-hidden="true">
          <span className="proc__track"><span className="proc__fill" /></span>
          {processSteps.map((s) => <span key={s.num} className="proc__stop"><i />{s.title}</span>)}
        </div>
        <span className="proc__line" aria-hidden="true"><i /></span>
        <ol className="proc__cards">
          {processSteps.map((s) => (
            <li key={s.num} className={`pcard pcard--${s.tone}`}>
              <div className="pcard__icon"><LineIcon name={s.icon} size={56} stroke={1.25} /></div>
              <div className="pcard__body">
                <span className="pcard__num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <ul>{s.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
