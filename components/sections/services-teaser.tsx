"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { PiArrowUpRight } from "react-icons/pi";
import { SlotBadge } from "@/components/ui/slot-badge";
import { SlotButton } from "@/components/ui/slot-button";
import { useLanguage } from "@/components/providers/language-provider";

const SERVICE_IMAGES = [
  "/portfolio/productions/BuscandoAlDealer/BusquedaDealer_TL.jpg",
  "/assets/images/Panasonic HC-X1000/Panasonic HC-X1000-detalles.jpeg",
  "/portfolio/productions/LosChances/LosChances.jpg",
  "/portfolio/Branding/SazonColombiano/SazonColombiano.jpeg",
  "/assets/images/UMP-miniatura.png",
];

export function ServicesTeaser() {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section className="py-16 md:py-24 bg-[#0a0a0a] border-t border-white/5 relative z-30 rounded-t-[2.5rem] md:rounded-t-[4rem] -mt-8 md:-mt-12">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <div className="mb-3">
              <SlotBadge text={t.services.badge} variant="accent" />
            </div>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              {t.services.title} <span className="text-ump-accent">{t.services.titleAccent}</span>
            </h2>
          </div>
          <Link
            href="/services"
            className="flex items-center gap-2 text-ump-secondary hover:text-white transition-colors duration-200 group text-sm font-bold uppercase tracking-wider md:mb-2 select-none active:scale-[0.97]"
          >
            {t.services.viewAll}{" "}
            <PiArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </Link>
        </div>

        {/* Interactive Accordion Stack */}
        <div className="border-t border-white/5">
          {t.services.items.map((service, index) => {
            const isActive = activeIndex === index;
            const id = String(index + 1).padStart(2, "0");
            const image = SERVICE_IMAGES[index];
            return (
              <div
                key={id}
                onClick={() => setActiveIndex(index)}
                className={`border-b border-white/5 py-5 md:py-6 cursor-pointer transition-[background-color] duration-200 ${
                  isActive ? "bg-white/[0.015]" : "hover:bg-white/[0.008]"
                } px-3 md:px-4 rounded-xl`}
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start">
                  
                  {/* Number - Left Col */}
                  <div className="col-span-1 md:col-span-2 flex items-center pt-1">
                    <span className={`text-xs md:text-sm font-bold font-mono transition-colors duration-200 ${
                      isActive ? "text-ump-accent" : "text-white/30"
                    }`}>
                      {id}.
                    </span>
                  </div>

                  {/* Title */}
                  <div className="col-span-1 md:col-span-4 pt-1">
                    <h3 className={`text-base md:text-lg font-bold uppercase tracking-wide transition-colors duration-200 ${
                      isActive ? "text-white" : "text-white/50 hover:text-white"
                    }`}>
                      {service.title}
                    </h3>
                  </div>

                  {/* Expanded Content Area: Image (Middle) & Info (Right) */}
                  <div className="col-span-1 md:col-span-6 overflow-hidden">
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ 
                            height: { type: "spring", stiffness: 320, damping: 30 },
                            opacity: { duration: 0.2, ease: [0.23, 1, 0.32, 1] }
                          }}
                          className="pt-3 md:pt-0"
                        >
                          <motion.div 
                            initial={{ opacity: 0, transform: "translateY(8px)" }}
                            animate={{ opacity: 1, transform: "translateY(0px)" }}
                            exit={{ opacity: 0, transform: "translateY(8px)" }}
                            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                            className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center"
                          >
                            
                            {/* Image Container */}
                            <div className="sm:col-span-6 relative aspect-[16/10] rounded-xl overflow-hidden border border-white/5 bg-neutral-900 shadow-md">
                              <Image
                                src={image}
                                alt={service.title}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 250px"
                              />
                            </div>

                            {/* Info Details */}
                            <div className="sm:col-span-6 flex flex-col justify-between space-y-3">
                              <p className="text-ump-secondary text-xs md:text-sm leading-relaxed font-light">
                                {service.description}
                              </p>
                              
                              {/* Subtags */}
                              <div className="flex flex-wrap gap-1.5">
                                {service.tags.map((tag) => (
                                  <span
                                    key={tag}
                                    className="px-2 py-0.5 text-[9px] font-medium uppercase tracking-wider bg-white/[0.03] border border-white/5 rounded text-white/60"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>

                              <div className="pt-1">
                                <SlotButton
                                  href="/contact"
                                  variant="ghost"
                                  size="sm"
                                  icon={<PiArrowUpRight size={14} />}
                                  iconPosition="right"
                                  className="text-ump-accent hover:text-white p-0"
                                >
                                  {t.services.quote}
                                </SlotButton>
                              </div>
                            </div>

                          </motion.div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

