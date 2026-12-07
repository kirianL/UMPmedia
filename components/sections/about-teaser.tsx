"use client";

import { useRef, useEffect } from "react";
import { PiArrowRightBold } from "react-icons/pi";
import { SlotButton } from "@/components/ui/slot-button";
import { useLanguage } from "@/components/providers/language-provider";

export function AboutTeaser() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          videoRef.current?.play().catch(() => {});
        } else {
          videoRef.current?.pause();
        }
      },
      { rootMargin: "150px" }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={containerRef}
      className="py-20 sm:py-28 md:py-36 bg-[#f6f6f3] text-neutral-900 relative overflow-hidden z-20"
    >
      <div className="max-w-[1360px] mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Text Content Column */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8">
            <div className="space-y-2">
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-neutral-950 leading-[1.08]">
                {t.aboutTeaser.title} {t.aboutTeaser.titleAccent}
              </h2>
            </div>

            <div className="space-y-5">
              <p className="text-lg sm:text-xl md:text-2xl text-neutral-950 font-medium leading-snug">
                {t.aboutTeaser.lead}
              </p>
              
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed font-normal max-w-xl">
                {t.aboutTeaser.body}
              </p>

              <div className="pt-3">
                <SlotButton
                  href="/about"
                  variant="primary"
                  className="rounded-full bg-neutral-950 text-white hover:bg-neutral-800 font-medium text-xs sm:text-sm px-6 py-3 normal-case tracking-tight shadow-xs"
                  icon={<PiArrowRightBold size={13} />}
                  iconPosition="right"
                >
                  {t.aboutTeaser.cta}
                </SlotButton>
              </div>
            </div>
          </div>

          {/* Clean Architectural Video Showcase Column */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] sm:aspect-[16/9] rounded-3xl bg-neutral-950 border border-neutral-200/80 shadow-xs overflow-hidden group">
              
              {/* Autoplaying Loop Video */}
              <video
                ref={videoRef}
                src="/assets/videos/Home-detrasdecamaras.webm"
                loop
                muted
                playsInline
                preload="metadata"
                className="fine-group-scale-sm w-full h-full object-cover transition-transform duration-300 ease-out"
              />
            </div>

            {/* Subtle caption beneath video */}
            <div className="flex items-center justify-between pt-3 px-2 text-xs font-mono text-neutral-500">
              <span>{t.aboutTeaser.caption}</span>
              <span className="text-emerald-700 font-semibold">{t.aboutTeaser.location}</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
