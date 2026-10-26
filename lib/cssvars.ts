import type { CSSProperties } from 'react';

/** Type-safe helper for inline CSS custom properties: style={vars({ '--x': '20%' })} */
export function vars(v: Record<`--${string}`, string | number>): CSSProperties {
  return v as unknown as CSSProperties;
}
