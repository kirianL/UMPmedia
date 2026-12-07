"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { CTAFinal } from "@/components/sections/cta-final";
import { PageHeader } from "@/components/ui/page-header";
import { PhotoPrintStack } from "@/components/ui/photo-print-stack";
import { ServiceMediaGallery } from "@/components/ui/service-media-gallery";
import { SlotButton } from "@/components/ui/slot-button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PiArrowRightBold } from "react-icons/pi";
import { useLanguage } from "@/components/providers/language-provider";
import { cn } from "@/lib/utils";

interface ServiceGalleryItem {
  src: string;
  objectPosition?: string;
  fit?: "cover" | "contain";
  backdrop?: string;
  alt: {
    es: string;
    en: string;
  };
}

interface ServiceMedia {
  id: string;
  imageSrc: string;
  objectPosition?: string;
  gallery?: ServiceGalleryItem[];
}

const SERVICE_MEDIA: ServiceMedia[] = [
  {
    id: "audiovisual",
    imageSrc: "/assets/ig-ump/producciones/2026-11-04_02-10-12_UTC_1.jpg",
    objectPosition: "object-[center_35%]",
    gallery: [
      {
        src: "/assets/ig-ump/producciones/2026-11-04_02-10-12_UTC_1.jpg",
        objectPosition: "object-[center_35%]",
        alt: {
          es: "Equipo de producción con claqueta frente a la locación durante un rodaje de UMP",
          en: "Production crew holding a clapperboard outside the location during a UMP shoot",
        },
      },
      {
        src: "/assets/ig-ump/producciones/2026-11-04_02-10-12_UTC_3.jpg",
        objectPosition: "object-[center_20%]",
        alt: {
          es: "Invitado y miembro del equipo de UMP en el set de grabación",
          en: "Guest and UMP crew member on the filming set",
        },
      },
      {
        src: "/assets/ig-ump/producciones/2026-11-04_02-10-12_UTC_4.jpg",
        objectPosition: "object-[center_20%]",
        alt: {
          es: "Cámara de cine en estabilizador grabando una escena dentro del local",
          en: "Cinema camera on a gimbal filming a scene inside the location",
        },
      },
      {
        src: "/assets/ig-ump/producciones/2026-11-04_02-10-12_UTC_5.jpg",
        objectPosition: "object-center",
        alt: {
          es: "Toma sobre el hombro durante el rodaje de una escena en locación",
          en: "Over-the-shoulder camera framing during a scene shoot on location",
        },
      },
      {
        src: "/assets/ig-ump/producciones/2026-11-04_02-10-12_UTC_2.jpg",
        objectPosition: "object-[center_20%]",
        alt: {
          es: "Elenco y equipo técnico reunidos en locación durante el rodaje",
          en: "Cast and production crew gathered on location during the shoot",
        },
      },
    ],
  },
  {
    id: "social-content",
    imageSrc: "/assets/news/diputada-kristel-ward/2026-08-25_22-52-55_UTC_6.jpg",
    objectPosition: "object-[center_65%]",
  },
  {
    id: "events-streaming",
    imageSrc: "/assets/ig-ump/eventos-comunidad/2026-11-27_18-02-09_UTC_1.jpg",
    objectPosition: "object-top",
  },
  {
    id: "drone-post",
    imageSrc: "/assets/images/DJI Mini 3 Pro/DJI Mini 3 Pro Detalles.jpeg",
  },
  {
    id: "design-social",
    imageSrc: "/portfolio/Branding/SazonColombiano/sazon-empaque-bowl.webp",
    gallery: [
      {
        src: "/portfolio/Branding/SazonColombiano/sazon-empaque-bowl.webp",
        objectPosition: "object-center",
        alt: {
          es: "Empaque y presentación visual de producto para Sazón Colombiano",
          en: "Packaging and visual product presentation for Sazón Colombiano",
        },
      },
      {
        src: "/portfolio/Branding/SazonColombiano/sazon-aplicaciones.webp",
        objectPosition: "object-center",
        alt: {
          es: "Aplicaciones gráficas, pines, posavasos y etiquetas de Sazón Colombiano",
          en: "Graphic brand applications, pins, coasters and tags for Sazón Colombiano",
        },
      },
      {
        src: "/portfolio/Branding/SazonColombiano/sazon-bolsa-amarillo.webp",
        objectPosition: "object-center",
        alt: {
          es: "Bolsa kraft y bowl corporativo de Sazón Colombiano sobre fondo amarillo",
          en: "Kraft bag and branded bowl for Sazón Colombiano on yellow backdrop",
        },
      },
      {
        src: "/portfolio/Branding/SazonColombiano/sazon-empaque-naranja.webp",
        objectPosition: "object-center",
        alt: {
          es: "Empaque ilustrado con patrón gráfico y bowl de Sazón Colombiano",
          en: "Illustrated takeout bag and branded bowl for Sazón Colombiano",
        },
      },
      {
        src: "/portfolio/Branding/SazonColombiano/sazon-uniforme-tarjetas.webp",
        objectPosition: "object-center",
        alt: {
          es: "Uniforme, tarjeta de fidelidad y pines impresos de Sazón Colombiano",
          en: "Branded shirt, loyalty card and printed pins for Sazón Colombiano",
        },
      },
      {
        src: "/portfolio/Branding/SazonColombiano/sazon-logo.webp",
        objectPosition: "object-center",
        alt: {
          es: "Logotipo e identidad principal diseñada para Sazón Colombiano",
          en: "Primary logo lockup and brand identity for Sazón Colombiano",
        },
      },
    ],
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
                className="grid grid-cols-1 gap-6 border-b border-neutral-200 py-10 last:border-b-0 last:pb-4 sm:py-12 md:grid-cols-12 md:items-center md:gap-10 lg:gap-14"
              >
                <div className="md:col-span-7">
                  {service.gallery ? (
                    <ServiceMediaGallery
                      slides={service.gallery.map((item) => ({
                        src: item.src,
                        objectPosition: item.objectPosition,
                        fit: item.fit,
                        backdrop: item.backdrop,
                        alt: item.alt[locale],
                      }))}
                      prevLabel={p.gallery.previousPhoto}
                      nextLabel={p.gallery.nextPhoto}
                      regionLabel={service.title}
                      priorityFirst={index === 0}
                    />
                  ) : (
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-neutral-100 ring-1 ring-neutral-950/10">
                      <Image
                        src={service.imageSrc}
                        alt={service.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 58vw"
                        className={cn("object-cover", service.objectPosition)}
                      />
                    </div>
                  )}
                </div>

                <div
                  className={cn(
                    "flex flex-col md:col-span-5",
                    index % 2 === 1 && "md:order-first"
                  )}
                >
                  <h2 className="text-2xl font-black leading-tight tracking-tight text-neutral-950 sm:text-3xl">
                    {service.title}
                  </h2>

                  <p className="mt-3 text-sm font-normal leading-relaxed text-neutral-600 sm:text-base">
                    {service.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {service.features.map((feat) => (
                      <span
                        key={feat}
                        className="inline-flex items-center rounded-md border border-neutral-200/80 bg-neutral-200/45 px-2.5 py-1 text-xs font-medium text-neutral-800"
                      >
                        {feat}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6">
                    <SlotButton
                      href={`https://wa.me/50670609325?text=${encodeURIComponent(service.whatsappMessage)}`}
                      variant="primary"
                      className="rounded-xl bg-neutral-950 py-3.5 text-xs font-semibold normal-case tracking-tight text-white shadow-xs [@media(hover:hover)_and_(pointer:fine)]:hover:bg-neutral-800 sm:text-sm"
                      icon={<PiArrowRightBold size={13} />}
                      iconPosition="right"
                    >
                      {service.cta}
                    </SlotButton>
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
          <div className="mb-8 text-center sm:mb-10">
            <h2 className="text-3xl font-black leading-tight tracking-tight text-neutral-950 sm:text-4xl md:text-5xl">
              {t.faq.title} {t.faq.titleAccent}
            </h2>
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
                <AccordionContent className="text-xs font-normal leading-relaxed text-neutral-600 sm:text-sm">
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
