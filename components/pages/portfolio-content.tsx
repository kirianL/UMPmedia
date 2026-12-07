"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { CTAFinal } from "@/components/sections/cta-final";
import { PageHeader } from "@/components/ui/page-header";
import { useLanguage } from "@/components/providers/language-provider";
import { translatePortfolioCategory } from "@/lib/i18n";
import type { PortfolioProject } from "@/lib/portfolio-data";

const FILTER_KEYS = [
  "all",
  "production",
  "photography",
  "branding",
  "content",
] as const;

type FilterKey = (typeof FILTER_KEYS)[number];

const FILTER_CATEGORY: Record<FilterKey, string> = {
  all: "Todo",
  production: "Producción",
  photography: "Fotografía",
  branding: "Branding",
  content: "Contenido",
};

/* Motion tokens: one curve everywhere, 200ms response, 300ms max entrance.
   With reduced motion only opacity animates: no y offset, no stagger. */
const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function PortfolioContent({
  projects,
}: {
  projects: PortfolioProject[];
}) {
  const { t } = useLanguage();
  const p = t.portfolioPage;
  const shouldReduceMotion = useReducedMotion();
  const [filter, setFilter] = useState<FilterKey>("all");

  const staggerContainer: Variants = shouldReduceMotion
    ? {
        hidden: {},
        visible: { transition: {} },
        exit: { opacity: 0, transition: { duration: 0.2, ease: EASE_OUT } },
      }
    : {
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.05, delayChildren: 0.02 },
        },
        exit: { opacity: 0, transition: { duration: 0.2, ease: EASE_OUT } },
      };

  const cardReveal: Variants = shouldReduceMotion
    ? {
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { duration: 0.2, ease: EASE_OUT },
        },
        exit: { opacity: 0, transition: { duration: 0.2, ease: EASE_OUT } },
      }
    : {
        hidden: { opacity: 0, y: 22 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.25, ease: EASE_OUT },
        },
        exit: { opacity: 0, transition: { duration: 0.2, ease: EASE_OUT } },
      };

  const filtersReveal: Variants = shouldReduceMotion
    ? {
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { duration: 0.2, ease: EASE_OUT },
        },
      }
    : {
        hidden: { opacity: 0, y: 6 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.25, delay: 0.05, ease: EASE_OUT },
        },
      };

  const filters = useMemo(() => {
    const present = new Set(projects.map((project) => project.category));
    return FILTER_KEYS.map((key) => ({
      key,
      value: FILTER_CATEGORY[key],
      label: p.filters[key],
    })).filter(
      (f) => f.value === FILTER_CATEGORY.all || present.has(f.value),
    );
  }, [projects, p.filters]);

  const visible = projects.filter(
    (project) =>
      filter === "all" || project.category === FILTER_CATEGORY[filter],
  );

  return (
    <div className="min-h-screen bg-[#f6f6f3] text-neutral-900 selection:bg-neutral-950 selection:text-white">

      <PageHeader
        label={p.label}
        metaRight={`${projects.length} ${projects.length === 1 ? p.projectSingular : p.projectPlural}`}
        title={p.title}
        descriptionClassName="max-w-lg"
        description={
          <>
            <span className="font-semibold text-neutral-950">
              {p.descriptionBold}
            </span>
            {", "}
            {p.descriptionRest}
          </>
        }
      />

      {/* ═══ FILTERS ═══ */}
      <section className="mx-auto w-full max-w-[1360px] px-6 sm:px-8 lg:px-12 pb-8 sm:pb-10">
        <motion.div
          variants={filtersReveal}
          initial="hidden"
          animate="visible"
          role="tablist"
          aria-label={p.filtersAria}
          className="flex flex-wrap gap-2"
        >
          {filters.map((item) => {
            const selected = filter === item.key;
            return (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setFilter(item.key)}
                className={`cursor-pointer rounded-full px-4 py-2 text-[11px] font-semibold tracking-[0.04em] uppercase transition-[background-color,color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-97 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f6f6f3] ${
                  selected
                    ? "bg-neutral-950 text-white shadow-sm"
                    : "bg-neutral-200/60 text-neutral-500 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-neutral-300/60 [@media(hover:hover)_and_(pointer:fine)]:hover:text-neutral-800"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </motion.div>
      </section>

      {/* ═══ PROJECT GRID ═══ */}
      <section className="mx-auto w-full max-w-[1360px] px-6 sm:px-8 lg:px-12 pb-20 sm:pb-28">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.length === 0 ? (
            <motion.p
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="py-16 text-center text-sm text-neutral-500"
            >
              {p.empty}
            </motion.p>
          ) : (
            <motion.div
              key={filter}
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="grid grid-cols-1 gap-y-8 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-3"
            >
              {visible.map((project) => (
                <motion.div
                  key={project.slug}
                  variants={cardReveal}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <CTAFinal />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   PROJECT CARD, editorial layout
   Borderless on the page surface: no white shell, border, shadow or
   large radius. The image carries the card, a crisp hairline ring
   separates light covers from the page, and the typography sits
   directly below it. The whole card is the link, so there is no
   index badge and no redundant call-to-action footer row.
   ═══════════════════════════════════════════════════════════════════ */
function ProjectCard({ project }: { project: PortfolioProject }) {
  const { t } = useLanguage();
  const p = t.portfolioPage;

  return (
    <Link
      href={`/portfolio/${project.slug}`}
      className="group flex h-full flex-col rounded-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f6f6f3]"
    >
      {/* Fixed media ratio: every cover occupies the same box, whatever its source size */}
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-neutral-100 ring-1 ring-neutral-950/10">
        <Image
          src={project.coverImage}
          alt={project.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.03]"
        />
      </div>

      {/* Metadata below the image: category left, year right */}
      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-[11px] font-mono uppercase tracking-[0.08em] text-emerald-700 font-semibold">
            {translatePortfolioCategory(project.category, p.filters)}
          </span>
          <span className="shrink-0 text-[11px] font-mono tabular-nums text-neutral-500">
            {project.year}
          </span>
        </div>

        <h3 className="mt-2 line-clamp-2 text-lg sm:text-xl font-bold text-neutral-950 tracking-tight transition-colors duration-200 leading-snug [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-emerald-700">
          {project.title}
        </h3>

        {project.subtitle && (
          <p className="mt-1.5 line-clamp-2 text-xs sm:text-sm text-neutral-500 font-normal leading-relaxed">
            {project.subtitle}
          </p>
        )}
      </div>
    </Link>
  );
}
