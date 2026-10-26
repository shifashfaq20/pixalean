'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { gsap, useGSAP } from '@/lib/gsap';
import { MQ } from '@/lib/motion';
import { MediaFrame } from '@/components/ui/MediaFrame';
import { LineIcon } from '@/components/art/LineIcons';

/** Photo grid for one talent, with a full-screen viewer (arrow keys, swipe, Esc). */
export interface GalleryPhoto { src: string; caption?: string }

export function Gallery({ name, photos }: { name: string; photos: GalleryPhoto[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const touch = useRef<number | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add([MQ.desk, MQ.mob].join(', '), () => {
        ref.current!.querySelectorAll<HTMLElement>('.gal__item').forEach((el, i) => {
          gsap.fromTo(el, { y: 60, autoAlpha: 0, clipPath: 'inset(12% 0% 0% 0% round 18px)' }, {
            y: 0, autoAlpha: 1, clipPath: 'inset(0% 0% 0% 0% round 18px)', duration: 1, delay: (i % 4) * 0.08, ease: 'expo.out',
            scrollTrigger: { trigger: el, start: 'top 92%', once: true },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  const open = (i: number) => { setIndex(i); dlg.current?.showModal(); };
  const step = useCallback((d: number) => setIndex((i) => (i + d + photos.length) % photos.length), [photos.length]);

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    const onKey = (e: KeyboardEvent) => {
      if (!d.open) return;
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [step]);

  return (
    <div ref={ref}>
      {photos.length ? (
        <ul className="gal">
          {photos.map((p, i) => (
            <li key={p.src} className="gal__item">
              <button type="button" className="gal__btn" onClick={() => open(i)} aria-label={`Open photo ${i + 1} of ${photos.length}${p.caption ? `: ${p.caption}` : ''}`}>
                <span className="gal__frame">
                  <MediaFrame src={p.src} alt={p.caption ? `${name}: ${p.caption}` : `${name}, photo ${i + 1}`} sizes="(min-width: 1100px) 24vw, (min-width: 600px) 33vw, 50vw" />
                </span>
                {p.caption ? <span className="gal__cap">{p.caption}</span> : null}
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="gal__empty">Photos from our work with {name} are coming soon.</p>
      )}

      {photos.length ? (
        <dialog ref={dlg} className="viewer" aria-label={`${name} photos`}
          onClick={(e) => { if (e.target === dlg.current) dlg.current?.close(); }}
          onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            if (touch.current === null) return;
            const dx = e.changedTouches[0].clientX - touch.current;
            if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
            touch.current = null;
          }}
        >
          <div className="viewer__stage">
            <Image key={photos[index].src} src={photos[index].src} alt={photos[index].caption ? `${name}: ${photos[index].caption}` : `${name}, photo ${index + 1}`} fill sizes="100vw" className="viewer__img" />
          </div>
          <div className="viewer__bar">
            <span className="viewer__info"><b>{index + 1} / {photos.length}</b>{photos[index].caption ? <span>{photos[index].caption}</span> : null}</span>
            <div className="viewer__btns">
              <button type="button" onClick={() => step(-1)} aria-label="Previous photo"><LineIcon name="prev" /></button>
              <button type="button" onClick={() => step(1)} aria-label="Next photo"><LineIcon name="next" /></button>
              <button type="button" onClick={() => dlg.current?.close()} aria-label="Close"><LineIcon name="close" /></button>
            </div>
          </div>
        </dialog>
      ) : null}
    </div>
  );
}
