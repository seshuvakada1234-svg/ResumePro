import { MetadataRoute } from "next";
import { RESUME_EXAMPLES } from "@/lib/resume-examples-db";
import { CAREER_TIPS_DB } from "@/lib/career-tips-db";
import { BLOG_POSTS_DB } from "@/lib/blog-db";
import { templates } from "@/constants/templates";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://freeresume.dev";
  const paths = [
    "/", "/templates", "/ats-checker", "/ats-score", "/ats-scanner",
    "/ats-format", "/ats-score-guide", "/resume-examples", "/resume-guide",
    "/resume-score", "/contact", "/privacy", "/terms", "/about", "/blog",
    "/tips", "/tips/resume-writing", "/tips/tcs-resume",
    ...templates.map(item => `/templates/${item.id}`),
    ...Object.values(RESUME_EXAMPLES).map(item => `/resume-examples/${item.slug}`),
    ...Object.values(CAREER_TIPS_DB).map(item => `/tips/${item.slug}`),
    ...Object.values(BLOG_POSTS_DB).map(item => `/blog/${item.slug}`),
  ];
  return Array.from(new Set(paths)).map(path => ({ url: baseUrl + path }));
}
