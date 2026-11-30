# REFERENCES.md — what ul.com and element.com actually do, and what it means for a small environmental testing lab

**Supersedes all earlier versions of this file.** The previous version explicitly skipped reference research; that is no longer true.

## How this was observed (and what is an estimate)

- **Viewed:** two full-page screenshots supplied by the client on 2026-11-30 —
  `www.ul.com_.png` (1000 × 8281 px) and `www.element.com_.png` (1005 × 8162 px).
  Both were sliced into ~1200–1400 px bands and read band by band at native pixels.
- **Not viewed:** live desktop 1440/1920 renders, real mobile 390/360 renders, hover/transition states, actual CSS. The screenshots are ~1000 px wide, i.e. **tablet-/small-laptop width**, and both sites had a floating cookie overlay in the UL capture.
- Every measurement below is therefore marked **[measured]** (pixel-measured from the screenshot) or **[est.]** (inferred by scaling, or typical implementation). Type sizes are quoted as *fractions of the 1000 px canvas* so they can be rescaled: the same design at 1440 px is ≈1.44× the numbers given.
- Colours are **[est.]** — sampled by eye from a lossy screenshot, not from CSS.
- **Cannot verify:** real hover states, focus rings, transition durations, mobile-specific layouts, breakpoints. Where I state a hover behaviour I say how I inferred it (usually a visible chevron/underline affordance or a known pattern), and I do not invent it.

---

## 1. UL Solutions (ul.com)

### 1.1 Grid and canvas
- Two different page widths coexist. The **hero and full-bleed image bands run edge to edge** (0 → 1000), while **content blocks sit on an inset grid with ~48 px side margins [measured]**, i.e. content ≈904 px inside a 1000 px canvas → ~90.4 % width. [est.] at 1440 this is ≈ 1300 px content with ~65–75 px gutters, consistent with a 12-column grid with generous outer margins.
- Cards use a **3-across row with ~16 px gaps [measured]** (48 px margins, three cards ~270 px wide, gaps 16–18 px). Rows continue past the right edge as a **carousel** (a 4th card is clipped). Partial-bleed carousels are used for: "solutions" cards, "industries" cards, "trust by the numbers" stats.
- Vertical rhythm is **very large**: [measured] section gaps of ~110–150 px between bands, and the oversized statement band (§1.4) is ~480 px tall with type alone. [est.] at 1440 this becomes ~160–210 px section padding. It is roughly 2–3× the density of a typical B2B site.

### 1.2 Header
- **One row, ~68 px tall [measured] at 1000 px** → [est.] ~72–76 px at 1440. Full-bleed dark bar (`#0B1B2B`-ish [est.]) that visually merges with the hero image below (the image starts at the header's bottom edge, no gap, no border).
- Left: logo lockup (icon + "Solutions" wordmark), ~150 px wide [measured].
- Centre-left: 4 nav items with chevrons for 3 of them (`Offerings ▾ Resources ▾ More ▾`), plus a bare `?`-style search circle icon.
- Right: a **region/selector control rendered as an outlined pill** (`🌐 US/EN ▾`), then a **filled pill CTA in brand red** ("Contact us") — pill radius is fully round, ~28 px on a ~44 px control [measured].
- **No sticky behaviour can be confirmed** from a single full-page capture (a sticky header appears once at the top). [est.] likely sticky with a solid background, because the hero is dark.
- **Nav is 4 top-level items plus a region selector.** Nothing else. The mobile menu is a hamburger (not visible in this capture, inferred from the width).

### 1.3 Hero
- **Composition: full-bleed photograph, ~460 px tall [measured] on a 1000 px canvas (≈46 % of width), i.e. a wide letterbox, not a full-viewport hero.** Text sits bottom-left-ish, on the left ~68 % of the width; the right side is left as image.
- The photo is **dark, cinematic, low-key**: a person in a dark server hall with warm light streaks. Headline sits on the *dark* part of the image.
- **Type scale:** headline "Trust earns market adoption" measures ~44 px cap-height on 1000 px → **font ≈56 px [measured]**, set in a tight geometric sans, weight ~700, tracking ~-0.02em, two lines max. [est.] at 1440: ~80 px.
- Sub-headline is a **bold 20 px [measured]** sentence on 1000 px (→ [est.] ~28 px at 1440), max 2 lines, ~55 characters per line — *not* a light grey paragraph.
- One CTA only: red pill, "Make your move", ~200 × 46 px [measured].
- **Contrast is achieved by a darkened image**, not by a scrim card or glass panel: the text simply sits where the photo is nearly black. There is a small circular control bottom-right of the hero (a pause/play or carousel control) — the hero is a rotating set.
- **No accreditation/requisite strip under the hero.** Instead an intermediate full-width statement band follows immediately.

### 1.4 The band that does the "wow"
- Directly under the hero: **a dark navy band with a single sentence set very large and centred-ish left** ("Innovate today. Seize tomorrow.") at ~40 px / bold [measured], with a red pill CTA aligned to the right on the same baseline. The band is mostly *empty space*. This is the single most transferable principle in either reference: **spend an entire screen-band on one sentence.**
- Later, the same device repeats with a huge left-aligned 4-line statement ("Move forward with your most trusted science-based safety, security and sustainability partner.") at ~52 px / 1000 px [measured], with a slightly blue-tinted dark background that differs from the neighbouring bands, and one pill button floating mid-right. Negative space on the right is deliberate; a faint diagonal light sweep is the only decoration.

### 1.5 Section order (UL, top to bottom)
1. Header
2. Full-bleed hero (rotating imagery)
3. Statement band + CTA
4. **Solutions carousel** — 3.2 cards visible, each a **dark photo card with a white heading, 2-line body and a text link** ("Discover how →"). Card radius ~10 px, images inside the cards, text over the image bottom.
5. **Quote/testimonial panel** — split card: left half a portrait photo bleeding to the card edge, right half a navy panel with a quotation mark, a 6-line quote, attribution (name + title) and a pill CTA.
6. "Meet the people behind the science" — **asymmetric portrait row**: one large square portrait (~440 px) plus three narrow vertical crops (~90 px wide, ~300 px tall) of other people. Heading + one-line deck on the left, red pill CTA on the right, same baseline. This crop-scale contrast (one big, three slivers) is the second most transferable idea.
7. Centred statement: "Where partnership accelerates progress" + one-line deck, with a **6-card carousel** below (icon-ish tiles with heading, 3-line text, circular arrow button) — cards are outlined, dark, thin 1 px border, radius ~10 px.
8. **Full-width huge-type statement band** with a single CTA (§1.4).
9. "Innovating with leaders across 35 industries" — heading, one-line deck, then a **3.2-card carousel of very tall dark cards** (~430 px tall) where the image is nearly black and the text sits at the bottom; "Explore industry →" link.
10. **"Certification center"** — an editorial 3-column block: a left column with heading + short text + red pill "Explore", then a 2×2 grid of text-only items (heading, 2 lines, blue "Learn more →"). No images, no cards, no borders. **This is the reference's best "services by object" analogue: an editorial index, not a card wall.**
11. "Trust by the numbers" — **a lighter navy band**, heading + deck on the left, red pill on the right, then 3+ huge numbers (~56 px [measured]) with a bold 20 px label and a small paragraph under each. Numbers are **plain text, static, not animated**.
12. Customer resources — 3 rounded dark cards, heading + text + link.
13. Two-column editorial: eyebrow ("THE CODE AUTHORITY®"), a 2-line 40 px heading, 3-line paragraph, red pill "Join us".
14. "Working for a safer world" — a 2-up of one outlined dark card + one filled navy card ("Our history"), then a 3-up row of outlined cards with circular arrow buttons.
15. Footer — very dark navy, **5 columns of links** (Careers / Help and Support / Contact Center / About Us / Choose a region + select), a bottom row with logo, ©, and legal links + 4 social icons. Radius on the whole footer block? No — square, full-bleed.

### 1.6 Type system
- One sans family throughout (UL's own geometric grotesque). **No serif, no mono.**
- Hierarchy is built almost entirely by **size + weight**, not by colour: 56 → 44 → 40 → 28 → 20 → 16 → 14 px [measured on 1000 px canvas].
- Headings are **tight-tracked, heavy (600–700), sentence case**; body is regular, ~16 px, line-height ~1.5.
- Eyebrows are rare, small-caps-ish, and coloured blue-grey — used at most twice per page.

### 1.7 Colour
- **Dark-first.** Base: near-black navy (`#08131F`–`#0B1B2B` [est.]). Secondary surfaces: navy `#102A43`-ish and steel blue `#1B4B6B`-ish for alternating bands.
- **One saturated accent: a red-pink (`#E8314B`–`#EE2A4C` [est.])**, used *only* for CTAs, and a very pale blue (`#7FA8C9` [est.]) for secondary links.
- Text on dark: pure white for headings, ~80 % white for body.
- **Zero gradients as UI**, zero glass, zero icon-grid. Images carry all the texture.

### 1.8 Buttons and hover states
- Two shapes only: **fully-rounded pill for primary** (red fill, white 15–16 px label, ~44–48 px tall, 24–32 px side padding) and **text link with "→"** for secondary.
- Outlined pill used once (region selector) — 1 px stroke, transparent fill.
- Hover: **not visible in a static capture**. [est.] fill darkens ~8 % and the pill scales nothing (no bounce); the "→" arrow on text links is the visible affordance and [est.] nudges 2–4 px right. Focus rings are not visible; [est.] a light outline.
- No button has an icon inside it except the chat bubble.

### 1.9 Mobile
- Not in the supplied capture. From the 1000 px render I can only say: at 1000 px the header is still full desktop, cards are still 3-across. [est.] the pattern is: hamburger, hero keeps its 46 % aspect with type dropping to ~32 px, carousels become 1.15-card peek, and the big statement bands stay full-bleed but drop to ~32 px type.

---

## 2. Element (element.com)

### 2.1 Grid and canvas
- **Same two-tier logic, more restrained:** hero full-bleed; content on a centred grid with **~20 px side margins [measured]** on a 1005 px canvas (≈96 %). [est.] at 1440 ≈ 1180–1240 px content, ~100 px gutters. Wider than UL, i.e. more "document", less "magazine".
- **2-up and 3-up with white gaps** are the only grids. Industry list is a **2-up of light-blue rounded rectangles**, ~490 px wide each with 20 px gaps [measured].
- Vertical rhythm is much **tighter than UL**: [measured] ~60–90 px between sub-blocks, with a handful of very tall "empty stage" bands (§2.4) that create the contrast. [est.] 80–120 px at 1440.

### 2.2 Header
- **One row, ~58 px tall [measured] on 1005 px** → [est.] ~64–72 px at 1440. White background, thin bottom hairline.
- Left: logo only (icon + lowercase "element"). Right: a **dark navy filled square search button** (not a circle, not a pill) plus a hamburger. **No inline navigation items at all at this width** — nav lives behind the hamburger. [est.] at ≥1200 px a horizontal nav appears; not visible here.
- CTA is *not* in the header; the hero carries the actions.

### 2.3 Hero
- **Full-bleed photographic band, ~390 px tall [measured] on 1005 px (≈39 %)** — shorter and lighter than UL's.
- **The image is a bright, desaturated lab scene (people in a lab, cooling tower) with a strong white-grey wash**, and the text sits in a **white/very light box that overlays the left ~68 % of the image**, with a thin outlined rule. So: *image + a plain light text panel*, no dark scrim, no glass.
- Above the headline: a small bold line ("Expert insights beyond the data. From routine to complex challenges.") at ~16 px [measured].
- Headline: **~36 px / 1005 px [measured], weight 800, tight, 3 lines**, in dark navy — *smaller than UL's and more "report cover" than "billboard"*.
- **Below the image, an overlapping white "task bar" sits flush across the full width**: "I'm trying to…  [See industries served] [Check your accreditations & approvals] [Find a lab near me]  →" with an orange chat button at the right end. It is a **utility strip, not decorative** — three flat, square-cornered, outlined buttons in a row, and it bridges the hero into the page. Radius 0–2 px. This is Element's single strongest idea for a services site: *name the visitor's task in their own words.*
- No other hero CTA. No dark overlay needed because the panel is light.

### 2.4 Section order (Element, top to bottom)
1. Header (logo + search + hamburger)
2. Full-bleed hero with overlaid light text panel
3. Overlapping utility task bar (3 flat outline buttons + chat)
4. **Lead statement**: one bold 2-line ~24 px sentence, then a paragraph inside a **box with a coloured left rule and hairline frame** — a document/quotation treatment, not a card.
5. **Industry tiles**: 2-up, pale-blue fill, heading left, small cut-out image right, **zero borders, radius ~4 px**. 9 tiles. (This is the closest analogue to "services by tested object".)
6. **Certification marks row**: heading + deck centred, then a horizontal strip of logos that **bleeds off both edges** (a self-scrolling marquee, [est.]).
7. **3-column text + one image**: a photo on the left (~440 px), three stacked items on the right, each with a **bold underlined heading** (Material Testing / Product Testing / Certification) + 2–3 line paragraph. No cards.
8. **"Unrivaled accreditations & approvals"** — a **full-bleed deep-navy band**, heading ~34 px, 2-line paragraph, an outlined "VIEW ACCREDITATIONS" button, then **one enormous orange ring graphic bleeding off the band** (a 780 px circle with a 130 px stroke) with a huge "1,000+" placed inside/over it. **This is their trust section, and its whole effect is scale + emptiness + one saturated ring.** Note: numbers and ring are decoration on a real claim; the number is real. For Altera the equivalent must be the real documents, not an invented count.
9. "Our Locations" — **centred heading**, one grey deck line, then a thin **vertical hairline rule** as a divider, then a **single centred column of 3 stats** (orange number ~34 px, navy label), each separated by hairlines. Extremely quiet.
10. "Find your nearest location" — centred heading + deck + a **solid orange rectangle button** (square corners, ~64 px tall, uppercase 13 px). A stub of a hairline box is drawn at the top-left as decoration.
11. **"Experts at your side"** — a **pale-blue full-bleed band**; heading, then a definition-list with hairline rules: big bold numbers (190+, 8,500+) with small grey labels, ending in a bold text line "World leading", then a paragraph and an outlined "VIEW ALL". Then **another enormous ring, this time green, bleeding off the bottom**.
12. Careers band (pale blue, centred heading + deck + orange rectangle button, lots of empty space above the button).
13. "What's new at Element" — a **select/accordion control** with a hairline frame, then a 2-column list of article headlines (uppercase, bold), 3-line summaries, dates, small orange arrow chips.
14. "Speak to our team of experts" — **three full-width horizontal bar buttons** (region name left, phone icon block on the left in bright green/teal, circular arrow right), very utilitarian, then a plain underlined link beneath.
15. Footer — **deep navy**, centred social icons, then **three accordion rows** (About Us / Services / Industries) in white with 1 px rules, then a **light-blue "Making tomorrow safer than today." block with a 3 px light-blue left rule**, then **two wide pale-blue action cards** ("Contact Our Expert Team Today", "Our labs and offices") each with a circular arrow, then a **white legal strip** at the very bottom (Cookies · Privacy · Terms · … · ©).

### 2.5 Type system
- One sans family (Poppins-like geometric [est.]). **No serif.** Headings are **very bold (700–800)** with slightly tight tracking; body is 16–17 px regular with **light-grey-blue ink (#4A5A75-ish [est.])** rather than near-black, on white.
- Hierarchy: 36 (hero) → 34 (band headings) → 24 (lead statement) → 20 (item headings) → 17 (body) → 13 (decks, buttons, uppercase labels).
- **Two typefaces' worth of contrast is not used** — contrast comes from weight (400 vs 800) and from uppercase-with-letterspacing for buttons/eyebrows (13 px, +0.04em [measured]).
- Buttons are **uppercase 13 px with wide tracking**, on square-cornered rectangles. Contrast this with UL's sentence-case pills — the type of button says a lot about the brand.

### 2.6 Colour
- **Light-first** with two dark "act breaks". Base white; pale blue `#DCEBF7`-ish [est.] bands; deep navy `#0C2340`-ish [est.] for the accreditation band and footer; body text is a desaturated navy-grey.
- **Two accents and they are used almost structurally:** orange `#F26522`-ish [est.] for primary actions and data, and a green/teal `#2DBE8D`-ish [est.] for phone icons and the second ring. Blue is the *base*, not the accent.
- **No gradients in UI.** The only saturated graphics are the two huge rings and small arrow chips.

### 2.7 Buttons and hover states
- **Four** button types, which is more than expected: (a) solid orange rectangle, uppercase 13 px, square; (b) outlined navy rectangle with 1–2 px stroke, uppercase; (c) pale-blue wide card-button with circular arrow; (d) navy bar-button with a coloured icon block.
- Hover: **not visible**. [est.] solid orange darkens; outlined fills navy; arrow circles shift 2 px. The visible affordances are the circular arrow and the underline on text links.
- **Text links are underlined, not pill-shaped** — a document-ish choice.

### 2.8 Mobile
- Not in the capture (both captures are ~1000 px). [est.] at 360–430 px: header collapses to logo + search + hamburger (already nearly there); the hero text panel becomes full-width; the utility task bar stacks into 3 full-width buttons; industry tiles become 1-up; both ring graphics get clipped to a quarter-arc; the 3 region bar-buttons stack; footer accordions remain accordions.

---

## 3. What both do that makes them feel expensive

1. **Full-bleed photographic bands with text placed on a genuinely calm part of the image** (UL: the near-black; Element: a light panel). Neither uses a scrim card.
2. **A small number of very large type sizes**, and *whole bands given to one sentence* — the empty space is the luxury.
3. **Two-tier grid**: edge-to-edge imagery alternating with a strict inset text grid. Nothing is "centred for safety".
4. **Deliberate scale contrast inside a section** (UL's one big portrait + three slivers; Element's normal content vs. a 780 px ring).
5. **One accent colour, used only for action** (UL red; Element orange). Everything else is the base.
6. **Alternating ground**: dark → light → dark. Both sites use ground colour as the main way to separate sections, *not* borders or cards.
7. **Editorial text indexes instead of card walls** where the content is a list of capabilities (UL's Certification center 2×2; Element's 3 underlined headings).
8. **Real numbers/claims only.** Both put their numbers in plain static type; neither animates anything.
9. **Buttons are a system of 2–4 shapes**, used consistently, with a text-link fallback everywhere else.

**What I will not borrow:** UL's dark SaaS-idiom card carousel, its quote/testimonial panel, its animated carousel dots; Element's huge decorative rings, its marquee strip, its stats bands. Altera has no verified numbers, quotes, people-grid or case studies, and the brief forbids fake data. Those devices are off the table — they are the parts that would require inventing content.

---

## 4. How each point applies to a small environmental testing lab (Altera)

Context: one lab, ~18 real services, 3 accreditation documents, 20 client logos, 2 real photos, no verified counts, no verified people portraits, Russian-language, must work without JS, must stay fast on mobile data.

| Principle from the references | Application to Altera's home page |
|---|---|
| Full-bleed image with text on the calm part | Hero = one full-width landscape (air + water + land). Headline bottom-left over the darkest, quietest zone; no scrim card. Mobile gets its own portrait crop with the calm zone at the bottom third. |
| A band given to one sentence | The protocols section: one very large Golos Text statement set on the natural-image ground, with the verified protocol sentence and its 3 benefits, nothing else competing. |
| Two-tier grid (bleed + strict inset) | Imagery bleeds; all text sits on one 12-col inset grid with a single max-width and a single gutter scale. |
| Scale contrast inside a section | Services: gallery image changes size/format vs. the service index — large plate on the left, typographic index on the right; on mobile the plate goes above a compact segmented switcher. Client logos: uniform optical sizing (no false scale contrast — logos are real). |
| One accent only for action | Deep blue accent taken from the imagery's water/sky, used only for buttons, active states and links. Everything else is ink / muted ink / hairlines / image. |
| Alternating ground dark → light | Header+hero dark; passport strip light; services light; protocols dark/immersive; accreditation light with real paper; advantages light-tinted; clients white; form + footer dark. No two neighbouring sections share a layout. |
| Editorial index instead of card walls | The 18 services are a typographic index grouped by tested object with a live search — never icon cards. «ГОУ и биотестирование» is a first-class object group, not a leftover. |
| Utility strip naming the visitor's task | Under the hero, the quiet requisites passport block (attestat number, ИНН/ОГРН, e-mail, phones, addresses) with copy buttons — the equivalent of Element's "I'm trying to…" but made of *facts*. |
| Trust section = scale + proof | The accreditation section uses the real attestat / prilozhenie / область аккредитации scans at their true pixel size (never upscaled), on a light "paper" ground, with the registry facts beside them. No invented "1,000+". |
| Type: few sizes, big jumps | Golos Text display sizes step hard (hero ≫ section ≫ body); body stays calm at one size with one line-height. JetBrains Mono reserved for the registry code and file names, as the earlier brief requires. |
| Buttons: small system | One primary (filled, square-ish, 2 px radius), one secondary (outlined/hairline), one text link with a rule. No pills, no glass. |
| Hover/focus only where it means something | Hover darkens the primary fill; index rows get a rule + accent marker; gallery gets an image cross-fade; focus gets a visible 2 px accent outline. Nothing fades in on scroll. |
| Motion: few and polished | Hero entrance (one), image transition in services (one), hover/focus states. All disabled under `prefers-reduced-motion`; all content visible with JS off. |
| Element's 2-up pale tiles | Not used as tiles. The tested-object switcher uses **text segments over a full-bleed image plate**, so object choice changes a big photograph — the signature moment the brief asks for — rather than a tile grid. |
