// 'use client';

// import { useRef } from 'react';
// import Link from 'next/link';
// import { gsap, useGSAP } from '@/lib/gsap';
// import { MQ, scrollForLabel } from '@/lib/motion';
// import { services, type Platform } from '@/lib/content';
// import { vars } from '@/lib/cssvars';
// import { SplitText } from '@/components/ui/SplitText';
// import { SmartLink } from '@/components/ui/SmartLink';
// import { MediaFrame } from '@/components/ui/MediaFrame';
// import { LineIcon } from '@/components/art/LineIcons';
// import { ServiceBadge } from '@/components/art/ServiceBadge';
// import { Platforms } from '@/components/ui/Platforms';

// const CLOSED = 'inset(26% 22% 26% 22% round 28px)';
// const OPEN = 'inset(0% 0% 0% 0% round 28px)';

// export function Services({ images, platformLogos }: { images: Record<string, string | null>; platformLogos: Partial<Record<Platform, string>> }) {
//   const ref = useRef<HTMLElement>(null);
//   const hudCount = useRef<HTMLSpanElement>(null);
//   const hudName = useRef<HTMLSpanElement>(null);
//   const hudBar = useRef<HTMLSpanElement>(null);
//   const jumpRef = useRef<(i: number) => void>(() => {});

//   useGSAP(
//     () => {
//       const root = ref.current!;
//       const q = gsap.utils.selector(root);
//       const panels = q('.svcp') as HTMLElement[];
//       const n = panels.length;
//       const dots = q('.svch__dots button') as HTMLButtonElement[];
//       const mm = gsap.matchMedia();

//       mm.add({ desk: MQ.desk, mob: MQ.mob }, (ctx) => {
//         const desk = !!ctx.conditions?.desk;

//         if (!desk) {
//           // Mobile: each photo opens up, then the points appear one by one
//           panels.forEach((p) => {
//             gsap.timeline({ scrollTrigger: { trigger: p.querySelector('.svcp__frame'), start: 'top 90%', end: 'top 40%', scrub: true } })
//               .fromTo(p.querySelector('.svcp__frame'), { clipPath: CLOSED }, { clipPath: OPEN, ease: 'power2.out' }, 0)
//               .fromTo(p.querySelector('.media__img, .media__ph'), { scale: 1.3 }, { scale: 1, ease: 'none' }, 0);
//             gsap.fromTo(p.querySelectorAll('.svcp__list li'), { x: 24, autoAlpha: 0 }, {
//               x: 0, autoAlpha: 1, stagger: 0.12, duration: 0.7, ease: 'power2.out',
//               scrollTrigger: { trigger: p.querySelector('.svcp__list'), start: 'top 85%', once: true },
//             });
//           });
//           return;
//         }

//         // Desktop: one pinned horizontal journey. For every service the photo
//         // opens up, its points appear one by one, then the next service slides in.
//         const track = q('.svch__track')[0];
//         let active = -1;
//         const setActive = (k: number) => {
//           if (k === active) return;
//           active = k;
//           if (hudCount.current) hudCount.current.textContent = `${services[k].num} / ${String(n).padStart(2, '0')}`;
//           if (hudName.current) hudName.current.textContent = services[k].name;
//           dots.forEach((d, j) => { d.classList.toggle('is-active', j === k); d.setAttribute('aria-current', j === k ? 'step' : 'false'); });
//         };

//         const tl: gsap.core.Timeline = gsap.timeline({
//           scrollTrigger: {
//             trigger: q('.svch')[0], start: 'top top', end: () => `+=${Math.round(window.innerHeight * 1.2 * n)}`,
//             pin: true, scrub: true, invalidateOnRefresh: true,
//             onUpdate: (self) => {
//               if (hudBar.current) hudBar.current.style.transform = `scaleX(${self.progress})`;
//               let k = 0;
//               for (let i = 0; i < n; i++) if (tl.time() >= (tl.labels[`s${i}`] ?? 0) - 0.5) k = i;
//               setActive(k);
//             },
//           },
//         });

//         panels.forEach((p, i) => {
//           const frame = p.querySelector('.svcp__frame');
//           const img = p.querySelector('.media__img, .media__ph');
//           const items = p.querySelectorAll('.svcp__list li');
//           tl.addLabel(`s${i}`)
//             .fromTo(frame, { clipPath: CLOSED }, { clipPath: OPEN, duration: 1, ease: 'power2.inOut' }, `s${i}`)
//             .fromTo(img, { scale: 1.35 }, { scale: 1, duration: 1.2, ease: 'power2.out' }, `s${i}`)
//             .fromTo(items, { x: 30, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.5, stagger: 0.18, ease: 'power2.out' }, `s${i}+=0.45`)
//             .to({}, { duration: 0.5 });
//           if (i < n - 1) {
//             const next = panels[i + 1];
//             tl.addLabel(`x${i}`)
//               .to(frame, { scale: 0.92, duration: 0.8, ease: 'power1.in' }, `x${i}`)
//               .to(track, { xPercent: (-100 * (i + 1)) / n, duration: 1.2, ease: 'power2.inOut' }, `x${i}+=0.1`)
//               .fromTo(next.querySelectorAll('.svcp__info > *'), { x: 80, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.9, stagger: 0.05, ease: 'power2.out' }, `x${i}+=0.4`);
//           }
//         });
//         tl.to({}, { duration: 0.4 });
//         setActive(0);

//         jumpRef.current = (i: number) => {
//           const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
//           window.scrollTo({ top: scrollForLabel(tl, `s${i}`) + 4, behavior: reduce ? 'auto' : 'smooth' });
//         };
//         return () => { jumpRef.current = () => {}; };
//       });
//       return () => mm.revert();
//     },
//     { scope: ref },
//   );

//   return (
//     <section ref={ref} className="services" id="services" data-nav="auto" aria-labelledby="services-title">
//       <header className="services__head">
//         <SplitText as="h2" id="services-title" className="display" lines={['What we do']} />
//         <p className="lede">Nine services, one team. Keep scrolling to see what each one includes, or jump straight to what you need.</p>
//       </header>

//       <div className="svch" style={vars({ '--n': services.length })}>
//         <div className="svch__track">
//           {services.map((s) => (
//             <article key={s.slug} id={`service-${s.slug}`} className={`svcp tone--${s.tone}`} aria-labelledby={`svc-${s.slug}`}>
//               <div className="svcp__grid">
//                 <div className="svcp__info">
//                   <span className="svcp__head"><ServiceBadge kind={s.kind} size={52} /><span className="svcp__no">{s.num}</span></span>
//                   <h3 id={`svc-${s.slug}`}>{s.name}</h3>
//                   <p className="svcp__desc">{s.description}</p>
//                   <Platforms list={s.platforms} logos={platformLogos} />
//                   <p className="svcp__label">What you get</p>
//                   <ul className="svcp__list">
//                     {s.features.map((f) => (
//                       <li key={f.title}>
//                         <span className="svcp__check"><LineIcon name="check" size={16} stroke={2} /></span>
//                         <span><b>{f.title}</b>{f.text}</span>
//                       </li>
//                     ))}
//                   </ul>
//                   <div className="svcp__links">
//                     <SmartLink className="btn btn--sm btn--pink" href="/#enquiry" service={s.name}>Get a quote<span className="sr-only">: {s.name}</span></SmartLink>
//                     <Link className="btn btn--sm btn--line" href={`/services/${s.slug}`}>Learn more<span className="sr-only">: {s.name}</span></Link>
//                   </div>
//                 </div>
//                 <div className="svcp__frame">
//                   <MediaFrame src={images[s.slug] ?? null} alt={s.name} sizes="(min-width: 900px) 45vw, 92vw" icon={s.kind} label={s.name} art={<ServiceBadge kind={s.kind} size={120} />} />
//                 </div>
//               </div>
//             </article>
//           ))}
//         </div>

//         <div className="svch__hud">
//           <span className="svch__count" ref={hudCount}>01 / {String(services.length).padStart(2, '0')}</span>
//           <span className="svch__name" ref={hudName}>{services[0].name}</span>
//           <span className="svch__bar" aria-hidden="true"><span ref={hudBar} /></span>
//           <nav className="svch__dots" aria-label="Jump to a service">
//             {services.map((s, i) => (
//               <button key={s.slug} type="button" onClick={() => jumpRef.current(i)} aria-label={`Show ${s.name}`}><span aria-hidden="true" /></button>
//             ))}
//           </nav>
//         </div>
//       </div>
//     </section>
//   );
// }




'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { gsap, useGSAP } from '@/lib/gsap';
import { MQ, scrollForLabel } from '@/lib/motion';
import { services, type Platform } from '@/lib/content';
import { vars } from '@/lib/cssvars';
import { SplitText } from '@/components/ui/SplitText';
import { SmartLink } from '@/components/ui/SmartLink';
import { MediaFrame } from '@/components/ui/MediaFrame';
import { LineIcon } from '@/components/art/LineIcons';
import { ServiceBadge } from '@/components/art/ServiceBadge';
import { Platforms } from '@/components/ui/Platforms';

const CLOSED = 'inset(26% 22% 26% 22% round 28px)';
const OPEN = 'inset(0% 0% 0% 0% round 28px)';

export function Services({ images, platformLogos }: { images: Record<string, string | null>; platformLogos: Partial<Record<Platform, string>> }) {
  const ref = useRef<HTMLElement>(null);
  const hudCount = useRef<HTMLSpanElement>(null);
  const hudName = useRef<HTMLSpanElement>(null);
  const hudBar = useRef<HTMLSpanElement>(null);
  const jumpRef = useRef<(i: number) => void>(() => {});

  useGSAP(
    () => {
      const root = ref.current!;
      const q = gsap.utils.selector(root);
      const panels = q('.svcp') as HTMLElement[];
      const n = panels.length;
      const dots = q('.svch__dots button') as HTMLButtonElement[];
      const mm = gsap.matchMedia();

      mm.add({ desk: MQ.desk, mob: MQ.mob }, (ctx) => {
        const desk = !!ctx.conditions?.desk;

        if (!desk) {
          // Mobile: each photo opens up, then the points appear one by one
          panels.forEach((p) => {
            gsap.timeline({ scrollTrigger: { trigger: p.querySelector('.svcp__frame'), start: 'top 90%', end: 'top 40%', scrub: true } })
              .fromTo(p.querySelector('.svcp__frame'), { clipPath: CLOSED }, { clipPath: OPEN, ease: 'power2.out' }, 0)
              .fromTo(p.querySelector('.media__img, .media__ph'), { scale: 1.3 }, { scale: 1, ease: 'none' }, 0);
            gsap.fromTo(p.querySelectorAll('.svcp__list li'), { x: 24, autoAlpha: 0 }, {
              x: 0, autoAlpha: 1, stagger: 0.12, duration: 0.7, ease: 'power2.out',
              scrollTrigger: { trigger: p.querySelector('.svcp__list'), start: 'top 85%', once: true },
            });
          });
          return;
        }

        // Desktop: one pinned horizontal journey. For every service the photo
        // opens up, its points appear one by one, then the next service slides in.
        const track = q('.svch__track')[0];
        let active = -1;
        const setActive = (k: number) => {
          if (k === active) return;
          active = k;
          if (hudCount.current) hudCount.current.textContent = `${services[k].num} / ${String(n).padStart(2, '0')}`;
          if (hudName.current) hudName.current.textContent = services[k].name;
          dots.forEach((d, j) => { d.classList.toggle('is-active', j === k); d.setAttribute('aria-current', j === k ? 'step' : 'false'); });
        };

        const tl: gsap.core.Timeline = gsap.timeline({
          scrollTrigger: {
            trigger: q('.svch')[0], start: 'top top', end: () => `+=${Math.round(window.innerHeight * 1.2 * n)}`,
            pin: true, scrub: true, invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (hudBar.current) hudBar.current.style.transform = `scaleX(${self.progress})`;
              let k = 0;
              for (let i = 0; i < n; i++) if (tl.time() >= (tl.labels[`s${i}`] ?? 0) - 0.5) k = i;
              setActive(k);
            },
          },
        });

        panels.forEach((p, i) => {
          const frame = p.querySelector('.svcp__frame');
          const img = p.querySelector('.media__img, .media__ph');
          const items = p.querySelectorAll('.svcp__list li');
          tl.addLabel(`s${i}`)
            .fromTo(frame, { clipPath: CLOSED }, { clipPath: OPEN, duration: 1, ease: 'power2.inOut' }, `s${i}`)
            .fromTo(img, { scale: 1.35 }, { scale: 1, duration: 1.2, ease: 'power2.out' }, `s${i}`)
            .fromTo(items, { x: 30, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.5, stagger: 0.18, ease: 'power2.out' }, `s${i}+=0.45`)
            .to({}, { duration: 0.5 });
          if (i < n - 1) {
            const next = panels[i + 1];
            tl.addLabel(`x${i}`)
              .to(frame, { scale: 0.92, duration: 0.8, ease: 'power1.in' }, `x${i}`)
              .to(track, { xPercent: (-100 * (i + 1)) / n, duration: 1.2, ease: 'power2.inOut' }, `x${i}+=0.1`)
              .fromTo(next.querySelectorAll('.svcp__info > *'), { x: 80, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.9, stagger: 0.05, ease: 'power2.out' }, `x${i}+=0.4`);
          }
        });
        tl.to({}, { duration: 0.4 });
        setActive(0);

        jumpRef.current = (i: number) => {
          const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          window.scrollTo({ top: scrollForLabel(tl, `s${i}`) + 4, behavior: reduce ? 'auto' : 'smooth' });
        };
        return () => { jumpRef.current = () => {}; };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="services" id="services" data-nav="auto" aria-labelledby="services-title">
      <header className="services__head">
        <SplitText as="h2" id="services-title" className="display" lines={['What we do']} />
        <p className="lede">Six services, one team. Keep scrolling to see what each one includes, or jump straight to what you need.</p>
      </header>

      <div className="svch" style={vars({ '--n': services.length })}>
        <div className="svch__track">
          {services.map((s) => (
            <article key={s.slug} id={`service-${s.slug}`} className={`svcp tone--${s.tone}`} aria-labelledby={`svc-${s.slug}`}>
              <div className="svcp__grid">
                <div className="svcp__info">
                  <span className="svcp__head"><ServiceBadge kind={s.kind} size={52} /><span className="svcp__no">{s.num}</span></span>
                  <h3 id={`svc-${s.slug}`}>{s.name}</h3>
                  <p className="svcp__desc">{s.description}</p>
                  <Platforms list={s.platforms} logos={platformLogos} />
                  <p className="svcp__label">What you get</p>
                  <ul className="svcp__list">
                    {s.features.map((f) => (
                      <li key={f.title}>
                        <span className="svcp__check"><LineIcon name="check" size={16} stroke={2} /></span>
                        <span><b>{f.title}</b>{f.text}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="svcp__links">
                    <SmartLink className="btn btn--sm btn--pink" href="/#enquiry" service={s.name}>Get a quote<span className="sr-only">: {s.name}</span></SmartLink>
                    <Link className="btn btn--sm btn--line" href={`/services/${s.slug}`}>Learn more<span className="sr-only">: {s.name}</span></Link>
                  </div>
                </div>
                <div className="svcp__frame">
                  <MediaFrame src={images[s.slug] ?? null} alt={s.name} sizes="(min-width: 900px) 45vw, 92vw" icon={s.kind} label={s.name} art={<ServiceBadge kind={s.kind} size={120} />} />
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="svch__hud">
          <span className="svch__count" ref={hudCount}>01 / {String(services.length).padStart(2, '0')}</span>
          <span className="svch__name" ref={hudName}>{services[0].name}</span>
          <span className="svch__bar" aria-hidden="true"><span ref={hudBar} /></span>
          <nav className="svch__dots" aria-label="Jump to a service">
            {services.map((s, i) => (
              <button key={s.slug} type="button" onClick={() => jumpRef.current(i)} aria-label={`Show ${s.name}`}><span aria-hidden="true" /></button>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}