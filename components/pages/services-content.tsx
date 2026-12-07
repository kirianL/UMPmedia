"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { CTAFinal } from "@/components/sections/cta-final";
import { PageHeader } from "@/components/ui/page-header";
import { PhotoPrintStack } from "@/components/ui/photo-print-stack";
import { SlotButton } from "@/components/ui/slot-button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PiArrowRightBold, PiClockBold } from "react-icons/pi";
import { useLanguage } from "@/components/providers/language-provider";
import type { Locale } from "@/lib/i18n";

interface ServiceMedia {
  id: string;
  imageSrc: string;
  portfolioHref: string;
  photoAlt: Record<Locale, string>;
}

const SERVICE_MEDIA: ServiceMedia[] = [
  {
    id: "audiovisual",
    imageSrc: "/portfolio/productions/BuscandoAlDealer/BusquedaDealer_TL.jpg",
    portfolioHref: "/portfolio/buscando-al-dealer",
    photoAlt: {
      es: "Fotografía de producción de la serie Buscando al dealer en locación",
      en: "On-location production still from the series Buscando al dealer",
    },
  },
  {
    id: "brands-commercials",
    imageSrc: "/assets/videos/showcase/publicidad-1.jpg",
    portfolioHref: "/portfolio",
    photoAlt: {
      es: "Fotografía de una pieza publicitaria producida por UMP",
      en: "Still from an advertising piece produced by UMP",
    },
  },
  {
    id: "music-artists",
    imageSrc: "/assets/videos/showcase/podcast-1.jpg",
    portfolioHref: "/portfolio",
    photoAlt: {
      es: "Sesión de grabación y contenido audiovisual para artistas en UMP",
      en: "Recording and audiovisual content session for artists at UMP",
    },
  },
  {
    id: "branding-photo",
    imageSrc: "/portfolio/Branding/SazonColombiano/SazonColombiano.jpeg",
    portfolioHref: "/portfolio/sazon-colombiano",
    photoAlt: {
      es: "Fotografía de identidad de marca para Sazón Colombiano",
      en: "Brand identity photo for Sazón Colombiano",
    },
  },
  {
    id: "events-post",
    imageSrc: "/assets/videos/showcase/presentacion-1.jpg",
    portfolioHref: "/portfolio",
    photoAlt: {
      es: "Cobertura audiovisual de una presentación en vivo",
      en: "Audiovisual coverage of a live presentation",
    },
  },
];

/* Kenyari's studio session, curated from
   public/assets/ig-ump/musica-artistas/2026-07-08_23-34-22 (4:5 portrait). */
const PHOTO_SESSION = [
  {
    src: "/assets/ig-ump/musica-artistas/2026-07-08_23-34-22_UTC_1.jpg",
    alt: {
      es: "Kenyari de pie con camiseta blanca y gafas de sol en el estudio",
      en: "Kenyari standing in a white tee and sunglasses at the studio",
    },
  },
  {
    src: "/assets/ig-ump/musica-artistas/2026-07-08_23-34-22_UTC_2.jpg",
    alt: {
      es: "Kenyari de perfil con gafas transparentes",
      en: "Kenyari in profile wearing clear glasses",
    },
  },
  {
    src: "/assets/ig-ump/musica-artistas/2026-07-08_23-34-22_UTC_4.jpg",
    alt: {
      es: "Detalle de manos, anillos y cadenas durante la sesión",
      en: "Detail of hands, rings and chains during the session",
    },
  },
  {
    src: "/assets/ig-ump/musica-artistas/2026-07-08_23-34-22_UTC_7.jpg",
    alt: {
      es: "Primer plano de Kenyari con gafas de sol",
      en: "Close-up of Kenyari in sunglasses",
    },
  },
];

export function ServicesContent() {
  const { t, locale } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const p = t.servicesPage;
  const services = p.services.map((service, i) => ({
    ...service,
    ...SERVICE_MEDIA[i],
  }));

  return (
    <div className="min-h-screen bg-[#f6f6f3] text-neutral-900 selection:bg-neutral-950 selection:text-white">
      <PageHeader
        label={t.nav.services}
        metaRight={`${services.length} ${t.nav.services.toLowerCase()}`}
        title={`${p.titleLine} ${p.titleAccent} ${p.titleTail}`}
        description={p.intro}
      />

      <motion.section
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: shouldReduceMotion ? 0.16 : 0.26,
          delay: shouldReduceMotion ? 0 : 0.07,
          ease: [0.23, 1, 0.32, 1],
        }}
        className="px-6 pt-2 pb-8 sm:px-8 sm:pt-4 sm:pb-14 md:pt-6 md:pb-20 lg:px-12"
      >
        <div className="mx-auto max-w-[1360px]">
          <div className="border-t border-neutral-200">
            {services.map((service, index) => (
              <article
                key={service.id}
                className="group grid grid-cols-1 gap-8 border-b border-neutral-200 py-10 last:border-b-0 last:pb-4 sm:py-12 md:grid-cols-2 md:gap-12 lg:gap-16"
              >
                <Link
                  href={service.portfolioHref}
                  aria-label={`${t.showcase.cta}: ${service.title}`}
                  className="block rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f6f6f3]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-neutral-100">
                    <Image
                      src={service.imageSrc}
                      alt={service.photoAlt[locale]}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="scale-[1.03] object-cover"
                    />
                  </div>
                </Link>

                <div
                  className={
                    index % 2 === 1
                      ? "flex flex-col md:order-first"
                      : "flex flex-col"
                  }
                >
                  <div className="mb-8 space-y-4">
                    <div>
                      <h2 className="text-2xl font-black leading-tight tracking-tight text-neutral-950 sm:text-3xl">
                        {service.title}
                      </h2>
                      <p className="mt-1 text-xs font-semibold text-emerald-700 sm:text-sm">
                        {service.subtitle}
                      </p>
                    </div>

                    <p className="text-sm font-normal leading-relaxed text-neutral-600 sm:text-base">
                      {service.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-1.5 border-y border-neutral-200 py-4 font-mono text-xs text-neutral-500 sm:text-sm">
                      <PiClockBold size={13} className="text-neutral-400" />
                      <span>
                        {p.deliveryPrefix} {service.delivery}
                      </span>
                    </div>

                    <div className="space-y-3 pt-2">
                      <span className="block text-[11px] font-mono font-semibold uppercase tracking-widest text-neutral-400">
                        {p.deliverablesLabel}
                      </span>
                      <ul className="space-y-2.5">
                        {service.features.map((feat, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2.5 text-xs leading-snug text-neutral-700 sm:text-sm"
                          >
                            <span
                              aria-hidden="true"
                              className="shrink-0 text-neutral-400"
                            >
                              -
                            </span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
                    <SlotButton
                      href={`https://wa.me/50670609325?text=${encodeURIComponent(service.whatsappMessage)}`}
                      variant="primary"
                      className="rounded-xl bg-neutral-950 py-3.5 text-xs font-semibold normal-case tracking-tight text-white shadow-xs [@media(hover:hover)_and_(pointer:fine)]:hover:bg-neutral-800 sm:text-sm"
                      icon={<PiArrowRightBold size={13} />}
                      iconPosition="right"
                    >
                      {service.cta}
                    </SlotButton>

                    <Link
                      href="/portfolio"
                      className="group/link inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-neutral-950 underline-offset-4 transition-colors duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f6f6f3] motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:hover:underline"
                    >
                      {t.showcase.cta}
                      <PiArrowRightBold
                        size={13}
                        aria-hidden="true"
                        className="transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none motion-safe:[@media(hover:hover)_and_(pointer:fine)]:group-hover/link:translate-x-0.5"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </motion.section>

      <section className="overflow-x-clip border-t border-neutral-200/60 px-6 py-12 sm:px-8 sm:py-16 md:py-20 lg:px-12">
        <div className="mx-auto max-w-[1360px]">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl space-y-3">
              <span className="block text-[11px] font-mono font-semibold uppercase tracking-widest text-neutral-500">
                {p.photoSessions.eyebrow}
              </span>
              <h2 className="text-2xl font-black leading-tight tracking-tight text-neutral-950 sm:text-3xl md:text-4xl">
                {p.photoSessions.title}
              </h2>
              <p className="text-sm font-normal leading-relaxed text-neutral-600 sm:text-base">
                {p.photoSessions.body}
              </p>
            </div>

            <SlotButton
              href={`https://wa.me/50670609325?text=${encodeURIComponent(p.photoSessions.whatsappMessage)}`}
              variant="primary"
              className="shrink-0 self-start rounded-xl bg-neutral-950 py-3.5 text-xs font-semibold normal-case tracking-tight text-white shadow-xs [@media(hover:hover)_and_(pointer:fine)]:hover:bg-neutral-800 sm:text-sm md:self-auto"
              icon={<PiArrowRightBold size={13} />}
              iconPosition="right"
            >
              {p.photoSessions.cta}
            </SlotButton>
          </div>

          <div className="mt-8 md:hidden">
            <PhotoPrintStack
              photos={PHOTO_SESSION.map((photo) => ({
                src: photo.src,
                alt: photo.alt[locale],
              }))}
              caption={p.photoSessions.caption}
              nextLabel={p.photoSessions.nextPhoto}
              dragHint={p.photoSessions.dragHint}
            />
          </div>

          <ul className="mt-12 hidden md:grid md:grid-cols-4 md:gap-4">
            {PHOTO_SESSION.map((photo) => (
              <li
                key={photo.src}
                className="relative aspect-[4/5] overflow-hidden rounded-lg bg-neutral-100"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt[locale]}
                  fill
                  sizes="25vw"
                  className="object-cover"
                />
              </li>
            ))}
          </ul>

          <p className="mt-3 hidden text-[11px] font-mono uppercase tracking-widest text-neutral-500 md:block">
            {p.photoSessions.caption}
          </p>
        </div>
      </section>

      <section className="border-t border-neutral-200/60 bg-white px-6 py-14 sm:px-8 sm:py-20 md:py-24 lg:px-12">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 text-center sm:mb-12">
            <h2 className="text-3xl font-black leading-tight tracking-tight text-neutral-950 sm:text-4xl md:text-5xl">
              {t.faq.title} {t.faq.titleAccent}
            </h2>
            <p className="mx-auto mt-2.5 max-w-lg text-sm font-normal text-neutral-600 sm:text-base">
              {t.faq.description}
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-3">
            {t.faq.items.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="rounded-2xl border border-neutral-200/80 bg-[#f6f6f3] px-5 py-1 transition-colors duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] data-[state=open]:border-neutral-300 motion-reduce:transition-none sm:px-6"
              >
                <AccordionTrigger className="py-4 text-left text-sm font-bold text-neutral-950 sm:text-base [@media(hover:hover)_and_(pointer:fine)]:hover:text-emerald-700">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-4 text-xs font-normal leading-relaxed text-neutral-600 sm:text-sm">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <CTAFinal />
    </div>
  );
}
