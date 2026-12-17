# AIspy design kit (plugin edition)

**The design standards behind AIspy reviews.**

This plugin holds the design skills that AIspy's review calls: what good UI looks like, how to
check it, and how to judge a whole product. The `aispy-review` plugin needs it and installs it
for you. You can also use these skills on their own, for example to review screens you're building.

## Skills

- `ui-design-principles`: the UI rulebook (`references/rules.md`) and quick rules, loaded before
  building or judging a screen.
- `ui-design-review`: reviews finished screens, screenshots or rendered HTML against the rulebook,
  including checks on the rendered page.
- `ui-design-system`: extracts, creates or audits a product's design system.
- `design-refine`: whole-product critique (purpose, decision support, trust, brand feel) and
  focused refinements.
- `distinctiveness-review`: an independent check that a design doesn't look generic.
- `design-build`: one shared reference the others read.

The information-architecture review (`ia-review`) is part of the `aispy-review` plugin. Where a
skill here hands structure or navigation work to `ia-review`, that needs `aispy-review` installed;
without it, say the IA check wasn't run.

## Example prompts

- "Review this screenshot against good UI practice." (`ui-design-review`)
- "Extract the design system from https://example.com." (`ui-design-system`)
- "Critique this product page: does it build trust and help people decide?" (`design-refine`)
- "Does this design look generic? Run a distinctiveness review." (`distinctiveness-review`)

## Notes

These skills are a copy of the Agentic Design Kit's, bundled for AIspy (see `PROVENANCE.md`).
Where a skill mentions a script, that script is part of the full kit on GitHub and not of this
edition: do the step by hand and say it was done by review, not by script.

Full kit and source: https://github.com/stevensmith-design/aispy-product-design-review.
Issues: https://github.com/stevensmith-design/aispy-product-design-review/issues

Made by Steven Smith. More at https://stevensmith.dev/aispy. MIT licence (see `LICENSE` and
`NOTICE.md`).
