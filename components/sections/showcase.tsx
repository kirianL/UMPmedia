"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { PiArrowUpRightBold, PiArrowRightBold } from "react-icons/pi";
import { SlotButton } from "@/components/ui/slot-button";

interface ProjectItem {
  title: string;
  category: string;
  description: string;
  videoMp4: string;
  videoWebm: string;
  poster: string;
}

const PROJECTS: ProjectItem[] = [
  {
    title: "Review • Panasonic HC-X Series",
    category: "Presentación de Producto",
    description: "Demostración técnica de equipo profesional, tomas de detalle y producción audiovisual con estándar broadcast.",
    videoMp4: "/assets/videos/showcase/presentacion-1.mp4",
    videoWebm: "/assets/videos/showcase/presentacion-1.webm",
    poster: "/assets/videos/showcase/presentacion-1.jpg",
  },
  {
    title: "The Power of Music • Podcast",
    category: "Podcast & Talk Shows",
    description: "Grabación multicámara en set acústico, captura de audio profesional y contenido serializado para streaming.",
    videoMp4: "/assets/videos/showcase/podcast-1.mp4",
    videoWebm: "/assets/videos/showcase/podcast-1.webm",
    poster: "/assets/videos/showcase/podcast-1.jpg",
  },
  {
    title: "Comercial Inmobiliario & Dron",
    category: "Publicidad Inmobiliaria",
    description: "Tomas aéreas cinematográficas en 4K, recorrido de locaciones y piezas comerciales orientadas a conversión.",
    videoMp4: "/assets/videos/showcase/publicidad-1.mp4",
    videoWebm: "/assets/videos/showcase/publicidad-1.webm",
    poster: "/assets/videos/showcase/publicidad-1.jpg",
  },
  {
    title: "Contenido para Redes Sociales",
    category: "Estrategia para Redes",
    description: "Cápsulas dinámicas con presentador en estudio y gráficos en pantalla diseñados para maximizar retención digital.",
    videoMp4: "/assets/videos/showcase/presentacion-2.mp4",
    videoWebm: "/assets/videos/showcase/presentacion-2.webm",
    poster: "/assets/videos/showcase/presentacion-2.jpg",
  },
];

export function Showcase() {
  return (
    <section className="py-20 sm:py-28 md:py-36 bg-[#f6f6f3] text-neutral-900 relative z-20 overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Editorial Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-14 sm:mb-20">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-neutral-950 leading-[1.1]">
              Producciones que{" "}
              <span className="text-emerald-600 font-normal italic">dejan huella</span>
            </h2>
            <p className="text-neutral-600 text-sm sm:text-base leading-relaxed max-w-lg font-normal pt-1">
              Cada proyecto combina visión creativa, técnica avanzada y narrativa auténtica para conectar marcas con sus audiencias.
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
              Ver portafolio completo
            </SlotButton>
          </div>
        </div>

        {/* 2x2 Clean Video Grid without text plastered on top */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10">
          {PROJECTS.map((project) => (
            <div key={project.title}>
              <ShowcaseVideoCard project={project} />
            </div>
          ))}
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

function ShowcaseVideoCard({ project }: { project: ProjectItem }) {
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
      className="group relative flex flex-col rounded-3xl bg-white border border-neutral-200/80 hover:border-neutral-300 shadow-xs hover:shadow-sm transition-[border-color,box-shadow] duration-300 overflow-hidden"
    >
      {/* Clean, Unobstructed Video Container */}
      <div className="relative w-full aspect-video overflow-hidden bg-neutral-900">
        
        {/* Autoplaying Loop Muted Widescreen Video - Poster first, one active card at a time */}
        <video
          ref={videoRef}
          poster={project.poster}
          loop
          muted
          playsInline
          disableRemotePlayback
          preload="none"
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        >
          <source src={project.videoWebm} type="video/webm" />
          <source src={project.videoMp4} type="video/mp4" />
        </video>

        {/* Top-Right Architectural Corner SVG Bracket */}
        <svg
          className="absolute top-3 right-3 w-4 h-4 text-white/40 group-hover:text-emerald-400 pointer-events-none transition-colors duration-300"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M16 0H6V2H14V10H16V0Z" fill="currentColor" />
        </svg>

        {/* Bottom-Left Architectural Corner SVG Bracket */}
        <svg
          className="absolute bottom-3 left-3 w-4 h-4 text-white/40 group-hover:text-emerald-400 pointer-events-none transition-colors duration-300"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M0 16H10V14H2V6H0V16Z" fill="currentColor" />
        </svg>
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
            Producción UMP
          </span>
          <Link
            href="/portfolio"
            className="flex items-center gap-1.5 text-xs font-semibold text-neutral-900 group-hover:text-emerald-600 transition-colors"
          >
            <span>Ver detalles</span>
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
