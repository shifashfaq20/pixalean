// Server-only helpers: discover photos, logos and the intro video in /public at
// build time, so adding content is just dropping files into folders.
import fs from 'node:fs';
import path from 'node:path';
import { brandNames, platformNames, services, shootOffer, talentEntries, type Platform, type TalentEntry, type TalentRole } from './content';

const PUBLIC = path.join(process.cwd(), 'public');
const IMAGE_EXTS = ['.jpg', '.jpeg', '.png', '.webp', '.avif', '.svg'];

const exists = (rel: string) => {
  try { return fs.statSync(path.join(PUBLIC, rel)).isFile(); } catch { return false; }
};

/** "/services/photoshoots-video" -> "/services/photoshoots-video.jpg" if any image extension exists */
export function findImage(base: string): string | null {
  for (const ext of IMAGE_EXTS) if (exists(base + ext)) return base + ext;
  return null;
}

/** Every image directly inside a public folder, sorted by file name. */
export function listImages(dir: string): string[] {
  try {
    return fs
      .readdirSync(path.join(PUBLIC, dir))
      .filter((f) => IMAGE_EXTS.includes(path.extname(f).toLowerCase()) && !f.startsWith('.'))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
      .map((f) => `${dir}/${f}`);
  } catch {
    return [];
  }
}

function listDirs(dir: string): string[] {
  try {
    return fs.readdirSync(path.join(PUBLIC, dir), { withFileTypes: true }).filter((d) => d.isDirectory() && !d.name.startsWith('.')).map((d) => d.name);
  } catch {
    return [];
  }
}

const titleCase = (slug: string) => slug.split(/[-_]+/).filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join(' ');

export interface Talent extends Omit<TalentEntry, 'role'> {
  role: TalentRole | 'Talent';
  cover: string | null;
  photos: string[];
}

/** Talents from lib/content.ts plus any extra folder found in public/work/. */
export function getTalents(): Talent[] {
  const listed = talentEntries.map((t) => t.slug);
  const extra = listDirs('/work').filter((d) => !listed.includes(d));
  const all = [
    ...talentEntries,
    ...extra.map((slug): Omit<Talent, 'cover' | 'photos'> => ({ slug, name: titleCase(slug), role: 'Talent' })),
  ];
  return all.map((t) => {
    const images = listImages(`/work/${t.slug}`);
    const cover = images.find((p) => /\/cover\.[a-z]+$/i.test(p)) ?? null;
    const photos = images.filter((p) => p !== cover);
    return { ...t, cover: cover ?? photos[0] ?? null, photos };
  });
}

export interface Brand { name: string; logo: string | null }
const slugify = (v: string) => v.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

/** Brands from lib/content.ts (with their logo if one is in public/brands/), plus any other logo found there. */
export function getBrands(): Brand[] {
  const files = listImages('/brands');
  const used = new Set<string>();
  const listed = brandNames.map((name) => {
    const logo = files.find((f) => slugify(path.basename(f, path.extname(f))) === slugify(name)) ?? null;
    if (logo) used.add(logo);
    return { name, logo };
  });
  const extra = files.filter((f) => !used.has(f)).map((logo) => ({ name: titleCase(path.basename(logo, path.extname(logo))), logo }));
  return [...listed, ...extra];
}

export function getServiceImages(): Record<string, string | null> {
  return Object.fromEntries(services.map((s) => [s.slug, findImage(`/services/${s.slug}`)]));
}

export function getShootImages(): (string | null)[] {
  return shootOffer.frames.map((f) => findImage(`/production/${f.file}`));
}

/** Intro walk video (transparent), if provided. */
export function getIntroVideo(): { webm: string | null; mov: string | null } | null {
  const webm = exists('/intro/walk.webm') ? '/intro/walk.webm' : null;
  const mov = exists('/intro/walk.mov') ? '/intro/walk.mov' : exists('/intro/walk.mp4') ? '/intro/walk.mp4' : null;
  return webm || mov ? { webm, mov } : null;
}

/** Official platform logos you added to public/platforms/ (instagram.svg, youtube.png …). */
export function getPlatformLogos(): Partial<Record<Platform, string>> {
  const out: Partial<Record<Platform, string>> = {};
  (Object.keys(platformNames) as Platform[]).forEach((p) => {
    const logo = findImage(`/platforms/${p}`);
    if (logo) out[p] = logo;
  });
  return out;
}
