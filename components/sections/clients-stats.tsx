"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { SiTiktok, SiInstagram } from "react-icons/si";
import { PiTrendUpBold } from "react-icons/pi";
import { useLanguage } from "@/components/providers/language-provider";

interface StatItemProps {
  value: number;
  suffix: string;
  label: string;
  subtitle: string;
  highlight?: string;
  icon: React.ReactNode;
  delay?: number;
  decimals?: number;
}

function StatCounter({
  value,
  suffix,
  label,
  subtitle,
  highlight,
  icon,
  delay = 0,
  decimals = 0,
}: StatItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -40px 0px", amount: 0.05 });
  const [displayValue, setDisplayValue] = useState<string>(decimals > 0 ? "0.0" : "0");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!inView) return;
    const timeout = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(timeout);
  }, [inView, delay]);

  useEffect(() => {
    if (!visible) return;

    const end = value;
    const duration = 750;
    let startTimestamp: number | null = null;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = ease * end;
      
      if (decimals > 0) {
        setDisplayValue(current.toFixed(decimals));
      } else {
        setDisplayValue(Math.floor(current).toLocaleString());
      }

      if (progress < 1) window.requestAnimationFrame(step);
    };

    window.requestAnimationFrame(step);
  }, [visible, value, decimals]);

  return (
    <div
      ref={ref}
      className="relative border-t border-neutral-200/80 pt-6"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="text-neutral-700">{icon}</div>
        <span className="text-[11px] font-mono tracking-wider uppercase text-neutral-500 font-semibold">
          {label}
        </span>
      </div>

      <div className="space-y-1">
        <div className="flex items-baseline gap-1">
          <span className="text-4xl sm:text-5xl font-black text-neutral-950 tabular-nums tracking-tight leading-none">
            {displayValue}
          </span>
          <span className="text-2xl sm:text-3xl font-bold text-emerald-600 leading-none">
            {suffix}
          </span>
        </div>

        {highlight && (
          <span className="block text-xs font-semibold text-emerald-700 mt-1.5">
            {highlight}
          </span>
        )}

        <p className="text-xs sm:text-sm text-neutral-600 font-normal leading-relaxed pt-1">
          {subtitle}
        </p>
      </div>
    </div>
  );
}

export function ClientsStats() {
  const { t } = useLanguage();
  const stats = t.clientsStats.stats;

  return (
    <section className="py-20 sm:py-28 bg-[#f6f6f3] text-neutral-900 relative z-20 overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-neutral-950 leading-[1.1]">
              {t.clientsStats.title} {t.clientsStats.titleAccent}
            </h2>
          </div>

          <p className="text-neutral-600 text-sm sm:text-base max-w-md font-normal leading-relaxed">
            {t.clientsStats.description}
          </p>
        </div>

        {/* Stats Grid with Real Statistics from Instagram & TikTok */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-8">
          <StatCounter
            value={585}
            suffix="K+"
            label={stats[0].label}
            highlight={stats[0].highlight}
            subtitle={stats[0].subtitle}
            icon={<SiInstagram size={20} />}
            delay={0}
          />
          <StatCounter
            value={633}
            suffix="K+"
            label={stats[1].label}
            highlight={stats[1].highlight}
            subtitle={stats[1].subtitle}
            icon={<SiTiktok size={19} />}
            delay={70}
          />
          <StatCounter
            value={1.2}
            decimals={1}
            suffix="M+"
            label={stats[2].label}
            highlight={stats[2].highlight}
            subtitle={stats[2].subtitle}
            icon={<PiTrendUpBold size={20} />}
            delay={140}
          />
        </div>

      </div>
    </section>
  );
}