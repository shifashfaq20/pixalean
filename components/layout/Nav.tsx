'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { navLinks, site } from '@/lib/content';
import { SmartLink } from '@/components/ui/SmartLink';
import { Wordmark } from '@/components/ui/Wordmark';
import { gsap, useGSAP } from '@/lib/gsap';

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export function Nav() {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false); // keeps the menu out of the a11y tree until first opened
  const [tone, setTone] = useState<'auto' | 'dark' | 'light'>('auto');

  useIsoLayoutEffect(() => {
    window.__pxReady = true;
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) document.documentElement.classList.add('js-anim');
  }, []);

  // Whole-page scroll progress (scroll-linked, no smoothing)
  useGSAP(
    () => {
      gsap.fromTo(barRef.current, { scaleX: 0 }, {
        scaleX: 1, ease: 'none',
        scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true },
      });
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  // Header tone follows whichever section sits under it
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) setTone(((en.target as HTMLElement).dataset.nav as 'auto' | 'dark' | 'light') || 'auto');
      }),
      { rootMargin: '-40px 0px -94% 0px', threshold: 0 },
    );
    const t = window.setTimeout(() => document.querySelectorAll('[data-nav]').forEach((s) => io.observe(s)), 50);
    return () => { window.clearTimeout(t); io.disconnect(); };
  }, [pathname]);

  // Menu: focus, Escape, scroll lock, close on desktop
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    if (open) menuRef.current?.querySelector('a')?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && open) { setOpen(false); toggleRef.current?.focus(); } };
    const mq = window.matchMedia('(min-width: 900px)');
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    return () => { window.removeEventListener('keydown', onKey); mq.removeEventListener('change', onMq); };
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  const close = () => setOpen(false);

  return (
    <>
      <span className="scrollbar" aria-hidden="true"><span ref={barRef} /></span>
      <header ref={navRef} className="nav" data-tone={tone}>
        <SmartLink href="/#home" className="nav__brand" aria-label="pixalean home"><Wordmark /></SmartLink>
        <nav aria-label="Main" className="nav__main">
          <ul className="nav__links">
            {navLinks.map((l) => (
              <li key={l.href}><SmartLink href={l.href}>{l.label}</SmartLink></li>
            ))}
          </ul>
        </nav>
        <SmartLink href="/#enquiry" className="btn btn--plum nav__cta" event="cta_lets_create">
          <span className="btn__dot" aria-hidden="true" />Let&apos;s Create
        </SmartLink>
        <button
          ref={toggleRef}
          className="nav__toggle"
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => { setMounted(true); setOpen((o) => !o); }}
        >
          <span className="bars" aria-hidden="true" />
          <span className="sr-only">{open ? 'Close menu' : 'Menu'}</span>
        </button>
      </header>

      <div id="menu" ref={menuRef} className={`menu${open ? ' is-open' : ''}`} hidden={!mounted} inert={!open}>
        <nav aria-label="Mobile">
          <ul>
            {navLinks.map((l) => (
              <li key={l.href}><SmartLink href={l.href} onNavigate={close}>{l.label}</SmartLink></li>
            ))}
          </ul>
        </nav>
        <div className="menu__meta">
          <SmartLink href="/#enquiry" onNavigate={close} event="cta_lets_create_mobile">Let&apos;s Create</SmartLink>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
      </div>
    </>
  );
}
