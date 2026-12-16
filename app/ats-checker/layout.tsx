import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Free ATS Resume Checker | FreeResume', description: 'Review extracted resume text and compare it with an optional job description using a free rule-based checker.', alternates: { canonical: 'https://freeresume.dev/ats-checker' }, openGraph: { title: 'Free ATS Resume Checker', description: 'Review resume text and optional job-description overlap.', url: 'https://freeresume.dev/ats-checker' } };
export default function Layout({children}: {children: React.ReactNode}) {return children;}
