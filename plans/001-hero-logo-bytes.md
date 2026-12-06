# 001 — Cut hero client-logo bytes from 6.4 MB to under 200 KB

- **Status**: DONE
- **Commit**: a85c388
- **Severity**: HIGH
- **Category**: Performance (asset weight)
- **Estimated scope**: 2 files (1 script output folder, 1 component)

## Problem

The home hero renders a logo marquee. Eight brand PNGs are served as raw `<img>` with no resizing or format negotiation. Total **6,542 KB** for logos rendered between 36 px and 52 px tall. The first 16 of 32 nodes are `loading="eager"`, so they compete with the hero headline on first paint.

Current code, `components/sections/hero.tsx:6`:

```tsx
const CLIENT_LOGOS = [
  { name: "Caribeños", src: "/assets/LogosHero/Caribenos.png", invert: true },
  { name: "DN Express", src: "/assets/LogosHero/DnExpress.png" },
  { name: "Bufete Morgan JM", src: "/assets/LogosHero/JM.png" },
  { name: "Neon Party", src: "/assets/LogosHero/NeonParty.png" },
  { name: "Dra. Jeinnel Newball", src: "/assets/LogosHero/Newball.png" },
  { name: "Pollo Kerrico", src: "/assets/LogosHero/PolloKerrico.png" },
  { name: "Sazón Colombiano", src: "/assets/LogosHero/SazonColombiano.png" },
  { name: "Soda El Patty", src: "/assets/LogosHero/SodaElpatty.png" },
];
```

Current markup, `components/sections/hero.tsx:128`:

```tsx
{[...CLIENT_LOGOS, ...CLIENT_LOGOS, ...CLIENT_LOGOS, ...CLIENT_LOGOS].map((brand, i) => (
  <div key={i} className="group cursor-pointer flex items-center justify-center shrink-0 px-2 sm:px-4" title={brand.name}>
    <img
      src={brand.src}
      alt={brand.name}
      className={`h-9 sm:h-11 md:h-12 lg:h-13 w-auto max-w-[130px] sm:max-w-[160px] md:max-w-[190px] object-contain select-none pointer-events-none grayscale contrast-125 opacity-70 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-300 ${brand.invert ? "invert" : ""}`}
      loading={i < 16 ? "eager" : "lazy"}
    />
```

Measured sizes (bytes on disk):

| File | KB |
|---|---|
| `SodaElpatty.png` | 1,811 |
| `PolloKerrico.png` | 1,580 |
| `NeonParty.png` | 1,207 |
| `Newball.png` | 643 |
| `DnExpress.png` | 446 |
| `SazonColombiano.png` | 436 |
| `Caribenos.png` | 330 |
| `JM.png` | 89 |

The rendered box is at most 52 px tall (`lg:h-13`). At 2x that is 104 px. Every file is an order of magnitude larger than its slot.

## Target

- New folder `public/assets/LogosHero/opt/` with the same 8 file names, each resized so height is **216 px** (headroom above 2x of 104 px) preserving aspect ratio, saved as PNG with transparency. Target **≤ 40 KB each, ≤ 200 KB total**.
- `CLIENT_LOGOS` points at `/assets/LogosHero/opt/...`.
- Keep the 4x duplication (32 nodes) and the 48 s marquee exactly as is: with the original 4 copies, `translateX(-50%)` is two copies, so the loop stays seamless and the speed stays identical. Changing the copy count would require changing the duration.
- Every `<img>` gets explicit `width`/`height` from the optimized file and `decoding="async"`.

## Repo conventions to follow

- Public assets live under `public/assets/<group>/`; derived files go in a sibling `opt/` folder so originals stay available.
- `<img>` (not `next/image`) is the convention for the marquee because logos are tiny and inline; keep it.
- Tailwind classes for sizing, inline attributes for intrinsic dimensions. Exemplar of explicit dimensions: `components/sections/hero.tsx:134`.

## Steps

1. Create `public/assets/LogosHero/opt/` and run this script once from the repo root (Windows PowerShell, no new dependencies):

```powershell
Add-Type -AssemblyName System.Drawing
$src = Join-Path (Get-Location) "public/assets/LogosHero"
$dst = Join-Path $src "opt"
New-Item -ItemType Directory -Force $dst | Out-Null

Get-ChildItem $src -Filter *.png -File | ForEach-Object {
  $img = [System.Drawing.Image]::FromFile($_.FullName)
  $targetH = 216
  $scale = [Math]::Min(1, $targetH / $img.Height)
  $w = [int][Math]::Round($img.Width * $scale)
  $h = [int][Math]::Round($img.Height * $scale)
  $bmp = New-Object System.Drawing.Bitmap($w, $h)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $g.DrawImage($img, 0, 0, $w, $h)
  $bmp.Save((Join-Path $dst $_.Name), [System.Drawing.Imaging.ImageFormat]::Png)
  $g.Dispose(); $bmp.Dispose(); $img.Dispose()
}
```

2. Verify the output: every file in `opt/` must be ≤ 40 KB and the folder total ≤ 200 KB. If a file exceeds 40 KB, lower `$targetH` to 180 and re-run.

3. In `components/sections/hero.tsx:6`, change the 8 `src` values to `/assets/LogosHero/opt/<same-name>.png`. Do not change names, `invert`, or order.

4. In `components/sections/hero.tsx:134`, add the intrinsic size of the files you produced to each `<img>` as `width={…} height={…}` and add `decoding="async"`. Keep `loading={i < 16 ? "eager" : "lazy"}` and the entire `className` untouched.

5. Confirm no other file references the old paths:

```powershell
Select-String -Path (Get-ChildItem -Recurse -File app,components -Include *.tsx).FullName -Pattern "assets/LogosHero/(?!opt/)"
```

Expected: no matches (the regex ignores `opt/`).

## Boundaries

- Do NOT change the marquee keyframes, duration (48 s), copy count, gap, mask, or hover pause in `app/globals.css:249`.
- Do NOT convert the marquee to `next/image`; the explicit-size `<img>` is intentional.
- Do NOT delete the original PNGs.
- Do NOT touch `public/assets/LogosHero/Caribeños.png` (unused duplicate with a non-ASCII name).
- If a source file is missing or a logo looks cropped, STOP and report; do not invent a replacement.

## Verification

- **Mechanical**: `npm run build` succeeds. `Get-ChildItem public/assets/LogosHero/opt | Measure-Object Length -Sum` reports ≤ 210,000 bytes.
- **Feel check**: run `npm run dev`, open `/`:
  - The marquee still loops with no visible jump at the seam.
  - Logos are sharp at 1440 px wide, not blurry or pixelated.
  - Logo heights and gaps are visually identical to the previous version.
  - In DevTools > Network, filter `LogosHero`: every request is < 40 KB and the total transferred is under 200 KB.
  - Throttle to "Fast 3G": the hero headline paints before the marquee finishes.
- **Done when**: the Network panel shows ≤ 200 KB for all hero logos and the marquee is visually unchanged.

## Result (2026-12-02)

- `public/assets/LogosHero/opt/` created with the 8 logos at 216 px height, alpha preserved. Total **138,307 bytes** (was 6,542 KB); largest file 34,233 bytes.
- The PowerShell resize in step 1 hits a PowerShell overload bug: `[Math]::Min(1, $targetH / $img.Height)` binds to the `int` overload and truncates the scale to 0, so every bitmap is created 0x0. Fixed with `[double]` casts. Even at `targetH = 180` the System.Drawing PNG encoder produced 313 KB (5 files over 40 KB), so the encode step used the already-installed `sharp` (`palette: true, quality: 92, compressionLevel: 9, effort: 10`) at the plan's 216 px height. No new dependency.
- `hero.tsx`: 8 `src` values point at `opt/`, each `<img>` carries `width`/`height` from the produced file plus `decoding="async"`; `loading`, `className`, order, `invert`, 4x duplication and the 48 s marquee are unchanged.
- `about-content.tsx` also served the original PNGs (step 5 expected zero matches), so its 6 logo paths were repointed to `opt/`; its `next/image` sizing is untouched.
- `npm run build` passes (TypeScript included). Live check on `/`: 32 img nodes, all `opt/`, 16 eager + 16 lazy, 0 legacy refs, 0 U+00B7.

