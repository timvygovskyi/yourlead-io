import { BUSINESS, SITE_URL } from '@/lib/site';

// LocalBusiness-style structured data so Google can read who we are and where we work.
// Service-area business: city only, no street address.
export default function BusinessSchema() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#business`,
    name: BUSINESS.name,
    description: BUSINESS.description,
    url: SITE_URL,
    logo: `${SITE_URL}/brand/apple-touch-icon.png`,
    image: `${SITE_URL}/brand/og-image.png`,
    telephone: BUSINESS.telephone,
    email: BUSINESS.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: BUSINESS.locality,
      addressRegion: BUSINESS.region,
      addressCountry: BUSINESS.country,
    },
    areaServed: BUSINESS.areaServed.map((name) => ({ '@type': 'City', name })),
    founder: { '@type': 'Person', name: BUSINESS.founder },
    sameAs: BUSINESS.sameAs,
    knowsAbout: ['Commercial videography', 'Social media video', 'Meta lead ads', 'Marketing for trades'],
  };
  return (
    <script
      type="application/ld+json"
      // Static JSON built from constants above; no user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
