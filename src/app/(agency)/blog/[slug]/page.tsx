import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { POSTS, getPost } from '@/data/posts';
import { BUSINESS, SITE_URL } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const url = `/blog/${post.slug}`;
  return {
    title: `${post.title} | Lead Your Marketing`,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      siteName: 'Lead Your Marketing',
      url,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      images: [{ url: '/brand/og-image.png', width: 1200, height: 630, alt: 'Lead Your Marketing' }],
    },
  };
}

const fmt = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' });

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
    image: `${SITE_URL}/brand/og-image.png`,
    author: { '@type': 'Person', name: BUSINESS.founder },
    publisher: { '@id': `${SITE_URL}/#business` },
  };

  return (
    <main className="legal" data-ground="light">
      <script
        type="application/ld+json"
        // Built from static post data; no user input.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
      <header className="legal__head">
        <p className="legal__updated"><Link href="/blog">← Blog</Link></p>
        <h1>{post.title}</h1>
        <p className="legal__updated">
          {fmt(post.date)} · {post.readMins} min read · By {BUSINESS.founder}
        </p>
      </header>
      <div className="legal__body">
        <article className="prose">
          {post.sections.map((s, i) => (
            <section key={i}>
              {s.heading && <h2>{s.heading}</h2>}
              {s.paragraphs?.map((t, j) => <p key={j}>{t}</p>)}
              {s.list && (
                <ul>
                  {s.list.map((t, j) => <li key={j}>{t}</li>)}
                </ul>
              )}
            </section>
          ))}
          <section>
            <h2>Want a sample for your business?</h2>
            <p>
              I write a free 30-second sample ad for trades in Halton and Mississauga, based on your own jobs.{' '}
              <Link href="/video#quote">Ask for yours on the video page</Link>.
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}
