# Animation and performance plans — LandingPageUMPmedia

Audit of the public landing (home, portfolio, services, about, news, contact) against the `improve-animations` playbook (Emil Kowalski). Written at commit `a85c388`. Read-only audit: no source files were modified.

## Plans

| # | Title | Severity | Status | Files |
|---|---|---|---|---|
| 001 | Hero logo bytes 6.4 MB → <200 KB | HIGH | DONE | `hero.tsx`, `about-content.tsx`, `public/assets/LogosHero/opt/` |
| 002 | Showcase videos 27 MB → <8 MB, one playing | HIGH | DONE | `showcase.tsx`, `public/assets/videos/showcase/` |
| 003 | CTA bezel beam: no blur, paused off screen | HIGH | TODO | `cta-final.tsx`, `globals.css` |
| 004 | Header off the JS path, no per-frame scroll state | HIGH | TODO | `header.tsx`, `globals.css` |
| 005 | Article TOC: cached offsets + rAF | HIGH | DONE (2026-12-02) | `news-detail-content.tsx` |

## Recommended order

1. **001** first: pure asset swap, no behaviour change, biggest single win above the fold.
2. **002** next: needs FFmpeg, changes what plays but not layout.
3. **003** then: visual-equivalent paint fix; verify the beam still reads as a glow.
4. **004** and **005** are code-only and independent; run them in either order, one at a time.

Each plan is independent: no plan depends on another, and none touches another plan's files except `globals.css` (003 adds utility classes, 004 adds `.site-header`; both append, no conflict).

## Backlog (audited, not planned yet)

| Severity | Finding | Location |
|---|---|---|
| MEDIUM | Nav pill animates `width` (layout) and uses the `x` shorthand | `header.tsx:226` |
| MEDIUM | `prefers-reduced-motion` kills all feedback while Framer motion ignores it | `globals.css:315`, `hero.tsx`, `header.tsx` |
| MEDIUM | `button:active` with `scale(0.97) !important` overrides component press scales | `globals.css:201` |
| MEDIUM | Accordion animates `height` keyframes | `accordion.tsx:49`, `globals.css:73` |
| MEDIUM | `transition-all` on interactive elements | `clients-stats.tsx:81`, `cta-final.tsx:105`, `portfolio-content.tsx:115` |
| MEDIUM | Hover motion not gated by `(hover: hover) and (pointer: fine)` | `hero.tsx:137`, `showcase.tsx:126`, `team-teaser.tsx:64` |
| MEDIUM | `unoptimized` illustrations, 829 KB raw at 240-300 px | `why-ump.tsx:90` |
| MEDIUM | Page template starts at `opacity: 0.85` on every navigation | `template.tsx:9` |
| LOW | Team source PNGs total 7.1 MB | `public/assets/images/Team/` |
| LOW | Logo path draw at 0.9 s per load | `animated-logo.tsx:38` |
| LOW | Counters re-render React state every frame | `clients-stats.tsx:47` |
| LOW | Dead code (`isVisible`, `ScrollToTop`, `la-family`, `video-showcase`, `map.tsx`) and the middle dot U+00B7 in `equipment-showcase.tsx:156` | several |

## Missed opportunities (additive, not defects)

1. Finish or delete the half-built hide-on-scroll header (`header.tsx:43`).
2. Stagger the 6 mobile menu entries by 40 ms after the curtain reveal (`header.tsx:289`).
3. Crossfade the copy-email icon with the `slot-text` roll (`cta-final.tsx:110`).

## Already correct (do not "fix")

- `components/motion/tooltip.tsx`: trigger-aware `transform-origin`, 120 ms delay, 300 ms warm window, reduced-motion fade variant.
- Custom easing tokens, 40-80 ms stagger, `translate3d` marquee, Lenis disabled on touch and reduced motion.
- No `scale(0)` anywhere; reveals use `translate3d` + opacity.
