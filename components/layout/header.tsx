"use client";

import Link from "next/link";
import { useState, useEffect, useLayoutEffect, useRef, useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { AnimatedLogo } from "@/components/ui/animated-logo";
import { SlotButton } from "@/components/ui/slot-button";
import { LanguageToggle } from "@/components/ui/language-toggle";
import { useLanguage } from "@/components/providers/language-provider";

const NAV_LINKS = [
  { href: "/", key: "home" },
  { href: "/portfolio", key: "portfolio" },
  { href: "/services", key: "services" },
  { href: "/about", key: "about" },
  { href: "/news", key: "news" },
] as const;

const MOBILE_LINKS = [
  { href: "/", key: "home" },
  { href: "/portfolio", key: "portfolio" },
  { href: "/services", key: "services" },
  { href: "/about", key: "about" },
  { href: "/news", key: "news" },
  { href: "/contact", key: "contact" },
] as const;

export function Header() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const isOpen = openPath === pathname;
  const reduce = useReducedMotion();
  const scrolledRef = useRef(false);
  const { t } = useLanguage();

  // Dynamic page theme color for iOS notch / status bar
  const pageThemeColor = useMemo(() => {
    if (pathname.startsWith("/admin") || pathname.startsWith("/login")) {
      return "#18181b";
    }
    return "#f6f6f3"; // All public landing pages (Home, About, Services, Portfolio, News, Contact)
  }, [pathname]);

  const activeThemeColor = isOpen ? "#0c0c0c" : pageThemeColor;

  useEffect(() => {
    const apply = () => {
      const next = window.scrollY > 50;
      if (next === scrolledRef.current) return;
      scrolledRef.current = next;
      setIsScrolled(next);
    };
    apply();
    window.addEventListener("scroll", apply, { passive: true });
    return () => window.removeEventListener("scroll", apply);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setOpenPath(null);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "theme-color");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", activeThemeColor);
  }, [activeThemeColor]);

  const textColor = isOpen ? "#ffffff" : "#0f0f0f";
  const logoColor = isOpen ? "#ffffff" : "#0f0f0f";

  return (
    <>
      <motion.header
        initial={reduce ? { y: 0, opacity: 1 } : { y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          y: { duration: 0.3, ease: [0.23, 1, 0.32, 1] },
          opacity: { duration: 0.2, ease: [0.23, 1, 0.32, 1] },
        }}
        data-scrolled={isScrolled ? "true" : undefined}
        data-open={isOpen ? "true" : undefined}
        className="site-header fixed top-0 left-0 right-0 z-[99999] flex items-center justify-between px-6 md:px-14 pt-[calc(1.25rem+env(safe-area-inset-top))] pb-4 md:py-4"
      >
        {/* Logo */}
        <Link href="/" className="z-50 relative flex items-center w-[105px] h-[30px] md:w-[120px] md:h-[34px] transition-transform duration-160 ease-out active:scale-[0.97]" suppressHydrationWarning>
          <div className="relative w-full h-full">
            <AnimatedLogo
              color={logoColor}
              className="w-full h-full object-contain"
            />
          </div>
        </Link>

        {/* Desktop centre links (perfectly centered to the viewport) */}
        <DesktopNav pathname={pathname} />

        {/* Right: Language toggle + Contact link + CTA button */}
        <div className="hidden md:flex items-center gap-4 z-50">
          <LanguageToggle />
          <Link
            href="/contact"
            className="text-xs font-medium text-neutral-600 hover:text-neutral-950 transition-colors"
          >
            {t.nav.contact}
          </Link>
          <SlotButton
            href="/contact"
            variant="primary"
            size="sm"
            className="rounded-full bg-neutral-950 text-white hover:bg-neutral-800 font-medium text-xs shadow-xs px-4 py-2"
          >
            {t.nav.quote}
          </SlotButton>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={() => setOpenPath(isOpen ? null : pathname)}
          className="md:hidden z-[100000] p-2 relative w-10 h-10 flex flex-col items-center justify-center gap-[6px] focus:outline-none cursor-pointer"
          style={{
            color: textColor,
            transition:
              "color 200ms var(--ease-out), transform 160ms var(--ease-out)",
          }}
          aria-label={isOpen ? t.nav.closeMenu : t.nav.openMenu}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          <motion.span
            animate={{
              transform: isOpen
                ? "translateY(8px) rotate(45deg)"
                : "translateY(0px) rotate(0deg)",
            }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="w-6 h-[2px] bg-current rounded-full origin-center"
          />
          <motion.span
            animate={{
              opacity: isOpen ? 0 : 1,
              transform: isOpen ? "scaleX(0)" : "scaleX(1)",
            }}
            transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
            className="w-6 h-[2px] bg-current rounded-full origin-center"
          />
          <motion.span
            animate={{
              transform: isOpen
                ? "translateY(-8px) rotate(-45deg)"
                : "translateY(0px) rotate(0deg)",
            }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="w-6 h-[2px] bg-current rounded-full origin-center"
          />
        </button>
      </motion.header>

      <MobileMenu isOpen={isOpen} onClose={() => setOpenPath(null)} />
    </>
  );
}

function DesktopNav({ pathname }: { pathname: string }) {
  const navRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { t, locale } = useLanguage();
  const [pill, setPill] = useState({ x: 0, width: 0, ready: false });

  useLayoutEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const measure = () => {
      const active = nav.querySelector<HTMLElement>("[data-active='true']");
      if (!active) {
        setPill((current) => ({ ...current, ready: false }));
        return;
      }
      setPill({
        x: active.offsetLeft,
        width: active.offsetWidth,
        ready: true,
      });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(nav);
    return () => observer.disconnect();
  }, [pathname, locale]);

  return (
    <nav
      ref={navRef}
      className="relative hidden h-9 overflow-hidden rounded-full border border-neutral-200/60 bg-neutral-100/90 p-1 backdrop-blur-md md:absolute md:left-1/2 md:flex md:-translate-x-1/2 md:items-center md:gap-1"
    >
      <motion.div
        aria-hidden
        initial={false}
        animate={{
          x: pill.x,
          width: pill.width,
          opacity: pill.ready ? 1 : 0,
        }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : {
                x: { type: "spring", stiffness: 450, damping: 35, mass: 0.6 },
                width: { type: "spring", stiffness: 450, damping: 35, mass: 0.6 },
                opacity: { duration: 0.15, ease: [0.23, 1, 0.32, 1] },
              }
        }
        className="pointer-events-none absolute top-1 left-0 z-0 h-[calc(100%-8px)] rounded-full border border-neutral-200/50 bg-white shadow-xs"
      />
      {NAV_LINKS.map((link) => {
        const isActive =
          link.href === "/"
            ? pathname === "/"
            : pathname === link.href || pathname.startsWith(`${link.href}/`);
        return (
          <Link
            key={link.href}
            href={link.href}
            data-active={isActive ? "true" : undefined}
            className="relative z-10 flex h-full items-center justify-center rounded-full px-3.5 text-xs font-medium tracking-tight transition-[color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 select-none"
            style={{
              color: isActive ? "#0a0a0a" : "#666666",
            }}
          >
            {t.nav[link.key]}
          </Link>
        );
      })}
    </nav>
  );
}

function MobileMenu({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const { t } = useLanguage();

  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = "";
      return;
    }
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);

  const handleNavigate = () => {
    document.body.style.overflow = "";
    onClose();
  };

  return (
    <div
      id="mobile-menu"
      data-open={isOpen ? "true" : undefined}
      aria-hidden={!isOpen}
      {...(!isOpen ? { inert: true } : {})}
      className="mobile-nav-overlay fixed inset-0 z-[99998] flex flex-col justify-between bg-[#0c0c0c] h-[100dvh] w-screen md:hidden pt-[calc(70px+env(safe-area-inset-top))] pb-[calc(20px+env(safe-area-inset-bottom))] select-none overflow-hidden"
    >
      <div className="mobile-nav-overlay__content flex flex-1 flex-col justify-between">
        <nav className="flex-1 flex flex-col items-center justify-center gap-4 px-6">
          {MOBILE_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={handleNavigate}
              tabIndex={isOpen ? 0 : -1}
              className="block text-center font-bold text-white tracking-tight text-2xl sm:text-3xl transition-colors duration-200 hover:text-emerald-400"
            >
              {t.nav[link.key]}
            </Link>
          ))}
        </nav>

        <div className="flex flex-col items-center gap-4 px-6">
          <LanguageToggle tone="dark" />
          <SlotButton
            href="/contact"
            onClick={handleNavigate}
            variant="secondary"
            size="md"
            className="w-full max-w-xs justify-center"
          >
            {t.nav.quote}
          </SlotButton>
        </div>
      </div>
    </div>
  );
}

