"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { PiArrowUpRightBold, PiArrowRightBold } from "react-icons/pi";
import { SlotButton } from "@/components/ui/slot-button";
import { useLanguage } from "@/components/providers/language-provider";
import type { ShowcaseProjectCopy } from "@/lib/i18n/types";

interface ProjectMedia {
  videoMp4: string;
  videoWebm: string;
  poster: string;
}

const PROJECT_MEDIA: ProjectMedia[] = [
  {
    videoMp4: "/assets/videos/showcase/presentacion-1.mp4",
    videoWebm: "/assets/videos/showcase/presentacion-1.webm",
    poster: "/assets/videos/showcase/presentacion-1.jpg",
  },
  {
    videoMp4: "/assets/videos/showcase/podcast-1.mp4",
    videoWebm: "/assets/videos/showcase/podcast-1.webm",
    poster: "/assets/videos/showcase/podcast-1.jpg",
  },
  {
    videoMp4: "/assets/videos/showcase/publicidad-1.mp4",
    videoWebm: "/assets/videos/showcase/publicidad-1.webm",
    poster: "/assets/videos/showcase/publicidad-1.jpg",
  },
  {
    videoMp4: "/assets/videos/showcase/presentacion-2.mp4",
    videoWebm: "/assets/videos/showcase/presentacion-2.webm",
    poster: "/assets/videos/showcase/presentacion-2.jpg",
  },
];

export function Showcase() {
  const { t } = useLanguage();

  return (
    <section className="py-20 sm:py-28 md:py-36 bg-[#f6f6f3] text-neutral-900 relative z-20 overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Editorial Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-14 sm:mb-20">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-neutral-950 leading-[1.1]">
              {t.showcase.title} {t.showcase.titleAccent}
            </h2>
            <p className="text-neutral-600 text-sm sm:text-base leading-relaxed max-w-lg font-normal pt-1">
              {t.showcase.description}
            </p>
          </div>

          {/* Action Link Button */}
          <div className="pt-2 md:pt-0">
            <SlotButton
              href="/portfolio"
              variant="primary"
              className="rounded-full bg-neutral-950 text-white hover:bg-neutral-800 font-medium text-xs sm:text-sm px-6 py-3 normal-case tracking-tight shadow-xs"
              icon={<PiArrowRightBold size={13} />}
              iconPosition="right"
            >
              {t.showcase.cta}
            </SlotButton>
          </div>
        </div>

        {/* 2x2 Clean Video Grid without text plastered on top */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10">
          {t.showcase.projects.map((project, index) => {
            const media = PROJECT_MEDIA[index];
            if (!media) return null;
            return (
              <div key={project.title}>
                <ShowcaseVideoCard project={project} media={media} />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// SHOWCASE CARD COMPONENT (Clean Video + External Metadata in Light Mode)
// ═════════════════════════════════════════════════════════════════════════════
let activeVideo: HTMLVideoElement | null = null;

function claimPlayback(el: HTMLVideoElement | null) {
  if (!el) return;
  if (activeVideo && activeVideo !== el) activeVideo.pause();
  activeVideo = el;
  el.play().catch(() => {});
}

function releasePlayback(el: HTMLVideoElement | null) {
  if (el && activeVideo === el) {
    el.pause();
    activeVideo = null;
  }
}

function ShowcaseVideoCard({
  project,
  media,
}: {
  project: ShowcaseProjectCopy;
  media: ProjectMedia;
}) {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const video = videoRef.current;
    if (!container || !video) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
          claimPlayback(video);
        } else {
          releasePlayback(video);
        }
      },
      { threshold: [0, 0.6, 1] }
    );
    observer.observe(container);
    return () => {
      observer.disconnect();
      releasePlayback(video);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="group relative flex flex-col rounded-3xl bg-white border border-neutral-200/80 shadow-xs transition-[border-color] duration-200 overflow-hidden"
    >
      {/* Clean, Unobstructed Video Container */}
      <div className="relative w-full aspect-video overflow-hidden bg-neutral-900">
        
        {/* Autoplaying Loop Muted Widescreen Video - Poster first, one active card at a time */}
        <video
          ref={videoRef}
          poster={media.poster}
          loop
          muted
          playsInline
          disableRemotePlayback
          preload="none"
          className="fine-group-scale-sm w-full h-full object-cover transition-transform duration-300 ease-out"
        >
          <source src={media.videoWebm} type="video/webm" />
          <source src={media.videoMp4} type="video/mp4" />
        </video>
      </div>

      {/* Structured Editorial Metadata Bar OUTSIDE the Video */}
      <div className="p-6 sm:p-7 flex flex-col justify-between flex-1 gap-4">
        <div className="space-y-1.5">
          <span className="text-xs font-mono uppercase tracking-wider text-emerald-600 font-semibold block">
            {project.category}
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-neutral-950 tracking-tight group-hover:text-emerald-700 transition-colors duration-200">
            {project.title}
          </h3>
          <p className="text-xs sm:text-sm text-neutral-600 font-normal leading-relaxed pt-1">
            {project.description}
          </p>
        </div>

        {/* Bottom Link indicator */}
        <div className="pt-3 flex items-center justify-between border-t border-neutral-100">
          <span className="text-xs font-medium text-neutral-400">
            {t.showcase.productionLabel}
          </span>
          <Link
            href="/portfolio"
            className="flex items-center gap-1.5 text-xs font-semibold text-neutral-900 group-hover:text-emerald-600 transition-colors"
          >
            <span>{t.showcase.details}</span>
            <PiArrowUpRightBold
              size={13}
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}
