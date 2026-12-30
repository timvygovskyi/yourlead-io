import type { Metadata } from 'next';
import Link from 'next/link';
import { POSTS } from '@/data/posts';

const title = 'Video & Marketing Tips for Trades | Lead Your Marketing Blog';
const description =
  'Practical guides on video, reels and Meta lead ads for roofers, landscapers, HVAC and renovation companies in Halton and Mississauga.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/blog' },
  openGraph: { type: 'website', siteName: 'Lead Your Marketing', url: '/blog', title, description },
};

const fmt = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' });

export default function BlogIndex() {
  const posts = [...POSTS].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <main className="legal" data-ground="light">
      <header className="legal__head">
        <h1>Blog</h1>
        <p className="legal__updated">Video and marketing for trades in Halton and Mississauga.</p>
      </header>
      <div className="legal__body">
        <article className="prose">
          {posts.map((p) => (
            <section key={p.slug}>
              <h2><Link href={`/blog/${p.slug}`}>{p.title}</Link></h2>
              <p>{p.description}</p>
              <p className="legal__updated">{fmt(p.date)} · {p.readMins} min read</p>
            </section>
          ))}
        </article>
      </div>
    </main>
  );
}
