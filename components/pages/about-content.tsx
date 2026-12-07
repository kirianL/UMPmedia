"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { CTAFinal } from "@/components/sections/cta-final";
import { AboutMethodDiagram } from "@/components/ui/about-method-diagram";
import { PageHeader } from "@/components/ui/page-header";
import { TextMotion } from "@/components/ui/text-motion";
import { useLanguage } from "@/components/providers/language-provider";

const TEAM_IMAGES = [
  "/assets/images/Team/Fabian.jpg",
  "/assets/images/Team/Kirian.jpg",
  "/assets/images/Team/Eymar.jpg",
];

const SET_PHOTOS = [
  "/assets/ig-ump/producciones/2026-11-23_21-34-49_UTC_3.jpg",
  "/assets/ig-ump/producciones/2026-11-23_21-34-49_UTC_2.jpg",
  "/assets/ig-ump/producciones/2026-11-23_21-34-49_UTC_8.jpg",
];

const CLIENTS = [
  {
    name: "DN Express",
    src: "/assets/LogosHero/opt/DnExpress.png",
    imgClass: "max-h-16 sm:max-h-24 max-w-[130px] sm:max-w-[220px]",
  },
  {
    name: "Grupo Caribeños",
    src: "/assets/LogosHero/opt/Caribenos.png",
    invertDark: true,
    // Optical sizing: wide landscape text needs controlled width so it doesn't touch borders on mobile
    imgClass:
      "max-h-10 xs:max-h-12 sm:max-h-16 md:max-h-20 max-w-[105px] xs:max-w-[120px] sm:max-w-[180px] md:max-w-[210px] px-1",
  },
  {
    name: "Bufete Morgan JM",
    src: "/assets/LogosHero/opt/JM.png",
    imgClass: "max-h-16 sm:max-h-24 max-w-[120px] sm:max-w-[200px]",
  },
  {
    name: "Sazón Colombiano",
    src: "/assets/LogosHero/opt/SazonColombiano.png",
    imgClass: "max-h-16 sm:max-h-24 max-w-[120px] sm:max-w-[200px]",
  },
  {
    name: "Dra. Jeinnel Newball",
    src: "/assets/LogosHero/opt/Newball.png",
    imgClass: "max-h-16 sm:max-h-24 max-w-[120px] sm:max-w-[200px]",
  },
  {
    name: "Soda El Patty",
    src: "/assets/LogosHero/opt/SodaElpatty.png",
    imgClass: "max-h-16 sm:max-h-24 max-w-[130px] sm:max-w-[210px]",
  },
];

export function AboutContent() {
  const { t, locale } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const p = t.aboutPage;
  const approachHighlights =
    locale === "en"
      ? ["Caribbean", "studio", "production", "photography", "design", "web", "province"]
      : ["Caribe", "estudio", "producción", "fotografía", "diseño", "web", "provincia"];

  return (
    <div className="min-h-screen bg-[#f6f6f3] text-neutral-900 selection:bg-neutral-950 selection:text-white">
      <PageHeader
        label={p.eyebrow}
        metaRight={t.aboutTeaser.location}
        title={p.statementBold}
        description={p.statementRest}
      />

      {/* 1. Story, Team & Metrics Opening */}
      <section className="pt-2 pb-16 sm:pt-4 sm:pb-24">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-8 lg:px-12">
          <div className="border-t border-neutral-200 pt-10 sm:pt-12">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
              <motion.div
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: shouldReduceMotion ? 0.16 : 0.28,
                  delay: shouldReduceMotion ? 0 : 0.06,
                  ease: [0.23, 1, 0.32, 1],
                }}
                className="lg:col-span-7"
              >
                <p className="text-xl font-normal leading-relaxed text-neutral-900 sm:text-2xl">
                  {p.storyLead}
                </p>
              </motion.div>

              <motion.div
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: shouldReduceMotion ? 0.16 : 0.28,
                  delay: shouldReduceMotion ? 0 : 0.1,
                  ease: [0.23, 1, 0.32, 1],
                }}
                className="lg:col-span-5"
              >
                <div className="space-y-3">
                  {p.team.map((member, i) => (
                    <div
                      key={member.name}
                      className="flex items-center gap-4 rounded-2xl border border-neutral-200/80 bg-white p-3.5 shadow-xs transition-[border-color,box-shadow] duration-200 [@media(hover:hover)_and_(pointer:fine)]:hover:border-neutral-300 sm:p-4"
                    >
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-neutral-200/80 bg-neutral-100 shadow-2xs sm:h-20 sm:w-20">
                        <Image
                          src={TEAM_IMAGES[i]}
                          alt={member.name}
                          fill
                          priority={i === 0}
                          sizes="(max-width: 640px) 64px, 80px"
                          className="object-cover object-top"
                        />
                      </div>
                      <div>
                        <p className="text-base font-bold leading-tight text-neutral-950 sm:text-lg">
                          {member.name}
                        </p>
                        <p className="mt-1 font-mono text-xs text-neutral-500 sm:text-sm">
                          {member.role}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            <div className="mt-14 grid grid-cols-2 gap-8 border-t border-neutral-200/80 pt-12 md:grid-cols-4 md:gap-12">
              {p.stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-15px" }}
                  transition={{
                    duration: shouldReduceMotion ? 0.16 : 0.35,
                    delay: shouldReduceMotion ? 0 : i * 0.05,
                    ease: [0.23, 1, 0.32, 1],
                  }}
                  className="space-y-2"
                >
                  <span className="block text-4xl font-black tracking-tight text-neutral-950 sm:text-5xl md:text-6xl">
                    {stat.value}
                  </span>
                  <p className="text-xs font-normal leading-snug text-neutral-500 sm:text-sm">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Dark Full-Width Band: UMP Method & Venn Diagram */}
      <section className="overflow-hidden bg-[#181817] text-white">
        <div className="mx-auto max-w-[1360px] px-6 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-5 lg:col-span-5">
              <h2 className="max-w-[13ch] text-3xl font-black leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
                {p.method.title}
              </h2>
              <p className="max-w-[42ch] text-sm font-normal leading-relaxed text-neutral-300 sm:text-base md:text-lg">
                {p.method.body}
              </p>
            </div>

            <div className="flex items-center justify-center lg:col-span-7">
              <div className="w-full max-w-[360px] sm:max-w-[460px] lg:max-w-[540px]">
                <AboutMethodDiagram
                  ariaLabel={p.method.diagramAria}
                  centerLabel={p.method.centerLabel}
                  topItems={p.method.topItems}
                  leftItems={p.method.leftItems}
                  rightItems={p.method.rightItems}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. On-Set Photo Triptych */}
      <section className="bg-[#f6f6f3] py-16 sm:py-24">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-8 lg:px-12">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15px" }}
            transition={{
              duration: shouldReduceMotion ? 0.16 : 0.35,
              ease: [0.23, 1, 0.32, 1],
            }}
            className="mb-10 sm:mb-12"
          >
            <h2 className="text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl md:text-5xl">
              {p.essenceTitle}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:gap-8">
            {p.principles.map((principle, i) => (
              <motion.div
                key={principle.title}
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-15px" }}
                transition={{
                  duration: shouldReduceMotion ? 0.16 : 0.35,
                  delay: shouldReduceMotion ? 0 : i * 0.05,
                  ease: [0.23, 1, 0.32, 1],
                }}
                className="flex flex-col"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-neutral-100 ring-1 ring-neutral-950/10">
                  <Image
                    src={SET_PHOTOS[i] ?? SET_PHOTOS[0]}
                    alt={principle.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="pt-4">
                  <h3 className="text-lg font-bold tracking-tight text-neutral-950 sm:text-xl">
                    {principle.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                    {principle.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Nuestros Clientes (2016–25©) */}
      <section className="border-t border-neutral-200/70 bg-[#f6f6f3] py-16 sm:py-24">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-16">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15px" }}
              transition={{
                duration: shouldReduceMotion ? 0.16 : 0.35,
                ease: [0.23, 1, 0.32, 1],
              }}
              className="flex items-baseline gap-3 lg:col-span-4"
            >
              <h2 className="select-none font-mono text-xs font-semibold uppercase tracking-wider text-neutral-500 sm:text-sm">
                {p.clientsTitle}
              </h2>
              <span className="font-mono text-xs text-neutral-400">
                {p.clientsYears}
              </span>
            </motion.div>

            <div className="lg:col-span-8">
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
                {CLIENTS.map((client, i) => (
                  <motion.div
                    key={client.name}
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-15px" }}
                    transition={{
                      duration: shouldReduceMotion ? 0.16 : 0.35,
                      delay: shouldReduceMotion ? 0 : i * 0.04,
                      ease: [0.23, 1, 0.32, 1],
                    }}
                    className="flex min-h-[160px] items-center justify-center rounded-3xl border border-neutral-200/80 bg-white p-5 shadow-xs sm:min-h-[220px] sm:p-8"
                  >
                    <div className="flex h-20 w-full items-center justify-center sm:h-28">
                      <Image
                        src={client.src}
                        alt={client.name}
                        width={260}
                        height={96}
                        className={`h-auto w-auto object-contain ${client.imgClass} ${
                          client.invertDark ? "brightness-0 opacity-90" : ""
                        }`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Emerald Costa Rica Geographic Card */}
      <section className="py-8 pb-16 sm:pb-24">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-8 lg:px-12">
          <div className="relative overflow-hidden rounded-3xl border border-emerald-900/50 bg-[#032014] p-6 text-white shadow-xs sm:p-10 md:rounded-[2.5rem] md:p-14 lg:p-16">
            <div className="pointer-events-none absolute top-0 right-0 h-96 w-96 rounded-full bg-emerald-600/10 blur-3xl" />

            <div className="relative z-10 grid grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-14">
              <div className="flex flex-col gap-8 lg:col-span-7">
                <div className="space-y-4 sm:space-y-5">
                  <h2 className="text-2xl font-black leading-[1.12] tracking-tight text-white sm:text-3xl md:text-4xl">
                    {p.approachTitle}{" "}
                    <span className="block text-emerald-300 sm:inline">
                      {p.approachTitleAccent}
                    </span>
                  </h2>

                  <TextMotion
                    text={p.approachBody}
                    highlightWords={approachHighlights}
                    highlightClass="font-semibold text-white"
                    normalClass="text-emerald-100/75"
                    className="max-w-xl text-base font-normal leading-relaxed sm:text-lg md:text-xl"
                    stagger={0.015}
                    delay={0.05}
                  />
                </div>

                <dl className="grid grid-cols-1 gap-4 border-t border-emerald-800/70 pt-6 sm:grid-cols-3 sm:gap-6">
                  {p.approachFacts.map((fact) => (
                    <div key={fact.label}>
                      <dt className="font-mono text-[11px] uppercase tracking-wider text-emerald-300/75">
                        {fact.label}
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-white sm:text-base">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <motion.div
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-15px" }}
                transition={{
                  duration: shouldReduceMotion ? 0.16 : 0.45,
                  delay: shouldReduceMotion ? 0 : 0.1,
                  ease: [0.23, 1, 0.32, 1],
                }}
                className="flex items-center justify-center pt-2 pb-0 sm:py-0 lg:col-span-5"
              >
                <div className="relative aspect-[16/10] w-full max-w-[390px] scale-105 select-none sm:aspect-[4/3] sm:max-w-[460px] sm:scale-100 lg:max-w-[500px]">
                  <Image
                    src="/assets/images/CostaRica-map.PNG"
                    alt={p.mapAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 500px"
                    className="object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)]"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <CTAFinal />
    </div>
  );
}
