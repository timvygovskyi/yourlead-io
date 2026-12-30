import type { Metadata } from 'next';
import Image from 'next/image';
import QuoteForm from '../_components/QuoteForm';
import PackageQuoteLink from '../_components/PackageQuoteLink';
import type { VideoPackageSlug } from '@/data/videoQuote';

const title = 'Video for Halton & Mississauga Trades | Lead Your Marketing';
const description =
  'Job-site video, reels and Meta lead ads for roofers, landscapers, HVAC and renovation crews in Milton, Oakville, Burlington, Georgetown and Mississauga.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/video' },
  openGraph: {
    type: 'website',
    siteName: 'Lead Your Marketing',
    url: '/video',
    title,
    description,
    images: [{ url: '/brand/og-image.png', width: 1200, height: 630, alt: 'Lead Your Marketing' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/brand/og-image.png'] },
};

const PACKAGES: { slug: VideoPackageSlug; name: string; price: string; per?: string; body: string; note: string; cta: string }[] = [
  {
    slug: 'signature-shoot',
    name: 'Signature Shoot',
    price: '$1,800',
    body: 'One morning on your job site gets you a 60–90s brand video and 4 reels, with 2 rounds of changes.',
    note: 'Move to monthly within 30 days and the $1,800 counts toward your first month.',
    cta: 'Book the Signature Shoot',
  },
  {
    slug: 'lead-engine',
    name: 'Lead Engine',
    price: '$3,000',
    per: '/mo',
    body: 'One shoot a month, 12 reels, posting on Instagram and Facebook, Meta lead ads (ad spend extra) and a monthly report.',
    note: '3-month minimum.',
    cta: 'Book the Lead Engine',
  },
];

const STEPS = [
  { title: 'A 15-minute call', body: 'We talk about your business, your crews and the jobs you want more of.' },
  { title: 'Pick the job site', body: 'We pick a job site and a shoot window that suits your schedule.' },
  { title: 'Shoot day', body: 'A half-day shoot with no disruption to the crew. I work around them, not the other way round.' },
  { title: 'Delivery and launch', body: 'Your edited video and reels arrive within 2 weeks, then posting and ads go live.' },
];

export default function VideoOffer() {
  return (
    <main id="top">
      {/* 1 · Hero */}
      <section className="ground-dark" data-ground="dark">
        <div className="hero">
          <div className="hero__copy">
            <p className="eyebrow">Video for Halton trades</p>
            <h1>Video that books <em>estimates</em> for Halton trades</h1>
            <p className="hero__sub">
              I film your crew at work, edit it into reels, and run the Meta ads that turn views into calls. Milton,
              Oakville, Burlington.
            </p>
            <div className="hero__ctas">
              <a className="btn btn--primary" href="#quote">Book a 15-min call</a>
            </div>
          </div>
          <figure className="easel">
            <div className="print dev">
              <Image
                className="print__plate"
                src="/images/hero.webp"
                alt="Camera and field monitor on a client shoot"
                fill
                preload
                fetchPriority="high"
                loading="eager"
                quality={70}
                sizes="(min-width: 900px) 50vw, calc(100vw - 2.5rem)"
              />
              <div className="dev__paper" aria-hidden="true" />
            </div>
            <div className="blade blade--a" aria-hidden="true" />
            <div className="blade blade--b" aria-hidden="true" />
          </figure>
        </div>
      </section>

      {/* 2 · Packages */}
      <section id="packages" className="ground-light sec" data-ground="light">
        <div className="wrap">
          <h2 className="vid__h2">Two ways to <em>start</em>.</h2>
          <ul className="pkgs">
            {PACKAGES.map((p) => (
              <li key={p.slug} className="pkg">
                <h3>{p.name}</h3>
                <p className="pkg__price display">
                  {p.price}
                  {p.per ? <span className="pkg__per">{p.per}</span> : null}
                  <span className="pkg__tax">+ HST</span>
                </p>
                <p className="pkg__body">{p.body}</p>
                <p className="pkg__note">{p.note}</p>
                <PackageQuoteLink slug={p.slug} className="btn btn--primary">{p.cta}</PackageQuoteLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3 · Founding clients */}
      <section className="ground-dark vid__band" data-ground="dark">
        <div className="wrap vid__band-inner">
          <p className="display vid__band-text">
            3 founding spots at 30% off: $1,250 shoot, or $2,100/mo for 3 months, in return for a testimonial and a
            case study.
          </p>
          <PackageQuoteLink slug="founding" className="btn btn--primary">Claim a founding spot</PackageQuoteLink>
        </div>
      </section>

      {/* 4 · Shoot windows */}
      <section className="ground-light sec" data-ground="light">
        <div className="wrap vid__split">
          <h2 className="vid__h2">Shoot <em>windows</em>.</h2>
          <p className="vid__lead">
            I shoot when your crews are working: early mornings, evenings after 5 and Saturdays. Job sites are busiest
            and the light looks best then.
          </p>
        </div>
      </section>

      {/* 5 · How it works */}
      <section id="how" className="ground-light sec sec--after-pin" data-ground="light">
        <div className="wrap process">
          <div className="process__head">
            <h2>How it <em>works</em>.</h2>
            <p className="process__line">Four steps from first call to reels on your page.</p>
            <a className="textlink" href="#quote">Book a 15-min call →</a>
          </div>
          <ol className="steps steps--compact">
            {STEPS.map((s) => (
              <li key={s.title}>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6 · Proof: hidden until there are 2–3 real results to show.
          TODO: add results from the marketing portfolio (src/data/portfolio.ts) and render this section.
      <section className="ground-light sec" data-ground="light">
        <div className="wrap">
          <h2 className="vid__h2">Recent <em>results</em>.</h2>
        </div>
      </section>
      */}

      {/* 7 · Form */}
      <section id="quote" className="ground-light sec" data-ground="light" style={{ paddingTop: 0 }}>
        <div className="wrap quote">
          <h2>Book a 15-min <em>call</em>.</h2>
          <QuoteForm variant="video" submitLabel="Book my call" successMessage="Thanks, I'll be in touch." />
        </div>
      </section>

      {/* Closing line */}
      <section className="ground-dark vid__band" data-ground="dark">
        <div className="wrap vid__band-inner">
          <p className="display vid__close">See your jobs on <em>camera</em>.</p>
          <a className="btn btn--primary" href="#quote">Book a 15-min call</a>
        </div>
      </section>
    </main>
  );
}
