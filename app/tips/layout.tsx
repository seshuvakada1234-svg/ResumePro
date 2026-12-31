import type { Metadata } from 'next';
import type { ReactNode } from 'react';
export const metadata: Metadata = {
 title: 'Resume Writing Tips & Career Guides | FreeResume',
 description: 'Practical resume writing, job application, interview and ATS text review guides for students and working professionals.',
 alternates: { canonical: 'https://freeresume.dev/tips' },
 openGraph: { title: 'Resume Writing Tips & Career Guides', url: 'https://freeresume.dev/tips', description: 'Practical career and resume writing guides.' }
};
export default function TipsLayout({children}:{children:ReactNode}) { return children; }
