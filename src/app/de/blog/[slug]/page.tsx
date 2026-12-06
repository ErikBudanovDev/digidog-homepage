/* ─────────────────────────────────────────────
 * DE Blog Post Page — /de/blog/[slug]
 * SSG with generateStaticParams from DE posts
 * ───────────────────────────────────────────── */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogPostsDE, getBlogPostDE } from "@/lib/blog-data-de";
import { DE_TO_EN } from "@/lib/blog-slug-pairs";
import BlogPostDEClient from "@/app/client-pages/BlogPostDEClient";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPostsDE.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostDE(slug);
  if (!post) return { title: "Beitrag nicht gefunden" };

  const enPair = DE_TO_EN[post.slug];
  const languages: Record<string, string> = {
    de: `/de/blog/${post.slug}`,
    "x-default": `/de/blog/${post.slug}`,
  };
  if (enPair) {
    languages.en = `/blog/${enPair}`;
    languages["x-default"] = `/blog/${enPair}`;
  }

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: {
      canonical: `/de/blog/${post.slug}`,
      languages,
    },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      type: "article",
      url: `/de/blog/${post.slug}`,
      publishedTime: post.date,
      authors: [post.author],
      images: [{ url: post.image, width: 1200, height: 630 }],
      locale: "de_DE",
      ...(enPair ? { alternateLocale: ["en_US"] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle,
      description: post.metaDescription,
    },
  };
}

export default async function DEBlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostDE(slug);
  if (!post) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription,
    image: post.image.startsWith("http") ? post.image : `https://digidog.org${post.image}`,
    author: { "@type": "Person", "@id": "https://digidog.org/#erik", name: post.author, url: "https://digidog.org/de/ueber-uns", jobTitle: "Founder", sameAs: ["https://www.upwork.com/freelancers/erikbudanov"] },
    dateModified: post.updated || post.date,
    publisher: {
      "@type": "Organization",
      name: "DigiDog",
      url: "https://digidog.org",
      logo: { "@type": "ImageObject", url: "https://digidog.org/images/digidog-logo-512.png" },
    },
    inLanguage: "de",
    datePublished: post.date,
    mainEntityOfPage: `https://digidog.org/de/blog/${post.slug}`,
  };

  const faqSchema = post.faqs && post.faqs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: "de",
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
              inLanguage: "en",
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
      <BlogPostDEClient post={post} />
    </>
  );
}
