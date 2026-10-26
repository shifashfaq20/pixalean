import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="nf" data-nav="auto">
      <p className="nf__code" aria-hidden="true">404</p>
      <h1>This page isn&apos;t here.</h1>
      <p>The link may be old, or the page may have moved.</p>
      <Link className="btn btn--pink" href="/">Go to the homepage</Link>
    </section>
  );
}
