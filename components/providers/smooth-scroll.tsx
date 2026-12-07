"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useSyncExternalStore,
} from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

const LenisContext = createContext<Lenis | null>(null);

export function useLenis() {
  return useContext(LenisContext);
}

let activeLenis: Lenis | null = null;
const lenisListeners = new Set<() => void>();

function setStoreLenis(next: Lenis | null) {
  activeLenis = next;
  lenisListeners.forEach((listener) => listener());
}

function subscribeLenis(listener: () => void) {
  lenisListeners.add(listener);
  return () => {
    lenisListeners.delete(listener);
  };
}

function getLenisSnapshot() {
  return activeLenis;
}

function getLenisServerSnapshot() {
  return null;
}

const SCROLL_KEY_PREFIX = "ump_scroll:";

function readSavedScroll(pathname: string, map: Map<string, number>): number {
  const inMemory = map.get(pathname);
  if (typeof inMemory === "number" && Number.isFinite(inMemory)) {
    return inMemory;
  }
  try {
    const raw = window.sessionStorage.getItem(`${SCROLL_KEY_PREFIX}${pathname}`);
    if (!raw) return 0;
    const parsed = Number(raw);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

function saveScroll(pathname: string, y: number, map: Map<string, number>) {
  map.set(pathname, y);
  try {
    window.sessionStorage.setItem(`${SCROLL_KEY_PREFIX}${pathname}`, String(y));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);
  const lenisInstance = useSyncExternalStore(
    subscribeLenis,
    getLenisSnapshot,
    getLenisServerSnapshot
  );
  const pathname = usePathname();
  const activePathRef = useRef(pathname);
  const scrollPositionsRef = useRef<Map<string, number>>(new Map());
  const isPopStateRef = useRef(false);
  const userInteractedRef = useRef(false);

  // Track browser Back/Forward navigation and persist scroll per route
  useEffect(() => {
    if (typeof window === "undefined") return;

    const prevRestoration = window.history.scrollRestoration;
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    const onPopState = () => {
      isPopStateRef.current = true;
    };

    const onScroll = () => {
      saveScroll(activePathRef.current, window.scrollY, scrollPositionsRef.current);
    };

    window.addEventListener("popstate", onPopState);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("scroll", onScroll);
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = prevRestoration;
      }
    };
  }, []);

  // Desktop-only Lenis smooth wheel scrolling (never on mobile/tablet < 1024px)
  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const isMobileDevice =
      window.matchMedia("(max-width: 1023px)").matches ||
      (window.matchMedia("(pointer: coarse) and (hover: none)").matches &&
        navigator.maxTouchPoints > 0) ||
      /Android|iPhone|iPad|iPod|Instagram|FBAN|FBAV|Twitter|TikTok/i.test(
        navigator.userAgent
      );

    if (isMobileDevice) {
      return;
    }

    const lenis = new Lenis({
      duration: 0.85,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.0,
      syncTouch: false,
      autoRaf: true,
    });

    const html = document.documentElement;
    let scrollIdleTimer = 0;
    const onScroll = () => {
      html.classList.add("is-scrolling");
      window.clearTimeout(scrollIdleTimer);
      scrollIdleTimer = window.setTimeout(() => {
        html.classList.remove("is-scrolling");
      }, 90);
    };

    lenis.on("scroll", onScroll);

    lenisRef.current = lenis;
    setStoreLenis(lenis);
    (window as Window & { __lenis?: Lenis }).__lenis = lenis;

    return () => {
      window.clearTimeout(scrollIdleTimer);
      html.classList.remove("is-scrolling");
      lenis.off("scroll", onScroll);
      lenis.destroy();
      lenisRef.current = null;
      setStoreLenis(null);
    };
  }, []);

  // Forward navigation resets to top before paint; Back/Forward restores saved position safely.
  useLayoutEffect(() => {
    activePathRef.current = pathname;
    userInteractedRef.current = false;
    document.body.style.overflow = "";

    const isBackForward = isPopStateRef.current;
    isPopStateRef.current = false;

    const savedY = isBackForward
      ? readSavedScroll(pathname, scrollPositionsRef.current)
      : 0;
    const targetY = Math.max(0, savedY);

    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetY, { immediate: true, force: true });
    }
    window.scrollTo({ top: targetY, left: 0, behavior: "instant" as ScrollBehavior });

    let settleRaf = 0;
    let settleTimer = 0;

    const markUserInteracted = () => {
      userInteractedRef.current = true;
    };

    if (isBackForward && targetY > 0) {
      window.addEventListener("touchstart", markUserInteracted, {
        passive: true,
        once: true,
      });
      window.addEventListener("wheel", markUserInteracted, {
        passive: true,
        once: true,
      });
      window.addEventListener("pointerdown", markUserInteracted, {
        passive: true,
        once: true,
      });

      const restoreIfSettled = () => {
        if (userInteractedRef.current) return;
        if (Math.abs(window.scrollY - targetY) > 4) {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(targetY, { immediate: true, force: true });
          }
          window.scrollTo({
            top: targetY,
            left: 0,
            behavior: "instant" as ScrollBehavior,
          });
        }
      };

      settleRaf = requestAnimationFrame(() => {
        lenisRef.current?.resize();
        restoreIfSettled();
      });
      settleTimer = window.setTimeout(() => {
        lenisRef.current?.resize();
        restoreIfSettled();
      }, 80);
    } else {
      settleRaf = requestAnimationFrame(() => {
        lenisRef.current?.resize();
      });
      settleTimer = window.setTimeout(() => {
        lenisRef.current?.resize();
      }, 120);
    }

    return () => {
      cancelAnimationFrame(settleRaf);
      window.clearTimeout(settleTimer);
      window.removeEventListener("touchstart", markUserInteracted);
      window.removeEventListener("wheel", markUserInteracted);
      window.removeEventListener("pointerdown", markUserInteracted);
    };
  }, [pathname]);

  return (
    <LenisContext.Provider value={lenisInstance}>
      {children}
    </LenisContext.Provider>
  );
}
