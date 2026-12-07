"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";

export interface AboutMethodDiagramProps {
  ariaLabel: string;
  centerLabel: string;
  topItems: string[];
  leftItems: string[];
  rightItems: string[];
}

const C1 = { cx: 300, cy: 186, r: 166 };
const C2 = { cx: 217, cy: 330, r: 166 };
const C3 = { cx: 383, cy: 330, r: 166 };

function stackY(centerY: number, count: number, step = 24): number[] {
  const start = centerY - ((count - 1) * step) / 2;
  return Array.from({ length: count }, (_, i) => start + i * step);
}

/**
 * Three-circle geometric Venn diagram uniting UMP strategy, audiovisual production, and digital design.
 */
export function AboutMethodDiagram({
  ariaLabel,
  centerLabel,
  topItems,
  leftItems,
  rightItems,
}: AboutMethodDiagramProps) {
  const uid = useId();
  const shouldReduceMotion = useReducedMotion();
  const clipC1Id = `${uid}-c1`;
  const clipC2Id = `${uid}-c2`;

  const topYs = stackY(106, topItems.length, 24);
  const leftYs = stackY(382, leftItems.length, 24);
  const rightYs = stackY(382, rightItems.length, 24);

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{
        duration: shouldReduceMotion ? 0.16 : 0.35,
        ease: [0.23, 1, 0.32, 1],
      }}
      className="w-full"
    >
      <svg
        viewBox="0 0 600 520"
        role="img"
        aria-label={ariaLabel}
        className="block h-auto w-full select-none"
      >
        <defs>
          <clipPath id={clipC1Id}>
            <circle cx={C1.cx} cy={C1.cy} r={C1.r} />
          </clipPath>
          <clipPath id={clipC2Id}>
            <circle cx={C2.cx} cy={C2.cy} r={C2.r} />
          </clipPath>
        </defs>

        <circle
          cx={C1.cx}
          cy={C1.cy}
          r={C1.r}
          fill="#f6f6f3"
          fillOpacity={0.64}
          stroke="#f6f6f3"
          strokeOpacity={0.14}
          strokeWidth={1}
        />
        <circle
          cx={C2.cx}
          cy={C2.cy}
          r={C2.r}
          fill="#f6f6f3"
          fillOpacity={0.64}
          stroke="#f6f6f3"
          strokeOpacity={0.14}
          strokeWidth={1}
        />
        <circle
          cx={C3.cx}
          cy={C3.cy}
          r={C3.r}
          fill="#f6f6f3"
          fillOpacity={0.64}
          stroke="#f6f6f3"
          strokeOpacity={0.14}
          strokeWidth={1}
        />

        {/* Triple intersection C1 n C2 n C3 rendered in solid warm paper white */}
        <g clipPath={`url(#${clipC1Id})`}>
          <g clipPath={`url(#${clipC2Id})`}>
            <circle cx={C3.cx} cy={C3.cy} r={C3.r} fill="#f6f6f3" />
          </g>
        </g>

        <g
          fontFamily="var(--font-sans), sans-serif"
          dominantBaseline="central"
        >
          {topItems.map((item, i) => (
            <text
              key={item}
              x={300}
              y={topYs[i]}
              textAnchor="middle"
              fill="#141413"
              fontSize={12.5}
              fontWeight={500}
              letterSpacing="0.11em"
            >
              {item}
            </text>
          ))}

          {leftItems.map((item, i) => (
            <text
              key={item}
              x={206}
              y={leftYs[i]}
              textAnchor="end"
              fill="#141413"
              fontSize={12.5}
              fontWeight={500}
              letterSpacing="0.11em"
            >
              {item}
            </text>
          ))}

          {rightItems.map((item, i) => (
            <text
              key={item}
              x={394}
              y={rightYs[i]}
              textAnchor="start"
              fill="#141413"
              fontSize={12.5}
              fontWeight={500}
              letterSpacing="0.11em"
            >
              {item}
            </text>
          ))}

          <text
            x={300}
            y={282}
            textAnchor="middle"
            fill="#047857"
            fontSize={18.5}
            fontWeight={800}
            letterSpacing="0.06em"
          >
            {centerLabel}
          </text>
        </g>
      </svg>
    </motion.div>
  );
}
