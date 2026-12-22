import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { getNewsBySlug, getNews } from "@/lib/supabase/db";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const news = await getNews();
  return news.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getNewsBySlug(slug);

  if (!article) {
    return {
      title: "Article Not Found",
    };
  }

  return {
    title: `${article.title} — ArqNTH Chronicles`,
    description: article.summary,
    openGraph: {
      title: `${article.title} | ArqNTH Designs LLP`,
      description: article.summary,
      images: [{ url: article.cover_image, width: 1200, height: 630, alt: article.title }],
    },
  };
}

export default async function NewsArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = await getNewsBySlug(slug);

  if (!article) {
    notFound();
  }

  const allNews = await getNews();
  const otherNews = allNews.filter((n) => n.slug !== article.slug).slice(0, 2);

  return (
    <main className="min-h-screen bg-background text-on-surface">
      <Header transparentInitially={true} />

      {/* Top Header & Breadcrumb */}
      <article className="w-full pt-24 sm:pt-28 md:pt-36 pb-24">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 sm:pb-8 mb-8 border-b border-border-hairline">
            <Link
              href="/news"
              className="inline-flex items-center gap-2 font-label-caps text-label-caps uppercase tracking-[0.2em] text-muted hover:text-charcoal transition-colors"
            >
              <ArrowLeft size={13} />
              <span>Back to News &amp; Chronicles</span>
            </Link>
            <span className="font-label-caps text-label-caps uppercase tracking-widest text-muted">
              {article.citation_ref || "Chronicle Entry"}
            </span>
          </div>

          {/* Article Header */}
          <div className="space-y-6 mb-12">
            <div className="flex items-center gap-4 text-muted font-label-caps text-label-caps uppercase tracking-[0.2em]">
              <span>{article.published_at}</span>
              <span>•</span>
              <span>{article.category || "Monograph"}</span>
              <span>•</span>
              <span>{article.read_time || "05 Min Read"}</span>
            </div>

            <h1 className="font-headline text-3xl sm:text-5xl md:text-6xl font-normal text-charcoal tracking-tight leading-[1.12]">
              {article.title}
            </h1>

            <p className="font-body text-lg md:text-xl text-on-surface-variant font-light leading-relaxed border-l-2 border-charcoal pl-6">
              {article.summary}
            </p>
          </div>
        </div>

        {/* Full-width Hero Visual */}
        <div className="w-full max-w-6xl mx-auto px-6 mb-16">
          <div className="relative w-full aspect-[16/9] bg-surface-container overflow-hidden border border-border-hairline">
            <Image
              src={article.cover_image}
              alt={article.title}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1200px) 100vw, 1200px"
            />
          </div>
          <div className="flex justify-between items-center text-muted font-label-caps text-label-caps uppercase tracking-widest pt-3 text-[0.625rem]">
            <span>Exhibition &amp; Specimen Documentation</span>
            <span>Photograph: Studio Archive</span>
          </div>
        </div>

        {/* Article Body Content */}
        <div className="max-w-3xl mx-auto px-6 text-on-surface-variant font-light text-base md:text-lg leading-relaxed space-y-6">
          {article.content.split("\n\n").map((para, i) => {
            if (para.startsWith("### ")) {
              return (
                <h3
                  key={i}
                  className="font-headline text-2xl md:text-3xl text-charcoal font-normal pt-6 pb-2"
                >
                  {para.replace("### ", "")}
                </h3>
              );
            }
            return (
              <p key={i} className="leading-relaxed">
                {para}
              </p>
            );
          })}
        </div>

        {/* Other Dispatches */}
        {otherNews.length > 0 && (
          <div className="max-w-4xl mx-auto px-6 md:px-12 mt-28 pt-16 border-t border-border-hairline">
            <div className="flex justify-between items-baseline mb-8">
              <span className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-muted">
                Related Chronicles &amp; Inscriptions
              </span>
              <Link
                href="/news"
                className="font-label-caps text-label-caps uppercase tracking-[0.18em] text-charcoal hover:underline"
              >
                View All
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {otherNews.map((on) => (
                <Link
                  key={on.id}
                  href={`/news/${on.slug}`}
                  className="group block p-6 border border-border-hairline hover:bg-surface-alt transition-colors"
                >
                  <span className="font-label-caps text-label-caps uppercase tracking-widest text-muted block mb-2 text-[0.625rem]">
                    {on.published_at} • {on.category}
                  </span>
                  <h4 className="font-headline text-xl text-charcoal group-hover:text-muted transition-colors mb-2">
                    {on.title}
                  </h4>
                  <div className="flex items-center gap-1 font-label-caps text-label-caps uppercase text-charcoal tracking-wider mt-4">
                    <span>Read Essay</span>
                    <ArrowRight size={13} />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>

      <Footer />
    </main>
  );
}

