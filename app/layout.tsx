// import type { Metadata, Viewport } from 'next';
// import type { ReactNode } from 'react';
// import { Instrument_Serif, Plus_Jakarta_Sans, Unbounded } from 'next/font/google';
// import { Nav } from '@/components/layout/Nav';
// import { Footer } from '@/components/layout/Footer';
// import { MotionRoot } from '@/components/layout/MotionRoot';
// import { Analytics } from '@/components/layout/Analytics';
// import { services, site } from '@/lib/content';
// import './globals.css';

// const display = Unbounded({ subsets: ['latin'], variable: '--font-unbounded', display: 'swap' });
// const body = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta', display: 'swap' });
// const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-instrument-serif', display: 'swap' });

// export const metadata: Metadata = {
//   metadataBase: new URL(site.url),
//   title: { default: 'pixalean | Creative & Digital Agency', template: '%s | pixalean' },
//   description: site.description,
//   alternates: { canonical: '/' },
//   openGraph: {
//     type: 'website', siteName: 'pixalean', url: site.url,
//     title: 'pixalean | Creativity in motion',
//     description: 'We turn bold ideas into iconic brands through creative storytelling, standout visuals, and intelligent digital strategies.',
//   },
//   twitter: { card: 'summary_large_image', title: 'pixalean | Creativity in motion', description: 'Creative production, brand communications and digital growth from one agency.' },
// };

// export const viewport: Viewport = { themeColor: '#FFFFFF', width: 'device-width', initialScale: 1, viewportFit: 'cover' };

// const jsonLd = {
//   '@context': 'https://schema.org',
//   '@type': 'ProfessionalService',
//   name: 'pixalean',
//   url: site.url,
//   email: site.email,
//   telephone: site.phone,
//   description: site.description,
//   hasOfferCatalog: {
//     '@type': 'OfferCatalog',
//     name: 'Services',
//     itemListElement: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: `${site.url}/services/${s.slug}` } })),
//   },
// };

// // Adds .js-anim before first paint (only when motion is allowed) so animated
// // elements start hidden instead of flashing. Removed after 12s if JS never boots
// // (the app re-adds it as soon as it starts). Opening the site always starts at
// // the top so the opening walk plays; #links still jump straight to their section.
// const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');if(!location.hash&&'scrollRestoration' in history)history.scrollRestoration='manual';if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('js-anim');setTimeout(function(){if(!window.__pxReady)d.classList.remove('js-anim')},12000);}})();`;

// export default function RootLayout({ children }: { children: ReactNode }) {
//   return (
//     <html lang="en" className={`${display.variable} ${body.variable} ${serif.variable}`} suppressHydrationWarning>
//       <head>
//         <script dangerouslySetInnerHTML={{ __html: bootScript }} />
//       </head>
//       <body>
//         <a className="skip" href="#main">Skip to content</a>
//         <Nav />
//         <main id="main">{children}</main>
//         <Footer />
//         <MotionRoot />
//         <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
//         <Analytics />
//       </body>
//     </html>
//   );
// }




import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Instrument_Serif, Plus_Jakarta_Sans, Unbounded } from 'next/font/google';
import { Nav } from '@/components/layout/Nav';
import { Footer } from '@/components/layout/Footer';
import { MotionRoot } from '@/components/layout/MotionRoot';
import { Analytics } from '@/components/layout/Analytics';
import MetaPixel from '@/components/MetaPixel';
import { services, site } from '@/lib/content';
import './globals.css';

const display = Unbounded({ subsets: ['latin'], variable: '--font-unbounded', display: 'swap' });
const body = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta', display: 'swap' });
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-instrument-serif', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'pixalean | Creative & Digital Agency', template: '%s | pixalean' },
  description: site.description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website', siteName: 'pixalean', url: site.url,
    title: 'pixalean | Creativity in motion',
    description: 'We turn bold ideas into iconic brands through creative storytelling, standout visuals, and intelligent digital strategies.',
  },
  twitter: { card: 'summary_large_image', title: 'pixalean | Creativity in motion', description: 'Creative production, brand communications and digital growth from one agency.' },
  verification: {
    other: {
      'facebook-domain-verification': 'l1chlvmv46kt3nuyeuhlm78k9x42l5',
    },
  },
};

export const viewport: Viewport = { themeColor: '#FFFFFF', width: 'device-width', initialScale: 1, viewportFit: 'cover' };

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'pixalean',
  url: site.url,
  email: site.email,
  telephone: site.phone,
  description: site.description,
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Services',
    itemListElement: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: `${site.url}/services/${s.slug}` } })),
  },
};

// Adds .js-anim before first paint (only when motion is allowed) so animated
// elements start hidden instead of flashing. Removed after 12s if JS never boots
// (the app re-adds it as soon as it starts). Opening the site always starts at
// the top so the opening walk plays; #links still jump straight to their section.
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');if(!location.hash&&'scrollRestoration' in history)history.scrollRestoration='manual';if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('js-anim');setTimeout(function(){if(!window.__pxReady)d.classList.remove('js-anim')},12000);}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <MotionRoot />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Analytics />
        <MetaPixel />
      </body>
    </html>
  );
}