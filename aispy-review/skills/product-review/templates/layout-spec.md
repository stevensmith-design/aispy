# Layout and style spec

How the four documents look once rendered, written out so a render can be checked without
reference screenshots. The templates and `base.css` are the source; this file describes their
result and adds nothing new. If the two ever disagree, the templates win.

Check every document at **390 px** (phone) and **1440 px** (desktop).

## Shared frame (report, IA analysis, index)

From top to bottom:

1. **Back bar** (not on the index): full width, `--deep` background, white 13 px text, at least
   40 px tall. "← All deliverables" on the left; "DELIVERABLE n OF 3 · TITLE" in 12 px capitals
   on the right, hidden below 700 px.
2. **Cover**: full width, `--brand` background, white text, 64 px padding above and 48 px below.
   - Kicker: 13 px capitals, letter-spaced, 85 % opacity.
   - h1: one sentence stating the verdict or opportunity, 40 px (30 px below 860 px), weight 600,
     line height 1.35, at most 860 px wide.
   - Then a lead paragraph (at most 780 px), a 4-column `dl` of facts (2 columns below 860 px:
     12 px label at 70 % opacity over 14 px value), and the counts row (30 px numbers over 12 px
     labels). A status pill (12 px, white outline) only where the template has one.
3. **Section nav** (`nav.toc`): sticky at the top, page background, 1 px bottom border, 14 px
   links in `--text-2`. Wraps on desktop; below 700 px one line that scrolls sideways.
4. **Sections**: 64 px above each. Head: the number ("01", 13 px, `--text-2`, letter-spaced),
   then h2 at 30 px weight 600, then an optional lead at 18 px in `--text-2`.
5. **Footer** (`footer.doc`): 1 px top border, 13 px `--text-2`.

Content column: at most 1120 px wide, 32 px side padding (20 px below 700 px). Body text 16 px,
line height 1.8; paragraphs at most 780 px wide. The page is `--canvas`; cards, tables and panels
are `--surface` with a 1 px `--border` and `--r-md` corners.

Type scale: h1 40 · h2 30 · finding title 22 · h3 20 · body 16 · table 14 · h4 13 in capitals,
letter-spaced, `--text-2` · captions 13 · tags 12. Headings use weight 600; nothing heavier
except numbers in badges (700).

Colour meanings, the same in every document: `--issue` red = a problem, a finding number or a
marker; `--good` green = works well, a local example, a proposed addition; `--warn` = medium
priority; `--deep` = links, design proposals ("D" markers), dark panels. Never use a meaning
colour for decoration.

Japanese text: `word-break: auto-phrase`, strict line breaks, slightly wider letter spacing
(`--tracking-ja`). No line break inside a word or a product name.

## Review report

Sections in order: 01 About this review · 02 Summary by perspective · 03 What [market] shoppers
expect (localisation only) · 04 Findings · 05 Improvement directions · 06 Cross-check against
strong brands · 07 Next steps · 08 Appendix (A1 accessibility, A2 structure and method…).

- **About**: the screens reviewed as a grid of phone thumbnails (at least 130 px wide each,
  390:600 ratio, cropped from the top, captioned with page and device), then the tally: four
  equal cells in one bordered strip at most 640 px wide (34 px numbers; High in `--issue`,
  Medium in `--warn`), 2 × 2 below 560 px.
- **Summary**: one table row per perspective (name in bold with its local label, a one-line
  summary, then its findings as linked lines: red number, title, priority dot), then "Top
  priorities" as a numbered order list (3–5) and "What already works" as green-bordered panels.
- **Market facts**: a 3-column grid of figures with 1 px gaps (30 px number in `--deep`, 14 px
  label, 12 px source, a 13 px "so" line); one column below 860 px.
- **Findings**: a short "how to read a finding" box, then h3 group headings, then one card per
  main finding (12–15). Each card, top to bottom:
  1. Head: a 48 px square number badge (`--issue`, white 22 px bold) beside the title (22 px,
     states the problem plainly) and its tags (perspective with its local label, priority as a
     dotted pill in the priority colour, goal). The badge sits above the title below 860 px.
  2. Where: 13 px `--text-2`, "pages · devices".
  3. Why it matters: a bold lead-in, then the measured evidence and market data; a grouped
     finding lists what it covers as one-line bullets.
  4. Evidence: 1–4 annotated crops side by side (columns at least 240 px; `.wide` is 1.6 : 1),
     each shown at its own size, never taller than 520 px and never a full phone screen. A red
     outline round the problem and the finding number on its corner; no text on the image. A
     caption under each: marker, what it shows, page, device, date. One column below 700 px.
  5. Done right in [market] (High and Medium): a `--good-bg` box with a green capitals heading,
     1–3 local examples (crop, green ✓ marker, why it works, "Not to copy" in `--text-2`).
  6. Proposal: after a 1 px rule, a `--deep` capitals heading, concrete changes as bullets, then
     "Why it will work" and "Measure" lines at 14 px.
  7. "If HQ asks" (only when needed): 14 px, 2 px left rule.
- **Further findings**: a compact table, not cards: number in bold `--issue`, the finding in one
  line, where, priority dot, related finding, an optional thumbnail crop at most 240 px wide.
- **Directions, cross-check, next steps**: tables and `.grid2` panels. Cross-check verdicts are
  coloured words (holds green, mostly `--warn`, adjusted red).
- **By-page layout** (when chosen at intake): each page gets an h3 (24 px) and a two-column area,
  a sticky 300 px column of that page's annotated screens beside its findings (240 px below
  1000 px; below 760 px the screens become a sideways-scrolling strip above the findings).

## IA analysis

Sections in order: 01 Summary · 02 Navigation · 03 Page layout by type · 04 Heading hierarchy ·
05 Main paths by task · 06 Label audit · 07 IA findings · 08 Proposed structure · 09 Additional
findings · 10 Further notes. The cover's h1 is the structural verdict in one sentence; the counts
are task-path results.

- **Navigation**: three trees side by side (the client's, a strong local benchmark, the proposed
  one), one column below 960 px. Each tree is a bordered card at 13 px; nested levels are
  indented 16 px with a 1 px left rule; problems in `--issue`, additions in bold `--good`.
- **Page layout by type**: one card per key page type plus a local reference page. A legend of
  the five roles (decide, reassure, persuade, sell, navigate) as 14 px swatches, then bars: a
  160 px label column and a 38 px tall bar split into role-coloured segments in proportion to
  the measured section heights, with a 0–100 % axis below. Then the section list (name, role
  swatch, a 12 px position track, screens) and a 14 px "what it shows" line.
- **Heading hierarchy**: rows of level, heading text, visible or hidden (hidden in `--issue`,
  visible in `--good`), note.
- **Task paths**: 6–8 task cards. Each: an 18 px title, the path as a row of small step boxes
  joined by arrows (a failing step in `--issue` on `--issue-bg`, a good step in `--good` on
  `--good-bg`), a metric pill (taps or screens; red when bad, green when fine), evidence crops at
  most 320 px wide beside a note.
- **Label audit, IA findings, candidates**: tables. IA findings are numbered IA-1, IA-2… with
  group rows in `--tint` and the priority as coloured text; candidates are N1, N2… in bold red.
- **Proposed structure**: three columns of numbered section orders, one per key page type (one
  column below 860 px); a moved section in bold `--good` with a 12 px reason under it.

## Mock

Not the shared frame: a back bar, then a wide shell (at most 1320 px, 40 px top padding).

- **Header**: 12 px capitals meta line "PROPOSAL MOCK · PAGE · DEVICE", a 26 px h1 saying what the
  proposal does in one sentence, and a `--text-2` paragraph on what changed, what stayed and how
  to read the markers.
- **Stage**: three columns on desktop, 406 px · 406 px · the rest (at least 280 px), 32 px gaps.
  Below 1180 px they stack, centred, with the notes at most 620 px wide.
  1. **Current**: 12 px capitals label "CURRENT · LIVE, date", then a phone frame (406 × 860 px,
     8 px near-black border, 44 px corners, soft shadow) that scrolls inside. The full-page
     capture, with the fixed elements (chat button, sticky bar) overlaid where they really sit
     and labelled; markers on the problems as they are now.
  2. **Proposed**: label "PROPOSED", the same frame, the page rebuilt in the client's design
     system with real copy in the market's language. Markers sit on the changed elements.
     Anything without a marker is unchanged from the live page.
  3. **Notes**: label "WHAT CHANGED AND WHY", a show/hide markers toggle, then one note per
     marker in marker order: the badge (24 px, red for a report or IA finding, `--deep` for a
     design proposal "D1"), a 14 px bold change, a 13 px "now / then" explanation, the finding
     reference as a small pill, then a legend.
- **Markers**: rounded squares with a 2 px white ring, white bold 12 px, red for findings and
  `--deep` for design proposals. Every marker has a note and every note a marker.
- Below 700 px the frame becomes full width and 760 px tall, with a 6 px border.

## Index

Sections in order: cover (no back bar; h1 = the opportunity in one sentence) · 01 The
deliverables · 02 Four things to know first · 03 How to read the numbers and colours · 04 How
this review was made · 05 What this doesn't cover, and next steps.

- **Deliverables**: three cards in a row (one column below 960 px): a 16:10 thumbnail of the
  document's cover cropped from the top, then the step (12 px capitals), a 20 px title, what it
  answers, a short list and a footer row (reading time on the left, the "open" link in
  `--deep`). The whole card is the link.
- **Keys**: about four cards in two columns, each a bold 16 px conclusion over 15 px text and a
  12 px source line.
- **How it was made**: numbered process steps in a grid ("01", "02"… in 12 px), each ending in
  who did it: "● judgement" in `--deep` or "○ tool-assisted" in `--text-2`. Then the commitments
  row (4 columns with a 2 px `--deep` top rule) and the reviewer card.
- **Limits**: two panels, "NOT COVERED" and "SUGGESTED NEXT STEPS".

## Language switch and images

With a second language, a pill-shaped EN | 日本語 switch is fixed at the top right on every
document; the active language is filled `--deep`. Images open in a dark lightbox. In print the
nav, switch and back bar are hidden, and finding and task cards don't split across pages.

## Common render faults to look for

- A cover h1 that wraps to more than three lines on desktop: shorten it.
- Evidence crops shown as full phone screens, taller than 520 px, or with text drawn on them.
- A meaning colour used for decoration, or two priorities in the same colour.
- Japanese text broken mid-word, or a product name split across lines.
- Sideways scrolling on the page at 390 px (only the section nav and wide tables may scroll).
- Mock columns misaligned on desktop, or a marker with no note.
