/* ─────────────────────────────────────────────
 * DE Blog Listing Page — /de/blog
 * ───────────────────────────────────────────── */
import type { Metadata } from "next";
import { blogPostsDE } from "@/lib/blog-data-de";
import BlogListingDEClient from "@/app/client-pages/BlogListingDEClient";

export const metadata: Metadata = {
  title: "Blog: MCP-Guides, KI-Operations & Self-Hosting",
  description:
    "Praxisnahe Leitfäden zu MCP-Servern, Claude und KI-Agenten für Unternehmen, mit echten Fallstudien aus unseren KI-Integrationsprojekten.",
  alternates: {
    canonical: "/de/blog",
    languages: { "en": "/blog", "de": "/de/blog", "x-default": "/blog" },
  },
  openGraph: { title: "Blog: MCP-Guides, KI-Operations & Self-Hosting", description: "Praxisnahe Leitfäden zu MCP-Servern, Claude und KI-Agenten für Unternehmen, mit echten Fallstudien aus unseren KI-Integrationsprojekten.", type: "website", url: "/de/blog", locale: "de_DE", images: [{ url: "/og-default.jpg", width: 1200, height: 630 }], },
};

export default function DEBlogPage() {
  return <BlogListingDEClient posts={blogPostsDE} />;
}
