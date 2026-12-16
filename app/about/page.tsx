import type { Metadata } from 'next';
import AboutClient from './AboutClient';

export const metadata: Metadata = {
  alternates: { canonical: 'https://freeresume.dev/about' },
  title: "About FreeResume | Free Resume Builder",
  description: "Learn about FreeResume.dev, its resume templates, PDF export and resume text review tools.",
};

export default function AboutPage() {
  return <AboutClient />;
}
