"use client";

import { useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import Image from "next/image";
import { PiArrowLeftBold, PiArrowRightBold } from "react-icons/pi";
import { cn } from "@/lib/utils";

export interface ServiceMediaSlide {
  src: string;
  alt: string;
  objectPosition?: string;
  fit?: "cover" | "contain";
  backdrop?: string;
}

export interface ServiceMediaGalleryProps {
  slides: ServiceMediaSlide[];
  prevLabel: string;
  nextLabel: string;
  regionLabel: string;
  priorityFirst?: boolean;
}

const SWIPE_THRESHOLD_PX = 48;
const FLICK_MIN_PX = 20;
const FLICK_VELOCITY = 0.28;
const AXIS_LOCK_PX = 8;

/**
 * Editorial 16:10 photo carousel with sharp-cornered rectangular controls and mobile touch swipe.
 */
export function ServiceMediaGallery({
  slides,
  prevLabel,
  nextLabel,
  regionLabel,
  priorityFirst = false,
}: ServiceMediaGalleryProps) {
  const [index, setIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [instant, setInstant] = useState(false);

  const touchStartXRef = useRef(0);
  const touchStartYRef = useRef(0);
  const touchStartTimeRef = useRef(0);
  const axisLockRef = useRef<"x" | "y" | null>(null);
  const lastDxRef = useRef(0);
  const isTouchingRef = useRef(false);

  const total = slides.length;
  if (total === 0) return null;

  const isFirst = index === 0;
  const isLast = index === total - 1;

  const goTo = (nextIdx: number, skipTransition = false) => {
    const clamped = Math.max(0, Math.min(total - 1, nextIdx));
    setInstant(skipTransition);
    setIndex(clamped);
  };

  const resetTouch = () => {
    isTouchingRef.current = false;
    axisLockRef.current = null;
    lastDxRef.current = 0;
    setIsDragging(false);
    setDragOffset(0);
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (total <= 1 || e.touches.length !== 1) {
      resetTouch();
      return;
    }
    const touch = e.touches[0];
    touchStartXRef.current = touch.clientX;
    touchStartYRef.current = touch.clientY;
    touchStartTimeRef.current = Date.now();
    axisLockRef.current = null;
    lastDxRef.current = 0;
    isTouchingRef.current = true;
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    if (!isTouchingRef.current) return;
    if (e.touches.length !== 1) {
      resetTouch();
      return;
    }

    const touch = e.touches[0];
    const dx = touch.clientX - touchStartXRef.current;
    const dy = touch.clientY - touchStartYRef.current;

    if (axisLockRef.current === null) {
      if (Math.abs(dx) < AXIS_LOCK_PX && Math.abs(dy) < AXIS_LOCK_PX) {
        return;
      }
      if (Math.abs(dx) > Math.abs(dy) * 1.15) {
        axisLockRef.current = "x";
        setInstant(false);
        setIsDragging(true);
      } else {
        axisLockRef.current = "y";
        return;
      }
    }

    if (axisLockRef.current === "y") return;

    lastDxRef.current = dx;
    const atBoundary = (isFirst && dx > 0) || (isLast && dx < 0);
    setDragOffset(atBoundary ? dx * 0.28 : dx);
  };

  const handleTouchEnd = () => {
    if (!isTouchingRef.current) return;
    const lockedAxis = axisLockRef.current;
    const dx = lastDxRef.current;
    const elapsed = Math.max(Date.now() - touchStartTimeRef.current, 1);
    const velocity = Math.abs(dx) / elapsed;

    isTouchingRef.current = false;
    axisLockRef.current = null;
    lastDxRef.current = 0;

    if (lockedAxis === "x") {
      const shouldAdvance =
        Math.abs(dx) >= SWIPE_THRESHOLD_PX ||
        (Math.abs(dx) >= FLICK_MIN_PX && velocity >= FLICK_VELOCITY);

      if (shouldAdvance) {
        if (dx < 0 && !isLast) {
          goTo(index + 1, false);
        } else if (dx > 0 && !isFirst) {
          goTo(index - 1, false);
        }
      }

      setInstant(false);
      setIsDragging(false);
      setDragOffset(0);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (total <= 1) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      if (!isFirst) goTo(index - 1, true);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      if (!isLast) goTo(index + 1, true);
    }
  };

  const counterLabel = `${String(index + 1).padStart(2, "0")} / ${String(
    total
  ).padStart(2, "0")}`;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={regionLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-4 focus-visible:ring-offset-[#f6f6f3]"
    >
      <div
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={resetTouch}
        className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-neutral-100 ring-1 ring-neutral-950/10 select-none touch-pan-y"
      >
        <div
          style={{
            transform: `translate3d(calc(${-index * 100}% + ${dragOffset}px), 0, 0)`,
          }}
          className={cn(
            "absolute inset-0 flex",
            isDragging || instant
              ? "transition-none"
              : "transition-transform duration-[260ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none"
          )}
        >
          {slides.map((slide, i) => (
            <div
              key={slide.src}
              aria-hidden={i !== index}
              style={slide.backdrop ? { background: slide.backdrop } : undefined}
              className="relative h-full w-full shrink-0"
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                sizes="(max-width: 768px) 100vw, 58vw"
                priority={Boolean(priorityFirst && i === 0)}
                loading={priorityFirst && i === 0 ? undefined : "eager"}
                draggable={false}
                className={cn(
                  "pointer-events-none select-none",
                  slide.fit === "contain" ? "object-contain" : "object-cover",
                  slide.objectPosition
                )}
              />
            </div>
          ))}
        </div>
      </div>

      {total > 1 && (
        <div className="mt-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span
              aria-live="polite"
              className="font-mono text-xs tabular-nums tracking-wider text-neutral-500"
            >
              {counterLabel}
            </span>

            <div className="flex items-center gap-1" aria-hidden="true">
              {slides.map((slide, i) => (
                <span
                  key={slide.src}
                  className={cn(
                    "h-[2px] w-3.5 transition-colors duration-200 motion-reduce:transition-none",
                    i === index ? "bg-neutral-950" : "bg-neutral-300"
                  )}
                />
              ))}
            </div>
          </div>

          <div className="inline-flex items-stretch divide-x divide-neutral-300/90 overflow-hidden rounded-md border border-neutral-300/90 bg-[#f6f6f3]">
            <button
              type="button"
              data-no-scale
              disabled={isFirst}
              onClick={() => goTo(index - 1, false)}
              aria-label={prevLabel}
              className="flex h-10 w-11 items-center justify-center text-neutral-900 transition-colors duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-neutral-950 enabled:cursor-pointer enabled:active:bg-neutral-900 enabled:active:text-white enabled:active:[&>svg]:scale-90 enabled:[@media(hover:hover)_and_(pointer:fine)]:hover:bg-neutral-950 enabled:[@media(hover:hover)_and_(pointer:fine)]:hover:text-white disabled:cursor-not-allowed disabled:text-neutral-300 motion-reduce:transition-none sm:h-9 sm:w-10"
            >
              <PiArrowLeftBold
                size={14}
                aria-hidden="true"
                className="transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transform-none"
              />
            </button>
            <button
              type="button"
              data-no-scale
              disabled={isLast}
              onClick={() => goTo(index + 1, false)}
              aria-label={nextLabel}
              className="flex h-10 w-11 items-center justify-center text-neutral-900 transition-colors duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-neutral-950 enabled:cursor-pointer enabled:active:bg-neutral-900 enabled:active:text-white enabled:active:[&>svg]:scale-90 enabled:[@media(hover:hover)_and_(pointer:fine)]:hover:bg-neutral-950 enabled:[@media(hover:hover)_and_(pointer:fine)]:hover:text-white disabled:cursor-not-allowed disabled:text-neutral-300 motion-reduce:transition-none sm:h-9 sm:w-10"
            >
              <PiArrowRightBold
                size={14}
                aria-hidden="true"
                className="transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transform-none"
              />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
