import type { JSX } from 'react';

// A small, consistent line-icon set (24px grid, round caps). Professional and quiet:
// they label things, they don't decorate.
const P: Record<string, JSX.Element> = {
  photo: (<><path d="M3 8.5A1.5 1.5 0 0 1 4.5 7H7l1.5-2h7L17 7h2.5A1.5 1.5 0 0 1 21 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z" /><circle cx="12" cy="13" r="3.5" /></>),
  pr: (<><path d="M4 5h13v14H6a2 2 0 0 1-2-2z" /><path d="M17 9h3v8a2 2 0 0 1-2 2" /><path d="M7.5 9h6M7.5 12.5h6M7.5 16h4" /></>),
  influencer: (<><circle cx="10" cy="8" r="3.5" /><path d="M3.5 20a6.5 6.5 0 0 1 13 0" /><path d="m18.5 3.5.9 1.9 2.1.3-1.5 1.5.4 2.1-1.9-1-1.9 1 .4-2.1-1.5-1.5 2.1-.3z" /></>),
  styling: (<><path d="M12 7.5a2 2 0 1 1 2-2" /><path d="M12 7.5v1.2L3.6 15a1.5 1.5 0 0 0 .9 2.7h15a1.5 1.5 0 0 0 .9-2.7L12 8.7" /></>),
  web: (<><rect x="3" y="4" width="18" height="12.5" rx="1.5" /><path d="M8.5 20h7M12 16.5V20" /></>),
  seo: (<><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></>),
  meta: (<><rect x="6.5" y="2.5" width="11" height="19" rx="2" /><path d="M12 15.5s-3-1.8-3-3.8a1.6 1.6 0 0 1 3-.8 1.6 1.6 0 0 1 3 .8c0 2-3 3.8-3 3.8z" /></>),
  ads: (<><rect x="2.5" y="5" width="19" height="14" rx="2.5" /><path d="M10 9.2v5.6l4.8-2.8z" /></>),
  ai: (<><path d="m12 3 1.8 4.7 4.7 1.8-4.7 1.8L12 16l-1.8-4.7-4.7-1.8 4.7-1.8z" /><path d="m18.5 15.5.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" /></>),
  chat: (<path d="M4 5.5h16v10H9l-4 3.5v-3.5H4z" />),
  plan: (<><rect x="5" y="4.5" width="14" height="16" rx="2" /><path d="M9 4.5V3h6v1.5" /><path d="m9 13 2 2 4-4" /></>),
  create: (<><path d="m14.5 4.5 5 5L9 20H4v-5z" /><path d="m12.5 6.5 5 5" /></>),
  chart: (<><path d="M4 4v16h16" /><path d="m7.5 15 4-4 3 3 5-6" /></>),
  check: (<path d="m5 12.5 4.5 4.5L19 7.5" />),
  image: (<><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="10" r="2" /><path d="m21 16-5-5-9 9" /></>),
  close: (<path d="M6 6l12 12M18 6 6 18" />),
  prev: (<path d="m14.5 5-7 7 7 7" />),
  next: (<path d="m9.5 5 7 7-7 7" />),
};

export type IconName = keyof typeof P;

export function LineIcon({ name, size = 24, stroke = 1.5, className }: { name: string; size?: number; stroke?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {P[name] ?? P.image}
    </svg>
  );
}
