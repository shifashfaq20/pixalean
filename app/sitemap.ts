import type { MetadataRoute } from 'next';
import { articles, services, site } from '@/lib/content';
import { getTalents } from '@/lib/media';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: site.url, lastModified: now, changeFrequency: 'monthly', priority: 1 },
    ...getTalents().map((t) => ({ url: `${site.url}/work/${t.slug}`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 })),
    ...services.map((s) => ({ url: `${site.url}/services/${s.slug}`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...articles.map((a) => ({ url: `${site.url}/insights/${a.slug}`, lastModified: now, changeFrequency: 'yearly' as const, priority: 0.5 })),
  ];
}
