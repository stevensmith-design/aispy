// Build the plugin-directory edition of AIspy from the kit in this repository: aispy-review/, the
// review workflow (product-review, review-scoping, ia-review) and a chosen set of example documents.
// The design-kit skills the review calls (its design standards) come from a separate plugin,
// agentic-design-standards, built in the Agentic Design Kit's own repository; aispy-review needs it
// installed too. The directory takes at most 500 KiB of text per plugin from an unverified publisher, one
// submission per repository, and no "dependencies" in plugin.json, so the link is the check at the
// start of plugin-mode.md: it stops and says to install the design plugin if its skills are missing.
// Usage: node tools/build-plugin.mjs            rebuild aispy-review/
//        node tools/build-plugin.mjs --check    exit 1 if it is out of date (tracked files only)
//
// The root of this repository is the full kit (plugin "aispy", with scripts). The plugin
// directory accepts only Markdown, text, JSON, YAML and images from unverified publishers, so its
// edition is generated from the kit's tracked files (and new, not ignored ones) and committed:
//   - skills: every .md (tests, evals, scripts and fixtures left out); of the design-kit skills only
//     ia-review, flattened into skills/ia-review/; script steps replaced by a pointer to plugin-mode.md
//   - templates: each .html/.css/.js becomes <file>.md with the exact source in one fenced block
//   - examples: only the documents in EXAMPLES, each as <doc>.html.md with its embedded images,
//     CSS and scripts removed (they are the templates). No images: templates/layout-spec.md (from
//     the overlay) describes how the documents look
//   - tools/plugin-overlay/: aispy-review's own files (plugin-mode.md, the checklist, README,
//     privacy note, icon) and its plugin.json fields (_manifest.json)
// Edit the kit or the overlay, never aispy-review/, which is rebuilt from scratch.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const overlay = path.join(root, 'tools/plugin-overlay');
const target = path.join(root, 'aispy-review');
const check = process.argv.includes('--check');
const out = fs.mkdtempSync(path.join(os.tmpdir(), 'aispy-review-'));
// The design-kit skills come from the Agentic Design Kit's directory plugin, which must be installed
// too; they are left out of this edition. ia-review stays: it is one of the review's lenses, and the
// design plugin doesn't carry it.
const DESIGN_PLUGIN = 'agentic-design-standards';
const KIT_SKILLS = ['ui-design-principles', 'ui-design-review', 'ui-design-system', 'design-refine', 'distinctiveness-review', 'design-build'];
// The examples this edition carries (the full set is over the size limit): Brolga's review pages,
// the standard for how the index, report and IA analysis look and read, and Mareo's mock, the
// standard for the mock.
const EXAMPLES = {
  brolga: ['index.html', 'brolga-jp-localisation-review.html', 'brolga-jp-ia-analysis.html', 'README.md', 'LICENSE.md'],
  mareo: ['mareo-jp-mock-pdp-mobile.html', 'mock-spec.md', 'README.md', 'LICENSE.md'],
};
const GH = 'https://github.com/stevensmith-design/aispy-product-design-review/tree/main/examples';
const TEXT_LIMIT = 500 * 1024;

// 1. The kit's files (tracked, plus new files git doesn't ignore; --check uses tracked files only), in a temporary folder.
const src = fs.mkdtempSync(path.join(os.tmpdir(), 'aispy-src-'));
const listed = execFileSync('git', ['-C', root, 'ls-files', '-z', '--cached', ...(check ? [] : ['--others', '--exclude-standard'])], { encoding: 'utf8' })
  .split('\0').filter((f) => f && !/^(aispy-review|tools)\//.test(f) && fs.existsSync(path.join(root, f)));
for (const f of listed) { fs.mkdirSync(path.dirname(path.join(src, f)), { recursive: true }); fs.copyFileSync(path.join(root, f), path.join(src, f)); }
const S = (...p) => path.join(src, ...p);
const O = (...p) => path.join(out, ...p);
const write = (p, s) => { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); };
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));

// A fence longer than any backtick run inside the content.
const fence = (s) => '`'.repeat(Math.max(3, ...[...s.matchAll(/`+/g)].map((m) => m[0].length + 1)));
const LANG = { '.html': 'html', '.css': 'css', '.js': 'js', '.json': 'json', '.tsv': 'tsv' };
const wrap = (title, note, body, ext) => { const f = fence(body); return `# ${title}\n\n${note}\n\n${f}${LANG[ext] || ''}\n${body.replace(/\n$/, '')}\n${f}\n`; };

// 2. Markdown from the kit, with script steps replaced.
const FULL = (what) => `> **Full kit only:** ${what}. In this edition, use the substitution in \`plugin-mode.md\` (product-review skill).`;
function inlineCmds(md) {
  return md.replace(/`(?:node|python3?|bash|sh|npx|npm|pnpm|pip3?)\s+([^`]*?)`/g, (m, rest) => {
    const file = (rest.match(/[\w./<>-]*?([\w-]+)\.(?:mjs|js|py|sh)\b/) || [])[1];
    return file ? `the full kit's \`${file}\` step (see \`plugin-mode.md\`)` : 'a full-kit command (see `plugin-mode.md`)';
  });
}
// Wording the directory's scanner misreads (for example "pass" as a password). Meaning unchanged.
const REWORD = [[/\bpass first-order AND second-order\b/g, 'clear the first-order AND second-order']];
// This edition runs no code (the directory reviews plugins that install packages or run scripts):
// the offer to install the full kit's screenshot helper goes, and "run `scripts/…`" becomes a step
// done by hand with the substitution in plugin-mode.md.
const NO_INSTALL = /If check 3 fails only because the capture helper isn't installed[\s\S]*?check 3 has failed\./;
function noCode(md, f) {
  if (/capture helper isn't installed/.test(md)) {
    if (!NO_INSTALL.test(md)) throw new Error(`${f}: the kit's capture-helper install wording changed; update NO_INSTALL`);
    md = md.replace(NO_INSTALL, "In this edition there is nothing to install: check 3 is a browser tool (see `plugin-mode.md`).");
  }
  return md
    .replace(/ \(or `[^`]*capture\.mjs` when the shell can reach the site\)/g, '')
    .replace(/\bwith `(?:scripts\/[^`\s]*\/)?([\w-]+\.(?:mjs|py|sh))`/g, 'with the `$1` step, done by hand')
    .replace(/\b([Rr])un(\s+)`(?:scripts\/[^`\s]*\/)?([\w-]+\.(?:mjs|py|sh))[^`]*`/g, (m, r, sp, file) => `${r === 'R' ? 'Do' : 'do'}${sp}the \`${file}\` step by hand (see \`plugin-mode.md\`)`)
    .replace(/`scripts\/[^`\s]*\/([\w-]+\.(?:mjs|py|sh|js))[^`]*`/g, '`$1`');
}
function transform(md, f = '') {
  for (const [re, to] of REWORD) md = md.replace(re, to);
  md = noCode(md, f);
  // Fenced shell blocks run scripts this edition doesn't ship.
  md = md.replace(/^([ \t]*)(`{3,})(bash|sh|shell|console)\n[\s\S]*?\n\1\2[ \t]*$/gm, (m, ind) => `${ind}${FULL('this step runs a script that is not part of the plugin edition')}`);
  return inlineCmds(md).replace(/ step \(see `plugin-mode\.md`\)\)/g, ' step, see `plugin-mode.md`)');
}

const SKILLS = [
  ['skills/product-review', 'skills/product-review'],
  ['skills/review-scoping', 'skills/review-scoping'],
  ...fs.readdirSync(S('skills/design-kit'), { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => [`skills/design-kit/${e.name}`, `skills/${e.name}`]),
];
const SKIP_DIR = /\/(tests|evals|scripts|fixtures|node_modules)\//;
for (const [from, to] of SKILLS) {
  if (!fs.existsSync(S(from))) continue;
  for (const f of walk(S(from))) {
    const rel = path.relative(S(from), f);
    if (SKIP_DIR.test(`/${rel}`)) continue;
    const ext = path.extname(f);
    if (ext === '.md') { write(O(to, rel), transform(fs.readFileSync(f, 'utf8'), f)); continue; }
    if (from === 'skills/product-review' && rel.startsWith('templates/')) {
      const name = path.basename(f);
      write(O(to, `${rel}.md`), wrap(name, `The source of \`templates/${name}\` (script commands in its comments point to \`plugin-mode.md\`). Write the fenced block's contents, unchanged, to \`07-deliverables/src/${name}\`.`, inlineCmds(fs.readFileSync(f, 'utf8')), ext));
    }
  }
}
// One rules.md: ui-design-review's byte-identical mirror is left out, and that skill reads the
// canonical copy in its sibling skill, the way distinctiveness-review reads ../design-build/. The
// kit's wording about keeping a mirror is rewritten to match; there is no mirror check here.
const CANON = '../ui-design-principles/references/rules.md';
const ONE_RULES = [
  ['skills/ui-design-review/SKILL.md', /`ui-design-principles\/references\/rules\.md` is the canonical rulebook\. This skill's mirrored\s+`references\/rules\.md` must remain byte-identical\./,
    `\`${CANON}\` is the canonical rulebook. In this edition this\n  skill reads it there (paths are from this skill's folder) and carries no copy of its own.`],
  ['skills/ui-design-review/SKILL.md', /Keep\s+`references\/rules\.md` mirrored with the principles skill \(`tests\/check-mirror\.sh` enforces it\)\./,
    `The\nrulebook is \`${CANON}\`, shared with the principles skill.`],
  ['skills/ui-design-review/references/promote-findings.md', /\*\*Keep the two rules\.md copies in sync\.\*\*[\s\S]*?use a build\/check script\.\)/,
    `**One rules.md.** In this edition \`${CANON}\` is the only copy; this skill\nreads it there. An approved edit goes to that file.`],
  ['skills/ui-design-principles/references/rules.md', /<!-- MIRROR INVARIANT:[\s\S]*?-->/,
    '<!-- In this edition this is the only copy: ui-design-review reads it here, from its sibling skill. -->'],
  ['skills/ui-design-principles/SKILL.md', /the review skill carries a byte-identical mirror\./,
    `the review skill reads it from here (\`${CANON}\`).`],
];
fs.rmSync(O('skills/ui-design-review/references/rules.md'), { force: true });
for (const [f, re, to] of ONE_RULES) {
  const s = fs.readFileSync(O(f), 'utf8');
  if (!re.test(s)) { console.warn(`! ${f}: kit wording about the rules.md mirror changed; review the one-rules.md rewrite`); continue; }
  fs.writeFileSync(O(f), s.replace(re, to));
}
for (const f of walk(O('skills/ui-design-review')).filter((x) => x.endsWith('.md'))) {
  fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace(/`(?:references\/)?rules\.md`/g, `\`${CANON}\``));
}
const dangling = walk(out).filter((f) => f.endsWith('.md') && /ui-design-review\/references\/rules\.md/.test(fs.readFileSync(f, 'utf8')));
if (dangling.length) throw new Error(`still pointing to ui-design-review/references/rules.md: ${dangling.map((f) => path.relative(out, f)).join(', ')}`);

// The kit's running rules live in AGENTS.md, which a plugin doesn't load: carry them into
// plugin-mode.md (the bullets that are only about using the kit from a clone are left out).
const agents = fs.existsSync(S('AGENTS.md')) ? fs.readFileSync(S('AGENTS.md'), 'utf8') : '';
const runRules = ((agents.match(/## Running a review\n([\s\S]*?)(?=\n## |$)/) || [])[1] || '')
  .split(/\n(?=- )/).map((b) => b.trim()).filter((b) => b.startsWith('- ') && !/plugin-dir|Follow `skills\/product-review/.test(b));

// Design-kit licence and provenance.
for (const n of ['LICENSE', 'NOTICE', 'PROVENANCE.md']) {
  if (!fs.existsSync(S('skills/design-kit', n))) continue;
  const body = fs.readFileSync(S('skills/design-kit', n), 'utf8');
  // The provenance describes the full kit's bundled copy; in this edition only ia-review is bundled.
  write(O('notices', `design-kit-${n.replace(/\.md$/, '')}.md`), n === 'PROVENANCE.md' ? body.replace(/^(# .*\n)/, `$1\n> **In this plugin edition** only \`ia-review\` is bundled (in \`skills/ia-review/\`). The other design-kit skills are in the separate \`agentic-design-standards\` plugin.\n`) : body);
}
fs.copyFileSync(S('LICENSE'), O('LICENSE'));

// 3. Examples: only those in EXAMPLES. Markup as Markdown, without the embedded images, CSS and
// scripts (the CSS is templates/base.css plus the brand's theme.css; the script is templates/lang.js).
const SPEC = 'skills/product-review/templates/layout-spec.md';
// Documents whose <style> is their own (not a copy of base.css and the theme): kept, minified.
const OWN_CSS = new Set(['mareo/mareo-jp-mock-pdp-mobile.html']);
const miniCss = (c) => c.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{};:,>])\s*/g, '$1').replace(/;}/g, '}').trim();
const baseRules = new Set(miniCss(fs.readFileSync(S('skills/product-review/templates/base.css'), 'utf8')).match(/[^{}]+\{[^{}]*\}/g) || []);
// Top-level rules that repeat base.css are dropped; @media and other nested blocks are kept whole.
const ownCss = (c) => { const m = miniCss(c); let out = ''; let depth = 0; let start = 0;
  for (let i = 0; i < m.length; i++) {
    if (m[i] === '{') depth++;
    else if (m[i] === '}' && --depth === 0) { const rule = m.slice(start, i + 1); if (!baseRules.has(rule)) out += rule; start = i + 1; }
  }
  return out + m.slice(start); };
for (const [pkg, files] of Object.entries(EXAMPLES)) {
  const kept = files.filter((r) => r.endsWith('.html')).map((r) => `\`${r}\``).join(', ');
  for (const rel of files) {
    const f = S('examples', pkg, rel);
    if (!fs.existsSync(f)) throw new Error(`examples/${pkg}/${rel} is listed in EXAMPLES but not in the kit`);
    const ext = path.extname(f);
    // An image embed becomes its alt text (the image isn't shipped; no image path).
    const text = (t) => t.replace(/!\[([^\]]*)\]\([^)]*\)/g, `$1 (image not included in this edition; see \`${SPEC}\`)`);
    if (rel === 'README.md') {
      // A short note in place of the package README, which describes files this edition leaves out.
      const title = (fs.readFileSync(f, 'utf8').match(/^# .*$/m) || [`# ${pkg}`])[0];
      write(O('examples', pkg, rel), `${title}\n\nThis edition carries only ${kept} from this package (as \`.html.md\`, with \`${files.filter((r) => r.endsWith('.md') && r !== 'README.md').join('`, `')}\`). \`skills/product-review/plugin-mode.md\` says what each is the standard for. The whole package, with its README, is on GitHub: ${GH}/${pkg}\n`);
      continue;
    }
    if (ext === '.md' || ext === '.json') { write(O('examples', pkg, rel), text(fs.readFileSync(f, 'utf8'))); continue; }
    const html = fs.readFileSync(f, 'utf8')
      .replace(/data:[a-z]+\/[a-z0-9.+-]+;base64,[A-Za-z0-9+/=]+/gi, 'data:,')
      .replace(/<script>window\.__IMG=\{[\s\S]*?\};<\/script>/, '<!-- embedded images removed -->')
      // A second-language copy of the review's own notes (the proposed screen is in both copies):
      // left out to stay under the size limit; the English copy carries the whole document.
      // Fonts, styles and scripts loaded from other servers: opening the example would send requests elsewhere.
      .replace(/<link\b[^>]*href="https?:[^"]*"[^>]*>\n?|<script\b[^>]*src="https?:[^"]*"[^>]*><\/script>\n?/gi, '')
      .replace(/<template id="t-ja"[\s\S]*?<\/template>/, '<template id="t-ja"><!-- the Japanese copy of this document\'s notes is left out of this edition; the full file is on GitHub --></template>')
      .replace(/<style\b([^>]*)>([\s\S]*?)<\/style>/g, (m, attrs, css) => (OWN_CSS.has(`${pkg}/${rel}`)
        ? `<style${attrs}>/* This document's own CSS, minified; rules that repeat templates/base.css are left out. */${ownCss(css)}</style>`
        : '<style>/* removed in this edition: templates/base.css and this brand\'s theme.css */</style>'))
      .replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/g, (m, attrs, js) => (/window\.reviewInit\s*=\s*function/.test(js) && !/language switch/i.test(js)
        ? m // the document's own behaviour (for the mock, the proposed page's sticky bars): kept
        : '<script>/* removed in this edition: templates/lang.js */</script>'))
      // HTML comments and indentation, to stay under the size limit: the markup itself is unchanged.
      .replace(/<!--(?! embedded images removed)[\s\S]*?-->/g, '')
      .replace(/^[ \t]+/gm, '')
      .replace(/\n{3,}/g, '\n\n');
    write(O('examples', pkg, `${rel}.md`), wrap(rel, `The markup and text of \`examples/${pkg}/${rel}\`, with its embedded images, CSS and scripts removed. How it renders: \`${SPEC}\`.`, html, ext));
  }
}

// 4. Overlay, then the preamble and run rules into product-review.
for (const f of walk(overlay)) {
  const rel = path.relative(overlay, f);
  if (path.basename(rel).startsWith('_') || path.basename(rel) === '.DS_Store') continue;
  write(O(rel), fs.readFileSync(f));
}
// The layout spec is this edition's own file (from the overlay); list it in the templates README.
const tplReadme = O('skills/product-review/templates/README.md');
const indexRow = '| `index.html` | Package index, written last |\n';
const t = fs.readFileSync(tplReadme, 'utf8');
if (!t.includes(indexRow)) console.warn('! templates/README.md: index.html row changed; add the layout-spec.md row by hand');
write(tplReadme, t.replace(indexRow, `${indexRow}| \`layout-spec.md\` | How the rendered documents look, in words: a reference for checking a render |\n`));
const skillPath = O('skills/product-review/SKILL.md');
const pre = fs.readFileSync(path.join(overlay, 'skills/product-review/_preamble.md'), 'utf8');
write(skillPath, fs.readFileSync(skillPath, 'utf8').replace(/^(---\n[\s\S]*?\n---\n)/, `$1${pre}`));
if (runRules.length) {
  fs.appendFileSync(O('skills/product-review/plugin-mode.md'), `\n## Run rules\n\nFrom the full kit's agent instructions, which a plugin doesn't load:\n\n${runRules.join('\n')}\n`);
}

// 5. The design kit's other skills are in the design plugin, not this one.
for (const name of KIT_SKILLS) {
  if (!fs.existsSync(O('skills', name))) throw new Error(`skills/${name} not built: check KIT_SKILLS against skills/design-kit/`);
  fs.rmSync(O('skills', name), { recursive: true, force: true });
}

// Bare paths from this plugin's skills into a design-kit skill's folder name the design plugin.
const kitPath = new RegExp(`\`(${KIT_SKILLS.join('|')})/((?:references|templates)/[^\`]+)\``, 'g');
for (const f of walk(O('skills')).filter((x) => x.endsWith('.md'))) {
  const t = fs.readFileSync(f, 'utf8');
  const u = t.replace(kitPath, (m, skill, rest) => `\`${rest}\` in the \`${DESIGN_PLUGIN}:${skill}\` skill`);
  if (u !== t) fs.writeFileSync(f, u);
}

// 6. plugin.json: the kit's fields this edition uses, then the plugin's own from its
// _manifest.json (name, displayName, version, homepage, keywords, icon, links).
const kit = JSON.parse(fs.readFileSync(S('.claude-plugin/plugin.json'), 'utf8'));
const cmp = (a, b) => a.split('.').map(Number).reduce((r, x, i) => r || x - Number(b.split('.')[i]), 0);
function manifestFor(dir, ov, label) {
  const own = JSON.parse(fs.readFileSync(path.join(ov, '_manifest.json'), 'utf8'));
  const { name, displayName, ...rest } = { name: kit.name, description: kit.description, author: kit.author, homepage: kit.homepage, repository: kit.repository, license: kit.license, keywords: kit.keywords, ...own, version: own.version || kit.version };
  const m = { name, displayName, version: rest.version, ...rest };
  write(path.join(dir, '.claude-plugin/plugin.json'), `${JSON.stringify(m, null, 2)}\n`);
  if (own.version && cmp(kit.version, own.version) >= 0) console.warn(`! the kit (${kit.version}) has caught up with ${label}'s version override (${own.version}): remove "version" from its _manifest.json`);
  write(path.join(dir, 'BUILD.md'), `# Build\n\nGenerated from the AIspy kit (version ${kit.version}) at the root of ${kit.repository} by \`tools/build-plugin.mjs\`. This plugin's version is ${m.version}. Don't edit these files: change the kit or \`tools/${path.basename(ov)}/\` and rebuild.\n`);
  return m;
}
const manifest = manifestFor(out, overlay, 'aispy-review');
if (manifest.dependencies) throw new Error('aispy-review\'s plugin.json has "dependencies": the directory accepts them only from Verified organizations (LOCAL_CODE_DEPENDENCY)');
if (!fs.readFileSync(O('skills/product-review/plugin-mode.md'), 'utf8').includes(`${DESIGN_PLUGIN}:ui-design-review`)) throw new Error(`plugin-mode.md must check for the ${DESIGN_PLUGIN} skills before intake`);
for (const f of walk(out)) if (/\.(md|json)$/.test(f) && fs.readFileSync(f, 'utf8').includes('aispy-design-kit')) throw new Error(`${path.relative(out, f)} still names aispy-design-kit: the design plugin is ${DESIGN_PLUGIN}`);

// 7. Limits: the only image is the icon plugin.json names (a file name no text uses: the directory
// counts any text that names it, even as a plain word, as pointing to an image), and each plugin's text stays under the directory's limit.
const IMG = /\.(png|jpe?g|gif|webp|svg|ico)$/i;
for (const [dir, label] of [[out, 'aispy-review']]) {
  const files = walk(dir);
  const images = files.filter((f) => IMG.test(f)).map((f) => path.relative(dir, f));
  const iconPath = JSON.parse(fs.readFileSync(path.join(dir, '.claude-plugin/plugin.json'), 'utf8')).icon?.replace(/^\.\//, '');
  if (images.some((i) => i !== iconPath)) throw new Error(`${label}: images other than its icon (${iconPath}): ${images.join(', ')}`);
  const bytes = files.filter((f) => !IMG.test(f)).reduce((n, f) => n + fs.statSync(f).size, 0);
  if (bytes > TEXT_LIMIT) throw new Error(`${label}: ${(bytes / 1024).toFixed(0)} KiB of text, over the directory's ${TEXT_LIMIT / 1024} KiB limit`);
  console.log(`${label}: ${files.length} files, ${(bytes / 1024).toFixed(0)} KiB of text (limit ${TEXT_LIMIT / 1024})`);
}
fs.rmSync(src, { recursive: true, force: true });

const pairs = [[target, out]];
if (check) {
  let stale = false;
  for (const [t, o] of pairs) {
    let diff = '';
    try { execFileSync('diff', ['-r', t, o], { encoding: 'utf8' }); } catch (e) { diff = e.stdout || String(e); }
    fs.rmSync(o, { recursive: true, force: true });
    if (diff) { stale = true; console.log(diff.split('\n').slice(0, 40).join('\n')); console.log(`✗ ${path.basename(t)}/ is out of date`); }
  }
  if (stale) { console.log('Run node tools/build-plugin.mjs'); process.exit(1); }
  console.log('✓ aispy-review/ is up to date');
} else {
  for (const [t, o] of pairs) { fs.rmSync(t, { recursive: true, force: true }); fs.cpSync(o, t, { recursive: true }); fs.rmSync(o, { recursive: true, force: true }); }
  console.log(`Built aispy-review/ (${manifest.version}) from AIspy ${kit.version} (it needs the ${DESIGN_PLUGIN} plugin installed too).`);
}
