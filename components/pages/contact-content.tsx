"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { PiArrowRightBold, PiCheckBold, PiCopyBold } from "react-icons/pi";
import { PageHeader } from "@/components/ui/page-header";
import { SlotButton } from "@/components/ui/slot-button";
import { useLanguage } from "@/components/providers/language-provider";

function buildFadeUpVariants(reduce: boolean | null) {
  return {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 10 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: reduce ? 0.16 : 0.26,
        delay: reduce ? 0 : 0.07 + i * 0.04,
        ease: [0.23, 1, 0.32, 1] as const,
      },
    }),
  };
}

export function ContactContent() {
  const { t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const fadeUpVariants = buildFadeUpVariants(shouldReduceMotion);
  const p = t.contactPage;
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success">(
    "idle",
  );
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const email = "fabian@ultimatemediaproductions.com";
  const successName = formData.name ? `, ${formData.name}` : "";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setStatus("submitting");
    setTimeout(() => {
      setStatus("success");
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#f6f6f3] text-neutral-900 selection:bg-neutral-950 selection:text-white">
      <PageHeader
        label={t.nav.contact}
        metaRight={t.aboutTeaser.location}
        title={p.statementBold}
        description={p.statementRest}
      />

      <section className="mx-auto max-w-[1360px] px-6 pt-4 pb-20 sm:px-8 sm:pt-6 sm:pb-28 lg:px-12">
        <div className="border-t border-neutral-200/70 pt-10 sm:pt-12">
          {/* Two-Column Architecture */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 xl:gap-28 items-start">
            {/* Left Column: Team Lead */}
            <motion.div
              custom={0}
              initial="hidden"
              animate="visible"
              variants={fadeUpVariants}
              className="lg:col-span-5 space-y-10 lg:space-y-12"
            >
              {/* Team Lead Card */}
              <div className="flex items-center gap-4">
              <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden border border-neutral-300/80 shadow-xs shrink-0 bg-neutral-100">
                <Image
                  src="/assets/images/Team/Fabian.jpg"
                  alt="Fabián Acuña"
                  fill
                  sizes="64px"
                  className="object-cover object-[center_15%]"
                />
              </div>
              <div>
                <p className="text-sm sm:text-base font-bold text-neutral-950 leading-tight">
                  Fabián Acuña
                </p>
                <p className="text-xs text-neutral-500 font-mono tracking-tight mt-1">
                  {p.teamRole}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Minimalist Form & Direct Contact */}
          <motion.div
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeUpVariants}
            className="lg:col-span-7 space-y-14 sm:space-y-16"
          >
            {/* Form Container with AnimatePresence */}
            <div className="max-w-xl">
              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success-card"
                    initial={{ opacity: 0, scale: 0.95, y: 16 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: -10 }}
                    transition={{
                      type: "spring",
                      stiffness: 320,
                      damping: 26,
                      mass: 0.8,
                    }}
                    className="p-8 sm:p-12 rounded-3xl bg-white border border-neutral-200/80 shadow-xs flex flex-col items-center text-center"
                  >
                    {/* Pop-in Checkmark badge */}
                    <motion.div
                      initial={{ scale: 0.95, opacity: 0, rotate: -10 }}
                      animate={{ scale: 1, opacity: 1, rotate: 0 }}
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 24,
                        delay: 0.05,
                      }}
                      className="w-14 h-14 rounded-full bg-neutral-950 text-white flex items-center justify-center mb-6 shadow-xs"
                    >
                      <PiCheckBold size={24} />
                    </motion.div>

                    <h3 className="text-2xl sm:text-3xl font-bold text-neutral-950 tracking-tight mb-3">
                      {p.successTitle}
                    </h3>

                    <p className="text-neutral-500 text-sm sm:text-base leading-relaxed max-w-md mb-8">
                      {p.successBody.replace("{name}", successName)}
                    </p>

                    <button
                      type="button"
                      onClick={() => {
                        setStatus("idle");
                        setFormData({ name: "", email: "", message: "" });
                      }}
                      className="group relative overflow-hidden px-7 py-3 rounded-full border border-neutral-300 hover:border-neutral-950 hover:bg-neutral-950 text-xs font-mono uppercase tracking-wider font-semibold text-neutral-800 hover:text-white transition-all duration-300 cursor-pointer shadow-xs hover:scale-[1.02] active:scale-95"
                    >
                      <span className="relative overflow-hidden inline-flex h-4 leading-none">
                        <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
                          {p.sendAnother}
                        </span>
                        <span className="absolute inset-0 translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 text-white">
                          {p.sendAnother}
                        </span>
                      </span>
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97, y: -12 }}
                    transition={{
                      duration: 0.3,
                      ease: [0.23, 1, 0.32, 1],
                    }}
                    onSubmit={handleSubmit}
                    className="space-y-8"
                  >
                    {/* Name field */}
                    <div className="border-b border-neutral-300 focus-within:border-neutral-950 transition-colors pb-2">
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder={p.namePlaceholder}
                        className="w-full bg-transparent text-base sm:text-lg text-neutral-950 placeholder:text-neutral-400 outline-none py-2"
                      />
                    </div>

                    {/* Email field */}
                    <div className="border-b border-neutral-300 focus-within:border-neutral-950 transition-colors pb-2">
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder={p.emailPlaceholder}
                        className="w-full bg-transparent text-base sm:text-lg text-neutral-950 placeholder:text-neutral-400 outline-none py-2"
                      />
                    </div>

                    {/* Message field */}
                    <div className="border-b border-neutral-300 focus-within:border-neutral-950 transition-colors pb-2">
                      <textarea
                        name="message"
                        rows={3}
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        placeholder={p.messagePlaceholder}
                        className="w-full bg-transparent text-base sm:text-lg text-neutral-950 placeholder:text-neutral-400 outline-none py-2 resize-none"
                      />
                    </div>

                    {/* Submit Button & Disclaimer */}
                    <div className="pt-2 space-y-4">
                      <SlotButton
                        type="submit"
                        disabled={status === "submitting"}
                        variant="primary"
                        className="rounded-full bg-neutral-950 text-white hover:bg-neutral-800 font-medium text-xs sm:text-sm px-8 py-3.5 normal-case tracking-tight shadow-xs cursor-pointer disabled:opacity-50"
                        icon={<PiArrowRightBold size={13} />}
                        iconPosition="right"
                        hoverText={status === "submitting" ? p.submitting : p.submit}
                      >
                        {status === "submitting" ? p.submitting : p.submit}
                      </SlotButton>

                      <p className="text-[11px] sm:text-xs text-neutral-400 leading-relaxed font-mono">
                        {p.disclaimer}
                      </p>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

            {/* Direct Contact Info - Clean, spacious layout with zero line cuts */}
            <div className="pt-8 border-t border-neutral-200/80 max-w-xl space-y-6">
              {/* Direct Email */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-400 font-semibold block">
                  {p.directEmailLabel}
                </span>
                <div className="flex items-center gap-2.5">
                  <a
                    href={`mailto:${email}`}
                    className="text-base sm:text-lg font-bold text-neutral-950 hover:text-emerald-700 transition-colors underline decoration-neutral-300 underline-offset-4 whitespace-nowrap"
                  >
                    {email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="p-1.5 rounded-md bg-neutral-200/70 hover:bg-neutral-200 text-neutral-700 hover:text-neutral-950 transition-colors shrink-0 cursor-pointer active:scale-95"
                    title={p.copyEmailTitle}
                  >
                    {copied ? (
                      <PiCheckBold size={13} className="text-emerald-700" />
                    ) : (
                      <PiCopyBold size={13} />
                    )}
                  </button>
                </div>
              </div>

              {/* Direct WhatsApp */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-400 font-semibold block">
                  {p.whatsappLabel}
                </span>
                <a
                  href="https://wa.me/50670609325"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base sm:text-lg font-bold text-neutral-950 hover:text-emerald-700 transition-colors inline-block whitespace-nowrap"
                >
                  +506 7060 9325
                </a>
              </div>
            </div>
          </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
