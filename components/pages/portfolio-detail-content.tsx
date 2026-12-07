"use client";

import {
  useState,
  useEffect,
  useRef,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  PiArrowLeftBold,
  PiPlayFill,
  PiArrowUpRightBold,
  PiFilmSlateBold,
  PiCameraBold,
  PiPaintBrushBold,
  PiMegaphoneBold,
  PiCalendarBold,
  PiUserBold,
  PiBriefcaseBold,
  PiListBold,
  PiXBold,
  PiCaretLeftBold,
  PiCaretRightBold,
} from "react-icons/pi";
import { CTAFinal } from "@/components/sections/cta-final";
import { useLanguage } from "@/components/providers/language-provider";
import { translatePortfolioCategory } from "@/lib/i18n";
import type { PortfolioProject } from "@/lib/portfolio-data";

const ENTRANCE_EASE = [0.23, 1, 0.32, 1] as const;

const subscribeNoop = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

function isFacebookUrl(url?: string): boolean {
  if (!url) return false;
  return /(?:facebook\.com|fb\.watch)/i.test(url);
}

function getFacebookEmbedUrl(url: string): string {
  return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=0&autoplay=1`;
}

/* Category icon mapping, matched against the raw data category */
function getCategoryIcon(category: string) {
  switch (category.toLowerCase()) {
    case "producción":
    case "production":
      return <PiFilmSlateBold size={13} aria-hidden />;
    case "fotografía":
    case "photography":
      return <PiCameraBold size={13} aria-hidden />;
    case "branding":
      return <PiPaintBrushBold size={13} aria-hidden />;
    case "contenido":
    case "content":
      return <PiMegaphoneBold size={13} aria-hidden />;
    default:
      return <PiFilmSlateBold size={13} aria-hidden />;
  }
}

/* Strip separator glyphs carried in source data so tags render clean. */
function splitCleanTags(value: string): string[] {
  if (!value) return [];
  return value
    .split(/\s*(?:[-,\u2022\u00b7\u2013\u2014])\s*/)
    .map((s) => s.trim())
    .filter(Boolean);
}

const SECTION_LABEL_CLASS =
  "flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.16em] text-neutral-500 uppercase select-none";

export function PortfolioDetailContent({
  project,
  nextProject,
}: {
  project: PortfolioProject;
  nextProject: PortfolioProject | null;
}) {
  const shouldReduceMotion = useReducedMotion();
  const { t } = useLanguage();
  const p = t.portfolioPage;
  const mounted = useSyncExternalStore(
    subscribeNoop,
    getClientSnapshot,
    getServerSnapshot,
  );
  const [playing, setPlaying] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState(0);
  const [slideDuration, setSlideDuration] = useState(0.25);
  const lightboxDialogRef = useRef<HTMLDivElement>(null);
  const lightboxCloseRef = useRef<HTMLButtonElement>(null);
  const lightboxReturnFocusRef = useRef<HTMLElement | null>(null);

  const activeImage =
    lightboxIndex !== null ? project.gallery[lightboxIndex] : null;
  const hasNext =
    lightboxIndex !== null && lightboxIndex < project.gallery.length - 1;
  const hasPrev = lightboxIndex !== null && lightboxIndex > 0;
  const isLightboxOpen = lightboxIndex !== null;
  const hasVideo = Boolean(
    project.videoYoutubeId ||
      (project.videoUrl && isFacebookUrl(project.videoUrl)),
  );

  function navigateLightbox(dir: 1 | -1, duration = 0.25) {
    setDirection(dir);
    setSlideDuration(duration);
    setLightboxIndex((curr) => {
      if (curr === null) return curr;
      const nextIndex = curr + dir;
      return nextIndex >= 0 && nextIndex < project.gallery.length
        ? nextIndex
        : curr;
    });
  }

  function openLightbox(index: number) {
    setDirection(0);
    setSlideDuration(0.25);
    setLightboxIndex(index);
  }

  // Lock background scroll when lightbox is open
  useEffect(() => {
    if (lightboxIndex !== null) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [lightboxIndex]);

  // Initial focus into the lightbox, and restore focus to the opener on close.
  useEffect(() => {
    if (!isLightboxOpen) return;
    lightboxReturnFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    lightboxCloseRef.current?.focus();
    return () => {
      lightboxReturnFocusRef.current?.focus();
      lightboxReturnFocusRef.current = null;
    };
  }, [isLightboxOpen]);

  // Keyboard navigation (snappy 120ms directional slide) and focus trap
  useEffect(() => {
    if (lightboxIndex === null) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setLightboxIndex(null);
        return;
      }
      if (e.key === "Tab") {
        const container = lightboxDialogRef.current;
        if (!container) return;
        const focusables = Array.from(
          container.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        ).filter((el) => el.offsetParent !== null);
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;
        if (e.shiftKey && active === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        } else if (!active || !focusables.includes(active)) {
          e.preventDefault();
          first.focus();
        }
        return;
      }
      if (e.key === "ArrowRight") {
        setDirection(1);
        setSlideDuration(0.12);
        setLightboxIndex((curr) =>
          curr !== null && curr < project.gallery.length - 1 ? curr + 1 : curr,
        );
      }
      if (e.key === "ArrowLeft") {
        setDirection(-1);
        setSlideDuration(0.12);
        setLightboxIndex((curr) => (curr !== null && curr > 0 ? curr - 1 : curr));
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, project.gallery.length]);

  // Category and year live only in the header meta line, so the specs card
  // carries just the remaining technical facts (client, services).
  const facts = [
    project.client && {
      key: "client" as const,
      label: p.detailClient,
      value: project.client,
      icon: <PiUserBold size={13} aria-hidden />,
    },
    project.deliverables && {
      key: "services" as const,
      label: p.detailServices,
      value: project.deliverables,
      icon: <PiBriefcaseBold size={13} aria-hidden />,
    },
  ].filter(Boolean) as {
    key: string;
    label: string;
    value: string;
    icon: ReactNode;
  }[];

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#f6f6f3] text-neutral-900 selection:bg-emerald-600 selection:text-white">
      {/* Lightbox Modal rendered via Portal covering entire viewport */}
      {mounted &&
        typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence custom={direction}>
            {activeImage && (
              <motion.div
                key="lightbox-overlay"
                ref={lightboxDialogRef}
                role="dialog"
                aria-modal="true"
                aria-label={project.title}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: shouldReduceMotion ? 0.15 : 0.25,
                  ease: ENTRANCE_EASE,
                }}
                className="fixed inset-0 z-[999999] flex touch-none items-center justify-center bg-black/95 p-3 select-none backdrop-blur-xl sm:p-6 md:p-8"
                onClick={() => setLightboxIndex(null)}
              >
                {/* Top controls: counter & close button */}
                <div className="pointer-events-none absolute inset-x-4 top-4 z-40 flex items-center justify-between sm:inset-x-8 sm:top-6">
                  {project.gallery.length > 1 ? (
                    <span className="pointer-events-auto rounded-full border border-white/15 bg-white/10 px-3.5 py-1 font-mono text-xs font-medium text-white shadow-lg backdrop-blur-md">
                      {lightboxIndex! + 1} / {project.gallery.length}
                    </span>
                  ) : (
                    <div />
                  )}

                  <button
                    ref={lightboxCloseRef}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxIndex(null);
                    }}
                    className="pointer-events-auto flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/15 text-white shadow-2xl backdrop-blur-md transition-[background-color,transform] duration-[160ms] ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-97 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black focus-visible:outline-none motion-reduce:transform-none motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:hover:bg-white/25"
                    aria-label={p.closeImage}
                  >
                    <PiXBold size={19} />
                  </button>
                </div>

                {/* Centered frame wrapping the image and navigation buttons close together */}
                <div
                  className="relative flex max-h-[88vh] w-full max-w-5xl items-center justify-center px-2 sm:px-14 md:px-16"
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Prev button: visible on touch viewports as well */}
                  {hasPrev && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigateLightbox(-1);
                      }}
                      className="absolute left-1 z-30 flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-neutral-900/80 text-white shadow-2xl backdrop-blur-md transition-[background-color,transform] duration-[160ms] ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-97 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black focus-visible:outline-none motion-reduce:transform-none motion-reduce:transition-none sm:left-2 sm:size-12 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-neutral-900"
                      aria-label={p.previousImage}
                    >
                      <PiCaretLeftBold size={22} />
                    </button>
                  )}

                  {/* Image with directional slide and live drag swipe */}
                  <motion.div
                    key={lightboxIndex ?? activeImage.src}
                    custom={direction}
                    variants={{
                      enter: (dir: number) =>
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, x: dir < 0 ? -32 : 32 },
                      center: { opacity: 1, x: 0 },
                      exit: (dir: number) =>
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, x: dir < 0 ? 32 : -32 },
                    }}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                      duration: shouldReduceMotion ? 0.15 : slideDuration,
                      ease: ENTRANCE_EASE,
                    }}
                    drag={shouldReduceMotion ? false : "x"}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.55}
                    dragMomentum={false}
                    onDragEnd={(_, info) => {
                      if (info.offset.x < -45 && hasNext) {
                        navigateLightbox(1);
                      } else if (info.offset.x > 45 && hasPrev) {
                        navigateLightbox(-1);
                      }
                    }}
                    className="relative flex max-h-[85vh] max-w-full cursor-grab touch-none flex-col items-center justify-center active:cursor-grabbing sm:max-h-[86vh]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={activeImage.src}
                      alt={activeImage.alt || project.title}
                      className="h-auto max-h-[80vh] w-auto max-w-full rounded-xl object-contain shadow-2xl ring-1 ring-white/15 sm:max-h-[82vh]"
                    />

                    {activeImage.alt && (
                      <p className="mt-3 line-clamp-2 max-w-lg px-3 text-center text-xs font-medium text-white/80">
                        {activeImage.alt}
                      </p>
                    )}
                  </motion.div>

                  {/* Next button: visible on touch viewports as well */}
                  {hasNext && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigateLightbox(1);
                      }}
                      className="absolute right-1 z-30 flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-neutral-900/80 text-white shadow-2xl backdrop-blur-md transition-[background-color,transform] duration-[160ms] ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-97 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black focus-visible:outline-none motion-reduce:transform-none motion-reduce:transition-none sm:right-2 sm:size-12 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-neutral-900"
                      aria-label={p.nextImage}
                    >
                      <PiCaretRightBold size={22} />
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}

      {/* Single page entrance: the only fade-up on the page */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: ENTRANCE_EASE }}
        className="relative z-10 mx-auto max-w-[1360px] px-4 pt-24 pb-20 sm:px-6 sm:pt-32 lg:px-8"
      >
        {/* Editorial single flow, centered: media measure holds the width,
            body copy narrows to a reading measure inside each section */}
        <article className="mx-auto w-full max-w-4xl min-w-0">
            {/* Back to portfolio */}
            <div className="mb-8">
              <Link
                href="/portfolio"
                className="group inline-flex items-center gap-2 rounded-sm py-1 text-[13px] font-semibold text-neutral-500 transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f6f6f3] focus-visible:outline-none [@media(hover:hover)_and_(pointer:fine)]:hover:text-neutral-950"
              >
                <PiArrowLeftBold
                  size={13}
                  aria-hidden
                  className="transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transform-none motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-x-1"
                />
                {p.label}
              </Link>
            </div>

            {/* Header: meta (category and year, shown only here), title, subtitle */}
            <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs leading-snug tracking-wider uppercase select-none">
              <span className="flex items-center gap-1.5 font-bold text-emerald-700">
                {getCategoryIcon(project.category)}
                {translatePortfolioCategory(project.category, p.filters)}
              </span>
              <span aria-hidden className="h-px w-6 bg-neutral-300" />
              <span className="flex items-center gap-1.5 font-semibold text-neutral-500">
                <PiCalendarBold size={13} aria-hidden />
                {project.year}
              </span>
            </div>

            <h1 className="text-2xl leading-[1.04] font-black tracking-[-0.03em] text-neutral-950 uppercase sm:text-3xl md:text-4xl lg:text-5xl">
              {project.title}
            </h1>

            {project.subtitle && (
              <p className="mt-3 max-w-[65ch] text-base leading-relaxed font-medium text-neutral-600 sm:text-lg">
                {project.subtitle}
              </p>
            )}

            {/* Hero at full editorial width, native 16:9 frame, hairline ring */}
            <div className="relative mt-6 aspect-video w-full overflow-hidden rounded-2xl bg-neutral-950 shadow-[0_8px_30px_rgba(0,0,0,0.05)] ring-1 ring-neutral-200/80">
              {playing && hasVideo ? (
                <div className="absolute inset-0 flex items-center justify-center bg-black">
                  {project.videoYoutubeId ? (
                    <iframe
                      src={`https://www.youtube.com/embed/${project.videoYoutubeId}?autoplay=1&rel=0`}
                      title={project.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      className="absolute inset-0 h-full w-full border-0"
                    />
                  ) : project.videoUrl && isFacebookUrl(project.videoUrl) ? (
                    <iframe
                      src={getFacebookEmbedUrl(project.videoUrl)}
                      title={project.title}
                      allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                      allowFullScreen
                      className="absolute inset-0 h-full w-full border-0"
                    />
                  ) : null}
                </div>
              ) : (
                <>
                  <Image
                    src={
                      project.videoYoutubeId
                        ? `https://img.youtube.com/vi/${project.videoYoutubeId}/maxresdefault.jpg`
                        : project.coverImage
                    }
                    alt={project.title}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 896px"
                    className="object-cover"
                  />
                  {hasVideo && (
                    <button
                      type="button"
                      onClick={() => setPlaying(true)}
                      className="group absolute inset-0 flex cursor-pointer items-center justify-center bg-black/20 transition-colors duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-inset focus-visible:outline-none motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:hover:bg-black/35"
                      aria-label={p.playVideo}
                    >
                      <span className="flex size-16 items-center justify-center rounded-full bg-white/95 text-neutral-950 shadow-lg transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-active:scale-95 motion-reduce:transform-none motion-reduce:transition-none sm:size-20 [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-105">
                        <PiPlayFill size={26} aria-hidden className="ml-1" />
                      </span>
                    </button>
                  )}
                </>
              )}
            </div>

            {/* Technical specs: framed card below the hero, two facts balanced */}
            {facts.length > 0 && (
              <section
                aria-label={p.detailSpecs}
                className="mt-8 rounded-2xl border border-neutral-200/80 bg-white p-5 shadow-xs sm:p-6"
              >
                <h2 className={SECTION_LABEL_CLASS}>
                  <PiListBold size={13} aria-hidden />
                  {p.detailSpecs}
                </h2>
                <dl className="mt-5 grid grid-cols-1 gap-x-6 gap-y-5 min-[560px]:grid-cols-2">
                  {facts.map((fact) => (
                    <div key={fact.key}>
                      <dt className="flex items-center gap-2 font-mono text-[10px] font-bold tracking-[0.14em] text-neutral-500 uppercase">
                        <span aria-hidden className="text-neutral-400">
                          {fact.icon}
                        </span>
                        {fact.label}
                      </dt>
                      {fact.key === "services" ? (
                        <dd className="mt-2 flex flex-wrap gap-1.5">
                          {splitCleanTags(fact.value).map((tag) => (
                            <span
                              key={tag}
                              className="inline-flex items-center rounded-md border border-neutral-200/60 bg-neutral-100 px-2 py-0.5 text-xs font-medium text-neutral-800"
                            >
                              {tag}
                            </span>
                          ))}
                        </dd>
                      ) : (
                        <dd className="mt-1.5 text-sm leading-snug font-semibold text-neutral-950">
                          {fact.value}
                        </dd>
                      )}
                    </div>
                  ))}
                </dl>
              </section>
            )}

            {/* Story: measured reading column, lead closed by a hairline rule */}
            {(project.lead || project.story.length > 0) && (
              <div className="mt-10">
                {project.lead && (
                  <p className="mb-6 max-w-[68ch] border-b border-neutral-200/70 pb-6 text-lg leading-[1.5] font-medium text-neutral-800 sm:text-xl">
                    {project.lead}
                  </p>
                )}
                {project.story.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mb-4 max-w-[68ch] text-[15px] leading-relaxed text-neutral-600 last:mb-0 sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            )}

            {/* Credits as ruled rows: role left, name right, no prose separators */}
            {project.credits.length > 0 && (
              <section className="mt-10 border-t border-neutral-200/80 pt-8">
                <h2 className={SECTION_LABEL_CLASS}>{p.detailTeam}</h2>
                <dl className="mt-4 max-w-[68ch]">
                  {project.credits.map((credit) => (
                    <div
                      key={`${credit.role}-${credit.name}`}
                      className="flex items-baseline justify-between gap-4 border-t border-neutral-200/70 py-2.5 first:border-t-0 first:pt-0"
                    >
                      <dt className="font-mono text-[11px] font-bold tracking-wider text-neutral-500 uppercase">
                        {credit.role}
                      </dt>
                      <dd className="text-right text-sm font-semibold text-neutral-950">
                        {credit.name}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            {/* Gallery: masonry at natural aspect ratios, hover hint on fine pointers */}
            {project.gallery.length > 0 && (
              <section className="mt-12 border-t border-neutral-200/80 pt-8">
                <h2 className={SECTION_LABEL_CLASS}>{p.detailGallery}</h2>
                <div className="mt-5 columns-1 gap-3 sm:columns-2">
                  {project.gallery.map((image, i) => (
                    <button
                      key={image.src}
                      type="button"
                      aria-haspopup="dialog"
                      aria-label={image.alt || project.title}
                      onClick={() => openLightbox(i)}
                      className="group relative mb-3 block w-full cursor-pointer touch-manipulation overflow-hidden rounded-xl bg-neutral-100 text-left ring-1 ring-neutral-200/60 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f6f6f3] focus-visible:outline-none active:scale-[0.99] motion-reduce:transform-none motion-reduce:transition-none"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={image.src}
                        alt={image.alt}
                        loading="lazy"
                        className="block h-auto w-full transition-transform duration-[250ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transform-none motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.02]"
                      />
                      <span
                        aria-hidden
                        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100"
                      >
                        <span className="flex size-10 translate-y-1 items-center justify-center rounded-full bg-white/90 text-neutral-950 shadow-md transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transform-none motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-y-0">
                          <PiArrowUpRightBold size={16} />
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* Closing: next project card, then back to portfolio */}
            <div className="mt-16">
              {nextProject && (
                <section aria-label={p.nextProject}>
                  <h2 className={SECTION_LABEL_CLASS}>{p.nextProject}</h2>
                  <Link
                    href={`/portfolio/${nextProject.slug}`}
                    className="group mt-5 block overflow-hidden rounded-2xl border border-neutral-200/80 bg-white shadow-xs transition-[border-color,box-shadow] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f6f6f3] focus-visible:outline-none motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:hover:border-neutral-300 [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-md"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100">
                      <Image
                        src={nextProject.coverImage}
                        alt={nextProject.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 896px"
                        className="object-cover transition-transform duration-[250ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transform-none motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-5 sm:p-6">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] leading-snug font-bold tracking-wider uppercase">
                        <span className="flex items-center gap-1.5 text-emerald-700">
                          {getCategoryIcon(nextProject.category)}
                          {translatePortfolioCategory(
                            nextProject.category,
                            p.filters,
                          )}
                        </span>
                        <span
                          aria-hidden
                          className="h-px w-6 bg-neutral-300"
                        />
                        <span className="font-medium text-neutral-500">
                          {nextProject.year}
                        </span>
                      </div>
                      <h3 className="mt-2 flex items-start gap-3 text-2xl leading-[1.08] font-extrabold tracking-[-0.02em] text-neutral-950 transition-colors duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] sm:text-3xl [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-emerald-700">
                        <span>{nextProject.title}</span>
                        <PiArrowUpRightBold
                          size={24}
                          aria-hidden
                          className="mt-1 shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transform-none motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5 [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-0.5"
                        />
                      </h3>
                    </div>
                  </Link>
                </section>
              )}

              <div className="mt-10 border-t border-neutral-200 pt-8">
                <Link
                  href="/portfolio"
                  className="group inline-flex items-center gap-2 rounded-sm py-1 text-sm font-semibold text-neutral-950 transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f6f6f3] focus-visible:outline-none [@media(hover:hover)_and_(pointer:fine)]:hover:text-emerald-700"
                >
                  <PiArrowLeftBold
                    size={14}
                    aria-hidden
                    className="transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transform-none motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-x-1"
                  />
                  {p.backToPortfolio}
                </Link>
              </div>
            </div>
        </article>
      </motion.div>

      <CTAFinal />
    </div>
  );
}
