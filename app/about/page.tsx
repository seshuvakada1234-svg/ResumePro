import type { Metadata } from 'next';
import AboutClient from './AboutClient';

const title = 'About FreeResume | Vakada Seshu — Independent Developer';
const description = 'Learn about FreeResume.dev, its resume templates, PDF export and resume review tools. Developer credit: Vakada Seshu — Independent Developer.';
const url = 'https://freeresume.dev/about';

export const metadata: Metadata = {
  alternates: { canonical: url },
  title,
  description,
  openGraph: {
    title,
    description,
    url,
    siteName: 'FreeResume',
    locale: 'en_US',
    type: 'website',
    images: [{ url: 'https://freeresume.dev/logo.png', alt: 'FreeResume ATS Resume Builder' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['https://freeresume.dev/logo.png'],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'AboutPage',
      '@id': url + '#webpage',
      url,
      name: title,
      description,
      isPartOf: { '@id': 'https://freeresume.dev/#website' },
      mentions: { '@id': 'https://github.com/seshuvakada1234-svg#person' },
    },
    {
      '@type': 'Person',
      '@id': 'https://github.com/seshuvakada1234-svg#person',
      name: 'Vakada Seshu',
      jobTitle: 'Independent Developer',
      sameAs: ['https://github.com/seshuvakada1234-svg'],
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <AboutClient />
    </>
  );
}
