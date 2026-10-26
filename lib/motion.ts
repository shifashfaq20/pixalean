'use client';

import { gsap, ScrollTrigger } from './gsap';

/**
 * Shared motion system. Every section uses these breakpoints and helpers so
 * timing and behaviour stay consistent across the site.
 */
export const MQ = {
  /** desktop with motion allowed: pins, horizontal tracks, 3D camera moves */
  desk: '(min-width: 900px) and (prefers-reduced-motion: no-preference)',
  /** small screens with motion allowed: lighter, non-pinned versions */
  mob: '(max-width: 899.98px) and (prefers-reduced-motion: no-preference)',
} as const;

export const EASE = { out: 'expo.out', inOut: 'power2.inOut', soft: 'power2.out' } as const;

type Targets = gsap.TweenTarget;

/** Word-mask reveal for <SplitText> headings (targets .split__wi). */
export function revealWords(el: Element, opts: { start?: string; delay?: number } = {}) {
  const words = el.querySelectorAll('.split__wi');
  if (!words.length) return;
  gsap.fromTo(
    words,
    { yPercent: 115 },
    { yPercent: 0, duration: 1.1, ease: EASE.out, stagger: 0.06, delay: opts.delay ?? 0,
      scrollTrigger: { trigger: el, start: opts.start ?? 'top 88%', once: true } },
  );
}

/** Scroll-linked vertical parallax. speed 1 ≈ 90px each way across the trigger. */
export function parallax(el: Element, speed: number, trigger?: Element | null) {
  gsap.fromTo(
    el,
    { y: () => speed * 90 },
    { y: () => -speed * 90, ease: 'none',
      scrollTrigger: { trigger: trigger ?? el, start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true } },
  );
}

/** Draw an SVG path that has pathLength="1". */
export function drawPath(tl: gsap.core.Timeline, path: Targets, vars: gsap.TweenVars = {}, position?: gsap.Position) {
  return tl.fromTo(path, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', duration: 1, ...vars }, position);
}

/** Two panels move away from the centre (horizontal by default). */
export function centreSplit(
  tl: gsap.core.Timeline,
  a: Targets,
  b: Targets,
  { axis = 'x', duration = 1, ease = EASE.inOut, position = 0 }: { axis?: 'x' | 'y'; duration?: number; ease?: string; position?: gsap.Position } = {},
) {
  const prop = axis === 'x' ? 'xPercent' : 'yPercent';
  tl.to(a, { [prop]: -101, duration, ease }, position).to(b, { [prop]: 101, duration, ease }, position);
  return tl;
}

/**
 * Explode an object's parts. Each part carries data-dx / data-dy / data-r / data-s
 * describing where it travels when the object "opens up".
 */
export function explodeVars(collapse = false): gsap.TweenVars {
  const num = (el: Element, k: string, d: number) => {
    const v = (el as HTMLElement | SVGElement).dataset?.[k];
    return v === undefined ? d : Number(v);
  };
  return collapse
    ? { x: 0, y: 0, rotation: 0, scale: 1, transformOrigin: '50% 50%' }
    : {
        x: (_i: number, el: Element) => num(el, 'dx', 0),
        y: (_i: number, el: Element) => num(el, 'dy', 0),
        rotation: (_i: number, el: Element) => num(el, 'r', 0),
        scale: (_i: number, el: Element) => num(el, 's', 1),
        transformOrigin: '50% 50%',
      };
}

/** Scroll position (px) for a timeline label inside a scrubbed ScrollTrigger timeline. */
export function scrollForLabel(tl: gsap.core.Timeline, label: string) {
  const st = tl.scrollTrigger;
  if (!st) return 0;
  const t = tl.labels[label] ?? 0;
  return st.start + (t / tl.duration()) * (st.end - st.start);
}

/** Smooth-scroll to an element, respecting reduced motion, then move focus to it. */
export function scrollToElement(target: Element | null, { focus = true } = {}) {
  if (!target) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const top = target.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top: Math.max(0, top), behavior: reduce ? 'auto' : 'smooth' });
  if (focus && target instanceof HTMLElement) {
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    window.setTimeout(() => target.focus({ preventScroll: true }), reduce ? 0 : 700);
  }
}

export function refreshScroll() {
  if (typeof window !== 'undefined') ScrollTrigger.refresh();
}
