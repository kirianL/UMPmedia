# 003 — Stop the CTA bezel beam from repainting a 7000 px blurred layer forever

- **Status**: DONE (2026-12-02)
- **Commit**: a85c388
- **Severity**: HIGH
- **Category**: Performance (paint / compositing)
- **Estimated scope**: 2 files (`cta-final.tsx`, `globals.css`)

## Problem

The final CTA has two layers that spin forever behind the white card. Both are `-inset-[180%]` on a ~1300 px container, so each is roughly 7000 px square, one of them carries `blur-md`, and both carry `will-change: transform`. Two blurred conic gradients are rasterised and repainted every frame, at all times, even when the section is far off screen.

Current code, `components/sections/cta-final.tsx:33`:

```tsx
{/* Diffused Glow Beam (spreads through the entire gray bezel) */}
<div
  className="absolute -inset-[180%] pointer-events-none opacity-85 blur-md will-change-transform"
  style={{
    animation: "spin 15s linear infinite",
    background: "conic-gradient(from 0deg at 50% 50%, transparent 0deg, transparent 230deg, rgba(16, 185, 129, 0.25) 260deg, rgba(16, 185, 129, 0.85) 315deg, #10b981 345deg, #059669 358deg, transparent 360deg)"
  }}
/>

{/* Sharp Core Light Beam (travels directly through the bezel track) */}
<div
  className="absolute -inset-[180%] pointer-events-none opacity-95 will-change-transform"
  style={{
    animation: "spin 15s linear infinite",
    background: "conic-gradient(from 0deg at 50% 50%, transparent 0deg, transparent 250deg, rgba(16, 185, 129, 0.4) 280deg, #34d399 330deg, #10b981 350deg, #059669 358deg, transparent 360deg)"
  }}
/>
```

`filter: blur(12px)` (`blur-md`) on a rotating 7000 px layer is the expensive part, especially in Safari. The rotation is a compositor transform, but the blur forces a full re-raster every frame. It also depends on a `spin` keyframe from the Tailwind theme, which is not declared locally.

## Target

- Both layers keep their visual role (soft glow + crisp core) but the **blur is baked into the gradient stops**: remove `filter: blur()` and `will-change`.
- Layers are sized `inset: -25%` (a rotated conic from the centre only needs enough headroom to cover corners; the parent already has `overflow-hidden`).
- Animation is paused when the section is off screen.
- The keyframes and class live in `app/globals.css`, not in an inline `style` object, so Tailwind cannot tree-shake the keyframes away.
- Reduced motion: no rotation at all.

## Repo conventions to follow

- Motion keyframes and utilities live in `app/globals.css` in `@layer utilities` (exemplar: `.animate-marquee-smooth` at `app/globals.css:258`).
- Custom easing tokens already exist: `--ease-out`, `--ease-in-out`, `--ease-drawer` (`app/globals.css:64`).
- Sections use `IntersectionObserver` for playback (exemplar: `components/sections/about-teaser.tsx:13`).

## Steps

1. Add this utility block at the end of `@layer utilities` in `app/globals.css` (after `.animate-marquee-smooth:hover`, before the closing `}` of the layer at line 269):

```css
  /* CTA bezel beam: gradient already soft, no filter. Paused off screen. */
  .cta-beam {
    position: absolute;
    inset: -25%;
    pointer-events: none;
    transform: translate3d(0, 0, 0);
    animation: cta-beam-spin 15s linear infinite;
    animation-play-state: running;
  }

  .cta-beam--soft {
    opacity: 0.85;
    background: conic-gradient(
      from 0deg at 50% 50%,
      transparent 0deg,
      transparent 230deg,
      rgba(16, 185, 129, 0.18) 255deg,
      rgba(16, 185, 129, 0.45) 285deg,
      rgba(16, 185, 129, 0.7) 315deg,
      rgba(16, 185, 129, 0.35) 340deg,
      transparent 360deg
    );
  }

  .cta-beam--core {
    opacity: 0.95;
    background: conic-gradient(
      from 0deg at 50% 50%,
      transparent 0deg,
      transparent 250deg,
      rgba(16, 185, 129, 0.25) 275deg,
      #34d399 325deg,
      #10b981 348deg,
      #059669 358deg,
      transparent 360deg
    );
  }

  .cta-beam[data-paused="true"] {
    animation-play-state: paused;
  }

  @keyframes cta-beam-spin {
    from {
      transform: translate3d(0, 0, 0) rotate(0deg);
    }
    to {
      transform: translate3d(0, 0, 0) rotate(360deg);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .cta-beam {
      animation: none;
    }
  }
```

2. In `components/sections/cta-final.tsx`, add the imports and shell ref:

```tsx
import { useEffect, useRef, useState } from "react";
```

```tsx
export function CTAFinal() {
  const [copied, setCopied] = useState(false);
  const [beamPaused, setBeamPaused] = useState(false);
  const shellRef = useRef<HTMLDivElement>(null);
  const email = "fabian@ultimatemediaproductions.com";

  useEffect(() => {
    const el = shellRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setBeamPaused(!entry.isIntersecting),
      { rootMargin: "200px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
```

3. Attach the ref to the outer shell at `components/sections/cta-final.tsx:27`:

```tsx
<div
  ref={shellRef}
  className="relative p-2 sm:p-3 md:p-4 rounded-[2.2rem] sm:rounded-[2.8rem] md:rounded-[3.5rem] overflow-hidden bg-[#eaeae6] border border-neutral-300/80 shadow-[0_10px_35px_rgba(0,0,0,0.03)]"
>
```

4. Replace the two inline-style divs (`components/sections/cta-final.tsx:33-48`) with:

```tsx
<div
  className="cta-beam cta-beam--soft"
  data-paused={beamPaused ? "true" : undefined}
  aria-hidden
/>
<div
  className="cta-beam cta-beam--core"
  data-paused={beamPaused ? "true" : undefined}
  aria-hidden
/>
```

5. Confirm there are no remaining inline `animation: "spin` or `blur-md` in this file:

```powershell
Select-String -Path components/sections/cta-final.tsx -Pattern 'animation:|blur-md|will-change'
```

Expected: no matches.

## Boundaries

- Do NOT change the white inner card, copy, buttons, email pill, radii, or shadows.
- Do NOT remove `overflow-hidden` from the shell: it is what clips the beam to the bezel.
- Do NOT introduce a canvas, SVG filter, or new dependency.
- Do NOT keep the old `blur-md` "for safety"; the gradient stops are the blur now.
- If the visual result shows visible colour banding in the soft cone, add one more mid stop between 255deg and 315deg instead of reintroducing `filter`.

## Verification

- **Mechanical**: `npm run build` succeeds. In the built CSS, `@keyframes cta-beam-spin` exists exactly once.
- **Feel check**: run `npm run dev`, open `/`, scroll to "Creemos algo inolvidable":
  - The beam still travels around the bezel smoothly and the soft glow still reads as a glow, not a hard wedge.
  - In DevTools > Performance, record 5 s with the section in view: no long paint blocks per frame; the compositor layer is `cta-beam`, not a blurred raster.
  - Scroll away and record again: no paint from the section at all (paused).
  - Rendering panel > "Emulate prefers-reduced-motion: reduce": the beam is static and the card still looks finished.
- **Done when**: the beam animates identically, paints only while visible, and no `filter: blur` remains on the rotating layers.
