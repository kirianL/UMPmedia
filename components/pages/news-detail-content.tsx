"use client";

import { memo, useState, useEffect, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  Calendar,
  Clock,
  ChevronDown,
  Bookmark,
} from "lucide-react";
import {
  PiXLogoBold,
  PiWhatsappLogoBold,
  PiFacebookLogoBold,
  PiInstagramLogoBold,
  PiLinkedinLogoBold,
  PiLinkSimpleBold,
  PiCheckBold,
  PiInfo,
  PiCaretDown,
} from "react-icons/pi";
import { CTAFinal } from "@/components/sections/cta-final";
import { useLanguage } from "@/components/providers/language-provider";
import { NewsItem } from "@/lib/news-data";
import { resolveNewsAuthors } from "@/lib/news-authors";
import { Tooltip } from "@/components/motion/tooltip";

interface NewsDetailContentProps {
  article: NewsItem;
}

interface TocItem {
  id: string;
  title: string;
}

const ArticleBody = memo(function ArticleBody({ html }: { html: string }) {
  return (
    <div
      id="article-body"
      className="prose prose-neutral max-w-none text-neutral-700 leading-relaxed text-base sm:text-[17px] prose-p:my-5 prose-headings:font-black prose-headings:uppercase prose-headings:tracking-tight prose-headings:text-neutral-950 prose-a:text-emerald-700 prose-a:font-semibold hover:prose-a:underline"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
});

function AuthorFaces({
  authors,
  teamLabel,
  card,
}: {
  authors: { id: string; name: string; photo: string }[];
  teamLabel: string;
  card?: boolean;
}) {
  const names = authors.map((author) => author.name).join(", ");

  return (
    <div
      className={
        card
          ? "flex items-center gap-3 bg-white border border-neutral-200/80 rounded-xl p-3.5 shadow-xs"
          : "flex items-center gap-3"
      }
    >
      {authors.length > 0 && (
        <div className="flex -space-x-2 shrink-0">
          {authors.map((author) =>
            author.photo ? (
              <Image
                key={author.id}
                src={author.photo}
                alt={author.name}
                width={36}
                height={36}
                className="inline-block h-9 w-9 rounded-full ring-2 ring-white object-cover"
              />
            ) : (
              <span
                key={author.id}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full ring-2 ring-white bg-neutral-200 text-[10px] font-bold text-neutral-700"
              >
                {author.name.slice(0, 1)}
              </span>
            ),
          )}
        </div>
      )}
      <div className="text-xs min-w-0">
        <p className="font-bold text-neutral-950 leading-tight">{names}</p>
        <p className="text-neutral-500 text-[11px] mt-0.5">{teamLabel}</p>
      </div>
    </div>
  );
}

export function NewsDetailContent({ article }: NewsDetailContentProps) {
  const shouldReduceMotion = useReducedMotion();
  const { t } = useLanguage();
  const p = t.newsPage;
  const [copied, setCopied] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const resolvedAuthors = resolveNewsAuthors(article.authors);
  const teamLabel = article.teamLabel || p.teamLabel;

  // Calculate standardized dynamic reading time based on word count
  const readingTime = useMemo(() => {
    const text = (article.content + " " + (article.excerpt || ""))
      .replace(/<[^>]*>/g, " ")
      .trim();
    const wordCount = text.split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.ceil(wordCount / 180));
  }, [article.content, article.excerpt]);

  // Standardized TOC extraction from real article content headings
  const { processedHtml, tocItems } = useMemo(() => {
    // Clean up content styling for standardized light editorial presentation
    const rawContent = article.content
      .replace(/text-white/g, "text-neutral-950 font-bold")
      .replace(/text-ump-secondary/g, "text-neutral-700");

    const items: TocItem[] = [];
    let headingIndex = 0;

    // Inject anchor IDs strictly into genuine headings (h2, h3)
    const enriched = rawContent.replace(
      /<(h[23])([^>]*)>(.*?)<\/\1>/gi,
      (_, tag, attrs, text) => {
        const cleanText = text.replace(/<[^>]*>/g, "").trim();
        const id = `seccion-${headingIndex++}`;
        items.push({ id, title: cleanText });
        return `<${tag} id="${id}" class="scroll-mt-28 font-black uppercase text-xl sm:text-2xl text-neutral-950 mt-10 mb-4 tracking-tight" ${attrs}>${text}</${tag}>`;
      }
    );

    return { processedHtml: enriched, tocItems: items };
  }, [article.content]);

  const [completedSections, setCompletedSections] = useState<Set<string>>(new Set());

  // Track active and completed sections dynamically on scroll
  useEffect(() => {
    if (tocItems.length === 0) return;

    const offsets = new Map<string, number>();
    let rafId = 0;

    // Measure section offsets outside the scroll handler (no layout reads per frame)
    const measure = () => {
      offsets.clear();
      for (const item of tocItems) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        offsets.set(item.id, el.getBoundingClientRect().top + window.scrollY);
      }
    };

    const update = () => {
      const triggerY = window.scrollY + 220;
      let activeIndex = -1;

      tocItems.forEach((item, i) => {
        const top = offsets.get(item.id);
        if (top !== undefined && triggerY >= top) activeIndex = i;
      });

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 250;

      // Bottom of page counts every section as completed
      if (nearBottom) activeIndex = tocItems.length - 1;

      const nextActive = tocItems[Math.max(activeIndex, 0)].id;
      setActiveSection((prev) => (prev === nextActive ? prev : nextActive));

      // Completed = sections above the active one; all of them at the bottom
      const nextCompleted = new Set(
        (nearBottom ? tocItems : tocItems.slice(0, Math.max(activeIndex, 0))).map(
          (it) => it.id
        )
      );
      setCompletedSections((prev) => {
        if (
          prev.size === nextCompleted.size &&
          [...nextCompleted].every((id) => prev.has(id))
        ) {
          return prev;
        }
        return nextCompleted;
      });
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        update();
      });
    };

    const onReflow = () => {
      measure();
      onScroll();
    };

    measure();
    update();

    const body = document.getElementById("article-body");
    const observer = body ? new ResizeObserver(onReflow) : null;
    if (body && observer) observer.observe(body);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onReflow);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onReflow);
    };
  }, [tocItems]);

  const scrollToSection = (id: string) => {
    setMobileTocOpen(false);
    requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (!el) return;
      const top = Math.max(
        0,
        el.getBoundingClientRect().top + window.scrollY - 104
      );
      window.scrollTo({
        top,
        behavior: shouldReduceMotion ? "auto" : "smooth",
      });
      setActiveSection(id);
    });
  };

  const currentUrl = typeof window !== "undefined" ? window.location.href : "";

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch (err) {
      console.error("Failed to copy link:", err);
    }
  };

  const handleShare = (platform: "x" | "whatsapp" | "facebook" | "linkedin" | "instagram") => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    const title = article.title;
    let shareUrl = "";

    if (platform === "x") {
      shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
        title
      )}&url=${encodeURIComponent(url)}`;
    } else if (platform === "whatsapp") {
      shareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(
        `${title} - ${url}`
      )}`;
    } else if (platform === "facebook") {
      shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
        url
      )}`;
    } else if (platform === "linkedin") {
      shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
        url
      )}`;
    } else if (platform === "instagram") {
      // Copy article link to clipboard and open Instagram
      handleCopyLink();
      shareUrl = "https://www.instagram.com/";
    }

    if (shareUrl && typeof window !== "undefined") {
      window.open(shareUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className="relative min-h-screen bg-[#f6f6f3] text-[#111111] selection:bg-emerald-600 selection:text-white overflow-x-clip">
      {/* Main Container */}
      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-32 pb-20">
        
        {/* Mobile Header Bar (Navigation) */}
        <div className="lg:hidden mb-6">
          <Link
            href="/news"
            className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-500 hover:text-neutral-900 transition-colors py-1 mb-3"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform duration-300 ease-out" /> {p.backToNews}
          </Link>
        </div>

        {/* 3-Column Architectural Layout (Full height columns for sticky sidebars) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          
          {/* ═════════════════════════════════════════════════════════
              LEFT COLUMN (Table of Contents & About Card)
              ═════════════════════════════════════════════════════════ */}
          <motion.aside
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, delay: 0.03, ease: [0.23, 1, 0.32, 1] }}
            className="hidden lg:block lg:col-span-3"
          >
            <div className="sticky top-28 space-y-6">
              
              {/* Standard Brand Info Card */}
              <div className="bg-white border border-neutral-200/80 rounded-xl p-3.5 shadow-xs">
                <button
                  type="button"
                  data-no-scale=""
                  onClick={() => setIsAboutOpen(!isAboutOpen)}
                  className="w-full flex items-center justify-between text-left font-bold text-xs uppercase tracking-wider text-neutral-900 hover:text-black transition-colors select-none cursor-pointer group outline-none focus:outline-none"
                >
                  <span className="flex items-center gap-2 shrink-0 select-none pointer-events-none">
                    <PiInfo size={16} className="text-neutral-500 group-hover:text-black transition-colors shrink-0" />
                    <span className="inline-block leading-none">{p.aboutLabel}</span>
                  </span>
                  <span className="w-4 h-4 flex items-center justify-center shrink-0 pointer-events-none">
                    <PiCaretDown
                      size={16}
                      className={`text-neutral-400 group-hover:text-neutral-700 transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] origin-center ${
                        isAboutOpen ? "rotate-180" : ""
                      }`}
                    />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isAboutOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{
                        height: { duration: 0.55, ease: [0.25, 1, 0.5, 1] },
                        opacity: { duration: 0.42, ease: [0.25, 1, 0.5, 1] },
                      }}
                      className="overflow-hidden"
                    >
                      <div className="pt-3 mt-3 border-t border-neutral-100 text-xs text-neutral-600 leading-relaxed space-y-2">
                        <p>
                          {p.aboutBody}
                        </p>
                        <Link
                          href="/about"
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-neutral-900 hover:text-black uppercase tracking-wider transition-colors pt-0.5"
                        >
                          {p.aboutMore} ▸
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Table of Contents (Koyeb Reference Style) */}
              {tocItems.length > 0 && (
                <nav aria-label={p.tocAria} className="space-y-3 pt-2">
                  <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-neutral-400 font-bold select-none">
                    {p.topicsLabel}
                  </p>

                  <div className="relative border-l-2 border-neutral-200/90 pl-3.5 py-0.5 space-y-3">
                    {tocItems.map((item) => {
                      const isActive = activeSection === item.id;

                      return (
                        <button
                          key={item.id}
                          type="button"
                          data-no-scale=""
                          onClick={() => scrollToSection(item.id)}
                          className={`group relative block w-full text-left text-xs font-mono uppercase tracking-wider leading-snug transition-colors duration-150 cursor-pointer ${
                            isActive
                              ? "text-neutral-950 font-bold"
                              : "text-neutral-400 hover:text-neutral-800 font-normal"
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`absolute -left-[16px] top-0 bottom-0 w-[2.5px] rounded-xs bg-neutral-950 transition-[opacity,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                              isActive ? "scale-y-100 opacity-100" : "scale-y-50 opacity-0"
                            }`}
                          />
                          <span className="block">{item.title}</span>
                        </button>
                      );
                    })}
                  </div>
                </nav>
              )}
            </div>
          </motion.aside>

          {/* ═════════════════════════════════════════════════════════
              CENTER COLUMN (Main Standard Article Card)
              ═════════════════════════════════════════════════════════ */}
          <main className="lg:col-span-6">
            <article className="bg-white border border-neutral-200/80 rounded-2xl p-6 sm:p-10 md:p-12 shadow-[0_4px_24px_rgba(0,0,0,0.03)]">
              
              {/* Desktop Breadcrumb Navigation */}
              <div className="hidden lg:flex items-center mb-6 pb-2 border-b border-neutral-100">
                <Link
                  href="/news"
                  className="group inline-flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-neutral-500 hover:text-neutral-950 transition-colors"
                >
                  <ArrowLeft size={13} className="group-hover:-translate-x-1 transition-transform duration-300 ease-out" /> {p.backToNews}
                </Link>
              </div>

              {/* Header */}
              <div>
                {/* Standardized Category, Date & Dynamic Read Time */}
                <div className="flex items-center flex-wrap gap-2 text-xs font-mono uppercase tracking-wider text-neutral-400 mb-4 select-none">
                  <span className="text-neutral-950 font-bold tracking-widest">{article.category}</span>
                  <span className="text-neutral-300 font-light">|</span>
                  <span className="flex items-center gap-1.5 text-neutral-600 font-semibold">
                    <Calendar size={13} className="text-neutral-400" />
                    {article.date}
                  </span>
                  <span className="text-neutral-300 font-light">|</span>
                  <span className="flex items-center gap-1.5">
                    <Clock size={13} className="text-neutral-400" />
                    {readingTime} {p.readingTimeSuffix}
                  </span>
                </div>

                {/* Master Headline */}
                <h1 className="font-black text-2xl xs:text-3xl sm:text-4xl md:text-5xl uppercase tracking-[-0.035em] leading-[1.04] text-neutral-950 mb-6 sm:mb-8">
                  {article.title}
                </h1>
              </div>

              {/* Featured Image */}
              <div className="relative mb-8 sm:mb-10 overflow-hidden rounded-2xl border border-neutral-200/80 bg-neutral-100 shadow-[0_8px_30px_rgba(0,0,0,0.03)]">
                <div className="relative w-full aspect-[16/10] sm:aspect-[16/9]">
                  <Image
                    src={article.image}
                    alt={article.imageAlt ?? article.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 700px"
                    className="object-cover"
                    priority
                  />
                </div>
              </div>

              {/* Mobile Table of Contents Accordion (if headings exist) */}
              {tocItems.length > 0 && (
                <div className="lg:hidden mb-8 border border-neutral-200 rounded-xl p-3.5 bg-neutral-50/80">
                  <button
                    type="button"
                    data-no-scale=""
                    onClick={() => setMobileTocOpen(!mobileTocOpen)}
                    className="w-full flex items-center justify-between text-xs font-mono uppercase tracking-wider font-bold text-neutral-800 cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <Bookmark size={14} className="text-emerald-600" />
                      {p.indexLabel} ({completedSections.size}/{tocItems.length})
                    </span>
                    <ChevronDown
                      size={15}
                      className={`transition-transform duration-200 ${
                        mobileTocOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {mobileTocOpen && (
                    <div className="mt-3 pt-3 border-t border-neutral-200/70 space-y-1.5">
                      {tocItems.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          data-no-scale=""
                          onClick={() => scrollToSection(item.id)}
                          className="w-full text-left text-xs font-mono uppercase py-1.5 px-2 rounded-md hover:bg-neutral-200/50 text-neutral-700 flex items-center justify-between cursor-pointer"
                        >
                          <span className="truncate">{item.title}</span>
                          <span className="text-neutral-400 text-[10px]">▸</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Standard Article Excerpt */}
              {article.excerpt && (
                <p className="text-base sm:text-lg text-neutral-800 leading-relaxed font-medium mb-8 pb-6 border-b border-neutral-100">
                  {article.excerpt}
                </p>
              )}

              {/* Standard Article Body */}
              <ArticleBody html={processedHtml} />

              {/* Mobile Authors and Share Section */}
              <div className="lg:hidden mt-10 pt-6 border-t border-neutral-100 space-y-6">
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-neutral-400 font-bold mb-3">
                    {p.authorsLabel}
                  </p>
                  <AuthorFaces authors={resolvedAuthors} teamLabel={teamLabel} />
                </div>

                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-neutral-400 font-bold mb-3 select-none">
                    {p.shareLabel}
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleShare("x")}
                      aria-label={p.shareOnX}
                      className="w-10 h-10 rounded-lg bg-white border border-neutral-200/80 flex items-center justify-center text-neutral-800 transition-[transform,background-color,border-color,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] shadow-xs cursor-pointer [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-black [@media(hover:hover)_and_(pointer:fine)]:hover:border-black [@media(hover:hover)_and_(pointer:fine)]:hover:text-white"
                    >
                      <PiXLogoBold size={17} />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleShare("whatsapp")}
                      aria-label={p.shareOnWhatsApp}
                      className="w-10 h-10 rounded-lg bg-white border border-neutral-200/80 flex items-center justify-center text-neutral-800 transition-[transform,background-color,border-color,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] shadow-xs cursor-pointer [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#25D366] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#25D366] [@media(hover:hover)_and_(pointer:fine)]:hover:text-white"
                    >
                      <PiWhatsappLogoBold size={18} />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleShare("facebook")}
                      aria-label={p.shareOnFacebook}
                      className="w-10 h-10 rounded-lg bg-white border border-neutral-200/80 flex items-center justify-center text-neutral-800 transition-[transform,background-color,border-color,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] shadow-xs cursor-pointer [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#1877F2] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#1877F2] [@media(hover:hover)_and_(pointer:fine)]:hover:text-white"
                    >
                      <PiFacebookLogoBold size={18} />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleShare("instagram")}
                      aria-label={p.shareOnInstagram}
                      className="w-10 h-10 rounded-lg bg-white border border-neutral-200/80 flex items-center justify-center text-neutral-800 transition-[transform,background-color,border-color,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] shadow-xs cursor-pointer [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#E1306C] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#E1306C] [@media(hover:hover)_and_(pointer:fine)]:hover:text-white"
                    >
                      <PiInstagramLogoBold size={18} />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleShare("linkedin")}
                      aria-label={p.shareOnLinkedIn}
                      className="w-10 h-10 rounded-lg bg-white border border-neutral-200/80 flex items-center justify-center text-neutral-800 transition-[transform,background-color,border-color,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] shadow-xs cursor-pointer [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#0A66C2] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#0A66C2] [@media(hover:hover)_and_(pointer:fine)]:hover:text-white"
                    >
                      <PiLinkedinLogoBold size={18} />
                    </button>

                    <button
                      type="button"
                      onClick={handleCopyLink}
                      aria-label={copied ? p.copiedLink : p.copyLink}
                      className={`w-10 h-10 rounded-lg border flex items-center justify-center relative overflow-hidden transition-[transform,background-color,border-color,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] cursor-pointer shadow-xs [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 ${
                        copied
                          ? "bg-neutral-950 border-neutral-950 text-white"
                          : "bg-white border-neutral-200/80 text-neutral-800 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-neutral-950 [@media(hover:hover)_and_(pointer:fine)]:hover:border-neutral-950 [@media(hover:hover)_and_(pointer:fine)]:hover:text-white"
                      }`}
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        {copied ? (
                          <motion.span
                            key="check"
                            initial={{ y: 8, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -8, opacity: 0 }}
                            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                            className="flex items-center justify-center text-white"
                          >
                            <PiCheckBold size={18} />
                          </motion.span>
                        ) : (
                          <motion.span
                            key="link"
                            initial={{ y: 8, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -8, opacity: 0 }}
                            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                            className="flex items-center justify-center"
                          >
                            <PiLinkSimpleBold size={18} />
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          </main>

          {/* ═════════════════════════════════════════════════════════
              RIGHT COLUMN (Authors & Share - Desktop Sticky)
              ═════════════════════════════════════════════════════════ */}
          <motion.aside
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, delay: 0.06, ease: [0.23, 1, 0.32, 1] }}
            className="hidden lg:block lg:col-span-3"
          >
            <div className="sticky top-28 space-y-8">
              
              {/* Authors Section (NO slash!) */}
              <div className="space-y-3">
                <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-neutral-400 font-bold select-none">
                  {p.authorsLabel}
                </p>

                <AuthorFaces authors={resolvedAuthors} teamLabel={teamLabel} card />
              </div>

              {/* Share Section (NO slash!) */}
              <div className="space-y-3">
                <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-neutral-400 font-bold select-none">
                  {p.shareLabel}
                </p>

                <div className="flex items-center gap-2">
                  <Tooltip content={p.shareOnX} side="bottom" align="start">
                    <button
                      type="button"
                      onClick={() => handleShare("x")}
                      aria-label={p.shareOnX}
                      className="w-10 h-10 rounded-lg bg-white border border-neutral-200/80 flex items-center justify-center text-neutral-800 transition-[transform,background-color,border-color,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] shadow-xs cursor-pointer [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-black [@media(hover:hover)_and_(pointer:fine)]:hover:border-black [@media(hover:hover)_and_(pointer:fine)]:hover:text-white"
                    >
                      <PiXLogoBold size={17} />
                    </button>
                  </Tooltip>

                  <Tooltip content={p.shareOnWhatsApp} side="bottom">
                    <button
                      type="button"
                      onClick={() => handleShare("whatsapp")}
                      aria-label={p.shareOnWhatsApp}
                      className="w-10 h-10 rounded-lg bg-white border border-neutral-200/80 flex items-center justify-center text-neutral-800 transition-[transform,background-color,border-color,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] shadow-xs cursor-pointer [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#25D366] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#25D366] [@media(hover:hover)_and_(pointer:fine)]:hover:text-white"
                    >
                      <PiWhatsappLogoBold size={18} />
                    </button>
                  </Tooltip>

                  <Tooltip content={p.shareOnFacebook} side="bottom">
                    <button
                      type="button"
                      onClick={() => handleShare("facebook")}
                      aria-label={p.shareOnFacebook}
                      className="w-10 h-10 rounded-lg bg-white border border-neutral-200/80 flex items-center justify-center text-neutral-800 transition-[transform,background-color,border-color,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] shadow-xs cursor-pointer [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#1877F2] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#1877F2] [@media(hover:hover)_and_(pointer:fine)]:hover:text-white"
                    >
                      <PiFacebookLogoBold size={18} />
                    </button>
                  </Tooltip>

                  <Tooltip content={p.shareOnInstagram} side="bottom">
                    <button
                      type="button"
                      onClick={() => handleShare("instagram")}
                      aria-label={p.shareOnInstagram}
                      className="w-10 h-10 rounded-lg bg-white border border-neutral-200/80 flex items-center justify-center text-neutral-800 transition-[transform,background-color,border-color,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] shadow-xs cursor-pointer [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#E1306C] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#E1306C] [@media(hover:hover)_and_(pointer:fine)]:hover:text-white"
                    >
                      <PiInstagramLogoBold size={18} />
                    </button>
                  </Tooltip>

                  <Tooltip content={p.shareOnLinkedIn} side="bottom">
                    <button
                      type="button"
                      onClick={() => handleShare("linkedin")}
                      aria-label={p.shareOnLinkedIn}
                      className="w-10 h-10 rounded-lg bg-white border border-neutral-200/80 flex items-center justify-center text-neutral-800 transition-[transform,background-color,border-color,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] shadow-xs cursor-pointer [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#0A66C2] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#0A66C2] [@media(hover:hover)_and_(pointer:fine)]:hover:text-white"
                    >
                      <PiLinkedinLogoBold size={18} />
                    </button>
                  </Tooltip>

                  <Tooltip content={copied ? p.copiedLink : p.copyLink} side="bottom" align="end">
                    <button
                      type="button"
                      onClick={handleCopyLink}
                      aria-label={copied ? p.copiedLink : p.copyLink}
                      className={`w-10 h-10 rounded-lg border flex items-center justify-center relative overflow-hidden transition-[transform,background-color,border-color,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] cursor-pointer shadow-xs [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 ${
                        copied
                          ? "bg-neutral-950 border-neutral-950 text-white"
                          : "bg-white border-neutral-200/80 text-neutral-800 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-neutral-950 [@media(hover:hover)_and_(pointer:fine)]:hover:border-neutral-950 [@media(hover:hover)_and_(pointer:fine)]:hover:text-white"
                      }`}
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        {copied ? (
                          <motion.span
                            key="check"
                            initial={{ y: 8, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -8, opacity: 0 }}
                            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                            className="flex items-center justify-center text-white"
                          >
                            <PiCheckBold size={18} />
                          </motion.span>
                        ) : (
                          <motion.span
                            key="link"
                            initial={{ y: 8, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -8, opacity: 0 }}
                            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                            className="flex items-center justify-center"
                          >
                            <PiLinkSimpleBold size={18} />
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </button>
                  </Tooltip>
                </div>
              </div>
            </div>
          </motion.aside>

        </div>
      </div>

      {/* Global CTA Section at bottom */}
      <CTAFinal />
    </div>
  );
}
