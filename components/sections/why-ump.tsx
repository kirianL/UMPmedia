"use client";

import Image from "next/image";
import { PiArrowRightBold } from "react-icons/pi";
import { SlotButton } from "@/components/ui/slot-button";
import { useLanguage } from "@/components/providers/language-provider";
import { cn } from "@/lib/utils";

const CAPABILITY_MEDIA = [
  {
    imageSrc: "/assets/ig-ump/producciones/2026-07-29_00-46-14_UTC_1.jpg",
    objectPosition: "object-top",
  },
  {
    imageSrc: "/assets/ig-ump/equipo-ump/2026-11-13_00-23-22_UTC_4.jpg",
    objectPosition: "object-top",
  },
  {
    imageSrc: "/assets/ig-ump/eventos-comunidad/2026-03-25_23-52-14_UTC_1.jpg",
    objectPosition: "object-[center_25%]",
  },
];

export function WhyUMP() {
  const { t } = useLanguage();

  const capabilities = t.whyUmp.items.map((item, index) => ({
    ...item,
    ...CAPABILITY_MEDIA[index],
  }));

  return (
    <section className="py-20 sm:py-28 md:py-36 bg-[#f6f6f3] text-neutral-900 relative z-20 overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12 sm:mb-16">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-neutral-950 leading-[1.1]">
              {t.whyUmp.title}
            </h2>
          </div>

          <div className="pt-2 md:pt-0">
            <SlotButton
              href="/services"
              variant="primary"
              className="rounded-full bg-neutral-950 text-white [@media(hover:hover)_and_(pointer:fine)]:hover:bg-neutral-800 font-medium text-xs sm:text-sm px-6 py-3 normal-case tracking-tight shadow-xs"
              icon={<PiArrowRightBold size={13} />}
              iconPosition="right"
            >
              {t.whyUmp.cta}
            </SlotButton>
          </div>
        </div>

        {/* 3-Column Photo-Led Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {capabilities.map((cap) => (
            <article key={cap.title} className="flex flex-col">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-neutral-100 ring-1 ring-neutral-950/10">
                <Image
                  src={cap.imageSrc}
                  alt={cap.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className={cn("object-cover", cap.objectPosition)}
                />
              </div>

              <div className="pt-4">
                <h3 className="text-lg sm:text-xl font-bold tracking-tight text-neutral-950">
                  {cap.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                  {cap.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}