import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { services } from '@/lib/content';
import { findImage, getPlatformLogos } from '@/lib/media';
import { SplitText } from '@/components/ui/SplitText';
import { SmartLink } from '@/components/ui/SmartLink';
import { MediaFrame } from '@/components/ui/MediaFrame';
import { LineIcon } from '@/components/art/LineIcons';
import { ServiceBadge } from '@/components/art/ServiceBadge';
import { Platforms } from '@/components/ui/Platforms';

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return {};
  return { title: s.name, description: s.description, alternates: { canonical: `/services/${s.slug}` }, openGraph: { title: `${s.name} | pixalean`, description: s.description } };
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const index = services.findIndex((x) => x.slug === slug);
  if (index < 0) notFound();
  const s = services[index];
  const next = services[(index + 1) % services.length];
  const img = findImage(`/services/${s.slug}`);
  const dark = s.tone === 'navy';

  return (
    <article className="sp">
      <section className={`sp__hero tone--${s.tone}${dark ? ' on-dark' : ''}`} data-nav={dark ? 'dark' : 'auto'} aria-labelledby="sp-title">
        <div className="sp__intro">
          <Link className="back-link" href="/#services">All services</Link>
          <span className="svcp__head"><ServiceBadge kind={s.kind} size={60} /><span className="svcp__no">{s.num}</span></span>
          <SplitText as="h1" id="sp-title" className="sp__title" lines={[s.name]} />
          <p className="sp__lede">{s.description}</p>
          <Platforms list={s.platforms} logos={getPlatformLogos()} />
          <SmartLink className="btn btn--pink" href="/#enquiry" service={s.name}>Get a quote</SmartLink>
        </div>
        <div className="sp__frame">
          <MediaFrame src={img} alt={s.name} sizes="(min-width: 900px) 45vw, 92vw" icon={s.kind} label={s.name} art={<ServiceBadge kind={s.kind} size={140} />} priority />
        </div>
      </section>

      <section className="sp__body" data-nav="auto" aria-labelledby="sp-features">
        <h2 id="sp-features" className="sp__h2">What you get</h2>
        <ul className="sp__features">
          {s.features.map((f, i) => (
            <li key={f.title}>
              <span className="sp__fnum" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </li>
          ))}
        </ul>
        <h2 className="sp__h2">What you receive</h2>
        <ul className="sp__deliverables">
          {s.deliverables.map((d) => <li key={d}><LineIcon name="check" size={16} stroke={2} />{d}</li>)}
        </ul>
      </section>

      <section className="sp__next on-dark" data-nav="dark" aria-label="Next service">
        <span>Next service</span>
        <Link href={`/services/${next.slug}`} className="sp__nextlink">{next.name}</Link>
      </section>
    </article>
  );
}
