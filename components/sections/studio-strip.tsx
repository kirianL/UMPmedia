"use client";

import Image from "next/image";
import Link from "next/link";
import { PiArrowUpRightBold } from "react-icons/pi";
import { useLanguage } from "@/components/providers/language-provider";
import { cn } from "@/lib/utils";

const INSTAGRAM_URL = "https://www.instagram.com/umpmediacr";

/* Curated from public/assets/ig-ump/ (2026). All sources are portrait
   (3:4 or 4:5), so the fixed 3:4 frame barely crops. */
const PHOTOS: Array<{
  src: string;
  objectPosition?: string;
  alt: { es: string; en: string };
}> = [
  {
    src: "/assets/ig-ump/eventos-comunidad/2026-08-20_22-10-40_UTC_1.jpg",
    alt: {
      es: "Visita de mujeres con vestimenta afrocaribeña al estudio de UMP",
      en: "Women in Afro-Caribbean dress visiting the UMP studio",
    },
  },
  {
    src: "/assets/ig-ump/producciones/2026-11-23_21-34-49_UTC_1.jpg",
    alt: {
      es: "Camarógrafo de UMP con cámara de cine",
      en: "UMP camera operator with a cinema camera",
    },
  },
  {
    src: "/assets/ig-ump/musica-artistas/2026-07-08_23-34-22_UTC_1.jpg",
    alt: {
      es: "Retrato de artista en el estudio",
      en: "Artist portrait at the studio",
    },
  },
  {
    src: "/assets/ig-ump/equipo-ump/2026-10-08_00-09-09_UTC_4.jpg",
    alt: {
      es: "Sesión de retrato en el set",
      en: "Portrait session on set",
    },
  },
  {
    src: "/assets/ig-ump/eventos-comunidad/2026-11-15_01-24-28_UTC_8.jpg",
    objectPosition: "object-left",
    alt: {
      es: "Madre con su hijo en el mercado de Limón",
      en: "Mother and child at the Limón market",
    },
  },
  {
    src: "/assets/news/diputada-kristel-ward/2026-08-25_22-52-55_UTC_1.jpg",
    alt: {
      es: "La diputada Kristel Ward junto a Fabián Acuña en el estudio de UMP",
      en: "Deputy Kristel Ward with Fabián Acuña at the UMP studio",
    },
  },
];

export function StudioStrip() {
  const { t, locale } = useLanguage();
  const s = t.studioStrip;

  return (
    <section className="bg-[#f6f6f3] py-14 sm:py-20">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="mb-6 flex items-center justify-between gap-4 sm:mb-8">
          <h2 className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-neutral-600">
            {s.label}
          </h2>
          <Link
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 rounded-sm py-2 -my-2 text-xs font-mono font-semibold uppercase tracking-[0.08em] text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-4 focus-visible:ring-offset-[#f6f6f3]"
          >
            {s.handle}
            <PiArrowUpRightBold
              size={13}
              className="transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-0.5 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {PHOTOS.map((photo) => (
            <li
              key={photo.src}
              className="relative aspect-[3/4] overflow-hidden rounded-lg bg-neutral-100 ring-1 ring-neutral-950/10"
            >
              <Image
                src={photo.src}
                alt={photo.alt[locale]}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                className={cn("object-cover", photo.objectPosition)}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
