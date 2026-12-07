"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { PiArrowRightBold, PiArrowUpRightBold } from "react-icons/pi";
import { SlotButton } from "@/components/ui/slot-button";
import { useLanguage } from "@/components/providers/language-provider";

const CLIENT_LOGOS = [
  { name: "Caribeños", src: "/assets/LogosHero/opt/Caribenos.png", width: 573, height: 216, invert: true },
  { name: "DN Express", src: "/assets/LogosHero/opt/DnExpress.png", width: 378, height: 216 },
  { name: "Bufete Morgan JM", src: "/assets/LogosHero/opt/JM.png", width: 245, height: 216 },
  { name: "Neon Party", src: "/assets/LogosHero/opt/NeonParty.png", width: 231, height: 216 },
  { name: "Dra. Jeinnel Newball", src: "/assets/LogosHero/opt/Newball.png", width: 221, height: 216 },
  { name: "Pollo Kerrico", src: "/assets/LogosHero/opt/PolloKerrico.png", width: 171, height: 216 },
  { name: "Sazón Colombiano", src: "/assets/LogosHero/opt/SazonColombiano.png", width: 223, height: 216 },
  { name: "Soda El Patty", src: "/assets/LogosHero/opt/SodaElpatty.png", width: 335, height: 216 },
];

export function Hero() {
  const { t } = useLanguage();
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = marqueeRef.current;
    if (!track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      track.style.animationPlayState = "paused";
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        track.style.animationPlayState = entry.isIntersecting
          ? "running"
          : "paused";
      },
      { threshold: 0.05 },
    );
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative min-h-[100svh] h-[100svh] sm:h-screen sm:min-h-0 w-full flex flex-col justify-between items-center overflow-hidden bg-[#f6f6f3] text-[#111111] px-4 sm:px-6 pt-[calc(68px+env(safe-area-inset-top))] pb-[calc(14px+env(safe-area-inset-bottom))] sm:pb-6 select-none">
      
      {/* Background Texture & Warm Lighting */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-40 z-0 mix-blend-multiply"
        style={{
          backgroundImage: `radial-gradient(#d5d5d0 0.75px, transparent 0.75px)`,
          backgroundSize: "24px 24px"
        }}
      />

      {/* Koyeb 3D Wireframe Globe & Floating Nodes */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 overflow-hidden">
        <div 
          className="relative w-[560px] h-[560px] xs:w-[620px] xs:h-[620px] sm:w-[680px] sm:h-[680px] md:w-[780px] md:h-[780px] lg:w-[840px] lg:h-[840px] shrink-0 flex items-center justify-center opacity-45 will-change-transform"
          style={{ transform: "translate3d(0, 0, 0)" }}
        >
          
          <svg
            viewBox="0 0 1000 1000"
            className="w-full h-full"
            fill="none"
          >
            {/* Latitude Arcs (Perspective Globe) */}
            <ellipse cx="500" cy="500" rx="460" ry="460" stroke="#d0d0ca" strokeWidth="1.2" />
            <ellipse cx="500" cy="500" rx="460" ry="160" stroke="#d0d0ca" strokeWidth="1.2" />
            <ellipse cx="500" cy="500" rx="460" ry="300" stroke="#d0d0ca" strokeWidth="1.2" />
            <ellipse cx="500" cy="380" rx="420" ry="120" stroke="#d0d0ca" strokeWidth="1.2" strokeDasharray="4 4" />
            <ellipse cx="500" cy="620" rx="420" ry="120" stroke="#d0d0ca" strokeWidth="1.2" />

            {/* Longitude Ellipses */}
            <ellipse cx="500" cy="500" rx="160" ry="460" stroke="#d0d0ca" strokeWidth="1.2" />
            <ellipse cx="500" cy="500" rx="310" ry="460" stroke="#d0d0ca" strokeWidth="1.2" />
            <line x1="500" y1="40" x2="500" y2="960" stroke="#d0d0ca" strokeWidth="1.2" />
            <line x1="40" y1="500" x2="960" y2="500" stroke="#d0d0ca" strokeWidth="1.2" />
          </svg>
        </div>
      </div>

      {/* Main Content (Centered Vertically & Horizontally with Stable Flex Flow) */}
      <div className="relative z-10 w-full max-w-4xl flex-1 flex flex-col items-center justify-center text-center py-2 sm:py-4">
        
        {/* Condensed Architectural Master Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="font-black tracking-[-0.035em] leading-[0.96] text-[#111111] uppercase select-none w-full max-w-3xl mx-auto"
        >
          <span className="block text-[34px] xs:text-[39px] sm:text-5xl md:text-6xl lg:text-[74px]">{t.hero.headlineLineOne}</span>
          <span className="block text-[34px] xs:text-[39px] sm:text-5xl md:text-6xl lg:text-[74px] mt-0.5 sm:mt-1">{t.hero.headlineLineTwo}</span>
          <span className="block text-[24px] xs:text-[28px] sm:text-4xl md:text-5xl lg:text-[58px] mt-1 sm:mt-2">
            {t.hero.headlineLineThree}
          </span>
          <span className="block text-[40px] xs:text-[46px] sm:text-5xl md:text-6xl lg:text-[76px] mt-0.5 sm:mt-1 text-emerald-600">
            {t.hero.headlineAccent}
          </span>
        </motion.h1>

        {/* Subtext description */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="text-[12.5px] xs:text-[13.5px] sm:text-sm md:text-base text-[#222222] font-medium max-w-sm sm:max-w-lg mx-auto leading-relaxed mt-3 sm:mt-4 mb-4 sm:mb-6 px-3"
        >
          {t.hero.subtext}
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row gap-2.5 sm:gap-4 justify-center items-center w-full max-w-[280px] sm:max-w-none mx-auto"
        >
          <SlotButton
            href="/contact"
            variant="primary"
            size="md"
            rollText
            icon={<PiArrowRightBold size={13} />}
            iconPosition="right"
            className="w-full sm:w-auto rounded-lg bg-[#141414] hover:bg-black text-white font-bold text-xs uppercase tracking-wider shadow-[0_4px_14px_rgba(0,0,0,0.18)] px-7 py-3 sm:py-2.5 text-center flex justify-center items-center active:scale-[0.97] transition-transform"
          >
            {t.hero.quoteCta}
          </SlotButton>

          <SlotButton
            href="/portfolio"
            variant="ghost"
            size="md"
            icon={<PiArrowUpRightBold size={13} />}
            iconPosition="right"
            className="w-full sm:w-auto text-xs font-bold uppercase tracking-wider text-black/90 hover:text-black transition-colors px-5 py-2.5 sm:py-2 text-center flex justify-center items-center active:scale-[0.97]"
          >
            {t.hero.portfolioCta}
          </SlotButton>
        </motion.div>
      </div>

      {/* Free, Unboxed Trust Section with Smooth Marquee */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-5xl mx-auto shrink-0 flex flex-col items-center gap-2 sm:gap-3.5 pb-2 sm:pb-3"
      >
        <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#111111]/50 text-center select-none">
          {t.hero.clientsLabel}
        </p>

        <div className="w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div
            ref={marqueeRef}
            className="animate-marquee-smooth flex items-center gap-12 sm:gap-16 md:gap-20 text-[#141414]"
          >
            {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((brand, i) => {
              const isDuplicate = i >= CLIENT_LOGOS.length;
              return (
                <div
                  key={i}
                  aria-hidden={isDuplicate || undefined}
                  className="flex items-center justify-center shrink-0 px-2 sm:px-4"
                >
                  <img
                    src={brand.src}
                    alt={isDuplicate ? "" : brand.name}
                    width={brand.width}
                    height={brand.height}
                    className={`h-9 sm:h-11 md:h-12 lg:h-13 w-auto max-w-[130px] sm:max-w-[160px] md:max-w-[190px] object-contain select-none pointer-events-none opacity-70 ${
                      brand.invert ? "invert" : ""
                    }`}
                    loading={i < CLIENT_LOGOS.length ? "eager" : "lazy"}
                    decoding="async"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>

    </section>
  );
}
