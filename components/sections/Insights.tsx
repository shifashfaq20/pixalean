'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { gsap, useGSAP } from '@/lib/gsap';
import { MQ } from '@/lib/motion';
import { articles } from '@/lib/content';
import { SplitText } from '@/components/ui/SplitText';

export function Insights() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref.current);
      const mm = gsap.matchMedia();
      mm.add(MQ.desk, () => {
        // cards rise at different speeds, then their artwork opens as they settle
        (q('.post') as HTMLElement[]).forEach((card, i) => {
          gsap.timeline({ scrollTrigger: { trigger: q('.insights__grid')[0], start: 'top 95%', end: 'top 35%', scrub: true } })
            .fromTo(card, { y: 120 + i * 70 }, { y: 0, ease: 'none' }, 0)
            .fromTo(card.querySelector('.post__art'), { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.out' }, 0.2);
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="insights" id="insights" data-nav="light" aria-labelledby="insights-title">
      <header className="insights__head">
        <SplitText as="h2" id="insights-title" className="display" lines={['Notes from', 'the studio.']} />
        <p className="lede">Short reads on design, content and growth. Each one takes about two minutes.</p>
      </header>
      <div className="insights__grid">
        {articles.map((a, i) => (
          <Link key={a.slug} href={`/insights/${a.slug}`} className="post">
            <span className={`post__art post__art--${a.tone}`} aria-hidden="true"><span className="post__no">{String(i + 1).padStart(2, '0')}</span><span className="post__tagbig">{a.tag}</span></span>
            <span className="post__body">
              <span className="post__tag">{a.tag}</span>
              <span className="post__title">{a.title}</span>
              <span className="post__more">Read the note</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
