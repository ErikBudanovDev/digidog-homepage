import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog-data";
import { blogPostsDE } from "@/lib/blog-data-de";
import { projectsMeta } from "@/lib/portfolio-meta";
import { landings } from "@/lib/landing-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://digidog.org";
  // Real last-content-change date. Update when page content changes (not on every build).
  const now = "2026-11-05";

  const staticPages: MetadataRoute.Sitemap = [
    // English pages
    { url: baseUrl, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/services/ai-integration`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/portfolio`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/tools/automation-calculator`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    // imprint, privacy, terms are noindex — excluded from sitemap
    
    // German pages
    { url: `${baseUrl}/de`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/de/dienstleistungen/ki-integration`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/de/portfolio`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/de/ueber-uns`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/de/kontakt`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/de/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${baseUrl}/de/impressum`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/de/datenschutz`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/de/agb`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    
    // German landing pages
  ];

  const blogPages: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.updated || post.date,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const portfolioPages: MetadataRoute.Sitemap = projectsMeta.map((project) => ({
    url: `${baseUrl}/portfolio/${project.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const blogPagesDE: MetadataRoute.Sitemap = blogPostsDE.map((post) => ({
    url: `${baseUrl}/de/blog/${post.slug}`,
    lastModified: post.updated || post.date,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const landingPages: MetadataRoute.Sitemap = landings.map((l) => ({
    url: `${baseUrl}${l.path}`,
    lastModified: "2026-11-26",
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticPages, ...landingPages, ...blogPages, ...blogPagesDE, ...portfolioPages];
}
