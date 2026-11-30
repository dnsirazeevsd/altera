# IMAGE_PROMPTS.md — ready-to-use prompts and sizes

The images currently on the page are placeholders for a local presentation.
When real photography is available, use the briefs below instead. Base style is
identical for every image — paste it first, then the subject line.

## Base style (prepend to every prompt)

> Photorealistic editorial nature photography, soft overcast natural light,
> muted cool palette with deep blue accents, fine realistic texture, calm
> composition, no people, no objects made by humans, no text, no logos, no
> watermark.

## Hard constraints for every image

No people, no lab staff, no laboratory rooms, no equipment, instruments or
glassware, no sampling in progress, no vehicles, no client or industrial sites,
no documents, protocols, certificates, seals or logos, no legible text, no
recognisable places. Nothing may look like proof of this laboratory's
facilities, work or results. Do not upscale; shoot or generate at the target
size.

## 1. Hero — desktop

- **Target:** 2880 × 1200 px minimum (2× for a 1440 px-wide display band),
  AVIF + WebP, ≤ 220 KB for the 1440 w variant.
- **Final file:** `public/media/home/hero-2880.avif` / `.webp`
  (then update the `srcset` widths in `src/data/home.ts`).
- **Composition:** wide natural landscape combining air, water and land. The
  left 45 % must be calm and low-contrast so the H1 sits there in white; the
  horizon should sit in the lower third; no bright specular highlights in the
  left half.
- **Prompt:** *A wide natural landscape where air, water and land meet: a still
  river or lake surface in the lower half, a dark strip of reeds and wet soil
  along the bottom edge, a misty shoreline dissolving into layered cloud in the
  upper half; the left half of the frame open, calm and uncluttered for a
  headline; deep blue-grey tones, fine grain, quiet and monumental, no sun.*

## 2. Hero — mobile (separate composition, not a crop)

- **Target:** 1200 × 1500 px minimum.
- **Final file:** `public/media/home/hero-mobile-1200.avif` / `.webp`.
- **Composition:** the top 45 % quiet and dark for the headline; the subject
  lives in the lower half.
- **Prompt:** *Vertical portrait composition of a misty lake: dark reed stems
  and wet soil at the very bottom edge, a forested shoreline in soft fog across
  the middle, a large diffuse grey sky filling the upper half; the upper part
  low-contrast and dark enough for white text; deep blue-grey, fine grain.*

## 3. Tested-object images (five)

- **Target:** 1600 × 1200 px each (single 2× asset is enough; the plate is at
  most 640 px wide on desktop).
- **Final files:** `air-1600`, `water-1600`, `soil-1600`, `physical-1600`,
  `other-1600`.
- **Prompts**
  - **Air:** *Sky and atmosphere only: layered stratus cloud with a low band of
    soft haze across the lower third, subtle blue-grey tonal steps, no horizon
    objects, diffuse and quiet.*
  - **Water:** *Extreme macro of a still water surface: fine capillary ripples,
    tiny suspended particles catching light, a thread of reflected pale sky,
    deepening into blue-grey darkness at the edges.*
  - **Soil:** *Macro of a freshly exposed soil profile: dark humus at the top
    through compacted clay to pale mineral subsoil, crumbly aggregate structure,
    fine roots and mineral grains, cool damp earth tones.*
  - **Physical factors:** *Abstract natural texture of wind-formed ripples in
    fine wet sand, parallel curved ridges with soft shadow, cool blue-grey cast,
    no graphic lines, no waveforms, no readings.*
  - **ГОУ / биотестирование:** *Macro of a still pond surface at a reed bed:
    thin green stems rising out of dark water, fine bubbles and motes suspended
    just below the surface, shallow focus, quiet and alive.*
- **Notes:** the “physical factors” image must stay purely textural — no
  instrument dials, no waveform charts, no dB values.

## 4. Protocol band

- **Target:** 2560 × 1000 px, heavily veiled in the layout (78–97 % ink), so it
  can be a slower, darker image.
- **Final file:** `public/media/home/protocols-2560`.
- **Prompt:** *Cinematic wide view of an untouched wetland at dusk: dark water
  reflecting a narrow band of pale sky, reed beds and low scrub in silhouette,
  heavy layered cloud, deep blue cast, almost monochrome, no sun.*

## 5. Optional real photography (only with confirmed rights)

If the laboratory wants its own premises shown, commission these and place them
**only** in the “about the laboratory” area, never in the hero and never next to
result claims:

1. Sampling on site — 2400 × 1600, landscape.
2. Sample preparation bench, hands and glassware only — 2400 × 1600.
3. The laboratory facade or entrance with signage — 1600 × 2400, portrait.

Label them as the laboratory's own photographs only once rights and captions
are approved.
