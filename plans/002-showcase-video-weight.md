# 002 — Bring the showcase videos from 27 MB to under 8 MB and play one at a time

- **Status**: DONE (2026-12-02)
- **Commit**: a85c388
- **Severity**: HIGH
- **Category**: Performance (media)
- **Estimated scope**: 5 files (4 encoded videos, 1 component)

## Problem

`components/sections/showcase.tsx` autoplays four looping WebM files as soon as they intersect the viewport. They are full-length edits, not card loops:

| File | Size | Dimensions | Duration | Bitrate |
|---|---|---|---|---|
| `Presentacion1.webm` | 16.05 MB | 1276x720 | 109.0 s | 1.18 Mbps |
| `Presentacion2.webm` | 5.14 MB | 1276x720 | 38.3 s | 1.07 Mbps |
| `publicidad1.webm` | 4.41 MB | 1280x720 | 32.1 s | 1.10 Mbps |
| `Podcast .webm` | 1.41 MB | 1920x1080 | 9.1 s | 1.23 Mbps |
| **Total** | **27.01 MB** | | | |

Current playback, `components/sections/showcase.tsx:94`:

```tsx
useEffect(() => {
  if (!containerRef.current) return;
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        videoRef.current?.play().catch(() => {});
      } else {
        videoRef.current?.pause();
      }
    },
    { rootMargin: "150px" }
  );
  observer.observe(containerRef.current);
  return () => observer.disconnect();
}, []);
```

Current markup, `components/sections/showcase.tsx:119`:

```tsx
<video
  ref={videoRef}
  src={project.video}
  loop
  muted
  playsInline
  preload="metadata"
  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
/>
```

Problems: (a) 109 s of footage is downloaded to show a silent loop in a card; (b) four videos start within one viewport, so four decoders run at once (iOS can black-frame or refuse the fourth); (c) no `poster`, so the card is an empty `bg-neutral-900` box until the first frame arrives.

## Target

- Four **10 s** silent loops at 1280x720, two codecs each: H.264 MP4 (`crf 30`, `faststart`) and VP9 WebM (`crf 34`). Each MP4 ≤ 2 MB, each WebM ≤ 2 MB. Keep `Podcast` at its current 9.1 s length but re-encode to the same budget.
- One JPEG poster per card at 1280x720.
- Files live in `public/assets/videos/showcase/`:
  - `presentacion-1.mp4` / `.webm` / `.jpg`
  - `podcast-1.mp4` / `.webm` / `.jpg`
  - `publicidad-1.mp4` / `.webm` / `.jpg`
  - `presentacion-2.mp4` / `.webm` / `.jpg`
- Playback: exactly **one** video plays at a time. A card claims playback when at least 60% of it is visible; claiming pauses the previous owner. Videos never autoplay when `prefers-reduced-motion: reduce` matches; the poster remains.
- `preload="none"`, explicit `poster`, `<source>` order WebM then MP4, `loop muted playsInline disableRemotePlayback`.

## Repo conventions to follow

- Section media lives in `public/assets/videos/`; grouped derivatives go in a subfolder, like `public/assets/LogosHero/opt/` in plan 001.
- The IntersectionObserver pattern with `rootMargin: "150px"` is already used in `components/sections/about-teaser.tsx:13`; this plan replaces it in the showcase only.
- FFmpeg 8.1 is installed (`ffmpeg` and `ffprobe` are on PATH). Do not add npm dependencies.

## Steps

1. Create the output folder:

```powershell
New-Item -ItemType Directory -Force public/assets/videos/showcase | Out-Null
```

2. Encode the four loops. Run each pair and the poster. `-ss 3 -t 10` skips intros/slates; adjust `-ss` per file only if the first second is black (check the poster). Do not exceed `-t 10` for `Presentacion1`, `Presentacion2` or `publicidad1`. `Podcast` has no `-ss`/`-t` (keep all 9.1 s).

```powershell
# presentacion-1 (109 s source, take 10 s)
ffmpeg -y -ss 3 -t 10 -i "public/assets/videos/Presentacion1.webm" -vf "scale=1280:-2:flags=lanczos,fps=30" -c:v libx264 -profile:v high -crf 30 -preset slow -pix_fmt yuv420p -movflags +faststart -an "public/assets/videos/showcase/presentacion-1.mp4"
ffmpeg -y -ss 3 -t 10 -i "public/assets/videos/Presentacion1.webm" -vf "scale=1280:-2:flags=lanczos,fps=30" -c:v libvpx-vp9 -crf 34 -b:v 0 -row-mt 1 -an "public/assets/videos/showcase/presentacion-1.webm"
ffmpeg -y -ss 1 -i "public/assets/videos/showcase/presentacion-1.mp4" -frames:v 1 -q:v 3 "public/assets/videos/showcase/presentacion-1.jpg"

# podcast (9.1 s source, full length)
ffmpeg -y -i "public/assets/videos/Podcast .webm" -vf "scale=1280:-2:flags=lanczos,fps=30" -c:v libx264 -profile:v high -crf 30 -preset slow -pix_fmt yuv420p -movflags +faststart -an "public/assets/videos/showcase/podcast-1.mp4"
ffmpeg -y -i "public/assets/videos/Podcast .webm" -vf "scale=1280:-2:flags=lanczos,fps=30" -c:v libvpx-vp9 -crf 34 -b:v 0 -row-mt 1 -an "public/assets/videos/showcase/podcast-1.webm"
ffmpeg -y -ss 1 -i "public/assets/videos/showcase/podcast-1.mp4" -frames:v 1 -q:v 3 "public/assets/videos/showcase/podcast-1.jpg"

# publicidad-1 (32 s source, take 10 s)
ffmpeg -y -ss 3 -t 10 -i "public/assets/videos/publicidad1.webm" -vf "scale=1280:-2:flags=lanczos,fps=30" -c:v libx264 -profile:v high -crf 30 -preset slow -pix_fmt yuv420p -movflags +faststart -an "public/assets/videos/showcase/publicidad-1.mp4"
ffmpeg -y -ss 3 -t 10 -i "public/assets/videos/publicidad1.webm" -vf "scale=1280:-2:flags=lanczos,fps=30" -c:v libvpx-vp9 -crf 34 -b:v 0 -row-mt 1 -an "public/assets/videos/showcase/publicidad-1.webm"
ffmpeg -y -ss 1 -i "public/assets/videos/showcase/publicidad-1.mp4" -frames:v 1 -q:v 3 "public/assets/videos/showcase/publicidad-1.jpg"

# presentacion-2 (38.3 s source, take 10 s)
ffmpeg -y -ss 3 -t 10 -i "public/assets/videos/Presentacion2.webm" -vf "scale=1280:-2:flags=lanczos,fps=30" -c:v libx264 -profile:v high -crf 30 -preset slow -pix_fmt yuv420p -movflags +faststart -an "public/assets/videos/showcase/presentacion-2.mp4"
ffmpeg -y -ss 3 -t 10 -i "public/assets/videos/Presentacion2.webm" -vf "scale=1280:-2:flags=lanczos,fps=30" -c:v libvpx-vp9 -crf 34 -b:v 0 -row-mt 1 -an "public/assets/videos/showcase/presentacion-2.webm"
ffmpeg -y -ss 1 -i "public/assets/videos/showcase/presentacion-2.mp4" -frames:v 1 -q:v 3 "public/assets/videos/showcase/presentacion-2.jpg"
```

3. Check the budget. Every MP4 must be ≤ 2.0 MB and every WebM ≤ 2.0 MB:

```powershell
Get-ChildItem public/assets/videos/showcase | Select-Object Name, @{n='MB';e={[math]::Round($_.Length/1MB,2)}}
```

If a file exceeds 2 MB, raise `-crf` by 2 (MP4) or 4 (WebM) and re-run that file only. Do not lower resolution below 720p.

4. In `components/sections/showcase.tsx:20`, change `ProjectItem` and the four entries to:

```tsx
interface ProjectItem {
  title: string;
  category: string;
  description: string;
  videoMp4: string;
  videoWebm: string;
  poster: string;
}

// each entry, e.g.:
{
  title: "Review • Panasonic HC-X Series",
  category: "Presentación de Producto",
  description: "Demostración técnica de equipo profesional, tomas de detalle y producción audiovisual con estándar broadcast.",
  videoMp4: "/assets/videos/showcase/presentacion-1.mp4",
  videoWebm: "/assets/videos/showcase/presentacion-1.webm",
  poster: "/assets/videos/showcase/presentacion-1.jpg",
},
```

Map the remaining three in this order: `Podcast` → `podcast-1`, `publicidad1` → `publicidad-1`, `Presentacion2` → `presentacion-2`.

5. Replace the markup at `components/sections/showcase.tsx:119` with:

```tsx
<video
  ref={videoRef}
  poster={project.poster}
  loop
  muted
  playsInline
  disableRemotePlayback
  preload="none"
  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
>
  <source src={project.videoWebm} type="video/webm" />
  <source src={project.videoMp4} type="video/mp4" />
</video>
```

6. Replace the observer effect with a single-owner registry. Put this above `ShowcaseVideoCard`:

```tsx
let activeVideo: HTMLVideoElement | null = null;

function claimPlayback(el: HTMLVideoElement | null) {
  if (!el) return;
  if (activeVideo && activeVideo !== el) activeVideo.pause();
  activeVideo = el;
  el.play().catch(() => {});
}

function releasePlayback(el: HTMLVideoElement | null) {
  if (el && activeVideo === el) {
    el.pause();
    activeVideo = null;
  }
}
```

Then inside `ShowcaseVideoCard`, replace the effect body with:

```tsx
useEffect(() => {
  const container = containerRef.current;
  const video = videoRef.current;
  if (!container || !video) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
        claimPlayback(video);
      } else {
        releasePlayback(video);
      }
    },
    { threshold: [0, 0.6, 1] }
  );
  observer.observe(container);
  return () => {
    observer.disconnect();
    releasePlayback(video);
  };
}, []);
```

Note: `rootMargin` is removed so a card cannot claim while only 150 px is peeking. Keep `useEffect`, `useRef` imports.

## Boundaries

- Do NOT touch `components/sections/about-teaser.tsx` (its 1.3 MB video is out of scope).
- Do NOT delete the original four WebM files in `public/assets/videos/`.
- Do NOT add `autoPlay`; playback must stay observer-driven.
- Do NOT change titles, categories, descriptions, card markup, or Tailwind classes outside the `<video>` element.
- If FFmpeg reports a missing codec, STOP and report; do not substitute a different encoder.

## Verification

- **Mechanical**: `npm run build` succeeds. `Get-ChildItem public/assets/videos/showcase -Filter *.mp4 | Measure-Object Length -Sum` is ≤ 8,400,000 bytes.
- **Feel check**: run `npm run dev`, open `/`, scroll to "Producciones que dejan huella":
  - Each card shows its poster immediately, never a black box.
  - Only one video plays at a time while scrolling; the previous one pauses.
  - The loop restarts with no flash and the trimmed segment is not a black frame.
  - In DevTools > Network, filter `.mp4`/`.webm`: total transferred for the four cards is under 8 MB, and nothing loads before the section is approached.
  - Enable "Emulate prefers-reduced-motion: reduce" and reload: posters show, no video plays.
  - Throttle to "Fast 3G": the first card loops before the second card starts downloading.
- **Done when**: scrolling the grid never has more than one playing video, no card shows a black placeholder, and the four loops total under 8 MB.
