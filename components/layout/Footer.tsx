'use client';

import { useRef } from 'react';
import { navLinks, services, site } from '@/lib/content';
import { SmartLink } from '@/components/ui/SmartLink';
import { gsap, useGSAP } from '@/lib/gsap';
import { MQ } from '@/lib/motion';

export function Footer() {
  const ref = useRef<HTMLElement>(null);

  // The wordmark grows to full size as the footer scrolls into view
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add([MQ.desk, MQ.mob].join(', '), () => {
        gsap.fromTo('.footer__mark', { scale: 0.55, yPercent: 30 }, {
          scale: 1, yPercent: 0, ease: 'none', transformOrigin: '0% 100%',
          scrollTrigger: { trigger: ref.current, start: 'top 85%', end: 'bottom bottom', scrub: true },
        });
        gsap.fromTo('.footer__mark i', { rotation: -90, scale: 0 }, {
          rotation: 12, scale: 1, ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top 60%', end: 'bottom bottom', scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <footer ref={ref} className="footer" data-nav="auto">
      <div className="footer__grid">
        <div><p className="footer__tag">Shoots, PR, celebrities and digital growth, under one roof.</p></div>
        <div>
          <h2>Explore</h2>
          <ul>{navLinks.slice(1, 5).map((l) => <li key={l.href}><SmartLink href={l.href}>{l.label}</SmartLink></li>)}</ul>
        </div>
        <div>
          <h2>Services</h2>
          <ul>{services.slice(0, 8).map((s) => <li key={s.slug}><SmartLink href={`/services/${s.slug}`}>{s.name}</SmartLink></li>)}</ul>
        </div>
        <div>
          <h2>Contact</h2>
          <ul>
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><a href={site.phoneHref}>{site.phone}</a></li>
            {site.socials.map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}
          </ul>
        </div>
      </div>
      <p className="footer__mark" aria-hidden="true">pixalean<i /></p>
      <div className="footer__bottom">
        <span>© {new Date().getFullYear()} pixalean. All rights reserved.</span>
        <SmartLink href="/#home">Back to top</SmartLink>
      </div>
    </footer>
  );
}
