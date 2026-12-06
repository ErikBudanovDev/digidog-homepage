/* ─────────────────────────────────────────────
 * Blog Listing Page — Server component for SEO metadata
 * ───────────────────────────────────────────── */
import type { Metadata } from "next";
import { blogPosts } from "@/lib/blog-data";
import BlogListingClient from "@/app/client-pages/BlogListingClient";

export const metadata: Metadata = {
  title: "Blog: MCP Guides, AI Agents & Claude for Business",
  description:
    "Practical guides on MCP servers, Claude and AI agents for business, with real case studies from our AI integration projects.",
  alternates: { canonical: "/blog", languages: { "en": "/blog", "de": "/de/blog", "x-default": "/blog" } },
  openGraph: { title: "Blog: MCP Guides, AI Agents & Claude for Business", description: "Practical guides on MCP servers, Claude and AI agents for business, with real case studies from our AI integration projects.", type: "website", url: "/blog", locale: "en_US", images: [{ url: "/og-default.jpg", width: 1200, height: 630 }], },
};

export default function BlogPage() {
  return <BlogListingClient posts={blogPosts} />;
}
