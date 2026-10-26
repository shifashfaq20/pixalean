'use client';

import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { MQ, centreSplit } from '@/lib/motion';
import { sceneStore } from '@/lib/sceneStore';
import { site } from '@/lib/content';
import { SplitText } from '@/components/ui/SplitText';
import { SmartLink } from '@/components/ui/SmartLink';
import { SceneMount } from '@/components/three/SceneMount';
import { Shapes } from '@/components/art/Compositions';
import { ContactForm } from './ContactForm';

export function FinalCta() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = ref.current!;
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      mm.add({ desk: MQ.desk, mob: MQ.mob }, (ctx) => {
        const desk = !!ctx.conditions?.desk;
        const words = q('.cta__title .split__wi');
        if (desk) {
          // doors split from the centre, the call to action rises, the 3D objects drift in
          const tl = gsap.timeline({
            scrollTrigger: { trigger: q('.cta__pin')[0], start: 'top top', end: '+=110%', pin: true, scrub: true,
              onUpdate: (s) => { sceneStore.cta.progress = s.progress; } },
          });
          centreSplit(tl, q('.door--l'), q('.door--r'), { position: 0 });
          tl.fromTo(words, { yPercent: 115 }, { yPercent: 0, stagger: 0.06, duration: 0.8, ease: 'power3.out' }, 0.45)
            .fromTo(q('.cta__sub, .cta__inner .btn'), { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.1, duration: 0.5 }, 0.9)
            .to({}, { duration: 0.3 });
        } else {
          sceneStore.cta.progress = 1;
          gsap.fromTo(words, { yPercent: 115 }, { yPercent: 0, stagger: 0.06, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: q('.cta__title')[0], start: 'top 88%', once: true } });
        }
        // contact block: details and form slide in from opposite sides
        gsap.fromTo(q('.contact__info'), { x: desk ? -60 : 0, y: desk ? 0 : 30, autoAlpha: 0 }, { x: 0, y: 0, autoAlpha: 1, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: q('.contact')[0], start: 'top 80%', once: true } });
        gsap.fromTo(q('.form'), { x: desk ? 60 : 0, y: desk ? 0 : 30, autoAlpha: 0 }, { x: 0, y: 0, autoAlpha: 1, duration: 1, delay: 0.1, ease: 'expo.out', scrollTrigger: { trigger: q('.contact')[0], start: 'top 80%', once: true } });
        return () => { sceneStore.cta.progress = 0; };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="cta on-dark" id="contact" data-nav="dark" aria-labelledby="cta-title">
      <div className="cta__pin">
        <SceneMount
          kind="cta"
          className="cta__canvas"
          fallback={
            <Shapes items={[
              { k: 'sphere', x: '6%', y: '66%', s: '16vw', c: '#E0367A' },
              { k: 'ring', x: '80%', y: '12%', s: '12vw', c: '#C9B8F2', bw: '1.2vw' },
              { k: 'pill', x: '86%', y: '62%', s: '4vw', c: '#F3ECE2', r: '-20deg' },
              { k: 'sphere', x: '14%', y: '14%', s: '5vw', c: '#5B6CF0' },
            ]} />
          }
        />
        <div className="cta__inner">
          <SplitText as="h2" id="cta-title" className="cta__title" lines={['Your next big idea', 'starts here.']} manual />
          <p className="cta__sub">From the first creative spark to measurable digital growth, let&apos;s build something extraordinary.</p>
          <SmartLink className="btn btn--pink" href="/#enquiry" event="cta_lets_talk"><span className="btn__dot" aria-hidden="true" />Let&apos;s Talk</SmartLink>
        </div>
        <div className="cta__doors" aria-hidden="true"><div className="door door--l">Let&apos;s</div><div className="door door--r">talk.</div></div>
      </div>

      <div className="contact" id="enquiry">
        <div className="contact__info">
          <h3>Tell us about your project</h3>
          <p>Tell us what you need: a shoot, a celebrity campaign, a website or ads. We&apos;ll reply with a plan and a price.</p>
          <ul className="contact__details">
            <li><span>Email</span><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><span>Phone</span><a href={site.phoneHref}>{site.phone}</a></li>
            <li><span>Website</span><a href={site.url} target="_blank" rel="noopener noreferrer">pixalean.com</a></li>
          </ul>
          <div className="socials" aria-label="pixalean on social media">
            {site.socials.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>)}
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
