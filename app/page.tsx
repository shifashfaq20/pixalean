import { reach, talentEntries } from '@/lib/content';
import { getBrands, getIntroVideo, getPlatformLogos, getServiceImages, getShootImages, getTalents } from '@/lib/media';
import { Hero } from '@/components/sections/Hero';
import { ShootOffer } from '@/components/sections/ShootOffer';
import { Brands } from '@/components/sections/Brands';
import { Reach, type ReachStat } from '@/components/sections/Reach';
import { Talent } from '@/components/sections/Talent';
import { About } from '@/components/sections/About';
import { Services } from '@/components/sections/Services';
import { DigitalLab } from '@/components/sections/DigitalLab';
import { Process } from '@/components/sections/Process';
import { Insights } from '@/components/sections/Insights';
import { Trust } from '@/components/sections/Trust';
import { FinalCta } from '@/components/sections/FinalCta';

// Section order matters: pinned ScrollTriggers are created top to bottom.
export default function HomePage() {
  const talents = getTalents();
  const realTalents = talents.filter((t) => !t.placeholder);
  const brands = getBrands();

  // Reach: use typed-in numbers, else counts we can derive from real content
  const followers = talentEntries.reduce((sum, t) => sum + (t.followersM ?? 0), 0);
  const auto = { talents: realTalents.length, brands: brands.length, followers: Math.round(followers * 10) / 10 };
  const stats: ReachStat[] = reach.stats.map((s) => {
    const derived = s.auto ? auto[s.auto] : 0;
    return { value: s.value ?? (derived > 0 ? derived : null), suffix: s.value !== null || s.auto === 'followers' ? s.suffix : s.auto === 'talents' ? '' : s.suffix, label: s.label };
  });

  return (
    <>
      <Hero introVideo={getIntroVideo()} />
      <ShootOffer images={getShootImages()} />
      <Brands brands={brands} names={realTalents.map((t) => t.name)} />
      <Talent talents={talents.map((t) => ({ slug: t.slug, name: t.name, role: t.role, work: t.work, cover: t.cover, count: t.photos.length }))} />
      <Reach stats={stats} />
      <About />
      <Services images={getServiceImages()} platformLogos={getPlatformLogos()} />
      <DigitalLab />
      <Process />
      <Insights />
      <Trust />
      <FinalCta />
    </>
  );
}
