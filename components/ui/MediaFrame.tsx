import Image from 'next/image';
import type { ReactNode } from 'react';
import { LineIcon } from '@/components/art/LineIcons';

/** A photo, or a calm placeholder (icon + label, or initials) until the photo exists. */
export function MediaFrame({
  src, alt, sizes, icon = 'image', label, monogram, art, priority = false, className = '',
}: {
  src: string | null;
  alt: string;
  sizes: string;
  icon?: string;
  label?: string;
  /** e.g. "HA": shown large instead of the icon when there is no photo */
  monogram?: string;
  /** custom artwork for the placeholder (e.g. a service badge) */
  art?: ReactNode;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={`media ${className}`}>
      {src ? (
        <Image className="media__img" src={src} alt={alt} fill sizes={sizes} priority={priority} />
      ) : monogram ? (
        <div className="media__ph media__ph--mono" aria-hidden="true"><span className="media__mono">{monogram}</span></div>
      ) : art ? (
        <div className="media__ph media__ph--art" aria-hidden="true">
          <span className="media__ghost"><LineIcon name={icon} size={520} stroke={0.5} /></span>
          {art}
          {label ? <span className="media__label">{label}</span> : null}
        </div>
      ) : (
        <div className="media__ph" aria-hidden="true">
          <LineIcon name={icon} size={40} stroke={1.25} />
          {label ? <span className="media__label">{label}</span> : null}
        </div>
      )}
    </div>
  );
}
