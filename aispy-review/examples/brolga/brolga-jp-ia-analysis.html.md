# brolga-jp-ia-analysis.html

The markup and text of `examples/brolga/brolga-jp-ia-analysis.html`, with its embedded images, CSS and scripts removed. How it renders: `skills/product-review/templates/layout-spec.md`.

```html
<!DOCTYPE html>
<html lang="en" data-doc="ia">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Brolga JP — Information architecture analysis (draft)</title>
<style>/* removed in this edition: templates/base.css and this brand's theme.css */</style>
<style>/* removed in this edition: templates/base.css and this brand's theme.css */</style>
</head>
<body>
<div class="lang-switch" role="group" aria-label="Language"><button data-l="en" aria-pressed="true">EN</button><button data-l="ja" aria-pressed="false">日本語</button></div>
<div id="app"></div>
<div id="lb" aria-hidden="true"><img alt=""></div>

<template id="t-en" data-title="Brolga JP — Information architecture analysis (draft)">
<div class="backbar"><div class="wrap"><a href="index.html">← All deliverables</a><span>DELIVERABLE 2 OF 3 · IA ANALYSIS</span></div></div>

<header class="cover"><div class="wrap">
<div class="kicker">INFORMATION ARCHITECTURE · BROLGA JP · DRAFT</div>
<h1>Width is a first-class route into the catalogue, but the structure drops it between pages</h1>
<p>Width help, membership and support also have no fixed place. How the navigation, page order and labels support, or get in the way of, the tasks a Japanese runner comes to do, walked on a phone. Read with the <a href="brolga-jp-localisation-review.html" style="color:#fff">localisation review</a>.</p>
<div class="counts"><div><b>8</b><span>TASK PATHS</span></div><div><b>3</b><span>FAIL</span></div><div><b>4</b><span>PARTLY</span></div><div><b>1</b><span>SUCCEEDS</span></div></div>
<div class="status">DRAFT · FOR DISCUSSION</div>
</div></header>

<nav class="toc" aria-label="Sections"><div class="wrap">
<a href="#summary">Summary</a><a href="#nav">Navigation</a><a href="#layout">Page layout</a><a href="#headings">Headings</a><a href="#paths">Task paths</a><a href="#labels">Labels</a><a href="#ia-findings">IA findings</a><a href="#proposal">Proposed structure</a><a href="#candidates">Additional findings</a><a href="#notes">Notes</a>
</div></nav>

<main class="wrap">

<section id="summary">
<div class="sec-head"><div class="no">01</div><h2>Summary</h2>
<p class="lead">The frame is sound: width is a menu axis (2 taps to the wide list), the buy box runs 足幅 → カラー → サイズ → button, and search understands 幅広 and 4E. The problems sit at the hand-offs between pages, and around the decision.</p></div>
<div class="scroll"><table class="tbl">
<tr><th style="width:30%">Issue</th><th>What we measured</th><th style="width:24%">Best local reference</th><th style="width:12%">Findings</th></tr>
<tr><td><b>The width doesn't travel.</b> The chosen width and every filter live in page state only.</td><td>Wide list → product page: 7 of 7 open on 標準. Filter + back: 7件 → 10件, 4 taps to rebuild. 0 filter or sort parameters in the URL.</td><td>HOKA: width as a URL variant, 「ワイド」 in the tile name</td><td><a href="brolga-jp-localisation-review.html#f5">#5</a> IA-1, IA-2</td></tr>
<tr><td><b>Width help has three homes and no decisive answer.</b></td><td>The same overlapping text in 3 places; 0 girth values; the help link 0.27 screens below the width toggle, labelled for サイズ. 4 names for the size guide.</td><td>ASICS: サイズガイド at the size row and web foot measuring under the button</td><td><a href="brolga-jp-localisation-review.html#f6">#6</a> IA-3</td></tr>
<tr><td><b>Fit facts sit after the choice.</b></td><td>Escarp WP half-size note at screen 3.8 (grid at 2.5); Updraft Carbon's wide alternative first appears at 3.7, sideways in a table.</td><td>On: fit verdict under the add button</td><td><a href="brolga-jp-localisation-review.html#f7">#7</a> IA-7, IA-15</td></tr>
<tr><td><b>Help has no home.</b> Contact, returns and the size guide are not in the menu; LINE and search dead-end.</td><td>Menu サポート: 2 links. Contact: 1 route, footer only, 6–7 screens down. 7 queries tried in search (返品, 送料, 後払い, PayPay, サイズ, 27, LINE): 0 answers.</td><td>HOKA: カスタマーサービス, login and order status in the menu</td><td><a href="brolga-jp-localisation-review.html#f14">#14</a> IA-6, IA-8, IA-9</td></tr>
<tr><td><b>Membership is a condition without a home.</b></td><td>0 login, registration or 会員ページ entries in header, menu or footer; the run-return condition in 3 places.</td><td>ASICS: OneASICS named under the button, sign-in in the header</td><td><a href="brolga-jp-localisation-review.html#f11">#11</a> IA-5</td></tr>
</table></div>
</section>

<section id="nav">
<div class="sec-head"><div class="no">02</div><h2>Navigation</h2>
<p class="lead">The phone menu as shipped, HOKA Japan's menu (read live on 17 November 2026), and the proposed structure. Desktop uses the same groups in a mega panel with three top-level items.</p></div>
<div class="trees">
<div class="tree"><h4>BROLGA JP (AS SHIPPED)</h4><ul>
<li class="g">用途で選ぶ</li><ul><li>ロード · トレイル · レース · キッズ</li><li>すべてのシューズ</li></ul>
<li class="g">足幅で選ぶ</li><ul><li class="ok">標準（2E相当） · ワイド（4E相当）</li></ul>
<li class="g">足幅のこと</li><ul><li class="bad">one link standing as a group; no link on to the wide models</li></ul>
<li class="g">サポート</li><ul><li>ご利用ガイド · よくある質問</li><li class="bad">✕ no お問い合わせ, 返品・交換, サイズガイド</li><li class="bad">✕ no ログイン or 会員登録 anywhere</li></ul>
<li class="d">Footer only: LINEで相談する (no LINE), メール, 返品・交換, サイズの選び方</li></ul></div>
<div class="tree"><h4>HOKA JAPAN</h4><ul>
<li class="g">メンズ / レディース</li><ul><li>新着 · 特集 · ベストセラー</li><li>シューズ: ロード · トレイル · …</li><li class="ok">ワイドサイズ (its own entry)</li><li>用途別: ランニング · レース · リカバリー</li><li>モデル名: クリフトン · ボンダイ · …</li></ul>
<li class="g">Account</li><ul><li class="ok">マイアカウント · ログイン · アカウントの作成</li><li class="ok">ご注文の確認 · 配送状況の確認</li></ul>
<li class="g">Help</li><ul><li class="ok">カスタマーサービス (help centre)</li></ul>
<li class="d">Organised by gender, then type, use and model; account and help in the same menu</li></ul></div>
<div class="tree"><h4>PROPOSED FOR BROLGA</h4><ul>
<li class="g">用途で選ぶ</li><ul><li>ロード · トレイル · レース · キッズ</li><li>すべてのシューズ</li></ul>
<li class="g">足幅で選ぶ</li><ul><li class="new">足幅の選び方（サイズガイド）</li><li>標準（2E相当） · ワイド（4E相当）</li></ul>
<li class="g">サポート</li><ul><li class="new">配送・送料 · 返品・交換 · お支払い方法</li><li>よくある質問</li><li class="new">お問い合わせ（LINE · メール · 電話）</li></ul>
<li class="g">会員</li><ul><li class="new">ログイン／会員登録 · 会員について</li></ul></ul></div>
</div>
<p><b>What the comparison shows.</b> Brolga already does what HOKA does for width, and better: width is a top-level way in, not a sub-item (strength). What HOKA's menu has and Brolga's doesn't is everything around the purchase: an account, order status and a help centre, all one tap from the menu (IA-5, IA-9). The single-link 足幅のこと group folds naturally into 足幅で選ぶ as its first item, where it becomes the width help the product page lacks (IA-3).</p>
</section>

<section id="layout">
<div class="sec-head"><div class="no">03</div><h2>Page layout by type</h2>
<p class="lead">Each section is tagged by the job it does for the runner. The bars show where each job sits and how much of the page it takes on a 390 × 844 phone, measured from the rendered pages.</p></div>
<div class="legend-row"><span><i class="r-decide"></i>Decide</span><span><i class="r-reassure"></i>Reassure</span><span><i class="r-persuade"></i>Persuade</span><span><i class="r-sell"></i>Sell more</span><span><i class="r-navigate"></i>Navigate</span></div>
<h3>Why each page exists</h3>
<div class="scroll"><table class="tbl">
<tr><th style="width:20%">Page</th><th style="width:34%">How visitors arrive</th><th>What they need to do here</th></tr>
<tr><td><b>Top page</b></td><td>Brand search, a social profile link, ads</td><td>Learn what the brand is and whether it's for their foot, decide whether to trust it, and find where to start</td></tr>
<tr><td><b>All shoes</b></td><td>Top page, menu, a search for 「幅広 ランニングシューズ」</td><td>See which models come in wide and suit their running, and narrow to one or two</td></tr>
<tr><td><b>Product page</b></td><td>A model-name search, social posts, the listing</td><td>Settle width, size and fit, check price, delivery and returns, and add to cart</td></tr>
<tr><td><b>Size guide</b></td><td>The サイズガイド link beside the size selector</td><td>Find their width and size, and how to measure</td></tr>
</table></div>
<div class="layoutcard" id="layout-pdp">
<h3>Product page (Swell 3)</h3>
<div class="pmap">
<div class="r"><b>Brolga JP · Swell 3<small>6.3 screens · 11 sections</small></b><div class="bar">
<div class="s r-navigate" style="left:0.00%;width:1.92%" tabindex="0" role="img" aria-label="Header and breadcrumb (screens 1–1.2)" data-tip="Header and breadcrumb (screens 1–1.2)"></div>
<div class="s r-persuade" style="left:1.92%;width:5.88%" tabindex="0" role="img" aria-label="Gallery (1 / 3) (screens 1.2–1.7)" data-tip="Gallery (1 / 3) (screens 1.2–1.7)"></div>
<div class="s r-decide" style="left:7.79%;width:4.91%" tabindex="0" role="img" aria-label="Name, rating, price （税込） (screens 1.7–2.1)" data-tip="Name, rating, price （税込） (screens 1.7–2.1)"></div>
<div class="s r-decide" style="left:12.70%;width:8.63%" tabindex="0" role="img" aria-label="足幅 · カラー · サイズ · カートに追加 (screens 2.1–2.8)" data-tip="足幅 · カラー · サイズ · カートに追加 (screens 2.1–2.8)"></div>
<div class="s r-reassure" style="left:21.33%;width:3.55%" tabindex="0" role="img" aria-label="Delivery, returns, payment lines (screens 2.8–3.1)" data-tip="Delivery, returns, payment lines (screens 2.8–3.1)"></div>
<div class="s r-persuade" style="left:24.88%;width:4.44%" tabindex="0" role="img" aria-label="特徴 (open) (screens 3.1–3.4)" data-tip="特徴 (open) (screens 3.1–3.4)"></div>
<div class="s r-reassure" style="left:29.32%;width:2.43%" tabindex="0" role="img" aria-label="スペック · 配送・返品 · お手入れ (closed) (screens 3.4–3.7)" data-tip="スペック · 配送・返品 · お手入れ (closed) (screens 3.4–3.7)"></div>
<div class="s r-decide" style="left:31.75%;width:7.79%" tabindex="0" role="img" aria-label="モデルを比べる (fixed four) (screens 3.7–4.3)" data-tip="モデルを比べる (fixed four) (screens 3.7–4.3)"></div>
<div class="s r-reassure" style="left:39.54%;width:13.65%" tabindex="0" role="img" aria-label="レビュー (4 of 198) (screens 4.3–5.4)" data-tip="レビュー (4 of 198) (screens 4.3–5.4)"></div>
<div class="s r-sell e" style="left:53.19%;width:9.03%" tabindex="0" role="img" aria-label="こちらもおすすめ (screens 5.4–6.2)" data-tip="こちらもおすすめ (screens 5.4–6.2)"></div>
<div class="s r-navigate e" style="left:62.22%;width:13.38%" tabindex="0" role="img" aria-label="Footer (screens 6.2–7.3)" data-tip="Footer (screens 6.2–7.3)"></div>
</div></div>
<div class="r"><b>On · Cloudrunner 3 Max<small>8.3 screens · 10 sections</small></b><div class="bar">
<div class="s r-navigate" style="left:0.00%;width:1.82%" tabindex="0" role="img" aria-label="Header (screens 1–1.2)" data-tip="Header (screens 1–1.2)"></div>
<div class="s r-persuade" style="left:1.82%;width:8.16%" tabindex="0" role="img" aria-label="Gallery (screens 1.2–1.8)" data-tip="Gallery (screens 1.2–1.8)"></div>
<div class="s r-decide" style="left:9.98%;width:6.91%" tabindex="0" role="img" aria-label="Name, use blocks, size, add to bag (screens 1.8–2.4)" data-tip="Name, use blocks, size, add to bag (screens 1.8–2.4)"></div>
<div class="s r-decide" style="left:16.89%;width:0.81%" tabindex="0" role="img" aria-label="サイズとフィット感 (fit verdict) (screens 2.4–2.5)" data-tip="サイズとフィット感 (fit verdict) (screens 2.4–2.5)"></div>
<div class="s r-reassure" style="left:17.70%;width:0.81%" tabindex="0" role="img" aria-label="配送料＆返品送料 (screens 2.5–2.5)" data-tip="配送料＆返品送料 (screens 2.5–2.5)"></div>
<div class="s r-persuade" style="left:18.51%;width:6.94%" tabindex="0" role="img" aria-label="Materials, specs (screens 2.5–3.1)" data-tip="Materials, specs (screens 2.5–3.1)"></div>
<div class="s r-persuade" style="left:25.45%;width:12.55%" tabindex="0" role="img" aria-label="Features and technology (screens 3.1–4.2)" data-tip="Features and technology (screens 3.1–4.2)"></div>
<div class="s r-persuade" style="left:37.99%;width:16.97%" tabindex="0" role="img" aria-label="Brand story blocks (screens 4.2–5.6)" data-tip="Brand story blocks (screens 4.2–5.6)"></div>
<div class="s r-sell e" style="left:54.97%;width:18.76%" tabindex="0" role="img" aria-label="Collection and picks (screens 5.6–7.2)" data-tip="Collection and picks (screens 5.6–7.2)"></div>
<div class="s r-navigate e" style="left:73.73%;width:26.27%" tabindex="0" role="img" aria-label="Footer (screens 7.2–9.3)" data-tip="Footer (screens 7.2–9.3)"></div>
</div></div>
<div class="r prop"><b>Proposed<small>6.4 screens · 11 sections</small></b><div class="bar">
<div class="s r-navigate" style="left:0.00%;width:1.92%" tabindex="0" role="img" aria-label="Header and breadcrumb (screens 1–1.2)" data-tip="Header and breadcrumb (screens 1–1.2)"></div>
<div class="s r-persuade" style="left:1.92%;width:5.88%" tabindex="0" role="img" aria-label="Gallery with dots (5–6 images) (screens 1.2–1.7)" data-tip="Gallery with dots (5–6 images) (screens 1.2–1.7)"></div>
<div class="s r-decide" style="left:7.79%;width:4.91%" tabindex="0" role="img" aria-label="Name, rating, price （税込） (screens 1.7–2.1)" data-tip="Name, rating, price （税込） (screens 1.7–2.1)"></div>
<div class="s r-decide" style="left:12.70%;width:10.01%" tabindex="0" role="img" aria-label="足幅 with help and drawing · fit line · サイズ · button (screens 2.1–2.9)" data-tip="足幅 with help and drawing · fit line · サイズ · button (screens 2.1–2.9)"></div>
<div class="s r-reassure" style="left:22.71%;width:3.97%" tabindex="0" role="img" aria-label="Service list: from Japan, returns, payment marks (screens 2.9–3.2)" data-tip="Service list: from Japan, returns, payment marks (screens 2.9–3.2)"></div>
<div class="s r-reassure" style="left:26.68%;width:4.26%" tabindex="0" role="img" aria-label="Fit summary from reviews (サイズ感, width filter) (screens 3.2–3.6)" data-tip="Fit summary from reviews (サイズ感, width filter) (screens 3.2–3.6)"></div>
<div class="s r-decide" style="left:30.94%;width:6.53%" tabindex="0" role="img" aria-label="Compare: this model + closest (screens 3.6–4.1)" data-tip="Compare: this model + closest (screens 3.6–4.1)"></div>
<div class="s r-persuade" style="left:37.47%;width:6.81%" tabindex="0" role="img" aria-label="特徴 · スペック · 配送・返品 · お手入れ (screens 4.1–4.7)" data-tip="特徴 · スペック · 配送・返品 · お手入れ (screens 4.1–4.7)"></div>
<div class="s r-reassure" style="left:44.28%;width:11.07%" tabindex="0" role="img" aria-label="レビュー (filterable, all 198) (screens 4.7–5.6)" data-tip="レビュー (filterable, all 198) (screens 4.7–5.6)"></div>
<div class="s r-sell e" style="left:55.35%;width:7.66%" tabindex="0" role="img" aria-label="こちらもおすすめ (screens 5.6–6.3)" data-tip="こちらもおすすめ (screens 5.6–6.3)"></div>
<div class="s r-navigate e" style="left:63.01%;width:13.38%" tabindex="0" role="img" aria-label="Footer (screens 6.3–7.4)" data-tip="Footer (screens 6.3–7.4)"></div>
</div></div>
<div class="axis"><span></span><div><span>screen 1</span><span>screen 5</span><span>screen 9</span></div></div>
</div>
<div class="scroll"><table class="shares"><tr><th>Share of page</th><th>Decide</th><th>Reassure</th><th>Persuade</th><th>Sell more</th><th>Navigate</th><th>Decide starts</th><th>Reassure starts</th></tr>
<tr><td>Brolga JP · Swell 3</td><td>28%</td><td>26%</td><td>14%</td><td>12%</td><td>20%</td><td>screen 1.7</td><td>screen 2.8</td></tr>
<tr><td>On · Cloudrunner 3 Max</td><td>8%</td><td>1%</td><td>45%</td><td>19%</td><td>28%</td><td>screen 1.8</td><td>screen 2.5</td></tr>
<tr><td>Proposed</td><td>28%</td><td>25%</td><td>17%</td><td>10%</td><td>20%</td><td>screen 1.7</td><td>screen 2.9</td></tr>
</table></div>
<p class="reads"><b>What it shows:</b> Brolga already gives deciding and reassuring more of the page than On (28% and 26% against 8% and 1%), and they start by screen 1.7 and 2.8. Space is not the problem; what fills it is. The fit advice for the size choice sits in the closed スペック at screen 3.4 (<a href="brolga-jp-localisation-review.html#f7">#7</a>, IA-15), the reviews show 4 of 198 (<a href="brolga-jp-localisation-review.html#f12">#12</a>), and the compare table ignores the current model (IA-11). Proposed: the same length, with width help and a fit line inside the decide block, a fit summary from reviews at screen 3.2, and a compare table built around this model.</p>
<div class="lrow lhead"><span>Section</span><span>Role</span><span class="track"></span><span>Screen</span></div>
<div class="lrow"><span>Header and breadcrumb</span><span class="lrole"><i class="r-navigate"></i>Navigate</span><span class="track"><b class="r-navigate" style="left:0.00%;width:2.53%"></b></span><span class="lscr">1</span></div>
<div class="lrow"><span>Gallery (1 / 3)</span><span class="lrole"><i class="r-persuade"></i>Persuade</span><span class="track"><b class="r-persuade" style="left:2.53%;width:7.77%"></b></span><span class="lscr">1.2</span></div>
<div class="lrow"><span>Name, rating, price （税込）</span><span class="lrole"><i class="r-decide"></i>Decide</span><span class="track"><b class="r-decide" style="left:10.31%;width:6.50%"></b></span><span class="lscr">1.7</span></div>
<div class="lrow"><span>足幅 · カラー · サイズ · カートに追加</span><span class="lrole"><i class="r-decide"></i>Decide</span><span class="track"><b class="r-decide" style="left:16.80%;width:11.41%"></b></span><span class="lscr">2.1</span></div>
<div class="lrow"><span>Delivery, returns, payment lines</span><span class="lrole"><i class="r-reassure"></i>Reassure</span><span class="track"><b class="r-reassure" style="left:28.21%;width:4.69%"></b></span><span class="lscr">2.8</span></div>
<div class="lrow"><span>特徴 (open)</span><span class="lrole"><i class="r-persuade"></i>Persuade</span><span class="track"><b class="r-persuade" style="left:32.91%;width:5.88%"></b></span><span class="lscr">3.1</span></div>
<div class="lrow"><span>スペック · 配送・返品 · お手入れ (closed)</span><span class="lrole"><i class="r-reassure"></i>Reassure</span><span class="track"><b class="r-reassure" style="left:38.78%;width:3.21%"></b></span><span class="lscr">3.4</span></div>
<div class="lrow"><span>モデルを比べる (fixed four)</span><span class="lrole"><i class="r-decide"></i>Decide</span><span class="track"><b class="r-decide" style="left:41.99%;width:10.31%"></b></span><span class="lscr">3.7</span></div>
<div class="lrow"><span>レビュー (4 of 198)</span><span class="lrole"><i class="r-reassure"></i>Reassure</span><span class="track"><b class="r-reassure" style="left:52.30%;width:18.06%"></b></span><span class="lscr">4.3</span></div>
<div class="lrow"><span>こちらもおすすめ</span><span class="lrole"><i class="r-sell"></i>Sell more</span><span class="track"><b class="r-sell" style="left:70.36%;width:11.94%"></b></span><span class="lscr">5.4</span></div>
<div class="lrow"><span>Footer</span><span class="lrole"><i class="r-navigate"></i>Navigate</span><span class="track"><b class="r-navigate" style="left:82.30%;width:17.70%"></b></span><span class="lscr">6.2</span></div>
</div>

<div class="layoutcard" id="layout-top">
<h3>Top page</h3>
<div class="pmap">
<div class="r"><b>Brolga JP · top<small>6.8 screens · 10 sections</small></b><div class="bar">
<div class="s r-navigate" style="left:0.00%;width:1.50%" tabindex="0" role="img" aria-label="Header (screens 1–1.1)" data-tip="Header (screens 1–1.1)"></div>
<div class="s r-persuade" style="left:1.50%;width:13.97%" tabindex="0" role="img" aria-label="Hero 「足幅で選ぶ、という選択肢。」 (screens 1.1–2.1)" data-tip="Hero 「足幅で選ぶ、という選択肢。」 (screens 1.1–2.1)"></div>
<div class="s r-decide" style="left:15.46%;width:14.24%" tabindex="0" role="img" aria-label="足幅のこと (no link to wide models) (screens 2.1–3.1)" data-tip="足幅のこと (no link to wide models) (screens 2.1–3.1)"></div>
<div class="s r-navigate" style="left:29.70%;width:9.10%" tabindex="0" role="img" aria-label="新作とおすすめ rail (screens 3.1–3.7)" data-tip="新作とおすすめ rail (screens 3.1–3.7)"></div>
<div class="s r-navigate" style="left:38.80%;width:8.40%" tabindex="0" role="img" aria-label="用途で選ぶ (screens 3.7–4.3)" data-tip="用途で選ぶ (screens 3.7–4.3)"></div>
<div class="s r-reassure" style="left:47.20%;width:6.98%" tabindex="0" role="img" aria-label="30日間走って返品 (screens 4.3–4.8)" data-tip="30日間走って返品 (screens 4.3–4.8)"></div>
<div class="s r-reassure e" style="left:54.18%;width:11.04%" tabindex="0" role="img" aria-label="履いた人の声 (screens 4.8–5.6)" data-tip="履いた人の声 (screens 4.8–5.6)"></div>
<div class="s r-persuade e" style="left:65.22%;width:8.50%" tabindex="0" role="img" aria-label="フリーマントルから (screens 5.6–6.2)" data-tip="フリーマントルから (screens 5.6–6.2)"></div>
<div class="s r-sell e" style="left:73.72%;width:6.38%" tabindex="0" role="img" aria-label="Newsletter (screens 6.2–6.6)" data-tip="Newsletter (screens 6.2–6.6)"></div>
<div class="s r-navigate e" style="left:80.09%;width:15.87%" tabindex="0" role="img" aria-label="Footer (screens 6.6–7.8)" data-tip="Footer (screens 6.6–7.8)"></div>
</div></div>
<div class="r prop"><b>Proposed<small>7 screens · 11 sections</small></b><div class="bar">
<div class="s r-navigate" style="left:0.00%;width:1.50%" tabindex="0" role="img" aria-label="Header (screens 1–1.1)" data-tip="Header (screens 1–1.1)"></div>
<div class="s r-persuade" style="left:1.50%;width:13.97%" tabindex="0" role="img" aria-label="Hero (screens 1.1–2.1)" data-tip="Hero (screens 1.1–2.1)"></div>
<div class="s r-decide" style="left:15.46%;width:14.24%" tabindex="0" role="img" aria-label="足幅のこと + links to 標準 / ワイド models (screens 2.1–3.1)" data-tip="足幅のこと + links to 標準 / ワイド models (screens 2.1–3.1)"></div>
<div class="s r-reassure" style="left:29.70%;width:4.04%" tabindex="0" role="img" aria-label="日本での体制 strip (screens 3.1–3.4)" data-tip="日本での体制 strip (screens 3.1–3.4)"></div>
<div class="s r-navigate" style="left:33.74%;width:9.10%" tabindex="0" role="img" aria-label="新作とおすすめ rail (screens 3.4–4)" data-tip="新作とおすすめ rail (screens 3.4–4)"></div>
<div class="s r-navigate" style="left:42.84%;width:8.40%" tabindex="0" role="img" aria-label="用途で選ぶ (+ キッズ) (screens 4–4.6)" data-tip="用途で選ぶ (+ キッズ) (screens 4–4.6)"></div>
<div class="s r-reassure e" style="left:51.24%;width:6.98%" tabindex="0" role="img" aria-label="30日間走って返品 + 会員について (screens 4.6–5.1)" data-tip="30日間走って返品 + 会員について (screens 4.6–5.1)"></div>
<div class="s r-reassure e" style="left:58.22%;width:11.04%" tabindex="0" role="img" aria-label="履いた人の声 (model-true heading, source line) (screens 5.1–5.9)" data-tip="履いた人の声 (model-true heading, source line) (screens 5.1–5.9)"></div>
<div class="s r-persuade e" style="left:69.26%;width:8.50%" tabindex="0" role="img" aria-label="フリーマントルから (screens 5.9–6.5)" data-tip="フリーマントルから (screens 5.9–6.5)"></div>
<div class="s r-sell e" style="left:77.76%;width:6.38%" tabindex="0" role="img" aria-label="Newsletter (screens 6.5–6.9)" data-tip="Newsletter (screens 6.5–6.9)"></div>
<div class="s r-navigate e" style="left:84.13%;width:15.87%" tabindex="0" role="img" aria-label="Footer (screens 6.9–8)" data-tip="Footer (screens 6.9–8)"></div>
</div></div>
<div class="axis"><span></span><div><span>screen 1</span><span>screen 5</span><span>screen 8</span></div></div>
</div>
<div class="scroll"><table class="shares"><tr><th>Share of page</th><th>Decide</th><th>Reassure</th><th>Persuade</th><th>Sell more</th><th>Navigate</th><th>Decide starts</th><th>Reassure starts</th></tr>
<tr><td>Brolga JP · top</td><td>15%</td><td>19%</td><td>23%</td><td>7%</td><td>36%</td><td>screen 2.1</td><td>screen 4.3</td></tr>
<tr><td>Proposed</td><td>14%</td><td>22%</td><td>22%</td><td>6%</td><td>35%</td><td>screen 2.1</td><td>screen 3.1</td></tr>
</table></div>
<p class="reads"><b>What it shows:</b> The width explainer comes before any model list (screen 2.1), which fits a brand that sells by width, but it ends with no link to the wide models (task T1, IA-1), and reassurance starts at screen 4.3 with the run-return. Nothing on the page says the shoes ship from Japan (<a href="brolga-jp-localisation-review.html#f13">#13</a>). Proposed: links from 足幅のこと to 標準 and ワイド, and a short 「日本での体制」 strip, moving reassurance up to screen 3.1.</p>
<div class="lrow lhead"><span>Section</span><span>Role</span><span class="track"></span><span>Screen</span></div>
<div class="lrow"><span>Header</span><span class="lrole"><i class="r-navigate"></i>Navigate</span><span class="track"><b class="r-navigate" style="left:0.00%;width:1.56%"></b></span><span class="lscr">1</span></div>
<div class="lrow"><span>Hero 「足幅で選ぶ、という選択肢。」</span><span class="lrole"><i class="r-persuade"></i>Persuade</span><span class="track"><b class="r-persuade" style="left:1.56%;width:14.55%"></b></span><span class="lscr">1.1</span></div>
<div class="lrow"><span>足幅のこと (no link to wide models)</span><span class="lrole"><i class="r-decide"></i>Decide</span><span class="track"><b class="r-decide" style="left:16.11%;width:14.83%"></b></span><span class="lscr">2.1</span></div>
<div class="lrow"><span>新作とおすすめ rail</span><span class="lrole"><i class="r-navigate"></i>Navigate</span><span class="track"><b class="r-navigate" style="left:30.95%;width:9.49%"></b></span><span class="lscr">3.1</span></div>
<div class="lrow"><span>用途で選ぶ</span><span class="lrole"><i class="r-navigate"></i>Navigate</span><span class="track"><b class="r-navigate" style="left:40.43%;width:8.75%"></b></span><span class="lscr">3.7</span></div>
<div class="lrow"><span>30日間走って返品</span><span class="lrole"><i class="r-reassure"></i>Reassure</span><span class="track"><b class="r-reassure" style="left:49.18%;width:7.28%"></b></span><span class="lscr">4.3</span></div>
<div class="lrow"><span>履いた人の声</span><span class="lrole"><i class="r-reassure"></i>Reassure</span><span class="track"><b class="r-reassure" style="left:56.46%;width:11.50%"></b></span><span class="lscr">4.8</span></div>
<div class="lrow"><span>フリーマントルから</span><span class="lrole"><i class="r-persuade"></i>Persuade</span><span class="track"><b class="r-persuade" style="left:67.96%;width:8.85%"></b></span><span class="lscr">5.6</span></div>
<div class="lrow"><span>Newsletter</span><span class="lrole"><i class="r-sell"></i>Sell more</span><span class="track"><b class="r-sell" style="left:76.82%;width:6.65%"></b></span><span class="lscr">6.2</span></div>
<div class="lrow"><span>Footer</span><span class="lrole"><i class="r-navigate"></i>Navigate</span><span class="track"><b class="r-navigate" style="left:83.46%;width:16.54%"></b></span><span class="lscr">6.6</span></div>
</div>

<div class="layoutcard" id="layout-shoes">
<h3>All shoes</h3>
<div class="pmap">
<div class="r"><b>Brolga JP · /shoes/<small>3.8 screens · 5 sections</small></b><div class="bar">
<div class="s r-navigate" style="left:0.00%;width:4.12%" tabindex="0" role="img" aria-label="Header and breadcrumb (screens 1–1.2)" data-tip="Header and breadcrumb (screens 1–1.2)"></div>
<div class="s r-navigate" style="left:4.12%;width:3.63%" tabindex="0" role="img" aria-label="H1 ランニングシューズ (screens 1.2–1.3)" data-tip="H1 ランニングシューズ (screens 1.2–1.3)"></div>
<div class="s r-navigate" style="left:7.75%;width:3.42%" tabindex="0" role="img" aria-label="Use chips (width inside 絞り込み) (screens 1.3–1.4)" data-tip="Use chips (width inside 絞り込み) (screens 1.3–1.4)"></div>
<div class="s r-decide" style="left:11.17%;width:58.42%" tabindex="0" role="img" aria-label="10 cards, filter, sort (screens 1.4–3.7)" data-tip="10 cards, filter, sort (screens 1.4–3.7)"></div>
<div class="s r-navigate e" style="left:69.59%;width:28.77%" tabindex="0" role="img" aria-label="Footer (screens 3.7–4.8)" data-tip="Footer (screens 3.7–4.8)"></div>
</div></div>
<div class="r prop"><b>Proposed<small>3.9 screens · 5 sections</small></b><div class="bar">
<div class="s r-navigate" style="left:0.00%;width:4.12%" tabindex="0" role="img" aria-label="Header and breadcrumb (screens 1–1.2)" data-tip="Header and breadcrumb (screens 1–1.2)"></div>
<div class="s r-navigate" style="left:4.12%;width:3.63%" tabindex="0" role="img" aria-label="H1 that names the width filter (screens 1.2–1.3)" data-tip="H1 that names the width filter (screens 1.2–1.3)"></div>
<div class="s r-decide" style="left:7.75%;width:5.06%" tabindex="0" role="img" aria-label="Width toggle + use chips (screens 1.3–1.5)" data-tip="Width toggle + use chips (screens 1.3–1.5)"></div>
<div class="s r-decide" style="left:12.81%;width:58.42%" tabindex="0" role="img" aria-label="Cards (state kept in the URL) (screens 1.5–3.8)" data-tip="Cards (state kept in the URL) (screens 1.5–3.8)"></div>
<div class="s r-navigate e" style="left:71.23%;width:28.77%" tabindex="0" role="img" aria-label="Footer (screens 3.8–4.9)" data-tip="Footer (screens 3.8–4.9)"></div>
</div></div>
<div class="axis"><span></span><div><span>screen 1</span><span>screen 3</span><span>screen 5</span></div></div>
</div>
<div class="scroll"><table class="shares"><tr><th>Share of page</th><th>Decide</th><th>Reassure</th><th>Persuade</th><th>Sell more</th><th>Navigate</th><th>Decide starts</th><th>Reassure starts</th></tr>
<tr><td>Brolga JP · /shoes/</td><td>59%</td><td>0%</td><td>0%</td><td>0%</td><td>41%</td><td>screen 1.4</td><td>—</td></tr>
<tr><td>Proposed</td><td>63%</td><td>0%</td><td>0%</td><td>0%</td><td>37%</td><td>screen 1.3</td><td>—</td></tr>
</table></div>
<p class="reads"><b>What it shows:</b> The listing is efficient: 59% of the page is the cards, from screen 1.4. The problem is not space but state: width is inside 絞り込み, not beside the use chips (<a href="brolga-jp-localisation-review.html#f15">#15</a>, IA-10), and filters are lost on the way back (<a href="brolga-jp-localisation-review.html#f5">#5</a>, IA-2). Proposed: a width toggle with the chips, every filter kept in the URL.</p>
<div class="lrow lhead"><span>Section</span><span>Role</span><span class="track"></span><span>Screen</span></div>
<div class="lrow"><span>Header and breadcrumb</span><span class="lrole"><i class="r-navigate"></i>Navigate</span><span class="track"><b class="r-navigate" style="left:0.00%;width:4.19%"></b></span><span class="lscr">1</span></div>
<div class="lrow"><span>H1 ランニングシューズ</span><span class="lrole"><i class="r-navigate"></i>Navigate</span><span class="track"><b class="r-navigate" style="left:4.19%;width:3.69%"></b></span><span class="lscr">1.2</span></div>
<div class="lrow"><span>Use chips (width inside 絞り込み)</span><span class="lrole"><i class="r-navigate"></i>Navigate</span><span class="track"><b class="r-navigate" style="left:7.88%;width:3.47%"></b></span><span class="lscr">1.3</span></div>
<div class="lrow"><span>10 cards, filter, sort</span><span class="lrole"><i class="r-decide"></i>Decide</span><span class="track"><b class="r-decide" style="left:11.35%;width:59.40%"></b></span><span class="lscr">1.4</span></div>
<div class="lrow"><span>Footer</span><span class="lrole"><i class="r-navigate"></i>Navigate</span><span class="track"><b class="r-navigate" style="left:70.75%;width:29.25%"></b></span><span class="lscr">3.7</span></div>
</div>

</section>

<section id="headings">
<div class="sec-head"><div class="no">04</div><h2>Heading hierarchy</h2>
<p class="lead">What a screen reader or search engine reads as the outline of the Swell 3 page, from the DOM (17 November 2026).</p></div>
<div class="layoutcard">
<div class="hrow"><span class="lv">H1</span><span>「Swell 3 スウェル 3」</span><span><span class="vis">visible</span></span><span class="small">The product name is the H1: right.</span></div>
<div class="hrow"><span class="lv">—</span><span>Buy box: 足幅 · カラー · サイズ</span><span><span class="vis">visible</span></span><span class="small">Fieldset legends, not headings; fine for a form, but the decision area has no heading of its own.</span></div>
<div class="hrow"><span class="lv">H3 ×3</span><span>「2つの足幅から選べる」「やわらかく、沈みすぎない」「長く履けるアウトソール」</span><span><span class="vis">visible</span></span><span class="small">Inside the 特徴 accordion; the accordion labels (特徴, スペック, 配送・返品, お手入れ) aren't headings, so these skip a level.</span></div>
<div class="hrow"><span class="lv">H2</span><span>「モデルを比べる」</span><span><span class="vis">visible</span></span><span class="small">The first H2 comes after the button and the details.</span></div>
<div class="hrow"><span class="lv">H2</span><span>「レビュー」 + H3 ×4 review titles</span><span><span class="vis">visible</span></span><span class="small">Four of 198 reviews.</span></div>
<div class="hrow"><span class="lv">H2</span><span>「こちらもおすすめ」 + H3 ×4 model names</span><span><span class="vis">visible</span></span><span class="small"></span></div>
<div class="hrow"><span class="lv">H2</span><span>「カート」「会員登録で、はじめてのご注文が10%オフ」「サイズガイド」 (+ H3 ×3 in the guide)</span><span><span class="hid">hidden</span></span><span class="small">Dialog headings, hidden until opened: correct.</span></div>
</div>
<p class="small">A clean outline with one gap: the width, size and fit decision, the page's main job, has no heading, and the feature H3s skip from H1. Supports A1 in the report. No visually hidden or untranslated heading text was found.</p>
</section>

<section id="paths">
<div class="sec-head"><div class="no">05</div><h2>Main paths by task</h2>
<p class="lead">Eight tasks a Japanese runner brings to this site, walked on a 390 px phone from the starting point they'd use. Taps and screens scrolled are counted. <span class="tbd">Red</span> steps are friction; green chips show how a Japanese site handles the same step.</p></div>

<div class="task"><h3>T1 · 「幅広の足でも合うモデルはどれ？」 <span class="metric bad">2 taps to the list, width lost at the product</span></h3>
<div class="lbl">BROLGA JP · FROM THE TOP PAGE</div>
<div class="flow"><span class="st">Menu</span><span class="ar">→</span><span class="st">足幅で選ぶ › ワイド（4E相当）</span><span class="ar">→</span><span class="st x">7 cards; H1 still 「ランニングシューズ」</span><span class="ar">→</span><span class="st">Swell 3</span><span class="ar">→</span><span class="st x">Opens on 標準</span></div>
<div class="flow"><span class="st">Hero 「シューズを探す」</span><span class="ar">→</span><span class="st">10 cards</span><span class="ar">→</span><span class="st">絞り込み</span><span class="ar">→</span><span class="st">ワイド</span><span class="ar">→</span><span class="st">7件を表示</span><span class="ar">→</span><span class="st x">Back from a product: 10 cards again</span></div>
<div class="flow"><span class="st">Hero 「標準とワイドの違い」</span><span class="ar">→</span><span class="st">足幅のこと (screen 2.1)</span><span class="ar">→</span><span class="st x">No link to the wide models</span></div>
<div class="lbl">LOCAL SITE EXAMPLES</div>
<div class="flow"><span class="st g">HOKA: 「ワイドサイズ」 menu entry; width kept in the URL</span><span class="st g">ASICS: 「EXTRA WIDE」 in the product name</span></div>
<div class="task-ev"><figure><img data-img="0" data-src="img/f5-pdp-std-a@2x.png" width="390" height="140" style="width:390px" alt="Swell 3 opened on standard from the wide list"></figure><p class="note">The menu route is the best on the site, and the width is dropped one tap later. The content route costs 4 taps and loses the filter on the way back. Supports <a href="brolga-jp-localisation-review.html#f5">#5</a>, <a href="brolga-jp-localisation-review.html#f15">#15</a>, IA-1, IA-2, IA-10.</p></div>
</div>

<div class="task"><h3>T2 · 「自分は標準とワイド、どっち？」 <span class="metric bad">answer in 3 places, decisive in none</span></h3>
<div class="lbl">BROLGA JP · FROM SWELL 3</div>
<div class="flow"><span class="st">足幅 toggle (screen 2.1)</span><span class="ar">→</span><span class="st x">No help beside it</span><span class="ar">→</span><span class="st">「サイズガイド」 beside サイズ (2.3)</span><span class="ar">→</span><span class="st">Dialog, 2nd section 足幅の選び方</span><span class="ar">→</span><span class="st x">3E in both ranges; no girth (mm) table</span></div>
<div class="flow"><span class="st">Top 「標準とワイドの違い」</span><span class="ar">→</span><span class="st x">The same two ranges</span></div>
<div class="flow"><span class="st">Footer サイズの選び方</span><span class="ar">→</span><span class="st">/guide/#size</span><span class="ar">→</span><span class="st">「サイズガイドを開く」</span><span class="ar">→</span><span class="st x">The same dialog</span></div>
<div class="lbl">LOCAL SITE EXAMPLES</div>
<div class="flow"><span class="st g">ASICS: サイズガイド at the size row + MOBILE FOOT ID</span><span class="st g">On: fit verdict and size table under the button</span><span class="st g">montbell: 「サイズ表」 beside the size select</span></div>
<p class="note">Fails for the runners who most need it: someone who knows only "I wear 3E", or has measured 255 mm, gets no answer. Supports <a href="brolga-jp-localisation-review.html#f6">#6</a>, IA-3.</p>
</div>

<div class="task"><h3>T3 · 「Updraft Carbonは幅広の自分でも履ける？」 <span class="metric bad">answer in 1 scroll, next step 3.5 screens away</span></h3>
<div class="lbl">BROLGA JP · FROM UPDRAFT CARBON</div>
<div class="flow"><span class="st">Scroll 1.2 screens</span><span class="ar">→</span><span class="st">「足幅：標準（2E相当）のみ」 (2.2, grey 13 px)</span><span class="ar">→</span><span class="st x">「つま先はやや細め」 in 特徴, below the button (3.3)</span><span class="ar">→</span><span class="st x">Updraft Trainer (wide) only in the compare table (3.7) or the rail (5.7)</span></div>
<div class="lbl">LOCAL SITE EXAMPLES</div>
<div class="flow"><span class="st g">On: use blocks and fit verdict before the button</span><span class="st g">montbell: the wide version as a named product 「トレールランダー ワイド」</span></div>
<p class="note">The constraint is stated honestly; what's missing is "here's the closest wide option". Supports <a href="brolga-jp-localisation-review.html#f7">#7</a>, IA-7.</p>
</div>

<div class="task"><h3>T4 · 「いつ届く？送料は？」 <span class="metric ok">works: 1 scroll, conditions 1 tap away</span></h3>
<div class="lbl">BROLGA JP · FROM A PRODUCT PAGE</div>
<div class="flow"><span class="st">Scroll 1 screen</span><span class="ar">→</span><span class="st">Line under カートに追加 (2.8): free from ¥11,000, ships in 1–2 business days</span><span class="ar">→</span><span class="st">配送・返品 accordion: ¥660 below ¥11,000, Okinawa and islands +¥1,100</span></div>
<div class="lbl">LOCAL SITE EXAMPLES</div>
<div class="flow"><span class="st g">Mizuno: 「9時までの注文で当日出荷」 beside the price</span><span class="st g">montbell: 発送予定 per colour and size</span><span class="st g">Apple: 「最短で翌日」 at the price and the button</span></div>
<p class="note">A strength to keep. Small gaps: the line doesn't say it ships from Japan (<a href="brolga-jp-localisation-review.html#f13">#13</a>) and the free-shipping promise has no ※ for the island surcharge (A2).</p>
</div>

<div class="task"><h3>T5 · 「合わなかったら返品できる？」 <span class="metric bad">policy in 1 scroll; the "how" ends in 2 dead routes</span></h3>
<div class="lbl">BROLGA JP · FROM SWELL 3</div>
<div class="flow"><span class="st">Returns line under the button (2.9)</span><span class="ar">→</span><span class="st">配送・返品 accordion</span><span class="ar">→</span><span class="st x">「配送・返品について詳しく」 lands on shipping</span><span class="ar">→</span><span class="st">Scroll 0.8 to 返品・交換</span><span class="ar">→</span><span class="st x">「会員ページ」: no login anywhere</span><span class="ar">→</span><span class="st x">「またはLINEで」: no LINE</span></div>
<div class="lbl">LOCAL SITE EXAMPLES</div>
<div class="flow"><span class="st g">ASICS: OneASICS 30-day return named under the button, sign-in in the header</span><span class="st g">BALMUDA: 「100日間返金保証」 next to 購入</span><span class="st g">HOKA: ご注文の確認 in the menu</span></div>
<p class="note">4 taps and about 1.6 screens to the process, which then can't be started. Supports <a href="brolga-jp-localisation-review.html#f11">#11</a>, <a href="brolga-jp-localisation-review.html#f14">#14</a>, IA-5, IA-18.</p>
</div>

<div class="task"><h3>T6 · 「PayPayや後払いは使える？」 <span class="metric bad">PayPay in 1 scroll; 後払い answered only by absence</span></h3>
<div class="lbl">BROLGA JP · FROM A PRODUCT PAGE</div>
<div class="flow"><span class="st">Payment line under the button (3.0)</span><span class="ar">→</span><span class="st">PayPay listed</span><span class="ar">→</span><span class="st x">後払い not mentioned</span><span class="ar">→</span><span class="st">/guide/#payment</span><span class="ar">→</span><span class="st x">Only 「代金引換はご利用いただけません」</span></div>
<div class="flow"><span class="st">Search 「後払い」</span><span class="ar">→</span><span class="st x">No match</span></div>
<div class="lbl">LOCAL SITE EXAMPLES</div>
<div class="flow"><span class="st g">Apple: payment section with a あと払い plan on the product page</span></div>
<p class="note">Brolga is ahead of ASICS, Mizuno and On in listing payment at the button; the gap is one sentence. Supports <a href="brolga-jp-localisation-review.html#f10">#10</a>, IA-12.</p>
</div>

<div class="task"><h3>T7 · 「LINEで相談したい」 <span class="metric bad">no route: the LINE link has no LINE</span></h3>
<div class="lbl">BROLGA JP · FROM ANY PAGE</div>
<div class="flow"><span class="st x">Scroll 6–7 screens to the footer</span><span class="ar">→</span><span class="st">「LINEで相談する」</span><span class="ar">→</span><span class="st">/guide/#contact</span><span class="ar">→</span><span class="st x">Email address only</span></div>
<div class="flow"><span class="st">Menu</span><span class="ar">→</span><span class="st x">No お問い合わせ</span></div>
<div class="flow"><span class="st">Search 「LINE」</span><span class="ar">→</span><span class="st x">The shoe Nightline</span></div>
<div class="lbl">LOCAL SITE EXAMPLES</div>
<div class="flow"><span class="st g">HOKA: カスタマーサービス in the menu</span></div>
<p class="note">The phone number exists, on the 特商法 page only. Supports <a href="brolga-jp-localisation-review.html#f14">#14</a>, IA-6, IA-9.</p>
</div>

<div class="task"><h3>T8 · 「返品」 through search <span class="metric bad">0 of 7 queries answered</span></h3>
<div class="lbl">BROLGA JP · SEARCH PANEL</div>
<div class="flow"><span class="st">商品を検索</span><span class="ar">→</span><span class="st">Type 「返品」</span><span class="ar">→</span><span class="st x">「一致する商品はありません」</span><span class="ar">→</span><span class="st x">Only ロード / トレイル / レース / ワイド offered</span></div>
<div class="flow"><span class="st">Same for 送料, 後払い, PayPay, サイズ, 27</span><span class="ar">→</span><span class="st x">No route to ご利用ガイド or the FAQ</span></div>
<div class="lbl">LOCAL SITE EXAMPLES</div>
<div class="flow"><span class="st g">HOKA: help centre one tap from the menu (search not tested)</span></div>
<div class="task-ev"><figure><img data-img="1" data-src="img/f14-search-a@2x.png" width="390" height="200" style="width:390px" alt="Search for 返品 with no results"></figure><p class="note">Product search is good (幅広, 4E, ワイド, katakana and combinations all work); the scope is the problem. The placeholder 「モデル名・用途・足幅で探す」 does state it. Supports <a href="brolga-jp-localisation-review.html#f14">#14</a>, IA-8.</p></div>
</div>
</section>

<section id="labels">
<div class="sec-head"><div class="no">06</div><h2>Label audit: one concept, one name</h2>
<p class="lead">Width values are named identically everywhere, a strength. The catalogue, the size guide and membership are not.</p></div>
<div class="scroll"><table class="tbl">
<tr><th style="width:20%">Concept</th><th>Labels found (where)</th><th style="width:28%">Proposed</th></tr>
<tr><td>Catalogue /shoes/</td><td>すべてのシューズ (menu, footer) · ランニングシューズ (H1, breadcrumb) · ランニングシューズ一覧 (title) · 商品一覧 (H2) · すべて (chip) · シューズを探す (hero) · シューズを見る (empty cart) · すべて見る (rail): 8 names</td><td>「シューズ一覧」 in menu, H1, breadcrumb and title; CTAs keep the noun</td></tr>
<tr><td>Wide-filtered list</td><td>ワイド（4E相当） (menu, chip, filter) · H1 unchanged 「ランニングシューズ」</td><td>H1 and title 「ワイド（4E相当）のランニングシューズ」</td></tr>
<tr><td>Size guide</td><td>サイズガイド (product link, dialog) · サイズの選び方 (footer, /guide/) · 足のサイズと足幅の測り方を見る (top) · サイズガイドを開く (/guide/)</td><td>「サイズガイド」, plus 「足幅の選び方」 for the width section's entry</td></tr>
<tr><td>Width explainer</td><td>足幅のこと (menu, section) · 標準とワイドの違い (hero, desktop)</td><td>「標準とワイドの違い」 (names what you'll learn)</td></tr>
<tr><td>Membership</td><td>会員登録 (welcome, newsletter, returns line) · BROLGA MEMBERS · 会員ページ (returns, FAQ) · 登録する</td><td>「会員登録」 and 「マイページ」, both with a real destination</td></tr>
<tr><td>Contact</td><td>お問い合わせ (footer, guide) · LINEで相談する · メールで問い合わせる · 「メール・LINEで承ります」</td><td>Keep, once LINE exists</td></tr>
<tr><td>Shipping link</td><td>「配送・返品について詳しく」 → #shipping only</td><td>Two links: 配送について / 返品・交換について</td></tr>
<tr><td>Compare</td><td>ほかのモデルと比べる (link) · モデルを比べる (H2)</td><td>Keep, if the table always includes this model</td></tr>
<tr><td>Add to cart</td><td>カートに追加 (button, sticky bar) · レジに進む (cart)</td><td>Consider 「カートに入れる」, the more common verb</td></tr>
<tr><td>Width values</td><td class="ok">標準（2E相当）/ワイド（4E相当） in menu, filter, cards, toggle, guide, top</td><td>Keep</td></tr>
<tr><td>Legal</td><td class="ok">特定商取引法に基づく表記 (footer, /guide/, page)</td><td>Keep (statutory label)</td></tr>
</table></div>
<p class="small">Related: IA-3, IA-5, IA-10, IA-17, IA-18, IA-19.</p>
</section>

<section id="ia-findings">
<div class="sec-head"><div class="no">07</div><h2>IA findings</h2>
<p class="lead">In number order, each tagged with its layer (structure, labels, disclosure), on the report's priority scale. The right column links each to the localisation review.</p></div>
<div class="scroll"><table class="tbl">
<tr><th style="width:60px">#</th><th>Finding</th><th style="width:90px">Priority</th><th style="width:110px">Report</th></tr>
<tr><td>IA-1</td><td><span class="small">Structure · </span><b>The chosen width is dropped when a product opens.</b> Wide-list cards link to the bare product URL; <code>?width=wide</code> is ignored.</td><td><span class="sev high">High</span></td><td><a href="brolga-jp-localisation-review.html#f5">Finding 5</a></td></tr>
<tr><td>IA-2</td><td><span class="small">Structure · </span><b>Filters and sort live in page state only.</b> Back, sharing and the use chips lose them.</td><td><span class="sev high">High</span></td><td><a href="brolga-jp-localisation-review.html#f5">Finding 5</a></td></tr>
<tr><td>IA-3</td><td><span class="small">Labels · </span><b>"Which width am I?" has three homes and no decisive answer;</b> the only help link sits beside サイズ.</td><td><span class="sev high">High</span></td><td><a href="brolga-jp-localisation-review.html#f6">Finding 6</a></td></tr>
<tr><td>IA-4</td><td><span class="small">Structure · </span><b>The size filter ignores stock.</b> ワイド + 22.0 returns 7 of 7, including a model with nothing in stock.</td><td><span class="sev mid">Medium</span></td><td><a href="brolga-jp-localisation-review.html#f16">Finding 16</a></td></tr>
<tr><td>IA-5</td><td><span class="small">Structure · </span><b>Membership has no home.</b> A condition of the run-return, with no login, registration or 会員ページ anywhere.</td><td><span class="sev mid">Medium</span></td><td><a href="brolga-jp-localisation-review.html#f11">Finding 11</a></td></tr>
<tr><td>IA-6</td><td><span class="small">Structure · </span><b>「LINEで相談する」 leads to a page with no LINE;</b> contact is outside the menu.</td><td><span class="sev mid">Medium</span></td><td><a href="brolga-jp-localisation-review.html#f14">Finding 14</a></td></tr>
<tr><td>IA-7</td><td><span class="small">Disclosure · </span><b>Standard-only models give no route to their wide sibling</b> at the decision point.</td><td><span class="sev high">High</span></td><td><a href="brolga-jp-localisation-review.html#f7">Finding 7</a></td></tr>
<tr><td>IA-8</td><td><span class="small">Structure · </span><b>Search covers products only;</b> service questions dead-end.</td><td><span class="sev mid">Medium</span></td><td><a href="brolga-jp-localisation-review.html#f14">Finding 14</a></td></tr>
<tr><td>IA-9</td><td><span class="small">Structure · </span><b>The menu hides support:</b> contact, returns and the size guide are footer-only.</td><td><span class="sev mid">Medium</span></td><td><a href="brolga-jp-localisation-review.html#f14">Finding 14</a></td></tr>
<tr><td>IA-10</td><td><span class="small">Structure · </span><b>Width is second-level on the listing,</b> and a width-filtered list doesn't say so in its H1 or title.</td><td><span class="sev mid">Medium</span></td><td><a href="brolga-jp-localisation-review.html#f15">Finding 15</a></td></tr>
<tr><td>IA-11</td><td><span class="small">Labels · </span><b>「ほかのモデルと比べる」 compares a fixed four,</b> sometimes without the current model.</td><td><span class="sev mid">Medium</span></td><td><a href="brolga-jp-localisation-review.html#f18">Finding 18</a></td></tr>
<tr><td>IA-12</td><td><span class="small">Labels · </span><b>後払い is answered only by absence.</b></td><td><span class="sev mid">Medium</span></td><td><a href="brolga-jp-localisation-review.html#f10">Finding 10</a></td></tr>
<tr><td>IA-13</td><td><span class="small">Disclosure · </span><b>The welcome sheet interrupts the first visit,</b> including on a product page, and is the only place 会員 is explained.</td><td><span class="sev high">High</span></td><td><a href="brolga-jp-localisation-review.html#f2">Finding 2</a></td></tr>
<tr><td>IA-14</td><td><span class="small">Disclosure · </span><b>A sold-out page keeps カートに追加 as the main action.</b></td><td><span class="sev mid">Medium</span></td><td><a href="brolga-jp-localisation-review.html#f16">Finding 16</a></td></tr>
<tr><td>IA-15</td><td><span class="small">Disclosure · </span><b>Fit advice for the size choice sits after the button</b> or in a closed accordion.</td><td><span class="sev high">High</span></td><td><a href="brolga-jp-localisation-review.html#f7">Finding 7</a></td></tr>
<tr><td>IA-16</td><td><span class="small">Labels · </span><b>The top-page review heading says Swell 3; the list doesn't.</b></td><td><span class="sev mid">Medium</span></td><td><a href="brolga-jp-localisation-review.html#f12">Finding 12</a></td></tr>
<tr><td>IA-17</td><td><span class="small">Labels · </span><b>One concept, many names</b> (catalogue 8, size guide 4).</td><td><span class="sev low">Low</span></td><td><a href="brolga-jp-localisation-review.html#a2">A2</a></td></tr>
<tr><td>IA-18</td><td><span class="small">Labels · </span><b>「配送・返品について詳しく」 lands on shipping only.</b></td><td><span class="sev low">Low</span></td><td><a href="brolga-jp-localisation-review.html#a2">A2</a></td></tr>
<tr><td>IA-19</td><td><span class="small">Labels · </span><b>「カートに追加」 rather than 「カートに入れる」.</b></td><td><span class="sev low">Low</span></td><td><a href="brolga-jp-localisation-review.html#a2">A2</a></td></tr>
<tr><td>IA-20</td><td><span class="small">Labels · </span><b>Small inconsistencies:</b> no キッズ tile, a width called a 用途, お支払い方法 twice in the footer, guide tabs not sticky.</td><td><span class="sev low">Low</span></td><td><a href="brolga-jp-localisation-review.html#a2">A2</a></td></tr>
</table></div>
<p class="small">Priorities follow the report: where a lens item merged into a High report finding, it carries High here. IA-13 is High on product pages and Medium elsewhere.</p>
</section>

<section id="proposal">
<div class="sec-head"><div class="no">08</div><h2>Proposed structure</h2>
<p class="lead">A direction for the templates, not a final layout. Moved or new sections are in green, with the reason.</p></div>
<div class="prop-grid">
<div><h3>Product page · 11 sections</h3><ol>
<li>Header and breadcrumb</li><li>Gallery, with dots and 5–6 views</li><li>Name, rating, price （税込）</li>
<li class="moved">足幅 with 「足幅の選び方」 and the outline drawing · fit line under サイズ · wide alternative on standard-only models · button<span class="why">Help where the width and size are chosen, not beside サイズ or below the button (#6, #7, #8)</span></li>
<li class="moved">Service list: 国内倉庫から発送, returns with 会員について, payment marks<span class="why">Answers the import and membership doubts at the button (#10, #11, #13)</span></li>
<li class="moved">Fit summary from reviews (サイズ感, 標準／ワイド filter)<span class="why">From screen 4.4, reduced to the part that helps choose (#12)</span></li>
<li class="moved">Compare: this model plus the closest 2–3<span class="why">Always includes the current model (#18)</span></li>
<li>特徴 · スペック · 配送・返品 · お手入れ</li><li>All reviews</li><li>こちらもおすすめ</li><li>Footer</li></ol></div>
<div><h3>Top page · 11 sections</h3><ol>
<li>Header</li><li>Hero 「足幅で選ぶ、という選択肢。」</li>
<li class="moved">足幅のこと, ending in links to 標準 and ワイド models<span class="why">The explainer is a dead end today (T1)</span></li>
<li class="moved">「日本での体制」 strip: Japanese company, Chiba warehouse, support hours, 特商法<span class="why">New: answers "does it ship from abroad?" (#13)</span></li>
<li>新作とおすすめ</li><li>用途で選ぶ (+ キッズ)</li>
<li class="moved">30日間走って返品, with 会員について<span class="why">The condition gets a route (#11)</span></li>
<li class="moved">履いた人の声, heading matching the content, with a source line<span class="why">#12</span></li>
<li>フリーマントルから</li><li>Newsletter</li><li>Footer</li></ol></div>
<div><h3>All shoes · 5 sections</h3><ol>
<li>Header and breadcrumb</li>
<li class="moved">H1 that names the filter (「ワイド（4E相当）のランニングシューズ」)<span class="why">The page confirms the intent (#15)</span></li>
<li class="moved">Width toggle beside the use chips<span class="why">The brand's main axis at the first level (#15)</span></li>
<li class="moved">Cards, with filters, sort and width in the URL<span class="why">Back and sharing keep the list (#5)</span></li>
<li>Footer</li></ol></div>
<div><h3>Menu · 4 groups</h3><ol>
<li>用途で選ぶ</li>
<li class="moved">足幅で選ぶ, starting with 「足幅の選び方」<span class="why">The single-link group folded in (#6)</span></li>
<li class="moved">サポート: 配送 · 返品 · お支払い · FAQ · お問い合わせ<span class="why">From the footer only (#14)</span></li>
<li class="moved">会員: ログイン／会員登録<span class="why">New (#11)</span></li></ol></div>
</div>
</section>

<section id="candidates">
<div class="sec-head"><div class="no">09</div><h2>Additional findings</h2>
<p class="lead">Seen while mapping the structure; not yet in the report. Worth confirming.</p></div>
<div class="scroll"><table class="tbl cand">
<tr><th style="width:60px">#</th><th>What we saw</th><th style="width:28%">Where</th></tr>
<tr><td>N1</td><td>Two sizing rules sit side by side without being reconciled: 「普段お履きのランニングシューズと同じサイズ（cm）」 on /guide/#size, and 「足長に0.5〜1.0cmを足したサイズが目安」 in the size guide.</td><td>/guide/#size, size guide dialog</td></tr>
<tr><td>N2</td><td>The size guide's conversion table has US men's and EU only; no US women's column, though women's sizes from 22.0 are sold.</td><td>Size guide dialog</td></tr>
<tr><td>N3</td><td>On the overflowing pages, the header stops sticking under mobile emulation (it scrolls away), while it sticks on /shoes/ and in a plain 390 window; likely another side effect of finding 1, to confirm on a device.</td><td>Product pages and top page, phone</td></tr>
<tr><td>N4</td><td>The footer link 「メールで問い合わせる」 wraps to three lines at 320 px.</td><td>Footer, narrow phones</td></tr>
<tr><td>N5</td><td>The desktop header has three destinations (シューズ, 足幅のこと, ご利用ガイド); contact and account are not among them.</td><td>Desktop header</td></tr>
</table></div>
</section>

<section id="notes">
<div class="sec-head"><div class="no">10</div><h2>Further notes</h2></div>
<ul>
<li><b>To confirm with client data:</b> the share of wide-intent sessions (menu, filter, search) that add 標準 to cart (IA-1); width and size exchange reasons (IA-3, IA-15); zero-result search queries (IA-8); whether account features exist behind checkout (IA-5).</li>
<li><b>Benchmarks in context:</b> ASICS and Mizuno make wide a separate product because each width is its own product line and catches 「幅広」 searches by name. Brolga's single-page selector is better for comparing the two fits; the proposal keeps it and carries the width in the URL instead. HOKA's menu is organised by gender first, which suits a broad range; Brolga's use-and-width menu suits a narrow, width-led range and should stay.</li>
<li><b>Method:</b> paths walked in Chrome at 390 × 844 with mobile emulation, from the locally served build; a screen is 844 px, and "screen n" is the position from the top (y ÷ 844 + 1). Section positions measured from the DOM; On's product page measured live in a browser at 390 × 844; HOKA's menu read live. Taps counted as the user would make them; cart and checkout not entered.</li>
<li><b>Limits:</b> the overflow (finding 1) can change how far a phone actually scrolls; positions were measured on pages without it where it mattered.</li>
</ul>
</section>
<footer class="doc">Draft for discussion. Other sites are shown for comparison only.</footer>
</main>
</template>

<!-- embedded images removed -->
<script>/* removed in this edition: templates/lang.js */</script>
</body>
</html>
```
