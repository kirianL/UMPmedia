"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export interface PageHeaderProps {
  label: string;
  metaRight?: string;
  title: string;
  description?: ReactNode;
  descriptionClassName?: string;
  className?: string;
}

/**
 * Shared editorial page header matching Portfolio's typography, meta row and motion.
 */
export function PageHeader({
  label,
  metaRight,
  title,
  description,
  descriptionClassName,
  className,
}: PageHeaderProps) {
  const reduce = Boolean(useReducedMotion());

  return (
    <section className={cn("pt-32 pb-8 sm:pt-40 sm:pb-10", className)}>
      <div className="mx-auto w-full max-w-[1360px] px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0.15 : 0.22, ease: EASE_OUT }}
          className="mb-6 flex items-center gap-3"
        >
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-neutral-500">
            {label}
          </span>
          <span className="h-px flex-1 bg-neutral-300/60" aria-hidden="true" />
          {metaRight ? (
            <span className="text-xs font-mono tabular-nums text-neutral-500">
              {metaRight}
            </span>
          ) : null}
        </motion.div>

        <div className="mb-5 overflow-hidden">
          <motion.h1
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduce ? 0.15 : 0.26,
              delay: reduce ? 0 : 0.02,
              ease: EASE_OUT,
            }}
            className="max-w-4xl text-[2.6rem] font-bold leading-[1.05] tracking-tight text-neutral-950 sm:text-5xl md:text-6xl"
          >
            {title}
          </motion.h1>
        </div>

        {description ? (
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduce ? 0.15 : 0.24,
              delay: reduce ? 0 : 0.05,
              ease: EASE_OUT,
            }}
            className={cn(
              "max-w-2xl text-sm leading-relaxed text-neutral-500 sm:text-base",
              descriptionClassName
            )}
          >
            {description}
          </motion.div>
        ) : null}
      </div>
    </section>
  );
}
