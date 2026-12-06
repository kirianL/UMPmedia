# 005 — Stop the article TOC from forcing layout on every scroll event

- **Status**: DONE (2026-12-02)
- **Commit**: a85c388
- **Severity**: HIGH
- **Category**: Performance (layout reads / re-render)
- **Estimated scope**: 1 file (`news-detail-content.tsx`)

## Problem

The article table of contents recalculates section positions inside the scroll handler. Every scroll event runs a loop that calls `document.getElementById`, `getBoundingClientRect` (a forced layout read) and `window.scrollY`, then builds a new `Set` and writes state. There is no `requestAnimationFrame` guard, so on trackpads and high-refresh displays this can run several times per frame on a long article.

Current code, `components/pages/news-detail-content.tsx:136`:

```tsx
const handleScroll = () => {
  const triggerY = window.scrollY + 220;
  let currentActive = "";
  const completed = new Set<string>();

  for (let i = 0; i < tocItems.length; i++) {
    const item = tocItems[i];
    const el = document.getElementById(item.id);
    if (!el) continue;

    const top = el.getBoundingClientRect().top + window.scrollY;

    if (triggerY >= top) {
      currentActive = item.id;
      for (let j = 0; j < i; j++) {
        completed.add(tocItems[j].id);
      }
    }
  }

  // If at bottom of page, mark all completed
  if (
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 250
  ) {
    tocItems.forEach((it) => completed.add(it.id));
    if (tocItems.length > 0) {
      currentActive = tocItems[tocItems.length - 1].id;
    }
  }

  const nextActive =
    currentActive || (tocItems.length > 0 ? tocItems[0].id : "");
  setActiveSection((prev) => (prev === nextActive ? prev : nextActive));
  setCompletedSections((prev) => {
    if (prev.size === completed.size && [...completed].every((id) => prev.has(id))) {
      return prev;
    }
    return completed;
  });
};

window.addEventListener("scroll", handleScroll, { passive: true });
handleScroll();
return () => window.removeEventListener("scroll", handleScroll);
```

The handler itself is fine logically; the cost is structural: layout read + allocation per scroll event.

## Target

- Section offsets are measured **once after mount** and re-measured on resize and on article reflow (images loading), never inside the scroll handler.
- The scroll handler is wrapped in a single `requestAnimationFrame` gate; at most one update per frame.
- `completedSections` is derived by slicing the section list up to the active index instead of a nested loop building a `Set` per scroll.
- Behaviour is identical: active section at `scrollY + 220`, all sections marked complete at the bottom (within 250 px), no state write when nothing changed.
- `setActiveSection`/`setCompletedSections` still compare before writing.

## Repo conventions to follow

- `ResizeObserver` is already the convention for re-measuring (`components/layout/header.tsx:213`).
- Intersection/observer cleanup patterns: `components/sections/showcase.tsx:94`.
- Prefer refs and rAF over scroll listeners in this codebase (`components/providers/smooth-scroll.tsx`).

## Steps

1. In `components/pages/news-detail-content.tsx:478`, add an id to the article body so it can be observed for reflow:

```tsx
<div
  id="article-body"
  className="prose prose-neutral max-w-none text-neutral-700 leading-relaxed text-base sm:text-[17px] prose-p:my-5 prose-headings:font-black prose-headings:uppercase prose-headings:tracking-tight prose-headings:text-neutral-950 prose-a:text-emerald-700 prose-a:font-semibold hover:prose-a:underline"
  dangerouslySetInnerHTML={{ __html: processedHtml }}
/>
```

2. Replace the whole effect at `components/pages/news-detail-content.tsx:133-181` (from `useEffect(() => {` after the `completedSections` state through its closing `}, [tocItems]);`) with:

```tsx
  useEffect(() => {
    if (tocItems.length === 0) return;

    const offsets = new Map<string, number>();
    let rafId = 0;

    const measure = () => {
      offsets.clear();
      for (const item of tocItems) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        offsets.set(item.id, el.getBoundingClientRect().top + window.scrollY);
      }
    };

    const update = () => {
      const triggerY = window.scrollY + 220;
      let activeIndex = -1;

      tocItems.forEach((item, i) => {
        const top = offsets.get(item.id);
        if (top !== undefined && triggerY >= top) activeIndex = i;
      });

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 250;

      if (nearBottom) activeIndex = tocItems.length - 1;

      const nextActive = tocItems[Math.max(activeIndex, 0)].id;
      setActiveSection((prev) => (prev === nextActive ? prev : nextActive));

      const nextCompleted = new Set(
        tocItems.slice(0, Math.max(activeIndex + 1, 1)).map((it) => it.id)
      );
      setCompletedSections((prev) => {
        if (
          prev.size === nextCompleted.size &&
          [...nextCompleted].every((id) => prev.has(id))
        ) {
          return prev;
        }
        return nextCompleted;
      });
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        update();
      });
    };

    const onReflow = () => {
      measure();
      onScroll();
    };

    measure();
    update();

    const body = document.getElementById("article-body");
    const observer = body ? new ResizeObserver(onReflow) : null;
    if (body && observer) observer.observe(body);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onReflow);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onReflow);
    };
  }, [tocItems]);
```

Note the index semantics: previously, when `triggerY >= top` for item `i`, items `0..i-1` were completed and `i` was active. `slice(0, activeIndex + 1)` includes the active section in `completedSections`, which is what the previous bottom-of-page branch did for the last item. If the existing progress UI expects the active item **not** to be marked complete, change to `slice(0, Math.max(activeIndex, 0))` and keep the bottom branch inclusive by setting `activeIndex = tocItems.length - 1` (unchanged). Check the progress bar render before choosing; do not change its appearance.

3. Confirm the old handler is gone:

```powershell
Select-String -Path components/pages/news-detail-content.tsx -Pattern 'handleScroll|getElementById\(item\.id\).*getBoundingClientRect'
```

Expected: no matches (the only `getBoundingClientRect` left is inside `measure`).

## Boundaries

- Do NOT change the TOC markup, ordering, `scrollToSection`, the progress bar, or the mobile TOC.
- Do NOT replace this with `IntersectionObserver`; the rAF + cached-offset approach preserves the exact current thresholds.
- Do NOT add dependencies.
- Do NOT remove the bottom-of-page override.
- If `tocItems` can change without `article.content` changing (it cannot at this commit), STOP and report.

## Verification

- **Mechanical**: `npm run build` succeeds.
- **Feel check**: run `npm run dev`, open a long article such as `/news/<any-slug-with-h2s>`:
  - Scroll fast from top to bottom: the highlighted TOC entry matches the previous behaviour, including the final "all complete" state at the bottom.
  - In DevTools > Performance, record a 5 s scroll: the handler shows no `getBoundingClientRect`/`Recalculate Style` spikes; long tasks disappear.
  - Resize the window: positions re-measure and the active item stays correct.
  - Images inside the body finish loading: the active item does not drift (ResizeObserver re-measure).
  - `prefers-reduced-motion`: no change expected, TOC is not animated.
- **Done when**: scrolling a long article produces no layout reads inside the scroll handler and the TOC highlight sequence is unchanged.
