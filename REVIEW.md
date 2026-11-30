# Review pass 1 — the ten weakest visual points

Taken from full-page screenshots at 360 / 768 / 1440 / 1920 px of the first
complete build, compared against the ul.com and element.com captures.

| # | Weak point | Why it is weak | Fix |
|---|---|---|---|
| 1 | Services section on tablet (768–1023) collapsed to the phone layout — one narrow rail and a single column | The section that carries the page's signature moment had no composition at all between 768 and 1023 px | Added a third layout: portrait plate beside the object rail, 6/6 columns |
| 2 | The protocol band's headline (5 lines) fought the 3-item list for attention | Two large statements side by side, both shouting | Moved the deck under the headline, kept the list small, added a single quiet note line |
| 3 | Company description ran as a 12-line display sentence | One paragraph pretending to be a headline; it read as type-scaled noise | Introduced `.hp-lead` (a size step below the protocol band), narrowed measure to ~30ch, gave the section two factual sub-columns |
| 4 | Client logos left an empty hole in the last grid row | 14 images in a 5-column grid = 4 + 4 + 4 + 2, with blanks beside them | Switched to `auto-fit` columns, and gave the six unusable files (31–85 px wide) explicit text labels instead of blank cells |
| 5 | Fixed header stayed transparent after the hero | Invisible white nav links over light sections once scrolled | Header now switches to solid ink after 24 px of scroll, and the scrim fades out |
| 6 | Hero eyebrow read "Аттестат … · ГОСТ … · ДЕМОНСТРАЦИОННЫЙ МАКЕТ" as one long mono string | Crowded, and it pushed the legal label into an unimportant position visually | Split into two lines: the accreditation fact, then the demo label; tightened to two items on phones |
| 7 | A frosted-looking label pill sat on top of the illustration in the gallery | Border + translucency read exactly like the glassmorphism the brief forbids | Replaced with a bottom-anchored caption strip on a flat ink ground |
| 8 | Accent-on-white text hit 8.58:1 but the *small* labels were too pale (3.05–4.02:1) | Below AA for their size | Darkened numerals and notes to ≥4.5:1 (verified by script, see below) |
| 9 | Detail rows in the gallery had mixed link weights (underlined bold "Выбрать" vs plain "Подробнее") | Looked accidental; the two links are different actions but read as one pair | Kept the deliberate weight difference but aligned both to one baseline and one underline offset |
| 10 | Footer is unchanged from the previous design | The brief asks for header-through-footer | Deliberately kept: the footer carries legal text, cookie settings and addresses that must not drift. Only the ground colour was aligned to the new ink so the transition is seamless |

## Contrast check (script, WCAG 2.1 formula)

| Pair | Ratio | Verdict |
|---|---|---|
| muted `#565a61` on paper `#f6f5f1` | 6.35:1 | AA |
| muted on paper-deep `#eae7e0` | 5.61:1 | AA |
| small labels `#686b70` on paper | 4.61:1 | AA |
| note text `#565a61` on paper-deep | 5.61:1 | AA |
| accent `#0e4c66` on paper | 8.58:1 | AAA |
| ink `#0d141c` on paper | 16.98:1 | AAA |
| hero body `#d9d7d1` on ink | 12.87:1 | AAA |
| hero eyebrow `#a8c9d6` on ink | 10.57:1 | AAA |
| request body `#c9c6c0` on ink | 10.87:1 | AAA |

Text over photographs was checked on the rendered crops: the hero headline sits
on the darkest third of the image and, on top of that, on a bottom-anchored ink
gradient; the protocol statement sits on a 78–97 % ink veil over the image.

---

# Review pass 2 — fixes made after the second read of the screenshots

| # | Weak point | Fix |
|---|---|---|
| 1 | At 360 px the header packed logo + «Оставить заявку» + «Меню» into 40 px of slack | Compact CTA «Заявка» below 640 px, logo reduced to `h-7` there, full label returns at `sm` |
| 2 | «Наши преимущества» (a 4-column-sidebar layout) let the display headline run past its column and over the first list column at 1024–1920 | Section rebuilt as a two-column header band (headline + deck/CTA) with a 3-column numbered index below — measured: 0 px glyph overflow at all four widths |
| 3 | Six client names were set in body-ish semibold, which read like a caption accident next to real logos | Set in the mono label style, uppercase with tracking — reads as a deliberate text stand-in |
| 4 | Gallery panel stretched to the height of the tall plate, leaving a ~200 px empty gap under the CTA | Removed the `height:100%`/`margin-top:auto` hack; stage changed to a cinematic `4/3`; panel flows naturally |
| 5 | Switching object animated on first paint | Transitions now run only on a user-initiated change (`data-switching`), static render otherwise |
| 6 | Tablet and phone switchers kept a stale `aria-selected` after switching | Only the wide layout uses tabs; tablet/compact use `aria-pressed` + `data-tab-state`, and the script updates all three (verified at 390/768/1440) |
| 7 | A duplicated short label sat under the gallery intro | Removed |
| 8 | Inter (8 weights) was loaded and never used; JetBrains Mono 600 was unused | Removed — 12 woff2 files instead of 22, 5.1 MB `dist` instead of 5.5 MB |
| 9 | The gallery plate on desktop was a 5/6 portrait, so the section read as a card, not a film still | `4/3` at ≥1024 |

**Re-checked after these fixes:** glyph overflow (0 real cases at 360/768/1024/1440/1920),
first-load weight (360 px → 192–213 KB, 1440 px → 398 KB, 16 KB JS),
no-JS (15/15 panels, 10 figures, 9 form fields, one `h1`), reduced motion,
keyboard tab movement, copy fallback, deep link, and all nine other routes (200,
no overflow, no home header).
