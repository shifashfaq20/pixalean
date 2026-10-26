import type { ServiceKind } from '@/lib/content';
import { LineIcon } from './LineIcons';

/** Original glossy badge for each service: palette gradient + line icon. */
export function ServiceBadge({ kind, size = 56 }: { kind: ServiceKind; size?: number }) {
  return (
    <span className={`badge badge--${kind}`} style={{ width: size, height: size }} aria-hidden="true">
      <LineIcon name={kind} size={Math.round(size * 0.46)} stroke={size > 80 ? 1.4 : 1.7} />
    </span>
  );
}
