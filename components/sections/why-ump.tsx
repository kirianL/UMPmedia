"use client";
import Image from "next/image";
import Link from "next/link";
import { PiArrowUpRightBold } from "react-icons/pi";
import { useLanguage } from "@/components/providers/language-provider";

interface CapabilityCardProps {
  category: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  linkText: string;
  linkHref: string;
  index: number;
}

export function WhyUMP() {
  const { t } = useLanguage();

  const CAPABILITIES: CapabilityCardProps[] = [
    {
      category: t.whyUmp.items[0].category,
      title: t.whyUmp.items[0].title,
      description: t.whyUmp.items[0].description,
      imageSrc: "/assets/illustrations/audiovisual-trans.png",
      imageAlt: t.whyUmp.items[0].imageAlt,
      linkText: t.whyUmp.items[0].linkText,
      linkHref: "/portfolio",
      index: 0,
    },
    {
      category: t.whyUmp.items[1].category,
      title: t.whyUmp.items[1].title,
      description: t.whyUmp.items[1].description,
      imageSrc: "/assets/illustrations/social-trans.png",
      imageAlt: t.whyUmp.items[1].imageAlt,
      linkText: t.whyUmp.items[1].linkText,
      linkHref: "/portfolio",
      index: 1,
    },
    {
      category: t.whyUmp.items[2].category,
      title: t.whyUmp.items[2].title,
      description: t.whyUmp.items[2].description,
      imageSrc: "/assets/illustrations/digital-trans.png",
      imageAlt: t.whyUmp.items[2].imageAlt,
      linkText: t.whyUmp.items[2].linkText,
      linkHref: "/services",
      index: 2,
    },
  ];

  return (
    <section className="py-20 sm:py-28 md:py-36 bg-[#f6f6f3] text-neutral-900 relative z-20 overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Header Section */}
        <div className="max-w-3xl mb-14 sm:mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-neutral-950 leading-[1.1]">
            {t.whyUmp.title} {t.whyUmp.titleAccent}
          </h2>
          <p className="text-neutral-600 text-sm sm:text-base md:text-lg max-w-xl leading-relaxed mt-3 font-normal">
            {t.whyUmp.description}
          </p>
        </div>

        {/* Editorial capability rows */}
        <div className="border-t border-neutral-200/80">
          {CAPABILITIES.map((cap) => (
            <article
              key={cap.title}
              className="grid gap-5 md:grid-cols-12 md:items-center md:gap-10 border-b border-neutral-200/80 py-8"
            >
              <div className="relative h-32 w-full md:col-span-3 md:h-36">
                <Image
                  src={cap.imageSrc}
                  alt={cap.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 300px"
                  className="object-contain object-left-center"
                />
              </div>

              <div className="space-y-2 md:col-span-6">
                <span className="text-xs font-mono uppercase tracking-wider text-emerald-600 font-semibold block">
                  {cap.category}
                </span>

                <h3 className="text-xl sm:text-2xl font-bold text-neutral-950 tracking-tight leading-snug">
                  {cap.title}
                </h3>

                <p className="text-sm text-neutral-600 font-normal leading-relaxed pt-1 max-w-xl">
                  {cap.description}
                </p>
              </div>

              <div className="md:col-span-3 md:justify-self-end md:pt-1">
                <Link
                  href={cap.linkHref}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-950 hover:text-emerald-700 transition-colors duration-200"
                >
                  <span>{cap.linkText}</span>
                  <PiArrowUpRightBold size={12} />
                </Link>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}