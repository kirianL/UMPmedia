"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { 
  PiArrowRightBold, 
  PiFilmSlateBold, 
  PiSparkleBold,
  PiWaveformBold
} from "react-icons/pi";
import { CTAFinal } from "@/components/sections/cta-final";
import { PageHeader } from "@/components/ui/page-header";
import { TextMotion } from "@/components/ui/text-motion";
import { SlotButton } from "@/components/ui/slot-button";
import { useLanguage } from "@/components/providers/language-provider";

const TEAM_IMAGES = [
  "/assets/images/Team/Fabian.jpg",
  "/assets/images/Team/Kirian.jpg",
  "/assets/images/Team/Eymar.jpg",
];

const PRINCIPLE_ICONS = [PiFilmSlateBold, PiSparkleBold, PiWaveformBold];

export function AboutContent() {
  const { t, locale } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const p = t.aboutPage;
  const approachHighlights =
    locale === "en"
      ? [
          "directly",
          "strategically",
          "closely",
          "creativity",
          "technology",
          "production",
          "purpose",
          "authentic",
        ]
      : [
          "directa",
          "estratégica",
          "cercana",
          "creatividad",
          "tecnología",
          "producción",
          "propósito",
          "auténticos",
        ];

  return (
    <div className="min-h-screen bg-[#f6f6f3] text-neutral-900 selection:bg-neutral-950 selection:text-white">
      
      <PageHeader
        label={p.eyebrow}
        metaRight={t.aboutTeaser.location}
        title={p.statementBold}
        description={
          <>
            <span className="font-semibold text-neutral-950">
              {p.statementRest}
            </span>{" "}
            {p.intro}
          </>
        }
      />

      {/* 2. Large Hero Banner Photo */}
      <section className="pt-2 pb-12 sm:pt-4 sm:pb-16">
        <div className="max-w-[1360px] mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0.16 : 0.28,
              delay: shouldReduceMotion ? 0 : 0.08,
              ease: [0.23, 1, 0.32, 1],
            }}
            className="w-full aspect-[16/9] sm:aspect-[21/9] md:aspect-[2.3/1] rounded-3xl md:rounded-[2.5rem] overflow-hidden relative shadow-xs bg-neutral-900 border border-neutral-200/80"
          >
            <Image
              src="/assets/Footer.jpeg"
              alt={p.bannerAlt}
              fill
              priority
              sizes="(max-width: 1360px) 100vw, 1360px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/10 pointer-events-none" />
            
            <div className="absolute bottom-6 sm:bottom-8 left-6 sm:left-10 z-10 text-white space-y-1">
              <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-400 font-bold block">
                {p.bannerEyebrow}
              </span>
              <p className="text-sm sm:text-base font-medium text-white/90">
                {p.bannerTitle}
              </p>
            </div>
          </motion.div>

          <p className="mt-4 max-w-2xl text-xs leading-relaxed text-neutral-500 sm:text-sm">
            {p.context}
          </p>
        </div>
      </section>

      {/* 3. Deep Narrative & Team Section */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1360px] mx-auto px-6 sm:px-8 lg:px-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            
            {/* Story Column */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15px" }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              className="lg:col-span-7 space-y-6"
            >
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 font-semibold block">
                {p.storyEyebrow}
              </span>

              <p className="text-xl sm:text-2xl font-normal text-neutral-900 leading-relaxed">
                {p.storyLead}
              </p>

              <p className="text-base sm:text-lg text-neutral-500 font-normal leading-relaxed">
                {p.storyBody}
              </p>
            </motion.div>

            {/* Team Column: Fabián Forbes, Kirian, Eymar */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15px" }}
              transition={{ duration: 0.4, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}
              className="lg:col-span-5 space-y-4"
            >
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 font-semibold block mb-2">
                {p.teamEyebrow}
              </span>

              <div className="space-y-3">
                {p.team.map((member, i) => (
                  <motion.div
                    key={member.name}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: i * 0.06, ease: [0.23, 1, 0.32, 1] }}
                    className="flex items-center gap-4 p-3.5 sm:p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-xs hover:border-neutral-300 transition-[border-color,box-shadow] duration-200"
                  >
                    {/* Rounded Square Frame (No circle cropping) */}
                    <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border border-neutral-200/80 shrink-0 bg-neutral-100 shadow-2xs">
                      <Image
                        src={TEAM_IMAGES[i]}
                        alt={member.name}
                        fill
                        sizes="(max-width: 640px) 64px, 80px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div>
                      <h4 className="text-base sm:text-lg font-bold text-neutral-950 leading-tight">
                        {member.name}
                      </h4>
                      <p className="text-xs sm:text-sm font-mono text-neutral-500 mt-1">
                        {member.role}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

            </motion.div>

          </div>

        </div>
      </section>

      {/* 4. Metric Stats Row with Scroll Text Motion */}
      <section className="py-14 sm:py-20">
        <div className="max-w-[1360px] mx-auto px-6 sm:px-8 lg:px-12">
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            
            {p.stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-15px" }}
                transition={{
                  duration: 0.38,
                  delay: i * 0.05,
                  ease: [0.23, 1, 0.32, 1],
                }}
                className="space-y-2"
              >
                <span className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-neutral-950 block">
                  {stat.value}
                </span>
                <p className="text-xs sm:text-sm text-neutral-500 font-normal leading-snug">
                  {stat.label}
                </p>
              </motion.div>
            ))}

          </div>

        </div>
      </section>

      {/* 5. Rich Emerald Approach Section with Costa Rica Map & User Copy */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1360px] mx-auto px-6 sm:px-8 lg:px-12">
          
          <div className="rounded-3xl md:rounded-[2.5rem] bg-[#032014] text-white p-6 sm:p-10 md:p-14 lg:p-16 border border-emerald-900/50 shadow-xs relative overflow-hidden">
            
            {/* Subtle optical background gradient bloom */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-14 items-center relative z-10">
              
              {/* Left Column (Desktop): Statement, Subtext & Desktop CTA */}
              <div className="lg:col-span-7 space-y-6 sm:space-y-7">
                
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white leading-[1.15]">
                  {p.approachTitle}{" "}
                  <span className="text-emerald-300 font-normal italic block sm:inline">
                    {p.approachTitleAccent}
                  </span>
                </h2>

                <TextMotion
                  text={p.approachBody}
                  highlightWords={approachHighlights}
                  highlightClass="font-bold text-white"
                  normalClass="text-emerald-200/80"
                  className="text-base sm:text-xl md:text-2xl font-normal leading-relaxed tracking-tight"
                  stagger={0.015}
                  delay={0.05}
                />

                {/* Desktop-only Button */}
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-15px" }}
                  transition={{ duration: 0.35, delay: 0.2, ease: [0.23, 1, 0.32, 1] as const }}
                  className="hidden lg:block pt-2"
                >
                  <SlotButton
                    href="/portfolio"
                    variant="secondary"
                    className="rounded-full bg-white text-neutral-950 hover:bg-neutral-100 font-medium text-xs md:text-sm shadow-xs px-5 py-2.5 normal-case tracking-tight"
                    icon={<PiArrowRightBold size={13} />}
                    iconPosition="right"
                  >
                    {p.approachCta}
                  </SlotButton>
                </motion.div>
              </div>

              {/* Right Column (Desktop) / Middle (Mobile): Costa Rica Map */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-15px" }}
                transition={{ duration: 0.45, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
                className="lg:col-span-5 flex items-center justify-center pt-2 pb-0 sm:py-0"
              >
                <div className="relative w-full max-w-[390px] sm:max-w-[460px] lg:max-w-[500px] aspect-[16/10] sm:aspect-[4/3] select-none scale-105 sm:scale-100">
                  <Image
                    src="/assets/images/CostaRica-map.PNG"
                    alt={p.mapAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 500px"
                    className="object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)]"
                  />
                </div>
              </motion.div>

              {/* Mobile-only Centered Button (close below the map) */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-15px" }}
                transition={{ duration: 0.35, delay: 0.15, ease: [0.23, 1, 0.32, 1] as const }}
                className="lg:hidden flex justify-center w-full -mt-2 sm:mt-0 pt-0"
              >
                <SlotButton
                  href="/portfolio"
                  variant="secondary"
                  className="rounded-full bg-white text-neutral-950 hover:bg-neutral-100 font-medium text-xs shadow-xs px-6 py-3 normal-case tracking-tight"
                  icon={<PiArrowRightBold size={13} />}
                  iconPosition="right"
                >
                  {p.approachCta}
                </SlotButton>
              </motion.div>

            </div>

          </div>

        </div>
      </section>

      {/* 6. Nuestros Clientes (2016–25©) Section matching Fabrica Studio reference */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1360px] mx-auto px-6 sm:px-8 lg:px-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16 items-start">
            
            {/* Left Column: Heading & Year tag */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15px" }}
              transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
              className="lg:col-span-4 flex items-baseline gap-3"
            >
              <h2 className="text-xs sm:text-sm font-mono uppercase tracking-wider text-neutral-500 font-semibold select-none">
                {p.clientsTitle}
              </h2>
              <span className="text-xs font-mono text-neutral-400">
                {p.clientsYears}
              </span>
            </motion.div>

            {/* Right Column: 3x2 Grid of White Rounded Cards */}
            <div className="lg:col-span-8">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
                {[
                  { 
                    name: "DN Express", 
                    src: "/assets/LogosHero/opt/DnExpress.png",
                    imgClass: "max-h-16 sm:max-h-24 max-w-[130px] sm:max-w-[220px]"
                  },
                  { 
                    name: "Grupo Caribeños", 
                    src: "/assets/LogosHero/opt/Caribenos.png", 
                    invertDark: true,
                    // Optical sizing: wide landscape text needs controlled width so it doesn't touch borders on mobile
                    imgClass: "max-h-10 xs:max-h-12 sm:max-h-16 md:max-h-20 max-w-[105px] xs:max-w-[120px] sm:max-w-[180px] md:max-w-[210px] px-1"
                  },
                  { 
                    name: "Bufete Morgan JM", 
                    src: "/assets/LogosHero/opt/JM.png",
                    imgClass: "max-h-16 sm:max-h-24 max-w-[120px] sm:max-w-[200px]"
                  },
                  { 
                    name: "Sazón Colombiano", 
                    src: "/assets/LogosHero/opt/SazonColombiano.png",
                    imgClass: "max-h-16 sm:max-h-24 max-w-[120px] sm:max-w-[200px]"
                  },
                  { 
                    name: "Dra. Jeinnel Newball", 
                    src: "/assets/LogosHero/opt/Newball.png",
                    imgClass: "max-h-16 sm:max-h-24 max-w-[120px] sm:max-w-[200px]"
                  },
                  { 
                    name: "Soda El Patty", 
                    src: "/assets/LogosHero/opt/SodaElpatty.png",
                    imgClass: "max-h-16 sm:max-h-24 max-w-[130px] sm:max-w-[210px]"
                  },
                ].map((client, i) => (
                  <motion.div
                    key={client.name}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-15px" }}
                    transition={{
                      duration: 0.35,
                      delay: i * 0.04,
                      ease: [0.23, 1, 0.32, 1],
                    }}
                    className="bg-white rounded-3xl p-5 sm:p-8 border border-neutral-200/80 shadow-xs flex items-center justify-center min-h-[160px] sm:min-h-[220px]"
                  >
                    {/* Logo in Full Original Color, perfectly centered */}
                    <div className="w-full h-20 sm:h-28 flex items-center justify-center">
                      <Image
                        src={client.src}
                        alt={client.name}
                        width={260}
                        height={96}
                        className={`w-auto h-auto object-contain ${client.imgClass} ${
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

      {/* 5. Caribbean Roots & Technical Principles with Scroll Motion */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1360px] mx-auto px-6 sm:px-8 lg:px-12">
          
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15px" }}
            transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
            className="mb-10 sm:mb-12"
          >
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 font-semibold block mb-2">
              {p.essenceEyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-neutral-950">
              {p.essenceTitle}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            
            {p.principles.map((principle, i) => {
              const Icon = PRINCIPLE_ICONS[i] ?? PiFilmSlateBold;
              return (
                <motion.div
                  key={principle.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-15px" }}
                  transition={{
                    duration: 0.35,
                    delay: i * 0.05,
                    ease: [0.23, 1, 0.32, 1],
                  }}
                  className="p-8 sm:p-10 rounded-3xl bg-white border border-neutral-200/80 shadow-xs flex flex-col justify-between space-y-6"
                >
                  <div className="w-10 h-10 rounded-2xl bg-neutral-100 text-neutral-900 flex items-center justify-center">
                    <Icon size={20} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-neutral-950 tracking-tight">
                      {principle.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-500 font-normal leading-relaxed">
                      {principle.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}

          </div>

        </div>
      </section>

      {/* Global CTA Section */}
      <CTAFinal />
    </div>
  );
}
