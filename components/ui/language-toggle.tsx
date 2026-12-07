"use client";

import { useLanguage } from "@/components/providers/language-provider";
import { cn } from "@/lib/utils";

const OPTIONS = [
  { value: "es", label: "ES", nameKey: "spanish" },
  { value: "en", label: "EN", nameKey: "english" },
] as const;

export function LanguageToggle({
  tone = "light",
  className,
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  const { locale, setLocale, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className={cn("inline-flex items-center", className)}
    >
      {OPTIONS.map((option, index) => {
        const isActive = locale === option.value;

        return (
          <span key={option.value} className="inline-flex items-center">
            {index > 0 && (
              <span
                aria-hidden
                className={cn(
                  "mx-1.5 h-3 w-px",
                  tone === "dark" ? "bg-white/25" : "bg-neutral-300",
                )}
              />
            )}
            <button
              type="button"
              onClick={() => setLocale(option.value)}
              aria-pressed={isActive}
              aria-label={t.nav[option.nameKey]}
              title={t.nav[option.nameKey]}
              className={cn(
                "rounded-sm px-0.5 font-mono text-[11px] uppercase tracking-wider transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2",
                tone === "dark"
                  ? cn(
                      "focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c0c0c]",
                      isActive
                        ? "text-white"
                        : "text-white/45 hover:text-white/80",
                    )
                  : cn(
                      "focus-visible:ring-neutral-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f6f6f3]",
                      isActive
                        ? "text-neutral-950"
                        : "text-neutral-400 hover:text-neutral-700",
                    ),
              )}
            >
              {option.label}
            </button>
          </span>
        );
      })}
    </div>
  );
}
