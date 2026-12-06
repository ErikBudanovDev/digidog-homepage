/* ─────────────────────────────────────────────
 * Dynamic Project Page — SSR metadata + client
 * ───────────────────────────────────────────── */
import type { Metadata } from "next";
import ProjectPageClient from "@/app/client-pages/ProjectPageClient";
import { projectsMeta } from "@/lib/portfolio-meta";

export function generateStaticParams() {
  return projectsMeta.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsMeta.find((p) => p.slug === slug);
  const title = project ? `${project.title} – Case Study` : "Case Study";
  const description = project?.description || "Case study and details for this Digidog project.";

  return {
    title,
    description,
    alternates: { canonical: `/portfolio/${slug}` },
    openGraph: {
      title,
      description,
      url: `/portfolio/${slug}`,
      type: "website",
      locale: "en_US",
      images: [{ url: "/og-default.jpg", width: 1200, height: 630 }],
    },
  };
}

export default function Page() {
  return <ProjectPageClient />;
}
