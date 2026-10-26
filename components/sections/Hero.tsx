'use client';

import { useRef, useState } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { MQ } from '@/lib/motion';
import { sceneStore } from '@/lib/sceneStore';
import { intro as introConfig } from '@/lib/content';
import { SplitChars } from '@/components/ui/SplitText';
import { SmartLink } from '@/components/ui/SmartLink';
import { SceneMount } from '@/components/three/SceneMount';
import { Shapes } from '@/components/art/Compositions';
import { WalkerFigure, WALK_PIVOTS } from '@/components/art/Walker';

const ARCH = {
  desk: 'inset(12% 7% 9% 57% round 18vw 18vw 1.6vw 1.6vw)',
  full: 'inset(0% 0% 0% 0% round 0vw 0vw 0vw 0vw)',
};
const SEEN_KEY = 'px-intro-seen';

type IntroVideo = { webm: string | null; mov: string | null } | null;

export function Hero({ introVideo }: { introVideo: IntroVideo }) {
  const ref = useRef<HTMLElement>(null);
  const [walking, setWalking] = useState(false);
  const skipRef = useRef<() => void>(() => {});

  useGSAP(
    () => {
      const root = ref.current!;
      const q = gsap.utils.selector(root);
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce) { sceneStore.hero.intro = 1; return; }

      const nav = document.querySelector('.nav');
      const lines = q('.hero__line') as HTMLElement[];
      const walker = q('.walker')[0] as HTMLElement | undefined;
      const curtain = q('.arch__curtain')[0] as HTMLElement | undefined;
      const archWrap = q('.hero__archwrap')[0] as HTMLElement | undefined;
      gsap.set(lines, { visibility: 'visible' });

      let seen = false;
      try { seen = introConfig.oncePerSession && sessionStorage.getItem(SEEN_KEY) === '1'; } catch { /* private mode */ }
      const deepLink = !!window.location.hash;
      if (!deepLink && window.scrollY > 0) window.scrollTo(0, 0);
      const playWalk = !!walker && !seen && !deepLink;

      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
      tl.fromTo(nav, { yPercent: -150, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 1 }, 0);

      if (playWalk && walker) {
        // ---- The opening walk: a model crosses from right to left and the
        // headline and arch appear in her wake. ----
        setWalking(true);
        const W = root.clientWidth;
        const heroLeft = root.getBoundingClientRect().left;
        const H = walker.getBoundingClientRect().height || window.innerHeight * 0.8;
        const ww = walker.getBoundingClientRect().width || H * 0.42;
        const desk = window.matchMedia('(min-width: 900px)').matches;
        const archCx = W * (desk ? 0.75 : 0.5);
        const boxes = lines.map((el) => { const r = el.getBoundingClientRect(); return { el, left: r.left - heroLeft, width: r.width }; });
        const pxPerSec = introConfig.speed * H;
        const duration = Math.min(6.5, Math.max(2.4, (W + ww + 60) / pxPerSec));

        // walk cycle (silhouette only; a real video carries its own movement)
        const cycle = 0.6 / introConfig.speed;
        const half = cycle / 2;
        const loop = { duration: half, ease: 'sine.inOut', repeat: -1, yoyo: true } as const;
        const parts = (n: string) => walker.querySelectorAll(`[data-walk="${n}"]`);
        const cycleTweens = parts('leg-near').length
          ? [
              gsap.fromTo(parts('leg-near'), { rotation: 18 }, { rotation: -18, svgOrigin: WALK_PIVOTS.hip, ...loop }),
              gsap.fromTo(parts('leg-far'), { rotation: -18 }, { rotation: 18, svgOrigin: WALK_PIVOTS.hip, ...loop }),
              gsap.fromTo(parts('arm-front'), { rotation: -12 }, { rotation: 12, svgOrigin: WALK_PIVOTS.shoulder, ...loop }),
              gsap.fromTo(parts('arm-back'), { rotation: 12 }, { rotation: -12, svgOrigin: WALK_PIVOTS.shoulder, ...loop }),
              gsap.fromTo(parts('bob'), { y: 0 }, { y: -5, duration: half / 2, ease: 'sine.inOut', repeat: -1, yoyo: true }),
            ]
          : [];

        const pos = { x: W + 20 };
        let started3d = false;
        if (curtain) gsap.set(curtain, { autoAlpha: 0 });
        const apply = () => {
          gsap.set(walker, { x: pos.x, autoAlpha: 1 });
          const edge = pos.x + ww * 0.5;
          boxes.forEach((b) => {
            const inset = Math.max(0, Math.min(b.width, edge - b.left));
            b.el.style.clipPath = `inset(-30% 0px -30% ${inset}px)`;
          });
          if (archWrap) archWrap.style.clipPath = `inset(0px 0px 0px ${Math.max(0, Math.min(W, edge))}px)`;
          if (!started3d && edge < archCx) {
            started3d = true;
            gsap.to(sceneStore.hero, { intro: 1, duration: 1.8, ease: 'none' });
          }
        };
        apply();

        let done = false;
        const finish = () => {
          if (done) return;
          done = true;
          try { sessionStorage.setItem(SEEN_KEY, '1'); } catch { /* ignore */ }
          cycleTweens.forEach((t) => t.kill());
          boxes.forEach((b) => { b.el.style.clipPath = ''; });
          if (archWrap) archWrap.style.clipPath = '';
          gsap.set(walker, { autoAlpha: 0 });
          if (!started3d) gsap.to(sceneStore.hero, { intro: 1, duration: 0.8 });
          setWalking(false);
          removeSkip();
        };
        const skip = () => { tl.progress(1); finish(); };
        skipRef.current = skip;
        const onKey = (e: KeyboardEvent) => { if (!['Tab', 'Shift', 'Alt', 'Meta', 'Control'].includes(e.key)) skip(); };
        const removeSkip = () => {
          window.removeEventListener('wheel', skip);
          window.removeEventListener('touchmove', skip);
          window.removeEventListener('keydown', onKey);
        };
        window.addEventListener('wheel', skip, { passive: true });
        window.addEventListener('touchmove', skip, { passive: true });
        window.addEventListener('keydown', onKey);

        tl.to(pos, { x: -ww - 40, duration, ease: 'none', onUpdate: apply }, 0.3)
          .add(finish)
          .fromTo(q('.hero__foot > *'), { y: 28, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, stagger: 0.1 }, '>-0.35')
          .fromTo(q('.hero__note'), { scale: 0.4, rotation: -26, autoAlpha: 0 }, { scale: 1, rotation: -7, autoAlpha: 1, duration: 0.9, ease: 'back.out(2)' }, '<0.2');
        return () => { removeSkip(); cycleTweens.forEach((t) => t.kill()); };
      }

      // ---- Returning visitors: the quick version ----
      if (walker) gsap.set(walker, { autoAlpha: 0 });
      tl.fromTo(q('.hero__line--1 .ch'), { yPercent: 115 }, { yPercent: 0, duration: 1.15, stagger: 0.03 }, 0.1)
        .fromTo(q('.hero__line--2 .ch'), { yPercent: 115 }, { yPercent: 0, duration: 1.15, stagger: 0.03 }, 0.25)
        .fromTo(q('.arch__curtain'), { yPercent: 0 }, { yPercent: -101, duration: 1.4, ease: 'expo.inOut' }, 0.15)
        .fromTo(sceneStore.hero, { intro: 0 }, { intro: 1, duration: 1.8, ease: 'none' }, 0.45)
        .fromTo(q('.hero__foot > *'), { y: 28, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, stagger: 0.1 }, 0.75)
        .fromTo(q('.hero__note'), { scale: 0.4, rotation: -26, autoAlpha: 0 }, { scale: 1, rotation: -7, autoAlpha: 1, duration: 0.9, ease: 'back.out(2)' }, 1.05);
    },
    { scope: ref },
  );

  // Scroll: headline splits from the centre, arch grows into a colour field, 3D opens up
  useGSAP(
    () => {
      const root = ref.current!;
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      mm.add({ desk: MQ.desk, mob: MQ.mob }, (ctx) => {
        const desk = !!ctx.conditions?.desk;
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root, start: 'top top', end: desk ? '+=120%' : 'bottom top', pin: desk, scrub: true,
            onUpdate: (s) => { sceneStore.hero.progress = s.progress; },
          },
        });
        tl.to(q('.hero__line--1'), { xPercent: desk ? -40 : -30, ease: 'none', duration: 1 }, 0)
          .to(q('.hero__line--2'), { xPercent: desk ? 36 : 30, ease: 'none', duration: 1 }, 0)
          .to(q('.hero__foot'), { y: -60, autoAlpha: 0, ease: 'none', duration: 0.45 }, 0)
          .to(q('.hero__notewrap'), { y: -120, autoAlpha: 0, ease: 'none', duration: 0.4 }, 0)
          .to(q('.hero__cue'), { autoAlpha: 0, duration: 0.2 }, 0);
        if (desk) {
          tl.fromTo(q('.hero__arch'), { clipPath: ARCH.desk }, { clipPath: ARCH.full, ease: 'power1.inOut', duration: 1, immediateRender: false }, 0)
            .to(q('.arch__pink'), { opacity: 1, ease: 'none', duration: 0.4 }, 0.6);
        }
        return () => { sceneStore.hero.progress = 0; };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="hero" id="home" data-nav="auto" aria-labelledby="hero-title">
      <div className="hero__archwrap" aria-hidden="true">
        <div className="hero__arch">
          <div className="arch__glow" />
          <div className="arch__rings" />
          <div className="arch__grain" />
          <div className="arch__pink" />
          <div className="arch__curtain" />
        </div>
      </div>

      <h1 className="hero__title" id="hero-title">
        <span className="sr-only">Creativity in motion.</span>
        <SplitChars text="Creativity" className="hero__line hero__line--1" />
        <SplitChars text="in motion." className="hero__line hero__line--2" />
      </h1>

      <SceneMount
        kind="hero"
        className="hero__canvas"
        fallback={
          <div className="arch__fallback">
            <Shapes items={[
              { k: 'sphere', x: 'calc(var(--arch-cx) - 11vw)', y: 'calc(var(--arch-cy) - 14vw)', s: '22vw', c: '#E0367A' },
              { k: 'ring', x: 'calc(var(--arch-cx) - 2vw)', y: 'calc(var(--arch-cy) + 2vw)', s: '12vw', c: '#2E44E6', bw: '1.4vw' },
              { k: 'sphere', x: 'calc(var(--arch-cx) - 14vw)', y: 'calc(var(--arch-cy) + 5vw)', s: '6vw', c: '#C9B8F2' },
            ]} />
          </div>
        }
      />

      <div className="walker" aria-hidden="true">
        {introVideo ? (
          <video className="walker__video" muted playsInline autoPlay loop preload="auto">
            {introVideo.mov ? <source src={introVideo.mov} type={'video/quicktime; codecs="hvc1"'} /> : null}
            {introVideo.webm ? <source src={introVideo.webm} type="video/webm" /> : null}
          </video>
        ) : (
          <WalkerFigure />
        )}
      </div>


      <div className="hero__notewrap" aria-hidden="true"><span className="hero__note">from shoot to search</span></div>

      <div className="hero__foot">
        <p className="hero__copy">We turn bold ideas into iconic brands through creative storytelling, standout visuals, and intelligent digital strategies.</p>
        <div className="hero__ctas">
          <SmartLink href="/#shoots" className="btn btn--pink" event="hero_plan_shoot">Plan a shoot</SmartLink>
          <SmartLink href="/#work" className="btn btn--ghost" event="hero_discover_work">See our work</SmartLink>
        </div>
      </div>
      {walking ? (
        <button type="button" className="hero__skip" onClick={() => skipRef.current()}>Skip intro</button>
      ) : (
        <span className="hero__cue" aria-hidden="true">Scroll</span>
      )}
    </section>
  );
}
