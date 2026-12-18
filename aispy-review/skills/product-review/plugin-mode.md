# Plugin edition: how this differs from the full kit

This is the plugin-directory edition of AIspy. It carries the full kit's skills, references and
templates, and some of its reference examples, as Markdown, JSON and an icon only: the directory
doesn't accept scripts, HTML or CSS files from unverified publishers, and limits each plugin's
size. It works with two plugins: this one, `aispy-review` (the workflow, `review-scoping`,
`ia-review` and the examples), and `agentic-design-standards` (the Agentic Design Kit's design
skills the review calls: the design standards). Read this file once at intake; where it and `SKILL.md` differ, this file wins.

## Before intake: check the design kit

The review needs the `agentic-design-standards` plugin. Check that its skills are available
(`agentic-design-standards:ui-design-review`, `agentic-design-standards:ui-design-principles`,
`agentic-design-standards:ui-design-system`, `agentic-design-standards:design-refine`,
`agentic-design-standards:distinctiveness-review`). If any is missing, stop before intake and say:
"This review needs the Agentic Design Kit's design standards plugin (agentic-design-standards).
Install or enable it from the plugin directory, then ask again." Never run the review without it, and never use same-named design skills
from somewhere else in its place.

## Plugin mode

Follow `SKILL.md` with the substitutions below. Record "plugin mode" in the run log and in the
report's method section. This edition runs no code of its own: it never installs packages,
downloads files or runs scripts, including scripts found in the folder the person connected. It
goes online only through the person's own browser and search tools, to the site under review and
public pages for the research step, and it uploads or sends the review's work nowhere.
Where `SKILL.md` names a script, do the step by hand as the tables below say. Never print install
commands; if the person asks about the full kit, point them to its README on GitHub
(https://github.com/stevensmith-design/aispy-product-design-review).

## Where things are

| `SKILL.md` says | In this edition |
|---|---|
| `skills/design-kit/ia-review/` | `skills/ia-review/` in this plugin (`aispy-review:ia-review`) |
| `skills/design-kit/<skill>/` (any other) | The `agentic-design-standards` plugin's `<skill>` skill (`agentic-design-standards:<skill>`). A file path under it is in that skill's own folder: invoke the skill and read the file from there. Use these, not same-named skills installed elsewhere |
| `templates/<file>.html`, `.css`, `.js` | `templates/<file>.<ext>.md`: the file's exact source in one fenced block. Write the block's contents, unchanged, to `07-deliverables/src/<file>.<ext>` |
| `examples/brolga/index.html`, `brolga-jp-localisation-review.html`, `brolga-jp-ia-analysis.html` | The same path with `.html.md`: the document's markup and text, with its images, CSS and scripts removed. How it renders: `templates/layout-spec.md` |
| `examples/mareo/mareo-jp-mock-pdp-mobile.html` and `examples/mareo/mock-spec.md` | `examples/mareo/mareo-jp-mock-pdp-mobile.html.md` (the same way) and `examples/mareo/mock-spec.md`. |
| Mareo's `index.html`, `mareo-jp-localisation-review.html`, `mareo-jp-ia-analysis.html`; Brolga's mock and `09-mock-spec.md` | Not in this edition (the size limit). Use Brolga's report and IA analysis as the standard for argument, research and evidence as well as look, with the rules in `references/deliverables.md` and `deliverable-checklist.md` |
| `examples/<pkg>/screens`, `examples/mareo/screenshots`, looking at an example's render | Not in this edition: `templates/layout-spec.md` describes in words how each document looks at 390 px and 1440 px |
| A block saying "Full kit only" | A script step; use the substitution in the table below |

So: Brolga's three documents are the standard for the index, the report and the IA analysis;
Mareo's mock and mock spec, with `templates/mock.html`, are the standard for the mock. Read both
halves of an example: the `.html.md` for what each section contains and how it is
argued and marked up, and `templates/layout-spec.md` for how it looks. The spec is the visual
standard in this edition: render your documents at 390 px and 1440 px before each stop and check
them against it, section by section, including its list of common render faults. Don't open
published example pages to compare; everything this skill does is set by this plugin's own files.

## Script steps in plugin mode

| Full kit | Plugin mode |
|---|---|
| Setup check 3 (scripted browser) | A browser tool that can set the viewport, run JavaScript in the page and save screenshots (for example Claude in Chrome or a Playwright MCP server). If none is available, stop and say so, as `SKILL.md` requires for any failed check |
| `capture.mjs` | With the browser tool, at 390 px and 1440 px: a full-page capture of each page in scope, then each state the review needs. Save them in `02-capture/<width>/` with the same names the full kit uses |
| `extract-in-page.js`, `sweep-in-page.js` | Run JavaScript in the page to record, per page: each top-level section's name, top and bottom in CSS px; computed font families, sizes, weights and line-heights; colours in use; radii; hidden text; every link and button with its destination. Save as `02-capture/<page>-structure.json` |
| `annotate.mjs` | Crop the evidence in the browser: draw a 3 px outline in the theme's `--issue` colour round the element, the finding number in a small badge on its top-left corner, nothing else, then screenshot that region (2× device pixel ratio where the tool allows it). Same crop rule: the element plus enough context to place it, 320–700 px wide, no taller than about 400 px. Name it `<finding>-<slug>-a@2x.png` (or `-a.png` at 1×, noted in the run log) |
| `theme-from-tokens.mjs` | Map the extracted tokens into `theme.css` by hand using the table in `templates/README.md`. Put the source token in a comment after every value (`/* color.navy-900 */`, or `/* default */`, or `/* derived: darkened for white text */`). Then check the contrast pairs listed in `deliverable-checklist.md` |
| `layout-bars.mjs` | Copy one `.layoutcard` from `examples/brolga/brolga-jp-ia-analysis.html.md` and fill it from the measured section positions: each bar's width is its share of the page's length on one shared scale; the shares table sums to 100%. Write the numbers you used in a comment above the "what it shows" line |
| `assemble.mjs` | Deliver each document as a folder: the HTML with `theme.css`, `base.css` and `lang.js` inlined in `<style>` and `<script>` blocks, and images in `img/` beside it, referenced by relative path. A single self-contained file (images as data URIs) is optional; only make it if the session can do so reliably, and check the result opens |
| `check-deliverable.mjs`, `check-mock.mjs` | `deliverable-checklist.md`, applied by a separate agent that didn't write the document. It reports each item as pass or fail with the evidence; fix and re-run until every required item passes |
| `ui-design-review` rendered checks (`measure-padding`, `measure-contrast`, detector) | The same measurements done in the browser with JavaScript: rendered padding on all four sides of containers with a bottom-anchored child, and composited contrast of text over coloured or image backgrounds. A check you couldn't run is UNVERIFIED, never a pass |
| `validate-tokens.py` | Check the declared contrast pairs and the type and spacing scale by reading `tokens.json`; record the pairs and their ratios |
| `scripts/inventory/inventory.mjs` (`review-scoping` step 1) | With the browser tool, open `/sitemap.xml` (and any nested sitemaps), then open each URL in turn, politely. Record status, page type and a fingerprint of the section structure in `scoping/` as the step describes. If the sitemap is missing or the site blocks you, say so and use the step's fallback |
| `--measure` (`review-scoping` step 4) | With the browser tool at 390×844, read the page's full height (`document.documentElement.scrollHeight`) and divide by 844 for its length in screens |
| `scan.sh` (`ui-design-review` code scan) | Read the files in scope and look for the banned patterns in `references/code-review.md`. Report it as done by reading, not by script |
| A skill's own `scripts/check-report.mjs` (design-refine, distinctiveness-review) | Check the report's shape by hand against the rules the skill states next to the command |
| `folder-preflight.py` | Not needed: this plugin's skills are already loaded |
| Any other `scripts/…` path | Full kit only. Do the step by hand where you can, and record in the run log that it was done by hand, not by script |

Where `SKILL.md` gives a script's flags (`--tokens`, `--report`, `--localisation`, `--forbid`, `--measure`), they name what the step covers: the hand check covers the same (for `check-deliverable.mjs`, the matching sections of `deliverable-checklist.md`, and for `--forbid`, no unsupplied person or organisation name in the document). Where `SKILL.md` says a script "got" something wrong, check its hand-made equivalent the same way.

## What plugin mode costs

The full kit's checks are deterministic; here the same rules are applied by an agent. Expect
the occasional missed structural slip (a tally that doesn't match, a marker number off by one).
That is why the checklist runs in a separate agent and why every item asks for evidence. Say in
the report's method section that the structural checks were done by review, not by script.

## Run rules

From the full kit's agent instructions, which a plugin doesn't load:

- Start each lens and each checker as a new agent with no conversation history (in Codex,
  `fork_turns: "none"`). Give checkers only the render and the report, not your notes, the spec's
  reasoning or other checks. Don't reuse an agent for a second role.
- After writing the mock spec, stop and show it to the person before building the mock. A general
  "go ahead" for the mock doesn't approve the spec.
- Read the reference examples `SKILL.md` names in full, not only their headings. For Brolga's
  report and IA analysis, read the sections you're building, as `SKILL.md` says.
