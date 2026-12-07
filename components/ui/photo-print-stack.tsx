"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type PanInfo,
} from "framer-motion";

export interface PhotoPrintItem {
  src: string;
  alt: string;
}

export interface PhotoPrintStackProps {
  photos: PhotoPrintItem[];
  caption: string;
  nextLabel: string;
  dragHint: string;
}

interface StackSlot {
  x: number;
  y: number;
  scale: number;
  rotate: number;
  opacity: number;
  zIndex: number;
}

const STACK_SLOTS: StackSlot[] = [
  { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1, zIndex: 40 },
  { x: 8, y: 4, scale: 0.96, rotate: 2, opacity: 0.94, zIndex: 30 },
  { x: -8, y: 8, scale: 0.92, rotate: -2.2, opacity: 0.84, zIndex: 20 },
  { x: 4, y: 12, scale: 0.88, rotate: 1.2, opacity: 0.65, zIndex: 10 },
];

function getSlot(pos: number, reducedMotion: boolean): StackSlot {
  if (reducedMotion) {
    return pos === 0
      ? { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1, zIndex: 40 }
      : { x: 0, y: 0, scale: 1, rotate: 0, opacity: 0, zIndex: 10 };
  }
  return STACK_SLOTS[Math.min(pos, STACK_SLOTS.length - 1)];
}

interface PrintCardProps {
  photo: PhotoPrintItem;
  index: number;
  pos: number;
  reducedMotion: boolean;
  ariaLabel: string;
  onAdvance: () => void;
  onPrevious: () => void;
}

function PrintCard({
  photo,
  index,
  pos,
  reducedMotion,
  ariaLabel,
  onAdvance,
  onPrevious,
}: PrintCardProps) {
  const isTop = pos === 0;
  const slot = getSlot(pos, reducedMotion);
  const dragX = useMotionValue(0);
  const dragRotate = useTransform(dragX, [-200, 0, 200], [-8, 0, 8]);
  const didDragRef = useRef(false);

  const handleDragStart = () => {
    didDragRef.current = true;
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    const projectedX = info.offset.x + info.velocity.x * 0.15;
    if (Math.abs(projectedX) > 85 || Math.abs(info.offset.x) > 70) {
      onAdvance();
    }
    animate(dragX, 0, { type: "spring", stiffness: 320, damping: 28 });
    setTimeout(() => {
      didDragRef.current = false;
    }, 0);
  };

  const handleClick = () => {
    if (!isTop || didDragRef.current) return;
    onAdvance();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!isTop) return;
    if (e.key === "Enter" || e.key === " " || e.key === "ArrowRight") {
      e.preventDefault();
      onAdvance();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      onPrevious();
    }
  };

  return (
    <motion.li
      initial={false}
      animate={{
        x: slot.x,
        y: slot.y,
        scale: slot.scale,
        rotate: slot.rotate,
        opacity: slot.opacity,
      }}
      transition={
        reducedMotion
          ? { duration: 0.15 }
          : { type: "spring", stiffness: 340, damping: 30, mass: 0.85 }
      }
      style={{ zIndex: slot.zIndex }}
      aria-hidden={!isTop}
      className="absolute inset-0 list-none"
    >
      <motion.div
        role={isTop ? "button" : undefined}
        tabIndex={isTop ? 0 : undefined}
        aria-label={isTop ? ariaLabel : undefined}
        drag={isTop && !reducedMotion ? "x" : false}
        dragDirectionLock
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.85}
        dragTransition={{ bounceStiffness: 360, bounceDamping: 30 }}
        style={{
          x: dragX,
          rotate: reducedMotion ? 0 : dragRotate,
        }}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        className={`relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-neutral-100 select-none touch-pan-y ${
          isTop
            ? "cursor-grab active:cursor-grabbing shadow-[0_14px_34px_-12px_rgba(10,10,10,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f6f6f3]"
            : "pointer-events-none shadow-[0_8px_20px_-10px_rgba(10,10,10,0.14)]"
        }`}
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(max-width: 768px) 92vw, 360px"
          draggable={false}
          priority={index === 0}
          className="pointer-events-none object-cover select-none"
        />
      </motion.div>
    </motion.li>
  );
}

/**
 * Interactive draggable photo stack for mobile studio portrait previews.
 */
export function PhotoPrintStack({
  photos,
  caption,
  nextLabel,
  dragHint,
}: PhotoPrintStackProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = Boolean(useReducedMotion());

  if (photos.length === 0) return null;

  const goNext = () => {
    setActiveIndex((i) => (i + 1) % photos.length);
  };

  const goPrev = () => {
    setActiveIndex((i) => (i - 1 + photos.length) % photos.length);
  };

  return (
    <div className="mx-auto w-[92%] max-w-[360px]">
      <div className="relative w-full pb-4">
        <ul className="relative aspect-[4/5] w-full" aria-label={caption}>
          {photos.map((photo, index) => {
            const pos = (index - activeIndex + photos.length) % photos.length;
            return (
              <PrintCard
                key={photo.src}
                photo={photo}
                index={index}
                pos={pos}
                reducedMotion={reducedMotion}
                ariaLabel={`${caption}: ${nextLabel}`}
                onAdvance={goNext}
                onPrevious={goPrev}
              />
            );
          })}
        </ul>
      </div>

      <div className="mt-3 flex items-baseline justify-between gap-4">
        <div className="min-w-0 space-y-0.5">
          <p className="text-[11px] font-mono uppercase tracking-widest text-neutral-500">
            {caption}
          </p>
          {!reducedMotion && (
            <p className="text-xs text-neutral-500">{dragHint}</p>
          )}
        </div>

        <span
          aria-live="polite"
          className="shrink-0 font-mono text-xs tabular-nums text-neutral-600"
        >
          {String(activeIndex + 1).padStart(2, "0")} /{" "}
          {String(photos.length).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}
