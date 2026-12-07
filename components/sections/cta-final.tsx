"use client";

import { useState } from "react";
import { SlotButton } from "@/components/ui/slot-button";
import { SlotText } from "slot-text/react";
import { PiArrowRight, PiCopy, PiCheck } from "react-icons/pi";
import { useLanguage } from "@/components/providers/language-provider";

export function CTAFinal() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const email = "fabian@ultimatemediaproductions.com";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback
    }
  };

  return (
    <section className="w-full bg-[#f6f6f3] text-neutral-900 pt-6 pb-12 sm:pt-10 sm:pb-16 md:pt-14 md:pb-20 overflow-hidden relative z-50">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Static outer shell */}
        <div className="relative rounded-[2rem] sm:rounded-[2.5rem] bg-[#eaeae6] border border-neutral-300/80 p-2 sm:p-3 shadow-[0_10px_35px_rgba(0,0,0,0.03)]">
          {/* Focal Card */}
          <div className="relative z-10 w-full rounded-[1.8rem] sm:rounded-[2.3rem] md:rounded-[3rem] bg-white border border-neutral-200/90 px-5 py-8 sm:px-10 sm:py-14 md:p-16 lg:p-20 pb-10 sm:pb-16 md:pb-20 text-center flex flex-col items-center shadow-[0_10px_35px_rgba(0,0,0,0.04)] overflow-hidden">
            
            {/* Hero Editorial Typography */}
            <h2 className="text-3xl sm:text-6xl md:text-7xl lg:text-[6.2rem] font-black tracking-tighter uppercase leading-[0.92] text-neutral-950 mb-5 sm:mb-8 text-balance">
              {t.ctaFinal.title} <br />
              <span className="font-serif italic font-normal text-neutral-400 lowercase tracking-tight">
                {t.ctaFinal.titleAccent}
              </span>
            </h2>

            {/* Sub-headline Kicker */}
            <p className="text-neutral-950 text-base sm:text-xl md:text-2xl font-bold tracking-tight mb-2 sm:mb-3">
              {t.ctaFinal.kicker}
            </p>

            {/* Narrative Description */}
            <p className="text-neutral-600 text-sm sm:text-lg md:text-xl font-normal max-w-xl mx-auto leading-relaxed mb-8 sm:mb-12 text-pretty px-2">
              {t.ctaFinal.description}
            </p>

            {/* Main Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full max-w-xs sm:max-w-none mx-auto mb-8 sm:mb-12">
              <SlotButton
                href="/contact"
                variant="primary"
                size="lg"
                rollText
                icon={<PiArrowRight size={18} />}
                iconPosition="right"
                className="w-full sm:w-auto rounded-full px-8 py-3.5 sm:py-4 uppercase tracking-wider text-xs sm:text-sm font-bold shadow-sm active:scale-[0.98]"
              >
                {t.ctaFinal.startCta}
              </SlotButton>

              <SlotButton
                href="/portfolio"
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto rounded-full px-8 py-3.5 sm:py-4 uppercase tracking-wider text-xs sm:text-sm font-bold border-neutral-200/80 bg-neutral-50 hover:bg-neutral-100 hover:border-neutral-300 shadow-sm active:scale-[0.98]"
              >
                {t.ctaFinal.worksCta}
              </SlotButton>
            </div>

            {/* Clean Direct Email Pill */}
            <div className="flex flex-col items-center w-full max-w-full mt-1">
              <p className="text-[10px] sm:text-xs font-mono uppercase tracking-widest text-neutral-400 mb-2.5 text-center">
                {t.ctaFinal.emailLabel}
              </p>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="group inline-flex items-center justify-between gap-2.5 sm:gap-3 px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl bg-neutral-50 border border-neutral-200/80 hover:border-neutral-300 hover:bg-white transition-[border-color,background-color,transform] duration-200 cursor-pointer active:scale-[0.98] w-full max-w-[340px] sm:max-w-md shadow-2xs"
              >
                <span className="text-neutral-900 font-medium text-xs sm:text-sm truncate min-w-0 text-left select-all">
                  {email}
                </span>
                <span className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-neutral-200/60 text-[11px] font-semibold text-neutral-600 group-hover:bg-neutral-100 group-hover:text-neutral-950 transition-colors">
                  {copied ? <PiCheck size={13} className="text-emerald-600 stroke-[3]" /> : <PiCopy size={13} />}
                  <span className="overflow-hidden py-0.5 inline-block">
                    <SlotText
                      text={copied ? t.ctaFinal.copied : t.ctaFinal.copy}
                      options={{
                        direction: copied ? "up" : "down",
                        rollBy: "character",
                        duration: 250,
                      }}
                    />
                  </span>
                </span>
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}


