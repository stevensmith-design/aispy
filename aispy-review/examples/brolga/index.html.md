# index.html

The markup and text of `examples/brolga/index.html`, with its embedded images, CSS and scripts removed. How it renders: `skills/product-review/templates/layout-spec.md`.

```html
<!DOCTYPE html>
<html lang="en" data-doc="index">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Brolga JP — Review package</title>
<style>/* removed in this edition: templates/base.css and this brand's theme.css */</style>
<style>/* removed in this edition: templates/base.css and this brand's theme.css */</style>
</head>
<body>
<div id="app"></div>

<template id="t-en" data-title="Brolga JP — Review package">
<header class="cover"><div class="wrap">
<div class="kicker">JAPANESE-MARKET LOCALISATION REVIEW · BROLGA JP · EXAMPLE PACKAGE</div>
<h1>Brolga JP promises width, but on a phone the page breaks and the chosen width gets lost</h1>
<p>Three documents from one review. Start with the localisation review, then the IA analysis, then the proposed Swell 3 product page that puts both into practice.</p>
<dl>
<div><dt>CLIENT</dt><dd>Brolga JP (fictional brand, test site)</dd></div>
<div><dt>SCOPE</dt><dd>6 pages · 390 px phone first, 1440 px desktop</dd></div>
<div><dt>REVIEWED</dt><dd>13–17 November 2026, supplied staging build served locally</dd></div>
<div><dt>PREPARED BY</dt><dd>The reviewer</dd></div>
</dl>
<div class="status">DRAFT · FOR DISCUSSION</div>
</div></header>
<main class="wrap">

<section id="docs">
<div class="sec-head"><div class="no">01</div><h2>The deliverables</h2>
<p class="lead">Suggested reading order.</p></div>
<div class="cards">
<a class="card" href="brolga-jp-localisation-review.html"><div class="body"><div class="step">1 · START HERE</div><h3>Localisation review</h3><p>What stops a Japanese runner choosing model, width and size with confidence on a phone, and what to change.</p><ul><li>18 findings: 5 High, 13 Medium, plus 11 Low in the appendix</li><li>Summary by perspective, market expectations, a cross-check against strong Japanese sites, and phased next steps</li></ul><div class="meta"><span>Report</span><span class="open">Open →</span></div></div></a>
<a class="card" href="brolga-jp-ia-analysis.html"><div class="body"><div class="step">2 · STRUCTURE</div><h3>Information architecture</h3><p>Width is a first-class route into the catalogue, but the structure drops it between pages.</p><ul><li>8 task paths: 3 fail, 4 partly succeed, 1 succeeds</li><li>Navigation, page layout by type, heading hierarchy, label audit and a proposed structure</li></ul><div class="meta"><span>Analysis</span><span class="open">Open →</span></div></div></a>
<a class="card" href="brolga-jp-mock-pdp-mobile.html"><div class="body"><div class="step">3 · IN PRACTICE</div><h3>Proposed Swell 3 product page</h3><p>Width and size settled before the button, and import doubts answered beside it.</p><ul><li>Current and proposed phones side by side, each change marked with its finding number</li><li>Built in Brolga JP's extracted design tokens</li></ul><div class="meta"><span>Mock, phone 390 × 844</span><span class="open">Open →</span></div></div></a>
</div>
</section>

<section id="keys">
<div class="sec-head"><div class="no">02</div><h2>Four things to know first</h2></div>
<div class="keys">
<div class="key"><b>The page itself gets in the way on a phone.</b>Pages are wider than the screen, and a members' coupon sheet covers the first product view.<span class="src">Report 1, 2</span></div>
<div class="key"><b>The width a runner picks is lost.</b>Product pages open on 標準, and filters vanish on back.<span class="src">Report 5 · IA analysis</span></div>
<div class="key"><b>Width help can't settle the width.</b>3E is in both ranges, there is no 足囲 table, and fit advice sits below the button.<span class="src">Report 6, 7</span></div>
<div class="key"><b>Most fixes are template-level.</b>Two CSS rules, the width carried in the URL, and the fit facts the brand already has, moved next to the size choice.<span class="src">Report, cover and next steps</span></div>
</div>
</section>

<section id="read">
<div class="sec-head"><div class="no">03</div><h2>How to read the numbers and colours</h2></div>
<div class="scroll"><table class="tbl kv">
<tr><th style="width:190px">YOU WILL SEE</th><th>WHAT IT MEANS</th><th style="width:200px">DEFINED IN</th></tr>
<tr><td><span class="pill r">1</span>–<span class="pill r">18</span></td><td>Review findings. A number on a screenshot or in the mock points to that finding.</td><td>Localisation review</td></tr>
<tr><td><span class="dot high">High</span> <span class="dot mid">Medium</span></td><td>High weakens the key task on the phone, or directly undermines a stated goal. Medium is friction, doubt or brand harm. Low is polish, listed in the appendix.</td><td>Localisation review, section 1</td></tr>
<tr><td>✓</td><td>A Japanese site doing it well.</td><td>Localisation review</td></tr>
</table></div>
</section>

<section id="how">
<div class="sec-head"><div class="no">04</div><h2>How this review was made</h2>
<p class="lead">This example was produced by the pack on a test site built for the purpose, then reviewed once by a person.</p></div>
<ol class="process">
<li><b>Frame the review</b>Scope, the key task and the two goals: mobile purchase conversion, and the trust of Japanese runners who don't know the brand yet.<span class="who h">Human judgement</span></li>
<li><b>Capture the site</b>Every page as a first visit, with every pop-up, accordion, filter and option opened once.<span class="who t">Tool-assisted, verified</span></li>
<li><b>Research and benchmark</b>Japanese market research and four running-shoe benchmarks read live on a phone.<span class="who t">Tool-assisted, verified</span></li>
<li><b>Review</b>Three independent lenses: UI and accessibility, information architecture, product and trust.<span class="who t">Separate agents</span></li>
<li><b>Challenge the findings</b>A cross-check against three strong Japanese sites outside the category; every finding re-checked on the rendered pages.<span class="who t">Tool-assisted, verified</span></li>
<li><b>Check and review</b>Independent fact and design checks on each document, then one review round by a person.<span class="who h">Human judgement</span></li>
</ol>
<div class="commit"><div><b>Fictional brand</b>Brolga is a fictional brand built as a test site; the benchmark screenshots show real Japanese sites, as examples of good practice.</div><div><b>No invented numbers</b>Every figure is measured or sourced.</div><div><b>Checked on the pages</b>Every finding re-checked on the rendered pages.</div><div><b>Draft</b>For discussion before anything is final.</div></div>
</section>

<section id="limits">
<div class="sec-head"><div class="no">05</div><h2>What this doesn't cover, and next steps</h2></div>
<div class="grid2"><div class="panel"><h4>NOT COVERED</h4><ul><li>The cart, checkout and account (no adding to cart, no personal data)</li><li>A full WCAG audit, or a screen-reader or keyboard-only walk</li></ul></div><div class="panel"><h4>SUGGESTED NEXT STEPS</h4><ul><li>Phase 1 (weeks 1–2): CSS, one behaviour change and one component for findings 1, 2, 3, 4 and 9</li><li>Answers from the client on girth per size, membership, LINE, payment and review sources</li></ul></div></div>
</section>
<footer class="doc">Example package for AIspy. Draft for discussion.</footer>
</main>
</template>
<script>/* removed in this edition: templates/lang.js */</script>
</body>
</html>
```
