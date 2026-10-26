'use client';

import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { MQ } from '@/lib/motion';
import { shootOffer } from '@/lib/content';
import { SplitText } from '@/components/ui/SplitText';
import { SmartLink } from '@/components/ui/SmartLink';
import { MediaFrame } from '@/components/ui/MediaFrame';
import { ServiceBadge } from '@/components/art/ServiceBadge';

/** The lead offer, right after the hero: how a shoot works + a horizontal gallery of shoots. */
export function ShootOffer({ images }: { images: (string | null)[] }) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = ref.current!;
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      mm.add([MQ.desk, MQ.mob].join(', '), () => {
        const title = q('.shoot__intro [data-split]')[0];
        if (title) gsap.fromTo(title.querySelectorAll('.split__wi'), { yPercent: 115 }, { yPercent: 0, duration: 1.1, stagger: 0.06, ease: 'expo.out', scrollTrigger: { trigger: title, start: 'top 85%', once: true } });
        gsap.fromTo(q('.shoot__steps li'), { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.12, ease: 'expo.out', scrollTrigger: { trigger: q('.shoot__steps')[0], start: 'top 88%', once: true } });
      });
      mm.add(MQ.desk, () => {
        // Pinned horizontal gallery: each photo grows as it reaches the centre and its details open
        const track = q('.shoot__track')[0] as HTMLElement;
        const dist = () => Math.max(0, track.scrollWidth - window.innerWidth);
        const h = gsap.timeline({
          scrollTrigger: { trigger: q('.shoot__pin')[0], start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: true, invalidateOnRefresh: true },
        });
        h.to(track, { x: () => -dist(), ease: 'none', duration: 1 }, 0);
        q('.shot').forEach((f) => {
          gsap.timeline({ scrollTrigger: { trigger: f, containerAnimation: h, start: 'left right', end: 'right left', scrub: true } })
            .fromTo(f.querySelector('.shot__win'), { scale: 0.82 }, { scale: 1.04, duration: 1, ease: 'power1.out' }, 0)
            .to(f.querySelector('.shot__win'), { scale: 0.82, duration: 1, ease: 'power1.in' }, 1)
            .fromTo(f.querySelector('.media__img, .media__ph'), { scale: 1.25 }, { scale: 1, duration: 1, ease: 'none' }, 0)
            .fromTo(f.querySelectorAll('.shot__details li'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.35 }, 0.62)
            .to(f.querySelectorAll('.shot__details li'), { autoAlpha: 0, y: -8, duration: 0.3 }, 1.35);
        });
      });
      mm.add(MQ.mob, () => {
        q('.shot').forEach((f) => {
          gsap.fromTo(f.querySelector('.shot__win'), { clipPath: 'inset(10% 10% 10% 10% round 22px)' }, { clipPath: 'inset(0% 0% 0% 0% round 22px)', ease: 'power2.out', scrollTrigger: { trigger: f, start: 'top 95%', end: 'top 55%', scrub: true } });
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="shoot" id="shoots" data-nav="auto" aria-labelledby="shoot-title">
      <div className="shoot__pin">
        <div className="shoot__track">
          <div className="shoot__intro">
            <SplitText as="h2" id="shoot-title" className="display" lines={shootOffer.title} manual />
            <p className="lede">{shootOffer.lede}</p>
            <ol className="shoot__steps">
              {shootOffer.steps.map((s, i) => (
                <li key={s.title}>
                  <span className="shoot__num">{String(i + 1).padStart(2, '0')}</span>
                  <b>{s.title}</b>
                  <span>{s.text}</span>
                </li>
              ))}
            </ol>
            <div className="shoot__ctas">
              <SmartLink className="btn btn--pink" href="/#enquiry" service="Photoshoots & Video" event="cta_plan_shoot">Plan a shoot</SmartLink>
              <SmartLink className="btn btn--ghost" href="/#work">See our work</SmartLink>
            </div>
          </div>
          <ul className="shoot__reel" aria-label="Shoots we produce">
            {shootOffer.frames.map((f, i) => (
              <li key={f.title} className="shot">
                <div className="shot__win">
                  <MediaFrame src={images[i] ?? null} alt={f.title} sizes="(min-width: 900px) 30vw, 75vw" icon="photo" label={f.title} art={<ServiceBadge kind="photo" size={84} />} />
                </div>
                <div className="shot__cap"><span>{f.title}</span></div>
                <ul className="shot__details" aria-label={`${f.title} includes`}>
                  {f.details.map((d) => <li key={d}>{d}</li>)}
                </ul>
              </li>
            ))}
          </ul>
          <div className="shoot__outro">
            <p>Your next shoot, planned in one call.</p>
            <SmartLink className="btn btn--pink" href="/#enquiry" service="Photoshoots & Video" event="cta_plan_shoot_end">Plan a shoot</SmartLink>
          </div>
        </div>
      </div>
    </section>
  );
}
