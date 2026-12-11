import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'ATS Score Calculator – Estimate Resume Compatibility | FreeResume',
  description: 'Review your resume score, formatting and keyword compatibility. The estimated score helps identify improvements and does not predict hiring outcomes.',
  alternates: {
    canonical: 'https://freeresume.dev/ats-score',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'ATS Score Calculator – Estimate Resume Compatibility | FreeResume',
    description: 'Review your resume score, formatting and keyword compatibility. The estimated score helps identify improvements and does not predict hiring outcomes.',
    url: 'https://freeresume.dev/ats-score',
    siteName: 'FreeResume',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ATS Score Calculator – Estimate Resume Compatibility | FreeResume',
    description: 'Review your resume score, formatting and keyword compatibility. The estimated score helps identify improvements and does not predict hiring outcomes.',
  },
};

export default function AtsScoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
