import { vars } from '@/lib/cssvars';

type Shape = { k: 'sphere' | 'pill' | 'ring' | 'arch' | 'block'; x: string; y: string; s: string; c: string; r?: string; bw?: string; ar?: string };

/** CSS-only 3D-look shapes, used as the fallback when WebGL is unavailable. */
export function Shapes({ items }: { items: Shape[] }) {
  return (
    <>
      {items.map((it, i) => (
        <span
          key={i}
          className={`s s-${it.k}`}
          style={vars({ '--x': it.x, '--y': it.y, '--s': it.s, '--c': it.c, ...(it.r ? { '--r': it.r } : {}), ...(it.bw ? { '--bw': it.bw } : {}), ...(it.ar ? { '--ar': it.ar } : {}) })}
        />
      ))}
    </>
  );
}
