# IMAGE_MANIFEST.md — every image on the redesigned home page

**Status of this page: LOCAL DESIGN PRESENTATION ONLY.** Nothing here is for
publication. Every photographic item below is **demo only — replace or clear
rights before launch**, and that is recorded as a **launch blocker** at the end
of this file.

---

## 1. How the photographs were produced

- **Tool:** the built-in image-generation tool available in this session
  (not a paid service; I did not connect anything new).
- **Session limit:** 10 generations per turn. I used all 10: 3 hero candidates,
  1 portrait hero, and 6 subject images. The “protocols” image is the unused
  test render from the first probe, cropped — no thirteenth generation was
  possible in the same turn.
- **Native output size: 1408 × 768 px** (one portrait: 768 × 1376 px).
  **This is below the brief's target of “hero at least 2880 px wide” and
  “service images at least 1600 px wide”.** The tool cannot produce those
  dimensions, so **I have deliberately not upscaled anything** and have capped
  the display width at the native pixel width instead (§4). This is the
  “report it and reduce the display size” path from the brief, not silent
  upscaling.
- **Base style applied to every prompt, verbatim:**
  > photorealistic editorial nature photography, soft overcast natural light,
  > muted cool palette with deep blue accents, fine realistic texture, calm
  > composition, no people, no objects made by humans, no text, no logos, no
  > watermark
- **Constraints honoured:** no people, no lab staff, no lab rooms, no
  equipment or instruments, no sampling in progress, no vehicles, no client or
  industrial sites, no documents, protocols, certificates, seals, logos, text or
  recognisable places. Nothing depicts this laboratory, its work or its results.
- **Selection:** hero C was chosen from three candidates (A: floodplain, B:
  river bend under conifers, C: misty lake with reed bed and dark calm left
  field). C had the calmest dark area exactly where the headline sits and the
  most convincing atmosphere/water/land layering. A and B were rejected for a
  busier foreground and, in A's case, banding in the cloud gradient.
- **No real photograph was altered with generative tools.**

### Files kept out of the published folder

`design-sources/home-images/` holds the PNG masters plus small WebP previews of
the two rejected hero candidates (`hero-a.webp`, `hero-b.webp`) and the chosen
one (`hero-c-chosen.webp`) for review. This folder is design material, not a
site asset.

---

## 2. Photographic images on the page

All paths below are in `public/media/home/`. “AI-generated” applies to every
row. Every row is **demo only — replace or clear rights before launch**.

### 2.1 Hero

| File (derivatives) | Prompt (subject + composition, on top of the base style) | Native | Display |
|---|---|---|---|
| `hero-{640,960,1280,1408}.{avif,webp}` | Air, water and land in one frame: a still lake occupying the lower half, a dark strip of reeds and soil at the very bottom, and a dissolving atmosphere above in which low cloud and mist merge with the far shoreline; extremely soft gradients of grey and blue; almost empty left side reserved for a headline; wide cinematic framing, quiet and monumental, no sun, no lens flare. | 1408 × 597 (cropped from 1584 × 672) | Full-bleed, 100vw, capped at 1408 px; `fetchpriority=high`, `decoding=sync` |
| `hero-mobile-{480,768}.{avif,webp}` | Vertical portrait composition: still lake in the lower half with dark reed stems and wet soil at the bottom edge, a misty forested shoreline across the middle, large soft grey sky in the upper half; the top 45 % quiet, low-contrast and dark enough for white headline text. | 768 × 1376 | Full-bleed on screens < 768 px |

### 2.2 Tested objects (services gallery)

| File | Prompt subject | Native | Placement |
|---|---|---|---|
| `air-{640,1000,1408}` | Sky and atmosphere only: layered stratus cloud with a low band of soft grey haze across the lower third, subtle blue-grey tonal steps, no horizon objects, diffuse and quiet. | 1408 × 768 | “Воздух и выбросы” |
| `water-{640,1000,1408}` | Extreme close macro of a still water surface: fine concentric capillary ripples, tiny suspended particles catching light, a thin thread of reflected pale sky, shallow depth of field into deep blue-grey darkness. | 1408 × 768 | “Вода и стоки” |
| `soil-{640,1000,1408}` | Macro of a freshly exposed soil profile: distinct strata from dark humus through compacted brown clay to pale mineral subsoil, crumbly aggregate structure, roots, fine mineral grains, cool damp earth tones. | 1408 × 768 | “Почва и отходы” |
| `physical-{640,1000,1408}` | Abstract natural texture: wind-formed ripples in fine wet sand, parallel curved ridges with soft shadow between them, cool blue-grey cast, no graphic lines, pure physical texture. | 1408 × 768 | “Шум и физические факторы” |
| `other-{640,1000,1408}` | Macro of a still pond surface at a reed bed: thin green reed stems out of dark water, fine bubbles and a ring of motes just under the surface, shallow focus, quiet and alive. | 1408 × 768 | “ГОУ и биотестирование” |

### 2.3 Protocols band

| File | Prompt subject | Native | Placement |
|---|---|---|---|
| `protocols-{640,1000,1408}` | Cinematic wide view of an untouched wetland at dusk: dark water reflecting a narrow band of pale sky, reed beds and low scrub in silhouette, heavy layered cloud, deep blue cast, almost monochrome. | 1408 × 588 (cropped from the first test render) | Background of the protocol section, under a 78–97 % ink veil |

### 2.4 Captions

Every generated image is captioned on the page as **“Демонстрационный макет ·
иллюстративное фото”** (hero label + an unobtrusive caption on each plate).
No caption claims the laboratory, its staff, its equipment or its results.

---

## 3. Real, unmodified material

| Item | Source | Handling |
|---|---|---|
| Accreditation attestat scan | `altera/assets/06_Attestat_RA.RU.21NE76_10.07.2025-85eed9c0.png`, exported to `public/media/docs/attestat-424.{avif,webp}` | Unchanged, **not upscaled** (native 424 × 300, displayed ≤ 424 px). Real document. |
| Annex to the attestat | `altera/assets/07_Prilozhenie_RA.RU.21NE76_10.07.2024-3afcc761.png` → `prilozhenie-212.{avif,webp}` | Unchanged, native 212 × 300, displayed at 92–112 px wide. Real document. |
| Accreditation scope, title page | `altera/assets/08_oa_23.02.2026-409e4b5d.jpg` → `oa-425.{avif,webp}` | Unchanged, native 425 × 300. Real document. |
| 14 legible client logos | `altera/assets/09`–`28` → `public/media/clients/*.avif` → `public/images/clients/logo-*.webp` | Unchanged, no recolour, no upscaling, displayed ≤ 46 px tall against native 50 px. |
| 6 illegible client logos | `09_agrosila` (73 × 50), `14_elastokam` (71 × 50), `15_gazprom` (85 × 50), `17_kamaz` (31 × 50), `18_kamgesenergostroi` (58 × 50), `24_sov-nknh1` (51 × 50) | **Shown as text labels, not as images.** Upscaling them would be a false claim of quality; the originals are still listed on the page with their names. |

### Photographs deliberately **not** used

| File | Why |
|---|---|
| `04_himicheskiy-analiz-vozduha-15fbc4a0.jpg` (899 × 506) | Generic third-party lab interior with stock framing. Rights unconfirmed, and the brief forbids implying it is this laboratory's facility. |
| `05_zamer_shuma-06f26d7d.jpg` (899 × 674) | Shows a **testo 815** sound meter displaying 84.2 dB(A) in a **German** bottling plant (readable German machine label). Using it would depict another facility's measurement as this laboratory's work. Rights unconfirmed. |

Both remain in `altera/assets/` untouched and are available if rights are later confirmed — they belong in the “about the laboratory” sections, not the hero, and not as proof of results.

---

## 4. Display sizes, weights and loading

- Derivatives: AVIF (quality 60) + WebP (quality 76), three widths each, all
  generated from the PNG master by downscaling only.
- `public/media/home/` totals **2.6 MB** for all 48 files; the largest single
  file is `soil-1408.webp` at 260 KB (full per-file table in §4.1 below).
- Heroes: **not** lazy-loaded (`fetchpriority=high`, `decoding=sync`), with a
  separate portrait file for phones via `<picture>`.
- Everything below the fold: `loading="lazy"`, `decoding="async"`, explicit
  `width`/`height` to reserve space.
- The gallery plate and its switcher sit in the same DOM for all three
  layouts; the active object is preselected before first paint, and
  **inactive plates are never fetched until they are needed** (lazy), so the
  initial payload carries one object image, not five.
- Because the native width is 1408 px, at a 1920 px viewport the hero is
  capped at 1408 px and its picture is centred/covered rather than stretched to
  a synthesised 1920 px file.


### 4.1 Полный список файлов-производных (`public/media/home/`)

| Файл | Размеры в srcset | AVIF, КБ | WebP, КБ |
|---|---|---|---|
| `hero-640` | 640 px | 12 | 12 |
| `hero-960` | 960 px | 24 | 25 |
| `hero-1280` | 1280 px | 38 | 40 |
| `hero-1408` | 1408 px | 44 | 47 |
| `hero-mobile-480` | 480 px | 37 | 36 |
| `hero-mobile-768` | 768 px | 80 | 82 |
| `air-640` | 640 px | 3 | 4 |
| `air-1000` | 1000 px | 5 | 8 |
| `air-1408` | 1408 px | 7 | 13 |
| `water-640` | 640 px | 7 | 9 |
| `water-1000` | 1000 px | 13 | 17 |
| `water-1408` | 1408 px | 18 | 27 |
| `soil-640` | 640 px | 75 | 75 |
| `soil-1000` | 1000 px | 151 | 156 |
| `soil-1408` | 1408 px | 249 | 260 |
| `physical-640` | 640 px | 21 | 25 |
| `physical-1000` | 1000 px | 40 | 51 |
| `physical-1408` | 1408 px | 64 | 85 |
| `other-640` | 640 px | 32 | 35 |
| `other-1000` | 1000 px | 55 | 61 |
| `other-1408` | 1408 px | 79 | 93 |
| `protocols-640` | 640 px | 17 | 16 |
| `protocols-1000` | 1000 px | 36 | 36 |
| `protocols-1408` | 1408 px | 65 | 64 |

---

## 5. Licence and provenance — doubts to clear

- The image-generation tool's output was produced inside this session and I
  could not read its licence terms or storage policy from inside the sandbox
  (no outbound access to the provider). **Treat provenance as unverified.**
- The client-confirmed framing was that this is a **local design presentation
  only**, never published, and that **rights are not confirmed**.
- Therefore: every generated file is marked demo-only, and the page carries a
  visible label saying so on the first screen.

---

## 6. Launch blockers

1. **All AI-generated imagery** — replace with commissioned photography, or
   clear rights and re-generate at ≥ 2880 px for the hero and ≥ 1600 px for the
   subject images (see `IMAGE_PROMPTS.md` for drop-in prompts and sizes).
2. **Client logos** — publication of the 14 shown logos needs written
   permission from each client; 6 files need proper vector originals.
3. **The two real photographs** — rights unknown; do not publish until
   confirmed, and never as evidence of this laboratory's premises or results.
4. **Document scans** — 424 px and 212 px are below print quality; request
   higher-resolution originals for the viewer.
