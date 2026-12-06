/* ─────────────────────────────────────────────
 * Blog Post Detail Page — SSG with generateStaticParams
 * Server component for metadata, delegates rendering
 * to BlogPostClient for Navbar/Footer support.
 * ───────────────────────────────────────────── */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogPosts, getBlogPost } from "@/lib/blog-data";
import { EN_TO_DE } from "@/lib/blog-slug-pairs";
import BlogPostClient from "@/app/client-pages/BlogPostClient";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return { title: "Post Not Found" };

  const dePair = EN_TO_DE[post.slug];
  const languages: Record<string, string> = {
    en: `/blog/${post.slug}`,
    "x-default": `/blog/${post.slug}`,
  };
  if (dePair) languages.de = `/de/blog/${dePair}`;

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: { canonical: `/blog/${post.slug}`, languages },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      type: "article",
      url: `/blog/${post.slug}`,
      publishedTime: post.date,
      authors: [post.author],
      locale: "en_US",
      ...(dePair ? { alternateLocale: ["de_DE"] } : {}),
      images: [{ url: post.image, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle,
      description: post.metaDescription,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  /* JSON-LD Article schema */
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription,
    image: post.image.startsWith("http") ? post.image : `https://digidog.org${post.image}`,
    author: { "@type": "Person", "@id": "https://digidog.org/#erik", name: post.author, url: "https://digidog.org/about", jobTitle: "Founder", sameAs: ["https://www.upwork.com/freelancers/erikbudanov"] },
    dateModified: post.updated || post.date,
    inLanguage: "en",
    publisher: {
      "@type": "Organization",
      name: "DigiDog",
      url: "https://digidog.org",
      logo: { "@type": "ImageObject", url: "https://digidog.org/images/digidog-logo-512.png" },
    },
    datePublished: post.date,
    mainEntityOfPage: `https://digidog.org/blog/${post.slug}`,
  };

  /* JSON-LD FAQPage schema (only if post has faqs) */
  const faqSchema = post.faqs && post.faqs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: "en",
    mainEntity: post.faqs.map(f => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  } : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {post.video?.youtubeId && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "VideoObject",
              name: post.video.title,
              description: post.metaDescription,
              thumbnailUrl: `https://i.ytimg.com/vi/${post.video.youtubeId}/maxresdefault.jpg`,
              uploadDate: post.date,
              duration: post.video.duration,
              embedUrl: `https://www.youtube-nocookie.com/embed/${post.video.youtubeId}`,
              contentUrl: `https://www.youtube.com/watch?v=${post.video.youtubeId}`,
            }),
          }}
        />
      )}
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <BlogPostClient post={post} />
    </>
  );
}
