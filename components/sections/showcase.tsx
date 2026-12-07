"use client";

import { useEffect, useRef } from "react";
import { PiArrowRightBold } from "react-icons/pi";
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
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12 sm:mb-16">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-neutral-950 leading-[1.1]">
              {t.showcase.title} {t.showcase.titleAccent}
            </h2>
          </div>

          {/* Action Link Button */}
          <div className="pt-2 md:pt-0">
            <SlotButton
              href="/portfolio"
              variant="primary"
              className="rounded-full bg-neutral-950 text-white [@media(hover:hover)_and_(pointer:fine)]:hover:bg-neutral-800 font-medium text-xs sm:text-sm px-6 py-3 normal-case tracking-tight shadow-xs"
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
    <div ref={containerRef} className="group flex flex-col">
      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-neutral-900 ring-1 ring-neutral-950/10">
        <video
          ref={videoRef}
          poster={media.poster}
          loop
          muted
          playsInline
          disableRemotePlayback
          preload="none"
          className="fine-group-scale-sm h-full w-full object-cover transition-transform duration-300 ease-out"
        >
          <source src={media.videoWebm} type="video/webm" />
          <source src={media.videoMp4} type="video/mp4" />
        </video>
      </div>

      <div className="pt-3.5">
        <span className="block text-[11px] font-mono font-semibold uppercase tracking-[0.08em] text-emerald-700">
          {project.category}
        </span>
        <h3 className="mt-1 text-lg font-bold tracking-tight text-neutral-950 sm:text-xl">
          {project.title}
        </h3>
      </div>
    </div>
  );
}
