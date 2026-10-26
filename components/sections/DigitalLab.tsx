'use client';

import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { MQ, centreSplit, drawPath } from '@/lib/motion';
import { labItems } from '@/lib/content';
import { SplitText } from '@/components/ui/SplitText';
import { SmartLink } from '@/components/ui/SmartLink';

const SCATTER = [
  { x: -260, y: -220, r: -18 }, { x: -420, y: -80, r: 12 }, { x: 320, y: -260, r: 24 }, { x: 380, y: 240, r: 16 }, { x: -300, y: 260, r: -20 },
];

export function DigitalLab() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = ref.current!;
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      mm.add({ desk: MQ.desk, mob: MQ.mob }, (ctx) => {
        const desk = !!ctx.conditions?.desk;
        const els = q('.lab__el') as HTMLElement[];
        const lis = q('.lab__list li') as HTMLElement[];
        const scene = q('.lab__scene')[0] as HTMLElement;

        if (!desk) {
          els.forEach((el) => gsap.fromTo(el, { y: 50, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } }));
          return;
        }

        // gate splits → interface pieces fly in and assemble → each piece takes
        // a turn in the spotlight while its feature opens in the list
        let current = -2;
        const spotlight = (k: number) => {
          if (k === current) return;
          current = k;
          scene.classList.toggle('is-spot', k >= 0);
          labItems.forEach((item, i) => {
            lis[i]?.classList.toggle('is-active', i === k);
            scene.querySelector(`[data-key="${item.key}"]`)?.classList.toggle('is-active', i === k);
          });
        };

        const tl: gsap.core.Timeline = gsap.timeline({
          scrollTrigger: {
            trigger: q('.lab__pin')[0], start: 'top top', end: '+=360%', pin: true, scrub: true,
            onUpdate: () => {
              const t = tl.time();
              let k = -1;
              labItems.forEach((_, i) => { if (t >= (tl.labels[`f${i}`] ?? Infinity)) k = i; });
              spotlight(k);
            },
          },
        });
        centreSplit(tl, q('.gate__top'), q('.gate__bottom'), { axis: 'y', ease: 'power3.inOut', position: 0 });
        drawPath(tl, q('.lab__ribbon path'), { duration: 2.2 }, 0.3);
        tl.fromTo(els,
          { x: (i: number) => SCATTER[i % 5].x, y: (i: number) => SCATTER[i % 5].y, rotation: (i: number) => SCATTER[i % 5].r, scale: 0.6, autoAlpha: 0 },
          { x: 0, y: 0, rotation: 0, scale: 1, autoAlpha: 1, duration: 1.2, stagger: 0.22, ease: 'power3.out' }, 0.55);
        drawPath(tl, q('.lab__journey path'), { duration: 1.4 }, 1);
        tl.fromTo(lis, { x: -30, autoAlpha: 0 }, { x: 0, autoAlpha: 1, stagger: 0.12, duration: 0.6, ease: 'power2.out' }, 0.7);
        labItems.forEach((_, i) => { tl.addLabel(`f${i}`, 2.7 + i * 1.1); });
        tl.to({}, { duration: 1.3 }, `f${labItems.length - 1}`);
        return () => spotlight(-1);
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="lab on-dark" id="digital" data-nav="dark" aria-labelledby="lab-title">
      <div className="lab__pin">
        <svg className="lab__ribbon" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
          <defs><linearGradient id="ribbon-g" x1="0" x2="1"><stop offset="0" stopColor="#D12F70" /><stop offset=".5" stopColor="#C9B8F2" /><stop offset="1" stopColor="#5B6CF0" /></linearGradient></defs>
          <path d="M-20 80 C 180 20, 260 260, 420 220 S 640 40, 760 140 S 900 420, 1020 380" fill="none" stroke="url(#ribbon-g)" strokeWidth="7" strokeLinecap="round" pathLength={1} />
        </svg>

        <div className="lab__content">
          <SplitText as="h2" id="lab-title" className="display" lines={['Built to', 'bring customers.']} />
          <p className="lede">Looking good is half the job. We also make sure people find you, visit you and buy from you.</p>
          <ul className="lab__list">
            {labItems.map((it) => (
              <li key={it.key}>
                <b>{it.title}</b>
                <span>{it.short}</span>
                <div className="lab__more"><p>{it.detail}</p></div>
              </li>
            ))}
          </ul>
          <SmartLink className="btn btn--pink" href="/#enquiry" service="Websites & Online Stores" event="cta_talk_growth">Talk to us about growth</SmartLink>
        </div>

        <div className="lab__scene" aria-hidden="true">
          <svg className="lab__journey" viewBox="0 0 600 600" preserveAspectRatio="none">
            <path d="M40 560 C 140 420, 60 300, 200 260 S 420 300, 470 160 S 560 60, 590 40" fill="none" stroke="#C9B8F2" strokeOpacity=".5" strokeWidth="2.5" pathLength={1} />
          </svg>
          <div className="lab__el lab__browser" data-key="web">
            <div className="bar"><i style={{ background: '#D12F70' }} /><i style={{ background: '#C9B8F2' }} /><i style={{ background: '#2E44E6' }} /><em>yourbrand.com</em></div>
            <div className="heroblock"><b /><b /></div>
            <div className="cards"><i style={{ background: '#E8E0FA' }} /><i style={{ background: '#141A4A' }} /><i style={{ background: '#F3ECE2' }} /></div>
          </div>
          <div className="lab__el lab__search" data-key="seo">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21" /></svg>
            <span>brands that move people</span><span className="caret" />
          </div>
          <div className="lab__el lab__ai" data-key="ai">
            <svg viewBox="0 0 200 200">
              <g stroke="#EADFFF" strokeOpacity=".5" strokeWidth="1.5"><line x1="100" y1="100" x2="40" y2="52" /><line x1="100" y1="100" x2="164" y2="62" /><line x1="100" y1="100" x2="52" y2="156" /><line x1="100" y1="100" x2="156" y2="150" /><line x1="40" y1="52" x2="164" y2="62" /><line x1="52" y1="156" x2="156" y2="150" /></g>
              <circle cx="100" cy="100" r="34" fill="#F6B3CF" opacity=".22" /><circle cx="100" cy="100" r="20" fill="#F6B3CF" />
              <circle cx="40" cy="52" r="9" fill="#D12F70" /><circle cx="164" cy="62" r="7" fill="#C9B8F2" /><circle cx="52" cy="156" r="7" fill="#5B6CF0" /><circle cx="156" cy="150" r="10" fill="#FFFFFF" />
            </svg>
          </div>
          <div className="lab__el lab__dash" data-key="ads">
            <header><span>Campaign view</span><span>Illustrative</span></header>
            <div className="bars">
              {[34, 52, 44, 70, 62, 86].map((h, i) => <i key={i} style={{ height: `${h}%`, background: ['#C9B8F2', '#5B6CF0', '#C9B8F2', '#D12F70', '#C9B8F2', '#F6B3CF'][i] }} />)}
            </div>
            <svg viewBox="0 0 200 46" preserveAspectRatio="none"><path d="M0 40 C 30 36, 50 30, 80 26 S 140 18, 200 6" fill="none" stroke="#F6B3CF" strokeWidth="2.5" /></svg>
          </div>
          <div className="lab__el lab__ad" data-key="meta"><div className="img" /><small>Sponsored</small><b /><b style={{ width: '55%' }} /><span>Shop now</span></div>
        </div>

        <div className="gate" aria-hidden="true">
          <div className="gate__half gate__top">Made to be seen</div>
          <div className="gate__half gate__bottom">Built to perform</div>
        </div>
      </div>
    </section>
  );
}
