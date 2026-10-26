import type { Metadata } from 'next';
import path from 'node:path';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getTalents } from '@/lib/media';
import { SplitText } from '@/components/ui/SplitText';
import { SmartLink } from '@/components/ui/SmartLink';
import { Gallery } from '@/components/sections/Gallery';

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return getTalents().map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const t = getTalents().find((x) => x.slug === slug);
  if (!t) return {};
  return {
    title: `${t.name}: our work`,
    description: t.about ?? `Shoots, campaigns and content pixalean created with ${t.name}.`,
    alternates: { canonical: `/work/${t.slug}` },
    openGraph: { title: `${t.name} | pixalean`, images: t.cover ? [t.cover] : undefined },
  };
}

export default async function TalentPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const all = getTalents();
  const i = all.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const t = all[i];
  const next = all[(i + 1) % all.length];

  const facts = [
    { label: 'Project', value: t.campaign },
    { label: 'Brand', value: t.brand },
    { label: 'Year', value: t.year },
    { label: 'Followers', value: t.followersM ? `${t.followersM}M` : undefined },
    { label: 'Photos', value: t.photos.length ? String(t.photos.length) : undefined },
  ].filter((f): f is { label: string; value: string } => !!f.value);

  const photos = t.photos.map((src) => ({ src, caption: t.captions?.[path.basename(src)] }));

  return (
    <article className="wp">
      <header className="wp__head" data-nav="auto">
        <Link className="back-link" href="/#work">All work</Link>
        <span className="wp__role">{t.role}{t.work ? ` \u00B7 ${t.work}` : ''}</span>
        <SplitText as="h1" className="wp__name" lines={[t.name]} />
      </header>

      <section className="wp__details" data-nav="auto" aria-label={`About our work with ${t.name}`}>
        {facts.length ? (
          <dl className="wp__facts">
            {facts.map((f) => (
              <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
            ))}
          </dl>
        ) : null}
        <div className="wp__story">
          <p className="wp__about">{t.about ?? `Shoots, campaigns and content we created with ${t.name}.`}</p>
          {t.didWhat?.length ? (
            <div className="wp__did">
              <span>What we did</span>
              <ul>{t.didWhat.map((d) => <li key={d}>{d}</li>)}</ul>
            </div>
          ) : null}
          {t.link ? <a className="wp__link" href={t.link} target="_blank" rel="noopener noreferrer">See the post</a> : null}
        </div>
      </section>

      <section className="wp__gallery" data-nav="auto" aria-label={`${t.name} photos`}>
        <Gallery name={t.name} photos={photos} />
      </section>

      <section className="wp__cta" data-nav="auto" aria-label="Start a campaign">
        <p>Want a campaign like this for your brand?</p>
        <SmartLink className="btn btn--pink" href="/#enquiry" service="Influencer & Celebrity Marketing">Start a campaign</SmartLink>
      </section>
      {next.slug !== t.slug ? (
        <section className="sp__next on-dark" data-nav="dark" aria-label="Next">
          <span>Next</span>
          <Link href={`/work/${next.slug}`} className="sp__nextlink">{next.name}</Link>
        </section>
      ) : null}
    </article>
  );
}
