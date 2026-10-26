import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { articles } from '@/lib/content';
import { SplitText } from '@/components/ui/SplitText';
import { SmartLink } from '@/components/ui/SmartLink';

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) return {};
  return { title: a.title, description: a.excerpt, alternates: { canonical: `/insights/${a.slug}` }, openGraph: { type: 'article', title: a.title, description: a.excerpt } };
}

export default async function ArticlePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) notFound();
  const others = articles.filter((x) => x.slug !== a.slug);

  return (
    <article className={`ar ar--${a.tone}`} data-nav="auto">
      <header className="ar__head">
        <Link className="back-link" href="/#insights">All notes</Link>
        <span className="post__tag">{a.tag}</span>
        <SplitText as="h1" className="ar__title" lines={[a.title]} />
        <p className="ar__excerpt">{a.excerpt}</p>
      </header>
      <div className="ar__body">
        {a.body.map((p, i) => <p key={i}>{p}</p>)}
      </div>
      <aside className="ar__more" aria-label="More notes">
        <h2>Keep reading</h2>
        <ul>{others.map((o) => <li key={o.slug}><Link href={`/insights/${o.slug}`}>{o.title}</Link></li>)}</ul>
        <SmartLink className="btn btn--pink" href="/#enquiry">Start a project</SmartLink>
      </aside>
    </article>
  );
}
