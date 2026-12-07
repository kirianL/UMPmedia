"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { PiArrowRightBold } from "react-icons/pi";
import { CTAFinal } from "@/components/sections/cta-final";
import { PageHeader } from "@/components/ui/page-header";
import { useLanguage } from "@/components/providers/language-provider";
import type { NewsItem } from "@/lib/news-data";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

function buildRevealVariant(
  reduceMotion: boolean | null,
  delay: number,
  y = 12,
): Variants {
  if (reduceMotion) {
    return {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: { duration: 0.24, ease: EASE_OUT },
      },
    };
  }

  return {
    hidden: { opacity: 0, y },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.28, delay, ease: EASE_OUT },
    },
  };
}

export function NewsContent({ articles }: { articles: NewsItem[] }) {
  const { t, locale } = useLanguage();
  const p = t.newsPage;
  const shouldReduceMotion = useReducedMotion();

  const featuredArticle = articles[0];
  const standardArticles = articles.slice(1);

  const featuredReveal = buildRevealVariant(shouldReduceMotion, 0.08, 10);

  const gridContainerVariants: Variants = shouldReduceMotion
    ? {
        hidden: {},
        visible: { transition: {} },
      }
    : {
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.05, delayChildren: 0.14 },
        },
      };

  const cardRevealVariants: Variants = shouldReduceMotion
    ? {
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { duration: 0.24, ease: EASE_OUT },
        },
      }
    : {
        hidden: { opacity: 0, y: 12 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.26, ease: EASE_OUT },
        },
      };

  return (
    <div className="min-h-screen bg-[#f6f6f3] text-neutral-900 selection:bg-neutral-950 selection:text-white">
      <PageHeader
        label={t.nav.news}
        metaRight={`${articles.length} ${
          locale === "en"
            ? articles.length === 1
              ? "article"
              : "articles"
            : articles.length === 1
              ? "artículo"
              : "artículos"
        }`}
        title={`${p.statementBold} ${p.statementRest}`}
        description={p.context}
      />

      {/* Main editorial feed */}
      <section className="pt-2 pb-12 sm:pt-4 sm:pb-16 md:pt-6 md:pb-24">
        <div className="max-w-[1360px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="border-t border-neutral-200/70 pt-8 sm:pt-10">
          {!featuredArticle ? (
            <p className="py-12 text-sm text-neutral-500">{p.empty}</p>
          ) : (
            <>
              {/* Featured article: editorial split without dark overlay or card shell */}
              <motion.article
                variants={featuredReveal}
                initial="hidden"
                animate="visible"
                className={
                  standardArticles.length > 0
                    ? "pb-12 sm:pb-16 md:pb-20 mb-12 sm:mb-16 md:mb-20 border-b border-neutral-200/60"
                    : ""
                }
              >
                <Link
                  href={`/news/${featuredArticle.slug}`}
                  prefetch={true}
                  className="group grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12 lg:items-center lg:gap-12 rounded-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-4 focus-visible:ring-offset-[#f6f6f3]"
                >
                  <div className="lg:col-span-7">
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-neutral-100 ring-1 ring-neutral-950/10">
                      <Image
                        src={featuredArticle.image}
                        alt={featuredArticle.imageAlt ?? featuredArticle.title}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 700px"
                        className="object-cover object-center transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col lg:col-span-5">
                    <div className="flex flex-wrap items-center gap-3">
                      {featuredArticle.category && (
                        <span className="text-xs font-mono uppercase tracking-[0.08em] text-emerald-700 font-semibold">
                          {featuredArticle.category}
                        </span>
                      )}
                      {featuredArticle.category && featuredArticle.date && (
                        <span
                          aria-hidden="true"
                          className="h-3 w-px bg-neutral-300"
                        />
                      )}
                      <span className="text-xs font-mono tabular-nums text-neutral-500">
                        {featuredArticle.date}
                      </span>
                    </div>

                    <h2 className="mt-3 sm:mt-4 text-2xl sm:text-3xl md:text-[2rem] xl:text-[2.15rem] font-bold text-neutral-950 tracking-tight leading-[1.15] transition-colors duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-emerald-700">
                      {featuredArticle.title}
                    </h2>

                    {featuredArticle.excerpt && (
                      <p className="mt-3 sm:mt-4 text-sm sm:text-base text-neutral-500 font-normal leading-relaxed line-clamp-3">
                        {featuredArticle.excerpt}
                      </p>
                    )}

                    <span
                      aria-hidden="true"
                      className="mt-5 inline-flex items-center gap-2 text-neutral-500 transition-colors duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-emerald-700"
                    >
                      <span className="h-px w-6 bg-current opacity-40" />
                      <PiArrowRightBold
                        size={14}
                        className="transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </Link>
              </motion.article>

              {/* Remaining articles: borderless 3-column editorial grid */}
              {standardArticles.length > 0 && (
                <motion.div
                  variants={gridContainerVariants}
                  initial="hidden"
                  animate="visible"
                  className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-3 lg:gap-x-8"
                >
                  {standardArticles.map((article) => (
                    <motion.article
                      key={article.slug}
                      variants={cardRevealVariants}
                      className="h-full"
                    >
                      <NewsCard article={article} />
                    </motion.article>
                  ))}
                </motion.div>
              )}
            </>
          )}
          </div>
        </div>
      </section>

      <CTAFinal />
    </div>
  );
}

function NewsCard({ article }: { article: NewsItem }) {
  return (
    <Link
      href={`/news/${article.slug}`}
      prefetch={true}
      className="group flex h-full flex-col rounded-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f6f6f3]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-neutral-100 ring-1 ring-neutral-950/10">
        <Image
          src={article.image}
          alt={article.imageAlt ?? article.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-[11px] font-mono uppercase tracking-[0.08em] text-emerald-700 font-semibold">
            {article.category}
          </span>
          <span className="shrink-0 text-[11px] font-mono tabular-nums text-neutral-500">
            {article.date}
          </span>
        </div>

        <h3 className="mt-2 line-clamp-2 text-lg sm:text-xl font-bold text-neutral-950 tracking-tight leading-snug transition-colors duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-emerald-700">
          {article.title}
        </h3>

        {article.excerpt && (
          <p className="mt-1.5 line-clamp-2 text-xs sm:text-sm text-neutral-500 font-normal leading-relaxed">
            {article.excerpt}
          </p>
        )}
      </div>
    </Link>
  );
}
