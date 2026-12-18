# AIspy (plugin edition)

**A full UX, UI and IA review from your AI crew.**

AIspy runs a professional UX/UI/IA review of a live website or app, with an optional
market-localisation layer. Give it a product; it captures the pages, extracts the design system,
researches the market and benchmarks, runs three independent review lenses, and delivers a review
report, an IA analysis, a current-vs-proposed mock of the key screen and an index page, all styled
in the reviewed product's own design system.

This is the plugin-directory edition, in Markdown only. It works with two plugins:

- **aispy-review** (this one): the review workflow, scoping, the IA review, the templates and the
  reference examples.
- **agentic-design-standards** (Agentic Design Kit: design standards and reviews): the design
  skills the review calls, which hold its design standards. **Install it too**, from the plugin
  directory; if it's missing, the review says so and stops before it starts. In claude.ai, enable
  both.

It needs a browser tool that can set the viewport, run JavaScript in the page and take screenshots.

The full kit, with its capture and checking scripts, is on GitHub:
https://github.com/stevensmith-design/aispy-product-design-review. To use the scripts, run the review from a clone of
the full kit instead. This edition runs no code: it installs nothing and runs no scripts, including any in your workspace.

## Use

Ask Claude for a review: "Run a UX review of https://example.com". It asks for what it needs in one
batch, with defaults, and stops for your review three times: after the report and IA analysis,
after the mock spec, and after the mock. When the review is going out to others, it then builds the
index page and the final package.

## Example prompts

- "Run a UX review of https://example.com." A full review: report, IA analysis, a
  current-vs-proposed mock of the key screen and an index page (`product-review`).
- "Review https://example.com for shoppers in Japan." The same review with the
  market-localisation layer: local research, benchmarks and conventions (`product-review`).
- "We have brand guidelines (attached). Review https://example.com against them." Uses your
  guidelines and checks the live site for drift from them (`product-review`).
- "How many pages would a UX review of https://example.com be? What should we review first?"
  Scopes the site by page type, with a table to estimate from (`review-scoping`).
- "Audit the navigation and labels of https://example.com. Where do people get lost?" An
  information-architecture review on its own (`ia-review`).

## Troubleshooting

- **It says it needs the design kit.** Install or enable the `agentic-design-standards` plugin, then ask
  again.
- **It stops at the setup check.** A review needs a browser tool that can set the viewport, run
  JavaScript in the page and save screenshots (for example Claude in Chrome or a Playwright MCP
  server), and your OK to start separate agents for its independent review lenses. Connect the
  browser tool or say yes to the agents, then ask it to continue.
- **Pages behind a login.** Sign in yourself in the browser tool, then tell Claude. It never signs
  in for you, adds to a cart or enters personal or payment details.
- **It stopped and is waiting.** The three stops above are where you review the work. Reply with
  your changes, or say it's fine to go on.
- **Measurements done by eye.** This edition does the full kit's script steps with your browser
  tool and by hand, and the run log says so. For script-measured checks, run the review from a
  clone of the full kit.
- **Something else:** https://github.com/stevensmith-design/aispy-product-design-review/issues

## Examples

Two fictional packages set the standard. To stay within the directory's size limit this edition
carries part of each: from `examples/brolga/` (a full run's output on a fictional running-shoe
brand) the index, review report and IA analysis, and from `examples/mareo/` (the reference review
recreated on a fictional store) the mock and its spec. Each is included as its markup
(`.html.md`), and `skills/product-review/templates/layout-spec.md` describes in words how every
document looks, so a run needs no example images or web pages. To see
them rendered yourself: Mareo at https://stevensmith.dev/aispy/example, and both packages' source at
https://github.com/stevensmith-design/aispy-product-design-review/tree/main/examples.

Made by Steven Smith. More at https://stevensmith.dev/aispy. MIT licence; the examples are CC BY 4.0
(see each example's `LICENSE.md`).
