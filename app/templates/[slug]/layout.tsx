import type { Metadata } from "next";
import { templates } from "@/constants/templates";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const template = templates.find(item => item.id === slug);
  if (!template) return { title: "Resume template not found", robots: { index: false, follow: true } };
  const title = `${template.name} Resume Template | FreeResume`;
  const description = `Explore the ${template.name} resume template for ${template.category}. ${template.description}`;
  const url = `https://freeresume.dev/templates/${template.id}`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, type: "website" }, twitter: { card: "summary_large_image", title, description } };
}

export default function TemplateLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
