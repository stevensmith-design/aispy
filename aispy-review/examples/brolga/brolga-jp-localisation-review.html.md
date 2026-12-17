# brolga-jp-localisation-review.html

The markup and text of `examples/brolga/brolga-jp-localisation-review.html`, with its embedded images, CSS and scripts removed. How it renders: `skills/product-review/templates/layout-spec.md`.

```html
<!DOCTYPE html>
<html lang="en" data-doc="report">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Brolga JP — Japanese-market localisation review (draft)</title>
<style>/* removed in this edition: templates/base.css and this brand's theme.css */</style>
<style>/* removed in this edition: templates/base.css and this brand's theme.css */</style>
</head>
<body>
<div class="lang-switch" role="group" aria-label="Language"><button data-l="en" aria-pressed="true">EN</button><button data-l="ja" aria-pressed="false">日本語</button></div>
<div id="app"></div>
<div id="lb" aria-hidden="true"><img alt=""></div>

<template id="t-en" data-title="Brolga JP — Japanese-market localisation review (draft)">
<div class="backbar"><div class="wrap"><a href="index.html">← All deliverables</a><span>DELIVERABLE 1 OF 3 · LOCALISATION REVIEW</span></div></div>

<header class="cover"><div class="wrap">
<div class="kicker">JAPANESE-MARKET LOCALISATION REVIEW · BROLGA JP · DRAFT</div>
<h1>Brolga JP promises width, but on a phone the page breaks and the chosen width gets lost</h1>
<p>Before the button, the width a runner picks is dropped or left unsettled. A UX, UI and localisation review of the top page, all shoes, three product pages and the size guide, phone first. Most fixes are template-level: two CSS rules, the width carried in the URL, and the fit facts the brand already has, moved next to the size choice.</p>
<dl>
<div><dt>CLIENT</dt><dd>Brolga JP (Brolga Running Co.)</dd></div>
<div><dt>SCOPE</dt><dd>6 pages · 390 px phone first, 1440 px desktop</dd></div>
<div><dt>REVIEWED</dt><dd>13–17 November 2026, supplied staging build served locally</dd></div>
<div><dt>PREPARED BY</dt><dd>The reviewer</dd></div>
</dl>
<div class="status">DRAFT · FOR DISCUSSION</div>
</div></header>

<nav class="toc" aria-label="Sections"><div class="wrap">
<a href="#about">About</a><a href="#summary">Summary</a><a href="#market">Market</a><a href="#findings">Findings</a><a href="#directions">Directions</a><a href="#crosscheck">Cross-check</a><a href="#next">Next steps</a><a href="#appendix">Appendix</a>
</div></nav>

<main class="wrap">

<section id="about">
<div class="sec-head"><div class="no">01</div><h2>About this review</h2>
<p class="lead">What was reviewed, how, and how to read the rest of the document.</p></div>
<div class="screens">
<figure><img data-img="0" data-src="img/screen-top.png" alt="Top page, first screen on a phone"><figcaption>Top<small>/</small></figcaption></figure>
<figure><img data-img="1" data-src="img/screen-shoes.png" alt="All shoes, first screen"><figcaption>All shoes<small>/shoes/</small></figcaption></figure>
<figure><img data-img="2" data-src="img/screen-swell-3.png" alt="Swell 3 product page, first screen"><figcaption>Swell 3<small>product page · flagship</small></figcaption></figure>
<figure><img data-img="3" data-src="img/screen-updraft-carbon.png" alt="Updraft Carbon product page, first screen"><figcaption>Updraft Carbon<small>product page · race, standard width only</small></figcaption></figure>
<figure><img data-img="4" data-src="img/screen-escarp-wp.png" alt="Escarp WP product page, first screen"><figcaption>Escarp WP<small>product page · trail</small></figcaption></figure>
<figure><img data-img="5" data-src="img/screen-size-guide.png" alt="Size guide dialog"><figcaption>Size guide<small>dialog, captured in a plain 390 px window without mobile emulation, where it fits (see finding 1)</small></figcaption></figure>
</div>
<div class="tally"><div><b>18</b><span>findings</span></div><div class="high"><b>5</b><span>High</span></div><div class="mid"><b>13</b><span>Medium</span></div><div><b>11</b><span>Low (A2)</span></div></div>
<div class="scroll"><table class="tbl kv">
<tr><th style="width:180px">Covers</th><td>Top page, all shoes, three product pages (Swell 3, Updraft Carbon, Escarp WP) and the size guide. Phone at 390 × 844 first; desktop at 1440 × 900 where a finding differs. The cart, checkout and account were not entered (no adding to cart, no personal data).</td></tr>
<tr><th>Key task</th><td>On a phone, choose the right model, width and size with enough confidence to add to cart. The client's two goals: mobile purchase conversion, and the trust of Japanese runners who don't know the brand yet.</td></tr>
<tr><th>Method</th><td>Live capture of every page as a first visit, with every pop-up, accordion, filter and option opened once; three independent review lenses (UI and accessibility, information architecture, product and trust); Japanese market research and four running-shoe benchmarks read live on a phone; a cross-check against three strong Japanese sites outside the category; every finding re-checked on the rendered pages on 17 November; independent fact and design checks on this document.</td></tr>
<tr><th>Priority</th><td><span class="dot high">High</span> weakens the key task on the phone, or directly undermines a stated goal · <span class="dot mid">Medium</span> friction, doubt or brand harm · <span class="dot low">Low</span> polish, listed in A2</td></tr>
<tr><th>Perspectives</th><td>情報設計 information architecture · 機能・コンテンツ functionality and content · ビジュアル visual and interaction</td></tr>
<tr><th>Markers</th><td><span class="mk">3</span> on a screenshot points to finding 3 · <span class="mk g">✓</span> marks a Japanese site doing it well</td></tr>
</table></div>
</section>

<section id="summary">
<div class="sec-head"><div class="no">02</div><h2>Summary by perspective</h2>
<p class="lead">Eighteen findings. Five are high priority, and all five sit between landing on a product page and tapping カートに追加.</p></div>
<div class="scroll"><table class="tbl persp">
<tr><th style="width:24%">Perspective</th><th>Findings</th></tr>
<tr><td>Visual and interaction<small>ビジュアル</small><p class="small">The page itself gets in the way on a phone: wider than the screen, interrupted, small and broken text.</p></td><td><ul class="flist">
<li><span class="n">1</span><a href="#f1">Pages are wider than the phone: the welcome ×, size guide and sticky-bar button sit off-screen</a><span class="dot high">High</span></li>
<li><span class="n">2</span><a href="#f2">A members' coupon sheet covers the first product view and grabs focus for email</a><span class="dot high">High</span></li>
<li><span class="n">3</span><a href="#f3">Reading text is 13 px and decision details 12 px</a><span class="dot mid">Medium</span></li>
<li><span class="n">4</span><a href="#f4">Japanese text breaks mid-word, from the first screen</a><span class="dot mid">Medium</span></li>
<li><span class="n">8</span><a href="#f8">The width drawing is the last swipe of a thin gallery</a><span class="dot mid">Medium</span></li>
<li><span class="n">9</span><a href="#f9">The sticky bar drops 税込 once a size is chosen</a><span class="dot mid">Medium</span></li>
<li><span class="n">17</span><a href="#f17">The low-stock dot has no visible meaning</a><span class="dot mid">Medium</span></li></ul></td></tr>
<tr><td>Information architecture<small>情報設計</small><p class="small">Width is the brand's main axis, but the structure doesn't carry it from list to product, and help has no home.</p></td><td><ul class="flist">
<li><span class="n">5</span><a href="#f5">The width a runner picks is lost: product pages open on 標準, and filters vanish on back</a><span class="dot high">High</span></li>
<li><span class="n">11</span><a href="#f11">The run-return needs membership, but there is no 会員登録 or login anywhere</a><span class="dot mid">Medium</span></li>
<li><span class="n">14</span><a href="#f14">「LINEで相談する」 leads to a page with no LINE, and search can't answer service questions</a><span class="dot mid">Medium</span></li>
<li><span class="n">15</span><a href="#f15">Width is a second-level control on the listing</a><span class="dot mid">Medium</span></li>
<li><span class="n">16</span><a href="#f16">The size filter ignores stock; a sold-out page keeps カートに追加</a><span class="dot mid">Medium</span></li>
<li><span class="n">18</span><a href="#f18">「ほかのモデルと比べる」 shows a fixed four models</a><span class="dot mid">Medium</span></li></ul></td></tr>
<tr><td>Functionality and content<small>機能・コンテンツ</small><p class="small">The facts a cautious first-time buyer needs exist, but not where the doubt arises.</p></td><td><ul class="flist">
<li><span class="n">6</span><a href="#f6">Width help can't settle the width: 3E is in both ranges and there is no 足囲 table</a><span class="dot high">High</span></li>
<li><span class="n">7</span><a href="#f7">Model fit advice sits below the button, and standard-only Updraft Carbon gives no route to a wide model</a><span class="dot high">High</span></li>
<li><span class="n">10</span><a href="#f10">Payment: no answer on 後払い, a text-only list, and the コンビニ fee away from the button</a><span class="dot mid">Medium</span></li>
<li><span class="n">12</span><a href="#f12">Reviews: 4 of 198 shown, no fit summary or filter; the top-page block is mislabelled</a><span class="dot mid">Medium</span></li>
<li><span class="n">13</span><a href="#f13">「国内倉庫から発送・関税なし」 is only in the FAQ</a><span class="dot mid">Medium</span></li></ul></td></tr>
</table></div>
<h3>Top priorities</h3>
<ol class="order">
<li><b>Make the page fit the phone</b><span>Finding 1. Two CSS rules, proven live, bring every page back to 390 px and give back the size guide, the welcome sheet's × and the sticky bar's button.</span></li>
<li><b>Keep the width the runner chose</b><span>Finding 5. A wide-intent visitor from 「幅広」 search lands on 標準 and can order the shoe the brand promises they won't need.</span></li>
<li><b>Settle the width and size at the selector</b><span>Findings 6 and 7. A 足囲 table, a decisive rule for 3E, and one fit line per model beside サイズ.</span></li>
<li><b>Let the first product view breathe</b><span>Finding 2. No sign-up sheet over the product on arrival; the coupon as a line instead.</span></li>
</ol>
<h3>What already works and should be kept</h3>
<div class="grid2">
<div class="panel good"><h4>A CLEAR, LOCAL WIDTH PROMISE</h4><p class="small">The top page opens with 「足幅で選ぶ、という選択肢。」, and every road model on /shoes/ lists 標準・ワイド. Width is named the Japanese way, 標準（2E相当）/ワイド（4E相当）, identically in the menu, filter, product pages and size guide.</p></div>
<div class="panel good"><h4>WIDTH AS A ROUTE</h4><p class="small">The menu's 足幅で選ぶ reaches the wide list in 2 taps, and product search understands 幅広, 4E and ワイド (7 wide models), and combinations such as 「ワイド トレイル」.</p></div>
<div class="panel good"><h4>DECISION FACTS AT THE BUTTON</h4><p class="small">Price with （税込） beside the name on screen 1; delivery, returns and payment under カートに追加. None of ASICS, Mizuno or On lists payment methods there.</p></div>
<div class="panel good"><h4>CLAIMS WITH THEIR CONDITIONS</h4><p class="small">Updraft Carbon's 「約4%の反発性向上※」 and Escarp WP's waterproofing carry ※ notes with the test conditions; the run-return states all three conditions beside it. Keep this as a rule.</p></div>
<div class="panel good"><h4>REVIEWS WITH SIZE AND WIDTH</h4><p class="small">Every review shows 購入サイズ, width and date, which is exactly what a wide-foot runner wants to read (finding 12 is about reaching them).</p></div>
<div class="panel good"><h4>COMPLETE LEGAL AND SERVICE PAGES</h4><p class="small">特定商取引法に基づく表記 under its exact statutory label, linked from every footer; /guide/ covers fees, holiday shipping, a 4-step return paid by Brolga and a reply-time promise. The product name is the page's H1.</p></div>
</div>
</section>

<section id="market">
<div class="sec-head"><div class="no">03</div><h2>What Japanese runners expect</h2>
<p class="lead">The data behind the conventions the findings rely on, and how the site compares with the running-shoe sites Japanese runners already use. Sources in A5.</p></div>
<div class="facts">
<div><b>61.7%</b><span>of Japan's B2C goods e-commerce is bought on a smartphone (2024)</span><em>METI 令和6年度 EC market survey, Aug 2025 [2]. The 2025 edition doesn't report the share.</em><span class="so">So: the phone layout is the one that converts or doesn't. Findings 1, 2, 5.</span></div>
<div><b>24.08%</b><span>of apparel and accessories, shoes included, is already bought online (2025)</span><em>METI 令和7年度 EC market survey, Oct 2026 [1]</em><span class="so">So: Japanese runners compare against well-run domestic stores.</span></div>
<div><b>Size and fit</b><span>is the named barrier for buying apparel online; size advice and free exchanges are the levers that are spreading</span><em>METI 令和7年度 survey, p.25 [1]</em><span class="so">So: fit certainty is this category's conversion lever. Findings 6, 7, 12.</span></div>
<div><b>68% · 27%</b><span>of online shoppers pay by credit card; 27% use code-payment apps such as PayPay (Apr 2025, n = 20,000)</span><em>Infcurion 決済動向2025 [4]; the 2026 edition reports code payment falling for the first time</em><span class="so">So: card plus PayPay is the core, and Brolga has both. Finding 10.</span></div>
<div><b>1 · 2 · 3</b><span>Credit card, PayPay and Amazon Pay are the three most used methods in goods e-commerce</span><em>GMO Payment Gateway survey 2025 (n = 6,556) [5]</em><span class="so">So: Amazon Pay and 後払い are the gaps to ask about, not to size without checkout data. Finding 10.</span></div>
<div><b>91.8%</b><span>of households own a smartphone (2025 survey)</span><em>総務省 令和7年通信利用動向調査, May 2026 [3]</em><span class="so">So: older runners, who are in scope, shop on the same phone. Finding 3.</span></div>
</div>
<h3 id="compare">Side by side: the running-shoe product page on a phone</h3>
<p class="small">Measured live at 390 × 844 on 13 November 2026 (Brolga re-checked 17 November). HOKA's product page was behind a bot check, so only its listing was read; New Balance Japan's product pages returned an error page and are not shown.</p>
<div class="scroll"><table class="tbl">
<tr><th>Element</th><th>Brolga JP · Swell 3</th><th>Brolga AU (home)</th><th>ASICS · KAYANO 33 EXTRA WIDE</th><th>Mizuno · WAVE RIDER 29 SW</th><th>On · Cloudrunner 3 Max</th><th>HOKA · Clifton 11 (listing)</th></tr>
<tr><td>How width is offered</td><td class="ok">Selector on one page: 標準（2E相当）/ワイド（4E相当）</td><td>Not supplied</td><td>Separate product, EXTRA WIDE in the name</td><td>Separate product, SW in the name, no E value</td><td>No wide version</td><td>Variant of one product, 「ワイド」 in the tile name</td></tr>
<tr><td>Width carried from list to product</td><td class="bad"><a href="#f5">Dropped: opens on 標準</a></td><td>—</td><td>n/a (separate product)</td><td>n/a (separate product)</td><td>n/a</td><td class="ok">In the URL (width=Wide)</td></tr>
<tr><td>Help at the size choice</td><td class="bad"><a href="#f6">Link beside サイズ only; no 足囲 table</a></td><td>—</td><td class="ok">サイズガイド + MOBILE FOOT ID</td><td>None found</td><td class="ok">Fit verdict 「レギュラー。表記通りのサイズ。」 + size table</td><td>—</td></tr>
<tr><td>Price and 税込</td><td class="ok">¥18,700（税込） at screen 1.8</td><td>—</td><td class="ok">￥22,000 (税込) at 1.6</td><td class="ok">Member price + 税込 at 2.0</td><td>￥24,200, no label</td><td class="ok">¥ 19,800 (税込)</td></tr>
<tr><td>Delivery and returns at the button</td><td class="ok">Lines under the button</td><td>—</td><td>Members' 30-day return only</td><td class="ok">Same-day despatch by the price; return-shipping bar</td><td class="ok">Under the button</td><td>—</td></tr>
<tr><td>Payment at the button</td><td class="ok">Text line (4 methods)</td><td>—</td><td>No</td><td>No</td><td>No</td><td>—</td></tr>
<tr><td>Pop-up on arrival</td><td class="bad"><a href="#f2">Members' sheet at ≈2.75 s, focus in email</a></td><td>—</td><td class="ok">None seen</td><td class="ok">Campaign bar only</td><td class="bad">Email pop-up over the product</td><td>Cookie banner in English</td></tr>
<tr><td>Reviews</td><td class="bad"><a href="#f12">Screen 4.4; 4 of 198, no filter</a></td><td>—</td><td>Rating near the top</td><td>Rating under the name; reviews at 10.7</td><td>—</td><td>—</td></tr>
<tr><td>Page fits the phone</td><td class="bad"><a href="#f1">868 px wide</a></td><td>—</td><td>Not measured</td><td>Not measured</td><td class="ok">Yes (390 px, measured 17 Nov)</td><td>—</td></tr>
<tr><td>Page length</td><td>6.3 screens</td><td>—</td><td>11.5</td><td>14.6</td><td>8.3</td><td>—</td></tr>
</table></div>
<h3>Typography</h3>
<div class="scroll"><table class="tbl">
<tr><th>Site</th><th>Typeface</th><th>Body size (phone)</th><th>Line height</th><th>Letter spacing</th><th>Line breaks</th></tr>
<tr><td>Brolga JP</td><td class="ok">Noto Sans JP (loaded)</td><td class="bad"><a href="#f3">15 px base, but 68% of product-page characters at 13 px</a></td><td class="ok">1.8</td><td class="ok">normal</td><td class="bad"><a href="#f4">line-break: strict; words split</a></td></tr>
<tr><td>ASICS</td><td>AsicsFont / Noto Sans JP</td><td>16 px</td><td>1.5</td><td>normal</td><td>—</td></tr>
<tr><td>Mizuno</td><td>Roboto / Hiragino</td><td>16 px</td><td>1.375</td><td>normal</td><td>—</td></tr>
<tr><td>On</td><td>On / Noto Sans JP</td><td>16 px</td><td>1.5</td><td>normal</td><td class="ok">Breaks at phrase boundaries</td></tr>
</table></div>
<p class="small">Brolga's type foundations are right: a Japanese face, generous leading and no negative tracking. What differs from the benchmarks is how much reading text is set below the base size, and that phrases are not protected from breaking.</p>
</section>

<section id="findings">
<div class="sec-head"><div class="no">04</div><h2>Findings</h2>
<p class="lead">In the order a runner meets them: reading the page, finding a model, choosing width and size, at the button, then trust and help.</p></div>
<p class="howto"><b>How to read a finding:</b> the problem and where it occurs, why it matters, the evidence, how a Japanese site does it well, then the proposal and how to measure it. All screenshots are from the rendered site at 390 px on 17 November 2026 unless the caption says otherwise.</p>

<h3>Reading the page</h3>

<article class="finding" id="f1" data-key="page-wider-than-phone">
<div class="f-head"><div class="f-no">1</div><div>
<h3>Pages are wider than the phone: the welcome ×, size guide and sticky-bar button sit off-screen</h3>
<div class="f-tags"><span class="tag">Visual <small>ビジュアル</small></span><span class="tag prio high">High</span><span class="tag">Goal: mobile conversion, trust</span></div>
</div></div>
<div class="f-body">
<p class="where">Top page and all product pages (High) · /guide/ (Medium) · phone only; /shoes/ and desktop are fine</p>
<p class="why"><b>Why it matters.</b> At 390 px the documents are 868–1,189 px wide, so the page pans sideways and every full-width layer is laid out wider than the screen. The size guide, the tool meant to remove size doubt, can't be read on the phone, and a sideways-wobbling first screen looks broken to a visitor who has never heard of the brand.</p>
<ul class="covers">
<li>Top page 1,189 px, Swell 3 and Escarp WP 868 px, Updraft Carbon 929 px: hidden screen-reader text inside the swipe rails escapes its scroller.</li>
<li>The welcome sheet's × sits at x = 1,137 on the top page; focus jumps to the email field and the view follows it.</li>
<li>The size guide opens 929 px wide on Updraft Carbon; the phone shows the × and line fragments only.</li>
<li>The sticky buy bar is laid out 868 px wide; its カートに追加 button sits at x = 712–852, off the screen.</li>
<li>/guide/ is 682 px wide because of its non-wrapping tab row, so body text is cut at the right edge.</li>
</ul>
<div class="shots">
<figure><img data-img="6" data-src="img/f1-top-welcome-a@2x.png" width="390" height="404" style="width:390px" alt="Welcome sheet cut off at the right on the top page"><figcaption><span class="mk">1</span> Top page, first visit: the sheet's headline, button and × run off the right edge. Phone, 17 Nov 2026.</figcaption></figure>
<figure><img data-img="7" data-src="img/f1-sizeguide-a@2x.png" width="390" height="430" style="width:390px" alt="Size guide showing only the close button and fragments"><figcaption><span class="mk">1</span> Size guide on Updraft Carbon: only the × and fragments of two lines are on screen; the rest of the dialog is off to the left.</figcaption></figure>
<figure><img data-img="8" data-src="img/f1-sticky-a@2x.png" width="390" height="184" style="width:390px" alt="Sticky bar without its button"><figcaption><span class="mk">1</span> Swell 3 sticky bar: name and price, but the button is 320 px to the right.</figcaption></figure>
<figure><img data-img="9" data-src="img/f1-guide-a@2x.png" width="390" height="290" style="width:390px" alt="Guide page with tab row and cut text"><figcaption><span class="mk">1</span> /guide/: the tab row and the 送料 text run past the right edge.</figcaption></figure>
</div>
<div class="ref"><h4>DONE RIGHT IN JAPAN</h4>
<ul><li><b>BALMUDA</b> (home and product page) and <b>On</b> (product page) measured exactly 390 px wide at 390, with rails that scroll inside their own container. This is basic correctness rather than a market convention (WCAG 1.4.10 Reflow). <span class="not">Not to copy: nothing; the fix is local.</span></li></ul>
</div>
<div class="prop"><h4>PROPOSAL</h4>
<ul><li><code>.rail, .gallery__track { position: relative; }</code> so the hidden text stays inside each scroller (tested live: 1,189 → 390, 868 → 390, 929 → 390).</li>
<li><code>.wrap.guide &gt; * { min-width: 0; }</code> and let the guide's tab row scroll inside itself.</li>
<li>Add a regression check: document width equals viewport width on every template at 360 and 390.</li></ul>
<p class="because"><b>Why it will work:</b> both causes were found and both fixes proven on the live build; nothing else on the pages changes.</p>
<p class="measure"><b>Measure:</b> mobile bounce from product pages and size-guide open → add-to-cart rate on mobile vs desktop. To size it: share of mobile sessions on product pages that open the size guide today.</p>
</div>
</div>
</article>

<article class="finding" id="f2" data-key="welcome-sheet-interrupts">
<div class="f-head"><div class="f-no">2</div><div>
<h3>A members' coupon sheet covers the first product view and grabs focus for email</h3>
<div class="f-tags"><span class="tag">Visual <small>ビジュアル</small></span><span class="tag prio high">High</span><span class="tag">Goal: trust</span></div>
</div></div>
<div class="f-body">
<p class="where">First visit, any page · High on product pages, Medium on the top page and listing · phone</p>
<p class="why"><b>Why it matters.</b> A runner arriving from a 「幅広 ランニングシューズ」 search lands on Swell 3 and is reading the width toggle when 「会員登録で、はじめてのご注文が10%オフ」 covers the lower half of the screen and the email field takes focus, which can raise the keyboard on Android. An email ask before the product has earned any trust reads as pushy from an unknown foreign brand. The sheet is also the only place that explains what 会員 means (finding 11).</p>
<div class="shots">
<figure><img data-img="10" data-src="img/f2-pdp-welcome-a@2x.png" width="390" height="404" style="width:390px" alt="Welcome sheet over the Swell 3 size grid"><figcaption><span class="mk">2</span> Swell 3, first visit: the sheet, laid out wider than the screen, with focus in the email field. Phone, 17 Nov 2026.</figcaption></figure>
<figure><img data-img="11" data-src="img/f2-shoes-welcome-a@2x.png" width="390" height="464" style="width:390px" alt="Welcome sheet over the listing"><figcaption><span class="mk">2</span> /shoes/ (which fits the screen): the sheet takes the bottom half of the screen.</figcaption></figure>
</div>
<div class="ref"><h4>DONE RIGHT IN JAPAN</h4>
<div class="shots"><figure><img data-img="12" data-src="img/ref-asics-screen1-a@2x.png" width="390" height="400" style="width:390px" alt="ASICS product page first screen without a pop-up"><figcaption><span class="mk g">✓</span> ASICS: the product page opens on the product, with no overlay. Phone, 13 Nov 2026.</figcaption></figure></div>
<ul><li><b>ASICS</b> and <b>Mizuno</b> show no pop-up on a product page; Mizuno's campaign sits in a slim bar. Apple and BALMUDA showed none either (cross-check). <span class="not">Not to copy: On's email pop-up over the product. A global brand people already know can afford it; a new one can't.</span></li></ul>
</div>
<div class="prop"><h4>PROPOSAL</h4>
<ul><li>Don't open the sheet on a product page or on the first page view; show it on the second page view or on exit intent from the listing.</li>
<li>Never move focus into the field; focus the sheet's heading.</li>
<li>Keep the offer visible as one line under the price: 「会員登録で初回10%オフ（セール品除く）」.</li></ul>
<p class="because"><b>Why it will work:</b> the offer stays, but it arrives after the product has made its case, as on every measured running-shoe benchmark (ASICS, Mizuno) except On.</p>
<p class="measure"><b>Measure:</b> first-visit product-page bounce within 10 s; add-to-cart for sessions that saw the sheet vs not; sign-up rate before and after.</p>
</div>
<p class="ask"><b>If HQ asks</b> "the coupon drives our sign-ups in Australia": the coupon stays, as a line and on a later page. The change is when it appears, not whether.</p>
</div>
</article>

<article class="finding" id="f3" data-key="small-reading-text">
<div class="f-head"><div class="f-no">3</div><div>
<h3>Reading text is 13 px, and decision details are 12 px</h3>
<div class="f-tags"><span class="tag">Visual <small>ビジュアル</small></span><span class="tag prio mid">Medium</span></div>
</div></div>
<div class="f-body">
<p class="where">All pages, worst on product pages and /shoes/ · phone</p>
<p class="why"><b>Why it matters.</b> On Swell 3, 68% of visible characters are 13 px and 20% are 12 px; the 15 px base size carries 5.5%. The delivery, returns and payment lines, the review sizes and the size numbers are decision information read at arm's length, often outdoors, and older runners are in scope. Every measured benchmark (ASICS, Mizuno, On) sets body text at 16 px.</p>
<div class="shots">
<figure><img data-img="13" data-src="img/f3-assurances-a@2x.png" width="390" height="260" style="width:390px" alt="Delivery, returns and payment lines at 13 px"><figcaption><span class="mk">3</span> Swell 3: delivery, returns and payment under the button, 13 px.</figcaption></figure>
<figure><img data-img="14" data-src="img/f3-review-meta-a@2x.png" width="390" height="130" style="width:390px" alt="Review attributes at 12 px"><figcaption><span class="mk">3</span> Review attributes (購入サイズ, width, date): 12 px grey.</figcaption></figure>
</div>
<div class="ref"><h4>DONE RIGHT IN JAPAN</h4>
<ul><li><b>ASICS</b> and <b>On</b> set Japanese body text at 16 px with a 1.5 line height; <b>Mizuno</b> at 16 px. All three keep secondary text for labels, not for conditions. <span class="not">Not to copy: Mizuno's 1.375 leading; Brolga's 1.8 is better.</span></li></ul>
</div>
<div class="prop"><h4>PROPOSAL</h4>
<ul><li>Map running text (description, accordion bodies, service lines, review bodies, size-guide body) from <code>--fs-sm</code> to <code>--fs-base</code> (15 px); 16 px for the product description.</li>
<li>Keep 13 px for secondary meta; use 12 px only for legal and footer notes, never for 税込, review sizes or the sticky bar.</li>
<li>Size numbers in the grid at 15–17 px in Barlow Condensed.</li></ul>
<p class="because"><b>Why it will work:</b> it's a token mapping, not a redesign; the scale already has the right size, it just isn't used.</p>
<p class="measure"><b>Measure:</b> share of product-page characters at 15 px or more (target 60%); add-to-cart rate for visitors over 50, if analytics has age.</p>
</div>
</div>
</article>

<article class="finding" id="f4" data-key="mid-word-line-breaks">
<div class="f-head"><div class="f-no">4</div><div>
<h3>Japanese text breaks mid-word, from the first screen to the width label</h3>
<div class="f-tags"><span class="tag">Visual <small>ビジュアル</small></span><span class="tag prio mid">Medium</span><span class="tag">Goal: trust</span></div>
</div></div>
<div class="f-body">
<p class="where">Top page, /shoes/, product pages, footer · phone</p>
<p class="why"><b>Why it matters.</b> Japanese has no spaces, so browsers break anywhere unless told otherwise. A Japanese reader notices a split word instantly; it is one of the clearest signs of a site that was translated rather than written for them, which works against the second goal. Product names are Latin and don't break, so the most visible cases are the hero and the width label itself.</p>
<ul class="covers">
<li>The top page's first-screen lede splits 「オー｜ストラリア」.</li>
<li>The /shoes/ lead splits the width label: 「（4E相｜当）」.</li>
<li>Card use lines split 「搭｜載」, 「イー｜ジーラン」 and 「クッ｜ション」, which also misaligns the card rows.</li>
<li>The compare table splits 「ロ｜ング走」 and 「テ｜ンポ走」; a review date splits 「11｜日」.</li>
</ul>
<div class="shots">
<figure><img data-img="15" data-src="img/f4-hero-a@2x.png" width="390" height="230" style="width:390px" alt="Hero lede breaking オーストラリア"><figcaption><span class="mk">4</span> Top page, screen 1: 「オー」 ends the line, 「ストラリア」 starts the next.</figcaption></figure>
<figure><img data-img="16" data-src="img/f4-shoes-lead-a@2x.png" width="390" height="120" style="width:390px" alt="Listing lead breaking 4E相当"><figcaption><span class="mk">4</span> /shoes/: 「（4E相」 / 「当）の2幅」.</figcaption></figure>
<figure><img data-img="17" data-src="img/f4-cards-a@2x.png" width="390" height="140" style="width:390px" alt="Card use line breaking 搭載"><figcaption><span class="mk">4</span> Card use line: 「カーボンプレート搭」 / 「載レーシング」.</figcaption></figure>
<figure><img data-img="18" data-src="img/f4-compare-a@2x.png" width="390" height="140" style="width:390px" alt="Compare table breaking ロング走"><figcaption><span class="mk">4</span> Compare table: 「ロ」 / 「ング走」, 「テ」 / 「ンポ走」.</figcaption></figure>
</div>
<div class="ref"><h4>DONE RIGHT IN JAPAN</h4>
<ul><li><b>On</b> puts invisible break points at phrase boundaries in its Japanese copy, so lines break between phrases, never inside a word. Japanese typesetting has standard rules for this (JLReq). <span class="not">Not to copy: hand-placed breaks in every string; a CSS property does most of it.</span></li></ul>
</div>
<div class="prop"><h4>PROPOSAL</h4>
<ul><li><code>word-break: auto-phrase</code> on headings, leads, card meta, table cells and the footer (the CSS already uses it on some text), with BudouX <code>&lt;wbr&gt;</code> as the Safari fallback.</li>
<li>Keep labels such as 「（4E相当）」 and dates unbroken with <code>white-space: nowrap</code>.</li>
<li>Reserve two lines for <code>.pcard__use</code> so card rows align.</li></ul>
<p class="because"><b>Why it will work:</b> the site already sets <code>line-break: strict</code>; phrase breaking is the missing half and is a CSS change.</p>
<p class="measure"><b>Measure:</b> none of the listed breaks at 360, 390 and 430 px. Impact on trust is not measurable alone; test with phase 1 (next steps).</p>
</div>
</div>
</article>

<h3>Finding a model</h3>

<article class="finding" id="f5" data-key="width-lost-between-pages">
<div class="f-head"><div class="f-no">5</div><div>
<h3>The chosen width is lost: product pages open on 標準, and filters vanish on back</h3>
<div class="f-tags"><span class="tag">IA <small>情報設計</small></span><span class="tag prio high">High</span><span class="tag">Goal: mobile conversion</span></div>
</div></div>
<div class="f-body">
<p class="where">/shoes/ → every product page · phone and desktop</p>
<p class="why"><b>Why it matters.</b> The brand's audience arrives saying "wide": from search, from the menu's ワイド（4E相当）, from the filter. The product page answers "standard", and on a phone the width toggle sits above the size grid where a runner going straight to their size may not notice it. That is the exact wrong-width order the brand exists to prevent, and Brolga pays the exchange shipping both ways.</p>
<ul class="covers">
<li>Cards in the wide list link to the bare product URL; Swell 3 opens with 標準（2E相当） checked, and <code>?width=wide</code> is ignored.</li>
<li>Filters and sort aren't in the URL: after filtering ワイド + 27.0 (7件), opening a shoe and going back shows all 10 shoes in default order.</li>
<li>The use chips drop the width: from <code>/shoes/?width=wide</code>, ロード goes to <code>?use=road</code>.</li>
</ul>
<div class="shots">
<figure><img data-img="19" data-src="img/f5-filtered-a@2x.png" width="390" height="166" style="width:390px" alt="Listing filtered to wide and 27.0, 7 results"><figcaption><span class="mk">5</span> Filtered: 7件, ワイド（4E相当） and 27.0. The URL stays <code>/shoes/</code>.</figcaption></figure>
<figure><img data-img="20" data-src="img/f5-after-back-a@2x.png" width="390" height="200" style="width:390px" alt="Listing after back, 10 results"><figcaption><span class="mk">5</span> After opening a shoe and going back: 10件, no filters.</figcaption></figure>
<figure><img data-img="21" data-src="img/f5-pdp-std-a@2x.png" width="390" height="140" style="width:390px" alt="Swell 3 width set to standard"><figcaption><span class="mk">5</span> Swell 3 opened from the wide list: 標準 selected.</figcaption></figure>
</div>
<div class="ref"><h4>DONE RIGHT IN JAPAN</h4>
<ul><li><b>HOKA</b> keeps width as a variant of one product and carries it in the URL (<code>width=Wide</code>), with tiles named 「Clifton 11 — ワイド」.</li>
<li><b>ASICS</b> and <b>Mizuno</b> make wide a separate product (EXTRA WIDE, SW), so the width can't be lost. <span class="not">Not to copy: separate products. Brolga's one-page selector is better for comparing the two fits; carry the width instead.</span></li></ul>
</div>
<div class="prop"><h4>PROPOSAL</h4>
<ul><li>Cards in a width-filtered list link with <code>?width=wide</code>; the product page reads it, and writes it back when the toggle changes.</li>
<li>Every filter and the sort in the URL (<code>?width=wide&amp;size=27.0&amp;sort=price-asc</code>), restored on load and on back; chips keep the other parameters.</li>
<li>When ワイド is selected, show it in the title and the price block: 「Swell 3 ワイド（4E相当）」.</li></ul>
<p class="because"><b>Why it will work:</b> the shopper's stated intent survives each step, as on HOKA; it also makes "the wide Swell 3" a link that can be shared on LINE.</p>
<p class="measure"><b>Measure:</b> share of wide-intent sessions (wide filter, menu or search) that add 標準 to cart; 標準 → ワイド exchanges.</p>
</div>
</div>
</article>

<h3>Choosing width and size</h3>

<article class="finding" id="f6" data-key="width-help-not-decisive">
<div class="f-head"><div class="f-no">6</div><div>
<h3>Width help can't settle the width: 3E is in both ranges, no 足囲 table, help only at サイズ</h3>
<div class="f-tags"><span class="tag">Content <small>機能・コンテンツ</small></span><span class="tag prio high">High</span><span class="tag">Goal: mobile conversion, trust</span></div>
</div></div>
<div class="f-body">
<p class="where">Product pages, size guide, top page 足幅のこと, /guide/#size · all devices</p>
<p class="why"><b>Why it matters.</b> Width is the first choice on the product page and the one new customers are least sure of. Japanese shoe widths are defined by girth (足囲, JIS S 5037), and runners who have struggled with imported shoes often know only "I wear 3E". Brolga tells them to measure their girth, then gives them nothing to compare it with, and tells 3E wearers both answers.</p>
<ul class="covers">
<li>All three places say 標準 for 「普段2E〜3E」 and ワイド for 「3E〜4E」: 3E is in both.</li>
<li>The size guide says to measure 足囲 but has no girth table in mm.</li>
<li>The 足幅 toggle has no help; the only link, 「サイズガイド」, sits beside サイズ, and opens on foot length.</li>
</ul>
<div class="shots">
<figure><img data-img="22" data-src="img/f6-pdp-width-a@2x.png" width="390" height="310" style="width:390px" alt="Width toggle without help, size guide link beside size"><figcaption><span class="mk">6</span> Swell 3: no help at 足幅; the guide link sits at サイズ, two rows below.</figcaption></figure>
<figure><img data-img="23" data-src="img/f6-sizeguide-a@2x.png" width="390" height="154" style="width:390px" alt="Size guide width section"><figcaption><span class="mk">6</span> Size guide, 足幅の選び方: measure your girth… then 2E〜3E or 3E〜4E. No mm values. Phone (fitted page), 17 Nov 2026.</figcaption></figure>
<figure><img data-img="24" data-src="img/f6-top-width-a@2x.png" width="390" height="250" style="width:390px" alt="Top page width definitions"><figcaption><span class="mk">6</span> Top page 足幅のこと: the same overlapping ranges.</figcaption></figure>
</div>
<div class="ref"><h4>DONE RIGHT IN JAPAN</h4>
<div class="shots">
<figure><img data-img="25" data-src="img/ref-asics-sizeguide-a@2x.png" width="390" height="230" style="width:390px" alt="ASICS size guide link at the size selector"><figcaption><span class="mk g">✓</span> ASICS: サイズガイド at the size row, width (EXTRA WIDE) named above it. 13 Nov 2026.</figcaption></figure>
<figure><img data-img="26" data-src="img/ref-apple-help-a@2x.png" width="390" height="370" style="width:390px" alt="Apple help card under the storage choice"><figcaption><span class="mk g">✓</span> Apple: 「必要な容量がわからない場合」 directly under the choice it helps with.</figcaption></figure>
</div>
<ul><li><b>ASICS</b> adds MOBILE FOOT ID, web foot measuring, under the button, because size returns are expensive at its scale. <span class="not">Not to copy: the tool itself. For a new entrant, a girth table does the same job.</span></li>
<li><b>Apple</b> (outside the category) puts help for the hard choice right under it.</li></ul>
</div>
<div class="prop"><h4>PROPOSAL</h4>
<ul><li>A 「足幅の選び方」 link beside the 足幅 label, opening the guide at the width section.</li>
<li>A girth (mm) row per size for each width, from the brand's own lasts, with its source stated.</li>
<li>One decisive rule for 3E (for example: 「3Eで小指が当たりやすい方はワイド」), confirmed with fit data.</li></ul>
<p class="because"><b>Why it will work:</b> it turns the measurement the guide already asks for into an answer, in the unit Japanese width classes use, at the moment of choosing.</p>
<p class="measure"><b>Measure:</b> 標準 ⇄ ワイド exchanges and the return reason 「幅が合わない」; size-guide width-section views → add-to-cart.</p>
</div>
<p class="ask"><b>If HQ asks</b> "we don't publish girth anywhere else": Japan sizes by girth, and Japanese retailers publish girth tables. It's the local form of the fit data the lasts already have; no estimated values should be published.</p>
</div>
</article>

<article class="finding" id="f7" data-key="fit-advice-away-from-size">
<div class="f-head"><div class="f-no">7</div><div>
<h3>Fit advice sits below the button, and standard-only Updraft Carbon offers no wide route</h3>
<div class="f-tags"><span class="tag">Content <small>機能・コンテンツ</small></span><span class="tag">IA <small>情報設計</small></span><span class="tag prio high">High</span></div>
</div></div>
<div class="f-body">
<p class="where">Escarp WP, Updraft Carbon (Swell 3 by absence) · all devices, worst on the phone</p>
<p class="why"><b>Why it matters.</b> Advice that changes which size to pick is read after the pick. A trail runner who follows 「いつもと同じcm」 orders Escarp WP half a size small; a wide-ish runner who wanted the race shoe meets 「標準のみ」 in grey and either orders too narrow or leaves. The facts already exist; they're in the wrong place.</p>
<ul class="covers">
<li>Escarp WP: 「厚手ソックス使用時はハーフサイズ上を推奨」 only in the closed スペック (the size grid is at screen 2.5, this row at 3.8 once opened).</li>
<li>Updraft Carbon: 「つま先はやや細めの設計」 in 特徴, below the button; the size guide is the same from every model.</li>
<li>Updraft Carbon's 「足幅：標準（2E相当）のみ」 is a 13 px grey line where other models have an 85 px toggle, with no link to the wide Updraft Trainer.</li>
</ul>
<div class="shots">
<figure><img data-img="27" data-src="img/f7-ewp-fit-a@2x.png" width="390" height="350" style="width:390px" alt="Escarp WP fit row in the spec accordion"><figcaption><span class="mk">7</span> Escarp WP スペック, opened: half a size up, one screen below the button.</figcaption></figure>
<figure><img data-img="28" data-src="img/f7-uc-std-only-a@2x.png" width="390" height="100" style="width:390px" alt="Updraft Carbon standard width only line"><figcaption><span class="mk">7</span> Updraft Carbon: 「足幅：標準（2E相当）のみ」, a grey line with no alternative.</figcaption></figure>
</div>
<div class="ref"><h4>DONE RIGHT IN JAPAN</h4>
<div class="shots"><figure><img data-img="29" data-src="img/ref-montbell-size-a@2x.png" width="390" height="216" style="width:390px" alt="montbell size table button beside the size select"><figcaption><span class="mk g">✓</span> montbell: 「サイズ表」 beside 「サイズを選択」, price with 税込 above. 13 Nov 2026.</figcaption></figure></div>
<ul><li><b>On</b> puts a fit verdict, 「レギュラー。表記通りのサイズ。」, and the size table directly under the add button; this On model comes in one width, so the verdict carries the whole fit answer. Brolga needs it more, because it adds a width choice.</li>
<li><b>montbell</b> (outdoor, cross-check) places the size table beside the size select.</li></ul>
</div>
<div class="prop"><h4>PROPOSAL</h4>
<ul><li>One fit line between the サイズ label and the grid on every model: 「サイズ感：表記通り」 (Swell 3), 「厚手ソックスならハーフサイズ上」 (Escarp WP), 「つま先は細め」 (Updraft Carbon).</li>
<li>On standard-only models: 「このモデルは標準のみ。ワイドをお探しの方は Updraft Trainer（ワイドあり）」, linking with <code>?width=wide</code>.</li>
<li>Open the size guide with that model's note at the top, and add a サイズ感 row to the compare table.</li></ul>
<p class="because"><b>Why it will work:</b> the answer moves to where the question is asked, the way On does it; it costs copy, not research.</p>
<p class="measure"><b>Measure:</b> size-exchange rate by model (Escarp WP and Updraft Carbon against Swell 3); Updraft Carbon → Updraft Trainer navigation.</p>
</div>
</div>
</article>

<article class="finding" id="f8" data-key="gallery-width-drawing">
<div class="f-head"><div class="f-no">8</div><div>
<h3>The width drawing is the last swipe of a thin gallery; Updraft Carbon has one photo</h3>
<div class="f-tags"><span class="tag">Visual <small>ビジュアル</small></span><span class="tag">Content <small>機能・コンテンツ</small></span><span class="tag prio mid">Medium</span></div>
</div></div>
<div class="f-body">
<p class="where">Product pages · phone (desktop shows the slides in a grid)</p>
<p class="why"><b>Why it matters.</b> The outline drawing (点線：標準／塗り：ワイド) is the clearest picture of the brand's promise, and only runners who swipe to the end see it. Swell 3 has 3 slides, Escarp WP 2, Updraft Carbon 1; there are no arrows, dots or thumbnails, and no sole, toe-box or on-foot photo. A ¥29,700 race shoe with one photo looks under-invested for a brand asking to be trusted.</p>
<div class="shots">
<figure><img data-img="30" data-src="img/f8-gallery-a@2x.png" width="390" height="120" style="width:390px" alt="Swell 3 gallery with 1 / 3 counter"><figcaption><span class="mk">8</span> Swell 3: 「1 / 3」 in 12 px is the only cue; the width drawing is slide 3.</figcaption></figure>
<figure><img data-img="31" data-src="img/f8-uc-gallery-a@2x.png" width="390" height="120" style="width:390px" alt="Updraft Carbon gallery with 1 / 1"><figcaption><span class="mk">8</span> Updraft Carbon: 「1 / 1」.</figcaption></figure>
</div>
<div class="ref"><h4>DONE RIGHT IN JAPAN</h4>
<div class="shots"><figure><img data-img="32" data-src="img/ref-on-gallery-a@2x.png" width="390" height="300" style="width:390px" alt="On gallery counter and thumbnails"><figcaption><span class="mk g">✓</span> On: a 「1/6」 position counter under the image (the shoes below it are colour swatches). 13 Nov 2026.</figcaption></figure></div>
<ul><li><b>On</b> shows six images with a visible position; <b>Mizuno</b> shows eight (「1 / 8」). <span class="not">Not to copy: lifestyle shots before product shots; for a fit-led shoe, the top view and sole come first.</span></li></ul>
</div>
<div class="prop"><h4>PROPOSAL</h4>
<ul><li>A dot or thumbnail row under the image, and a keyboard-scrollable track with a label.</li>
<li>A small version of the width drawing beside the 足幅 toggle, switching with the selection.</li>
<li>A minimum set per model: side, top (toe box), sole, heel, on foot; for two-width models, standard and wide side by side from above.</li></ul>
<p class="because"><b>Why it will work:</b> the drawing explains the width choice where it's made; more views answer the fit questions a photo can.</p>
<p class="measure"><b>Measure:</b> gallery swipe depth; add-to-cart for sessions that saw the width drawing vs not.</p>
</div>
</div>
</article>

<h3>At the button</h3>

<article class="finding" id="f9" data-key="sticky-bar-drops-tax-label">
<div class="f-head"><div class="f-no">9</div><div>
<h3>The sticky buy bar drops 「税込」 once a size is chosen</h3>
<div class="f-tags"><span class="tag">Visual <small>ビジュアル</small></span><span class="tag prio mid">Medium</span></div>
</div></div>
<div class="f-body">
<p class="where">Product pages · phone, once finding 1 is fixed</p>
<p class="why"><b>Why it matters.</b> Before a size is chosen the bar reads 「¥18,700（税込）・サイズを選択してください」; after choosing ワイド 27.0 it reads 「ショアライン・ワイド・27.0cm・¥18,700」. The price is still the total, so this meets 総額表示, but Japanese shoppers expect the label beside every price, and it disappears at the moment of commitment. The line is also 12 px and wraps, leaving the price alone on a second line.</p>
<div class="shots">
<figure><img data-img="33" data-src="img/f9-sticky-nosize-a@2x.png" width="390" height="154" style="width:390px" alt="Sticky bar before size selection with 税込"><figcaption><span class="mk">9</span> Before a size: 「（税込）」 shown. Phone without mobile emulation, where the bar works.</figcaption></figure>
<figure><img data-img="34" data-src="img/f9-sticky-selected-a@2x.png" width="390" height="154" style="width:390px" alt="Sticky bar after selection without 税込"><figcaption><span class="mk">9</span> After ワイド 27.0: 「¥18,700」 with no label.</figcaption></figure>
</div>
<div class="ref"><h4>DONE RIGHT IN JAPAN</h4>
<div class="shots"><figure><img data-img="35" data-src="img/ref-balmuda-price-a@2x.png" width="390" height="240" style="width:390px" alt="BALMUDA option prices with 税込 and shipping date"><figcaption><span class="mk g">✓</span> BALMUDA: 「¥46,200（税込）」 and a dated 出荷予定 on each option. 13 Nov 2026.</figcaption></figure></div>
<ul><li><b>BALMUDA</b> labels each option's price 税込; <b>montbell</b>, <b>ASICS</b> and <b>Mizuno</b> label the product price 税込. <span class="not">Note: On shows the total without the label, which is legal; the label is a convention, not a rule.</span></li></ul>
</div>
<div class="prop"><h4>PROPOSAL</h4>
<ul><li>Two lines: name and 「¥18,700（税込）」 at 15 px on line 1; 「ワイド・27.0cm」 at 13 px on line 2.</li>
<li>One price component everywhere, so the label can't be dropped by one template.</li></ul>
<p class="because"><b>Why it will work:</b> the same price, labelled the same way at every step, removes a last-moment doubt.</p>
<p class="measure"><b>Measure:</b> 税込 present in every bar state; sticky-bar tap rate once finding 1 is fixed.</p>
</div>
</div>
</article>

<article class="finding" id="f10" data-key="payment-at-button">
<div class="f-head"><div class="f-no">10</div><div>
<h3>Payment: no word on 後払い, a text-only list, and the コンビニ fee away from the button</h3>
<div class="f-tags"><span class="tag">Content <small>機能・コンテンツ</small></span><span class="tag prio mid">Medium</span><span class="tag">Goal: trust</span></div>
</div></div>
<div class="f-body">
<p class="where">Product pages, /guide/#payment, FAQ, search · all devices</p>
<p class="why"><b>Why it matters.</b> Brolga is already ahead of ASICS, Mizuno and On by listing payment under the button. For a brand nobody knows yet, paying after delivery and a familiar wallet lower the risk of a first order. 後払い isn't offered and isn't mentioned; the only negative is 「※代金引換はご利用いただけません。」, and searching 「後払い」 returns nothing. Amazon Pay, the third most used method in goods e-commerce, is absent.</p>
<div class="shots">
<figure><img data-img="36" data-src="img/f10-payment-a@2x.png" width="390" height="200" style="width:390px" alt="Payment methods as a text line under the button"><figcaption><span class="mk">10</span> Swell 3: four methods as text, no marks, no fee.</figcaption></figure>
<figure><img data-img="37" data-src="img/f10-guide-pay-a@2x.png" width="390" height="140" style="width:390px" alt="Guide payment section with the cash-on-delivery note"><figcaption><span class="mk">10</span> /guide/: コンビニ払い ¥220 and 「代金引換はご利用いただけません」; no word on 後払い.</figcaption></figure>
</div>
<div class="ref"><h4>DONE RIGHT IN JAPAN</h4>
<ul><li><b>Apple Japan</b> shows its payment options, including a あと払い plan, on the product page before checkout (cross-check). <span class="not">Not to copy: instalments; for ¥11,000–29,700 shoes the point is choice, not spreading the cost.</span></li></ul>
</div>
<div class="prop"><h4>PROPOSAL</h4>
<ul><li>Recognisable payment marks in the service list, with 「※コンビニ払いは手数料¥220」.</li>
<li>Answer 後払い in the FAQ and in the note: 「※代金引換・後払いはご利用いただけません」.</li>
<li>Client decision: whether to add a 後払い method and Amazon Pay (which also removes address entry).</li></ul>
<p class="because"><b>Why it will work:</b> a shopper checks for their method before entering checkout; an explicit answer, even a "no", saves a trip to the FAQ.</p>
<p class="measure"><b>Measure:</b> checkout abandonment at the payment step; payment mix once methods are added. Needs checkout data we didn't see.</p>
</div>
</div>
</article>

<article class="finding" id="f11" data-key="membership-has-no-home">
<div class="f-head"><div class="f-no">11</div><div>
<h3>The run-return needs membership, but there is no 会員登録 or login anywhere</h3>
<div class="f-tags"><span class="tag">IA <small>情報設計</small></span><span class="tag prio mid">Medium</span><span class="tag">Goal: trust</span></div>
</div></div>
<div class="f-body">
<p class="where">Swell 3 buy box, top page, welcome sheet, /guide/#returns, FAQ · all devices</p>
<p class="why"><b>Why it matters.</b> The run-return is the strongest risk-reducer for a first width purchase, and its conditions are stated in full beside the button (a strength). But 「会員登録が必要」 has no link, the return process starts at 「会員ページの注文履歴」, and the header, menu and footer have no login or registration entry. A runner can't tell how to qualify, or whether a newsletter email counts.</p>
<div class="shots">
<figure><img data-img="38" data-src="img/f11-returns-a@2x.png" width="390" height="130" style="width:390px" alt="Run-return line with membership condition"><figcaption><span class="mk">11</span> Swell 3: 「会員登録が必要で…」, no link.</figcaption></figure>
<figure><img data-img="39" data-src="img/f11-menu-a@2x.png" width="390" height="180" style="width:390px" alt="Menu support group without login"><figcaption><span class="mk">11</span> Menu サポート: ご利用ガイド and よくある質問 only; no 会員 entry anywhere in the menu.</figcaption></figure>
</div>
<div class="ref"><h4>DONE RIGHT IN JAPAN</h4>
<div class="shots"><figure><img data-img="40" data-src="img/ref-asics-oneasics-a@2x.png" width="390" height="150" style="width:390px" alt="ASICS members' 30-day free return line"><figcaption><span class="mk g">✓</span> ASICS: 「OneASICS™メンバー『30日以内返品無料』対象」 names the programme under the button. 13 Nov 2026.</figcaption></figure></div>
<ul><li><b>ASICS</b> also gates its 30-day return to members, so the gate itself is local convention; the programme has a name and a sign-in in the header. The gap at Brolga is only the route.</li></ul>
</div>
<div class="prop"><h4>PROPOSAL</h4>
<ul><li>A 「ログイン／会員登録」 entry in the header or menu.</li>
<li>A 「会員について」 link beside the condition: when to register, whether a guest order can be linked, how to claim the run-return.</li>
<li>If membership is only the newsletter, say so, and stop calling the return route 「会員ページ」.</li></ul>
<p class="because"><b>Why it will work:</b> a condition the shopper can act on in one tap stops being a doubt.</p>
<p class="measure"><b>Measure:</b> registrations from the product page; run-return claims; questions to support about eligibility.</p>
</div>
</div>
</article>

<h3>Trust and help</h3>

<article class="finding" id="f12" data-key="reviews-reach-and-labels">
<div class="f-head"><div class="f-no">12</div><div>
<h3>Reviews: 4 of 198 shown, no fit summary or filter; the top block is mislabelled and unsourced</h3>
<div class="f-tags"><span class="tag">Content <small>機能・コンテンツ</small></span><span class="tag prio mid">Medium</span><span class="tag">Goal: trust</span></div>
</div></div>
<div class="f-body">
<p class="where">Product-page レビュー, top page 履いた人の声 · all devices</p>
<p class="why"><b>Why it matters.</b> For a brand new to Japan, Japanese runners with feet like the visitor's are the strongest proof that the wide fit works, and every review already records size and width. Showing four, with 194 unreachable, wastes the asset; a heading that doesn't match its content, and 198 reviews for a brand "new to Japan" with no stated source, invite "are these real?".</p>
<ul class="covers">
<li>Swell 3 shows 4 reviews; there's no "see all", filter, sort or サイズ感 summary.</li>
<li>The top-page heading 「Swell 3の平均評価 4.6（198件）」 sits over an Escarp WP review.</li>
<li>No review says whether it's a verified purchase, or whether it came from the Japanese store.</li>
</ul>
<div class="shots">
<figure><img data-img="41" data-src="img/f12-reviews-end-a@2x.png" width="390" height="330" style="width:390px" alt="Last of four reviews followed by the related rail"><figcaption><span class="mk">12</span> Swell 3: the fourth review, then こちらもおすすめ. Nothing to see more.</figcaption></figure>
<figure><img data-img="42" data-src="img/f12-top-head-a@2x.png" width="390" height="100" style="width:390px" alt="Top page review heading"><figcaption><span class="mk">12</span> Top page: a Swell 3 average as the heading…</figcaption></figure>
<figure><img data-img="43" data-src="img/f12-top-escarp-a@2x.png" width="390" height="180" style="width:390px" alt="Escarp WP review under the Swell 3 heading"><figcaption><span class="mk">12</span> …over a review of Escarp WP.</figcaption></figure>
</div>
<div class="ref"><h4>DONE RIGHT IN JAPAN</h4>
<div class="shots"><figure><img data-img="44" data-src="img/ref-mizuno-rating-a@2x.png" width="390" height="180" style="width:390px" alt="Mizuno rating under the name"><figcaption><span class="mk g">✓</span> Mizuno: ★4.8（17件） under the name, linking to the reviews. 13 Nov 2026.</figcaption></figure></div>
<ul><li><b>Mizuno</b> and <b>ASICS</b> put the rating and count under the name. None of the benchmark pages we read showed a width filter on reviews; Brolga's attributes would make one easy. <span class="not">Not to copy: Mizuno's reviews at screen 10.7.</span></li></ul>
</div>
<div class="prop"><h4>PROPOSAL</h4>
<ul><li>A サイズ感 summary (小さい / ちょうどいい / 大きい) from a one-tap question at review time, a 標準／ワイド filter, and 「すべてのレビューを見る（198件）」.</li>
<li>Top page: 「Brolgaを履いた人の声」 with the model on each card, or three Swell 3 reviews under the Swell 3 average.</li>
<li>One line of source: 「Brolga JPでご購入いただいたお客様のレビューです」, or the true source.</li></ul>
<p class="because"><b>Why it will work:</b> it answers "how does it fit someone like me" with the data the brand already collects, and removes the reason to doubt it.</p>
<p class="measure"><b>Measure:</b> review interaction → add-to-cart; filter use by width.</p>
</div>
</div>
</article>

<article class="finding" id="f13" data-key="ships-from-japan-buried">
<div class="f-head"><div class="f-no">13</div><div>
<h3>「国内倉庫から発送・関税なし」 is only in the FAQ</h3>
<div class="f-tags"><span class="tag">Content <small>機能・コンテンツ</small></span><span class="tag prio mid">Medium</span><span class="tag">Goal: trust</span></div>
</div></div>
<div class="f-body">
<p class="where">Top page, product-page delivery line, announcement bar · all devices</p>
<p class="why"><b>Why it matters.</b> The site introduces Brolga as 「オーストラリア・フリーマントル生まれ」, which raises the next questions: does it ship from abroad, are there customs fees, who handles problems? The answers are good (a Chiba warehouse, no extra fees, a Japanese company, Japanese-hours support), but they sit in the first FAQ and in 会社概要. The delivery line under the button says 「1〜2営業日で発送」 without saying from where.</p>
<div class="shots">
<figure><img data-img="45" data-src="img/f13-faq-a@2x.png" width="390" height="150" style="width:390px" alt="FAQ answer about domestic warehouse"><figcaption><span class="mk">13</span> /guide/ FAQ: 「いいえ。すべての商品は国内（千葉県）の倉庫から発送…」.</figcaption></figure>
<figure><img data-img="46" data-src="img/f13-delivery-a@2x.png" width="390" height="92" style="width:390px" alt="Delivery line under the button"><figcaption><span class="mk">13</span> Swell 3: the delivery line doesn't say it ships from Japan.</figcaption></figure>
</div>
<div class="ref"><h4>DONE RIGHT IN JAPAN</h4>
<div class="shots"><figure><img data-img="47" data-src="img/ref-mizuno-bar-a@2x.png" width="390" height="92" style="width:390px" alt="Mizuno service bar under the header"><figcaption><span class="mk g">✓</span> Mizuno: 「シューズ返品送料無料サービス実施中」 as a bar under the header. 13 Nov 2026.</figcaption></figure></div>
<ul><li><b>Mizuno</b> puts 「9時までの注文で当日出荷」 beside the price because speed from a domestic warehouse is its edge. <span class="not">Not to copy: the same-day promise; the transferable part is placing the delivery fact at the price.</span></li>
<li><b>montbell</b> shows 「在庫あり 1～3日後に発送予定」 for each colour and size.</li></ul>
</div>
<div class="prop"><h4>PROPOSAL</h4>
<ul><li>Delivery line and announcement bar: 「国内倉庫から1〜2営業日で発送・関税なし」.</li>
<li>A short 「日本での体制」 strip on the top page: ブロルガ・ジャパン合同会社, Chiba warehouse, 日本語サポート（平日10〜18時）, link to 特定商取引法に基づく表記.</li></ul>
<p class="because"><b>Why it will work:</b> it answers the fear where it arises, in a few words the brand can already prove.</p>
<p class="measure"><b>Measure:</b> opens of the FAQ 「海外から発送されますか？」; first-visit bounce on the top page.</p>
</div>
</div>
</article>

<article class="finding" id="f14" data-key="help-routes-dead-end">
<div class="f-head"><div class="f-no">14</div><div>
<h3>「LINEで相談する」 has no LINE, contact isn't in the menu, and search can't answer service questions</h3>
<div class="f-tags"><span class="tag">IA <small>情報設計</small></span><span class="tag prio mid">Medium</span><span class="tag">Goal: trust</span></div>
</div></div>
<div class="f-body">
<p class="where">Footer, /guide/#contact, menu, search · all devices</p>
<p class="why"><b>Why it matters.</b> LINE is the channel Japanese shoppers expect for a quick question such as "which width?", and Japanese users like to self-serve before contacting a shop. Here both routes end in nothing: a promise the site doesn't keep is the kind of broken detail that costs a foreign brand trust.</p>
<ul class="covers">
<li>Footer 「LINEで相談する」 → /guide/#contact, which lists only an email address; no LINE link, ID or QR anywhere, though returns and size changes are routed to LINE.</li>
<li>The menu has no お問い合わせ; the phone number is only on the 特商法 page.</li>
<li>Search for 返品, 送料, 後払い or サイズ returns 「一致する商品はありません」 with no link to the guide; 「LINE」 finds the shoe Nightline.</li>
</ul>
<div class="shots">
<figure><img data-img="48" data-src="img/f14-contact-a@2x.png" width="390" height="208" style="width:390px" alt="Contact section with email only"><figcaption><span class="mk">14</span> /guide/#contact: 「メール・LINEで承ります」, then an email address only.</figcaption></figure>
<figure><img data-img="49" data-src="img/f14-search-a@2x.png" width="390" height="200" style="width:390px" alt="Search for 返品 with no results"><figcaption><span class="mk">14</span> Search 「返品」: no match, only product categories offered.</figcaption></figure>
</div>
<div class="ref"><h4>DONE RIGHT IN JAPAN</h4>
<ul><li>Contact and search routes were not measured on the benchmarks in this run. The convention the finding rests on: Japanese stores list their support channels with hours in the menu and footer, and on-site search returns help pages for service words. <span class="not">To confirm on two benchmarks before the next version (see A3).</span></li></ul>
</div>
<div class="prop"><h4>PROPOSAL</h4>
<ul><li>Launch and link the LINE official account (add-friend button, QR on desktop, what it handles, reply hours), or remove every LINE mention until it exists.</li>
<li>Add お問い合わせ (LINE, メール, 電話 with hours) to the menu's サポート group.</li>
<li>Index guide and FAQ headings in search as a second result group; on zero results, link 「ご利用ガイド・よくある質問」; match whole words.</li></ul>
<p class="because"><b>Why it will work:</b> each promise on the site leads somewhere, and the search box answers what people actually type into it.</p>
<p class="measure"><b>Measure:</b> contact clicks → contact sent; zero-result search rate and the queries behind it.</p>
</div>
</div>
</article>

<h3 id="further">Further findings</h3>
<p class="small">Standalone Medium items that don't merge with a main finding. Each is a contained change.</p>
<div class="scroll"><table class="tbl more">
<tr><th style="width:48px">#</th><th>Finding</th><th style="width:22%">Where</th><th style="width:90px">Priority</th><th style="width:110px">Related</th></tr>
<tr id="f15"><td>15</td><td>Width, the brand's main axis, is a second-level control on the listing (inside 絞り込み, behind the use chips), and a wide-filtered list keeps the H1 「ランニングシューズ」 and its page title; only a small chip says ワイド. Add a width toggle beside the chips, and name the filter in the H1 and title.<img class="thumb" data-img="50" data-src="img/f15-wide-list-a@2x.png" width="390" height="345" style="width:390px" alt="Wide list with unchanged H1"></td><td>/shoes/ · phone</td><td><span class="dot mid">Medium</span></td><td><a href="#f5">Finding 5</a></td></tr>
<tr id="f16"><td>16</td><td>The size filter ignores stock: ワイド + 22.0 returns 7 of 7, including Longshore, which has no size in stock. Longshore's page keeps カートに追加 as the main button above 「再入荷のお知らせを受け取る」. Filter by in-stock sizes; make the restock notice the main action when nothing is available.<img class="thumb" data-img="51" data-src="img/f16-longshore-a@2x.png" width="390" height="370" style="width:390px" alt="Longshore with all sizes struck and add to cart"></td><td>/shoes/, Longshore · all</td><td><span class="dot mid">Medium</span></td><td><a href="#f5">Finding 5</a></td></tr>
<tr id="f17"><td>17</td><td>The low-stock mark is a 6 px amber dot on the size button, explained only to screen readers (「残りわずか」). It sits on the most common men's sizes and can read as "selected" or a glitch. Add a 「● 残りわずか」 legend on the サイズ row and append it to the chosen size.<img class="thumb" data-img="52" data-src="img/f17-lowdot-a@2x.png" width="390" height="190" style="width:390px" alt="Size button with a small dot"></td><td>Product pages · all</td><td><span class="dot mid">Medium</span></td><td><a href="#f7">Finding 7</a></td></tr>
<tr id="f18"><td>18</td><td>「ほかのモデルと比べる」 shows the same four models on every page; on 5 of the 9 product pages with a table (Coastal 2, Ebb, Nightline, Escarp Lite, Longshore) the current model isn't in it at all. Build it from this model plus the 2–3 closest (same use, and the wide sibling for standard-only models).<img class="thumb" data-img="53" data-src="img/f18-coastal-compare-a@2x.png" width="390" height="170" style="width:390px" alt="Compare table on the Coastal 2 page, starting with Swell 3"><br><span class="small">On the Coastal 2 page: columns Swell 3, Updraft Trainer, Updraft Carbon, Escarp WP.</span></td><td>Product pages · phone</td><td><span class="dot mid">Medium</span></td><td><a href="#f7">Finding 7</a></td></tr>
</table></div>
</section>

<section id="directions">
<div class="sec-head"><div class="no">05</div><h2>Improvement directions</h2>
<p class="lead">The findings group into three directions. Each could be one piece of work.</p></div>
<ol class="order">
<li><b>Let the page work on the phone</b><span>The page fits the screen, nothing interrupts the first product view, and Japanese reads like Japanese: findings 1, 2, 3, 4, 9.</span></li>
<li><b>Carry the width, then settle it</b><span>The width chosen in search, the menu or the filter reaches the product page, and the width and size are settled beside the selector: findings 5, 6, 7, 8, 15, 16, 17, 18.</span></li>
<li><b>Answer an imported brand's doubts where they arise</b><span>Where it ships from, how to pay, how to qualify for the run-return, who answers, and whose reviews these are: findings 10, 11, 12, 13, 14.</span></li>
</ol>
</section>

<section id="crosscheck">
<div class="sec-head"><div class="no">06</div><h2>Cross-check against strong brands</h2>
<p class="lead">Do the conventions behind the findings hold beyond running shoes? Tested on three brands with mature Japanese sites, at 390 px on 13 November 2026.</p></div>
<div class="scroll"><table class="tbl">
<tr><th>Claim (findings)</th><th>Apple Japan (tech)</th><th>BALMUDA (appliances)</th><th>montbell (outdoor)</th><th>Brolga AU (home)</th><th>Verdict</th></tr>
<tr><td>No pop-up over the product on arrival (2)</td><td>None seen</td><td>None seen</td><td>Not recorded</td><td>Not reviewed</td><td><span class="verdict holds">Holds</span></td></tr>
<tr><td>The page fits the phone (1)</td><td>Not measured</td><td>390 px, no sideways scroll</td><td>Not measured</td><td>Not reviewed</td><td><span class="verdict holds">Holds</span> · also a WCAG requirement</td></tr>
<tr><td>Help sits at the hard choice (6, 7)</td><td>「必要な容量がわからない場合」 under the storage choice</td><td>—</td><td>「サイズ表」 beside the size select</td><td>Not reviewed</td><td><span class="verdict holds">Holds</span></td></tr>
<tr><td>税込 beside every price, including options (9)</td><td>Not recorded</td><td>「¥46,200（税込）」 on each option</td><td>「¥19,900（税込）」</td><td>n/a</td><td><span class="verdict mostly">Mostly holds</span> · On omits the label legally, so finding 9 stays Medium</td></tr>
<tr><td>Delivery timing near the decision (13)</td><td>「最短で翌日に無料でお届け」 by the price and at the button</td><td>Dated 「11月14日出荷予定」 per option</td><td>「1～3日後に発送予定」 per colour and size</td><td>Not reviewed</td><td><span class="verdict holds">Holds</span></td></tr>
<tr><td>Payment options shown before checkout (10)</td><td>Payment section with a あと払い plan</td><td>Not recorded</td><td>Not recorded</td><td>Not reviewed</td><td><span class="verdict mostly">Mostly holds</span> · one brand of three seen; 後払い kept as a client question, not a requirement</td></tr>
<tr><td>Risk-reversal stated at the button (11)</td><td>—</td><td>「100日間返金保証」 next to 購入</td><td>—</td><td>Not reviewed</td><td><span class="verdict holds">Holds</span> · Brolga already does this; the gap is the membership route</td></tr>
<tr><td>Conditions as ※ notes on claims (strength)</td><td>Footnote markers on every claim with a condition</td><td>—</td><td>—</td><td>Not reviewed</td><td><span class="verdict holds">Holds</span></td></tr>
</table></div>
<p class="small">UNIQLO, planned as the apparel brand, returned "Access Denied" and was replaced by montbell, whose shoe page overlaps the category. The Australian site was not supplied, so whether a problem comes from the shared template or the Japanese version could not be checked; that is a client question.</p>
</section>

<section id="next">
<div class="sec-head"><div class="no">07</div><h2>Next steps</h2>
<p class="lead">Ordered by effect and effort. Phase 1 is CSS and behaviour, most of it proven live during the review.</p></div>
<div class="scroll"><table class="tbl">
<tr><th>Phase</th><th>Findings</th><th>Change</th><th>Test hypothesis and metric</th></tr>
<tr><td>1 · weeks 1–2</td><td>1, 2, 3, 4, 9</td><td>CSS, one behaviour change, one component</td><td>If the product page fits the phone and isn't covered on arrival, more first-visit mobile sessions reach カートに追加. Metric: mobile product-page bounce within 10 s; add-to-cart rate.</td></tr>
<tr><td>2 · weeks 2–5</td><td>5, 6, 7, 8, 15, 16, 17, 18</td><td>URL state, size-guide content (girth data from the client), fit copy, gallery, listing controls</td><td>If the width is carried and settled at the selector, fewer wide-intent shoppers add 標準 and fewer exchange width. Metric: 標準 ⇄ ワイド exchanges; size-guide open → add-to-cart.</td></tr>
<tr><td>3 · month 2</td><td>10, 11, 12, 13, 14</td><td>Content, support routes, membership entry, review component</td><td>If import doubts are answered at the button, more first-time visitors buy. Metric: first-order conversion; pre-purchase contacts.</td></tr>
</table></div>
<p>Next, after your feedback on this draft: a current-vs-proposed mock of the Swell 3 product page on a phone, covering findings 1, 2, 5, 6, 7, 8, 9 and 12 in the client's design system.</p>
<h3 id="questions">Questions for the client</h3>
<ul>
<li>Girth (足囲, mm) per size for each width, from the lasts? Without it, finding 6 can't be fully answered.</li>
<li>What does 「会員」 mean today: an account, or the newsletter? Can a guest order use the run-return? (finding 11)</li>
<li>Is the LINE official account live, or planned? (finding 14)</li>
<li>Are 後払い or Amazon Pay planned, and what are the constraints? (finding 10)</li>
<li>Where do the 198 Swell 3 reviews come from: the Japanese store, or translated from Australia? (finding 12)</li>
<li>What is the basis of Coastal 2's struck-through ¥15,400 (二重価格表示)? (A2)</li>
<li>Analytics we'd use to size the findings: mobile share of product-page sessions, first-visit bounce, size-guide opens, return and exchange reasons by width and size.</li>
<li>Access to the Australian site, to check which findings come from the shared template.</li>
</ul>
</section>

<section id="appendix">
<div class="sec-head"><div class="no">08</div><h2>Appendix</h2></div>
<h3 id="a1">A1 · Accessibility</h3>
<p class="small">WCAG 2.2 AA, with JIS X 8341-3:2016 (which follows WCAG 2.0 AA) as the Japanese standard. Contrast passes everywhere except a decorative watermark.</p>
<div class="scroll"><table class="tbl"><tr><th>Issue</th><th>Criterion</th><th>Where</th></tr>
<tr><td>Pages 868–1,189 px wide at 390; dialogs laid out off-screen (finding 1)</td><td>1.4.10 Reflow · JIS X 8341-3</td><td>Top, product pages, /guide/</td></tr>
<tr><td>Focus moved into the email field without user action (finding 2)</td><td>3.2.1 On Focus (advisory) · 2.4.3 Focus Order</td><td>Welcome sheet</td></tr>
<tr><td>Decision text at 12–13 px (finding 3)</td><td>Best practice for older users; scales with root font size, so 1.4.4 passes</td><td>All pages</td></tr>
<tr><td>Low-stock meaning only in aria-label (finding 17)</td><td>1.3.3 Sensory Characteristics · 1.4.1 Use of Color</td><td>Size grid</td></tr>
<tr><td>Sizes announced as toggle buttons (aria-pressed), width and colour as radios</td><td>4.1.2 Name, Role, Value</td><td>Size grid</td></tr>
<tr><td>Gallery track can't be scrolled from the keyboard; no label</td><td>2.1.1 Keyboard</td><td>Product-page gallery</td></tr>
<tr><td>Feature headings (H3) sit directly under the H1; accordion labels aren't headings</td><td>1.3.1 Info and Relationships (minor)</td><td>Product pages</td></tr>
<tr><td>Chips, filter, sort and footer links are 40 px tall (above the 24 px minimum, below the system's own 44 px)</td><td>2.5.8 Target Size passes; platform guidance</td><td>/shoes/, footer</td></tr>
<tr><td>Size option borders 1.6:1 (#C7CDD2 on white); the number identifies each option</td><td>1.4.11 not strictly failed</td><td>Size grid</td></tr>
</table></div>
<h3 id="a2">A2 · Structure and polish (Low)</h3>
<ul>
<li>「¥11,000以上で送料無料」 has no ※ for the Okinawa and remote-island surcharge (¥1,100), which appears only in the accordion, /guide/ and 特商法.</li>
<li>Chips, 絞り込み, 並び替え and footer links are 40 px tall; the system's controls are 44 px.</li>
<li>After tapping カートに追加 without a size, the button stays grey (a touch-hover state) beside the error, and reads as disabled.</li>
<li>Size option borders are 1.6:1; use a 3:1 neutral for unselected options.</li>
<li>The large model-name watermark on product slide 1 is mostly hidden behind the shoe.</li>
<li>Desktop: カートに追加 is below the first screen and there is no sticky bar or sticky buy column.</li>
<li>One concept, many names: the catalogue has 8 labels (すべてのシューズ, ランニングシューズ, ランニングシューズ一覧, 商品一覧…), the size guide 4 (IA analysis, label audit).</li>
<li>「配送・返品について詳しく」 lands on shipping only; 返品・交換 starts 0.8 screens lower.</li>
<li>「カートに追加」 rather than the more common 「カートに入れる」; small, consider with the A/B programme.</li>
<li>Small structural items: no キッズ tile on the top page; zero-result text calls a width a 用途; お支払い方法 twice in the footer; guide tabs not sticky; 「すべて見る」 on 新作とおすすめ opens the full list.</li>
<li>Coastal 2 is shown at ¥11,000 with a struck-through ¥15,400 and a セール badge; the struck price needs a basis under the CAA price-display guidance (client question).</li>
</ul>
<h3 id="a3">A3 · Scope limits</h3>
<div class="grid2"><div class="panel"><h4>NOT COVERED</h4><ul><li>Cart, checkout, account and the coupon flow (no adding to cart or entering data).</li><li>Real devices: Chrome mobile emulation only, no iPhone Safari or Android hardware; screen-reader output inferred from attributes, not heard.</li><li>Analytics and A/B data: none supplied; metrics are named, not sized.</li><li>The Australian home-market site (not supplied).</li></ul></div><div class="panel"><h4>TO CONFIRM</h4><ul><li>How finding 1 looks on iOS Safari (overflow measured in Chrome; the fix holds on any browser).</li><li>Whether account features exist behind checkout (finding 11).</li><li>Contact and search conventions on two benchmarks (finding 14).</li><li>HOKA and New Balance product pages (blocked by bot checks during research).</li></ul></div></div>
<h3 id="a4">A4 · Method</h3>
<p>The site was served locally from the supplied build and reviewed in Chrome at 390 × 844 (mobile emulation) and 1440 × 900, every page loaded as a first visit, with every pop-up, accordion, filter, option and the menu and footer opened once. Three review lenses ran as separate, independent agents with the same inputs: UI craft and accessibility, information architecture (with eight task paths), and product, decision support and trust. Market research and benchmarks were read live; a cross-check tested the load-bearing claims on three brands outside the category. The 48 lens findings were grouped into the 18 findings here and 11 Low items (one Low item, the Coastal 2 struck price, was added at writing); every finding was re-checked on the rendered pages on 17 November, which changed one detail (finding 1: the sticky bar reaches the screen but its button doesn't). Two further independent agents checked this document's facts and its design before it was shared. A person directed the review and decides what goes to the client. This document uses the client's Barlow Condensed (embedded from the site's own files); Japanese text renders in the reader's system Japanese font rather than Noto Sans JP, which is not embedded.</p>
<h3 id="a5">A5 · Sources</h3>
<ol class="sources">
<li>経済産業省 令和7年度 電子商取引に関する市場調査 (press release 21 Oct 2026, updated 11 Nov 2026), table 3-3 and p.25. meti.go.jp/press/2026/10/20261021001.html</li>
<li>経済産業省 令和6年度 電子商取引に関する市場調査報告書 (Aug 2025), §4.2, smartphone share of goods EC. meti.go.jp/press/2025/08/20250826005</li>
<li>総務省 令和7年 通信利用動向調査 (published 29 May 2026).</li>
<li>Infcurion 決済動向2025年調査 (reported 19 Jun 2025); 決済動向2026年調査 (8 Jul 2026).</li>
<li>GMO Payment Gateway, EC payment survey 2025 (reported 1 Dec 2025).</li>
<li>消費者庁, 二重価格表示 (price-display guidance). caa.go.jp</li>
<li>JIS S 5037 shoe sizing (width classes by girth), as published in a retailer's size table. monotaro.com/note/productinfo/safetyshoes/</li>
<li>W3C, Requirements for Japanese Text Layout (JLReq).</li>
<li>WCAG 2.2; JIS X 8341-3:2016.</li>
<li>Benchmarks read live at 390 × 844, 13 Nov 2026: asics.com/jp, jpn.mizuno.com, on.com/ja-jp, hoka.com/jp (listing only), shop.newbalance.jp (unreachable); cross-check: apple.com/jp, balmuda.com/jp, webshop.montbell.jp. On's product page re-measured for page layout on 17 Nov 2026.</li>
</ol>
</section>

<footer class="doc">Draft for discussion. Screenshots of other sites are shown for comparison only. The Brolga JP site states that it is a demonstration store.</footer>
</main>
</template>

<!-- embedded images removed -->
<script>/* removed in this edition: templates/lang.js */</script>
</body>
</html>
```
