# 004 — Take the header off the JS animation path and stop per-frame scroll state

- **Status**: TODO
- **Commit**: a85c388
- **Severity**: HIGH
- **Category**: Performance (main thread / paint) + purpose
- **Estimated scope**: 2 files (`header.tsx`, `globals.css`)

## Problem

`components/layout/header.tsx` runs a React state write on every scroll frame and animates three paint-heavy properties through Framer Motion on a fixed, full-width element.

Current code, `components/layout/header.tsx:50`:

```tsx
useMotionValueEvent(scrollY, "change", (latest) => {
  setIsScrolled(latest > 50);
});
```

Current animate block, `components/layout/header.tsx:79`:

```tsx
<motion.header
  initial={{ y: -80, opacity: 0 }}
  animate={{
    y: isOpen || isVisible ? 0 : -120,
    opacity: isOpen || isVisible ? 1 : 0,
    backgroundColor: isOpen ? "#0c0c0c" : isScrolled ? "#f6f6f3" : "transparent",
    borderColor: isScrolled && !isOpen ? "rgba(0,0,0,0.08)" : "rgba(0,0,0,0)",
    backdropFilter: isScrolled && !isOpen ? "blur(0px)" : "blur(0px)",
  }}
  transition={{
    y: { duration: 0.3, ease: [0.23, 1, 0.32, 1] },
    opacity: { duration: 0.2 },
    backgroundColor: { duration: 0.4, ease: [0.32, 0.72, 0, 1] },
    borderColor: { duration: 0.3, ease: [0.23, 1, 0.32, 1] },
    backdropFilter: { duration: 0.3, ease: [0.23, 1, 0.32, 1] },
  }}
  style={{
    borderBottomWidth: "1px",
    borderStyle: "solid",
    transform: "translate3d(0, 0, 0)",
    willChange: "transform",
  }}
```

Additional facts:

- `backdropFilter` evaluates to `blur(0px)` in **both** branches: dead work that still forces a backdrop root on the fixed header.
- `backgroundColor` and `borderColor` are animated by Framer (requestAnimationFrame + paint), not by the compositor.
- `isVisible` and `lastScrollYRef` (`components/layout/header.tsx:43-48`) are never used: `setIsVisible` is never called with `false`, so the header never hides. The `useEffect` at line 46 only writes `lastScrollYRef.current`, which nothing reads.
- The entrance (`y: -80`, `opacity: 0`) ignores `prefers-reduced-motion`.

## Target

- Scroll state is updated **only when crossing the 50 px threshold**, through a passive listener and a ref guard. No `useScroll`, no `useMotionValueEvent`.
- Background and border colour live in CSS keyed on `data-scrolled` / `data-open`, with `transition: background-color 300ms var(--ease-out), border-color 300ms var(--ease-out)`.
- Framer animates only `y` and `opacity` (compositor properties), and the entrance is skipped under reduced motion.
- No `backdrop-filter` key, no inline `transform`/`willChange`.
- Dead state and ref are deleted.

## Repo conventions to follow

- Easing tokens are `--ease-out` (`app/globals.css:64`) and the drawer curve `--ease-drawer` (`app/globals.css:66`).
- State-by-attribute styling already exists: `.mobile-nav-overlay[data-open="true"]` (`app/globals.css:282`). Mirror that pattern.
- Press feedback and transitions are declared in CSS, not JS, across the codebase.

## Steps

1. In `app/globals.css`, add this block immediately **before** `.mobile-nav-overlay` (line 271):

```css
/* Fixed header: colour changes are CSS-only so scrolling stays off the React path. */
.site-header {
  border-bottom: 1px solid transparent;
  transition:
    background-color 300ms var(--ease-out),
    border-color 300ms var(--ease-out);
}

.site-header[data-scrolled="true"] {
  background-color: #f6f6f3;
  border-bottom-color: rgba(0, 0, 0, 0.08);
}

/* Must come after [data-scrolled] so the open menu always wins. */
.site-header[data-open="true"] {
  background-color: #0c0c0c;
  border-bottom-color: transparent;
}
```

2. In `components/layout/header.tsx:5`, drop `useScroll` and `useMotionValueEvent` from the import:

```tsx
import { motion, useReducedMotion } from "framer-motion";
```

3. Replace lines 31-52 (state, `useScroll`, `isVisible`, `lastScrollYRef`, both effects at 46-52) with:

```tsx
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const scrolledRef = useRef(false);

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
```

Keep the existing `useMemo` for `pageThemeColor` and the `activeThemeColor` / `textColor` / `logoColor` lines that follow. Delete `const [isVisible, setIsVisible] = useState(true);` and `const lastScrollYRef = useRef(0);` entirely.

4. Replace the `<motion.header>` opening tag and its `animate`/`transition`/`style`/`className` props (`components/layout/header.tsx:79-109`) with:

```tsx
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
```

5. Confirm nothing else reads the removed values or the removed animate keys:

```powershell
Select-String -Path components/layout/header.tsx -Pattern 'isVisible|lastScrollYRef|backdropFilter|useScroll|useMotionValueEvent|willChange'
```

Expected: no matches.

## Boundaries

- Do NOT touch `DesktopNav`, the pill spring, the mobile menu, the hamburger bars, `SlotButton`, or the theme-color effect.
- Do NOT implement hide-on-scroll in this plan. `isVisible` is deleted, not completed; that is a separate decision.
- Do NOT move the header out of `position: fixed` or change its z-index/padding.
- Do NOT change the page background (`#f6f6f3`) or dark-mode tokens.
- If the header is used outside the `(landing)` layout, STOP and report; the colour rules assume the light landing surface.

## Verification

- **Mechanical**: `npm run build` succeeds. In DevTools, the header's computed style has `backdrop-filter: none` and no inline `transform` attribute beyond what Framer sets.
- **Feel check**: run `npm run dev`:
  - Scroll slowly through the 50 px boundary: background and bottom border cross-fade once, with no flicker or jump.
  - Open the mobile menu while scrolled: header turns `#0c0c0c`; close it: it returns to `#f6f6f3`.
  - With React DevTools Profiler recording, scroll the full page: the Header commits **twice** (down across 50, up across 50), not once per frame.
  - Enable "Emulate prefers-reduced-motion: reduce" and hard reload: the header is visible immediately, without sliding.
  - The desktop nav pill still slides between links exactly as before.
- **Done when**: scrolling produces no per-frame Header commits, the colour change is a single CSS transition, and reduced-motion users get a static header.
