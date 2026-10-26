'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { MQ } from '@/lib/motion';
import { SplitText } from '@/components/ui/SplitText';
import { SmartLink } from '@/components/ui/SmartLink';
import { MediaFrame } from '@/components/ui/MediaFrame';

const initials = (name: string) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('');

export interface TalentCard { slug: string; name: string; role: string; work?: string; cover: string | null; count: number }

/** "Faces we've worked with": one cover per actress / influencer, each opening a gallery page. */
export function Talent({ talents }: { talents: TalentCard[] }) {
  const ref = useRef<HTMLElement>(null);
  const roles = Array.from(new Set(talents.map((t) => t.role)));
  const [role, setRole] = useState<string>('All');
  const shown = talents.filter((t) => role === 'All' || t.role === role);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add([MQ.desk, MQ.mob].join(', '), () => {
        // each cover opens from a narrow window to the full photo as it scrolls in
        ref.current!.querySelectorAll<HTMLElement>('.tcard').forEach((card, i) => {
          gsap.timeline({ scrollTrigger: { trigger: card, start: 'top 95%', end: 'top 45%', scrub: true } })
            .fromTo(card.querySelector('.tcard__media'), { clipPath: 'inset(18% 14% 18% 14% round 22px)' }, { clipPath: 'inset(0% 0% 0% 0% round 22px)', ease: 'power2.out' }, 0)
            .fromTo(card.querySelector('.media__img, .media__ph'), { scale: 1.3 }, { scale: 1, ease: 'none' }, 0)
            .fromTo(card, { y: 40 + (i % 3) * 30 }, { y: 0, ease: 'none' }, 0);
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  const pick = (r: string) => { setRole(r); window.requestAnimationFrame(() => ScrollTrigger.refresh()); };
  const plural = (r: string) => ({ Actress: 'Actresses', Celebrity: 'Celebrities' } as Record<string, string>)[r] ?? `${r}s`;

  return (
    <section ref={ref} className="talent" id="work" data-nav="auto" aria-labelledby="talent-title">
      <header className="talent__head">
        <SplitText as="h2" id="talent-title" className="display" lines={['Faces we\u2019ve', 'worked with']} />
        <p className="lede">Celebrities, models and influencers we have created shoots, campaigns and content with. Tap a name to see the work.</p>
      </header>
      {roles.length > 1 ? (
        <div className="chips-row" role="group" aria-label="Filter by role">
          {['All', ...roles].map((r) => (
            <button key={r} type="button" className="chip" aria-pressed={role === r} onClick={() => pick(r)}>{r === 'All' ? 'All' : plural(r)}</button>
          ))}
        </div>
      ) : null}
      <ul className="talent__grid">
        {shown.map((t, i) => (
          <li key={t.slug}>
            <Link href={`/work/${t.slug}`} className="tcard">
              <div className="tcard__media">
                <MediaFrame src={t.cover} alt={`${t.name}, ${t.role}`} sizes="(min-width: 1100px) 30vw, (min-width: 600px) 45vw, 50vw" monogram={initials(t.name)} priority={i < 3} />
              </div>
              <div className="tcard__meta">
                <span className="tcard__name">{t.name}</span>
                <span className="tcard__role">{t.role}{t.work ? ` \u00B7 ${t.work}` : ''}</span>
                <span className="tcard__more">{t.count ? `View ${t.count} photo${t.count === 1 ? '' : 's'}` : 'View work'}</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <div className="talent__cta">
        <p>Want actresses or influencers for your brand?</p>
        <SmartLink className="btn btn--pink" href="/#enquiry" service="Influencer & Celebrity Marketing" event="cta_talent">Book a campaign</SmartLink>
      </div>
    </section>
  );
}
