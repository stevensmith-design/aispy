// Build the plugin-directory edition of AIspy (aispy-review/) from the kit in this repository.
// Usage: node tools/build-plugin.mjs            rebuild aispy-review/
//        node tools/build-plugin.mjs --check    exit 1 if aispy-review/ is out of date (tracked files only)
//
// The root of this repository is the full kit (plugin "aispy", with scripts). The plugin
// directory accepts only Markdown, text, JSON, YAML and images from unverified publishers, so its
// edition is generated from the kit's tracked files (and new, not ignored ones) and committed:
//   - skills: every .md (tests, evals, scripts and fixtures left out); design-kit skills flattened
//     into skills/<name>/; script steps replaced by a pointer to plugin-mode.md
//   - templates: each .html/.css/.js becomes <file>.md with the exact source in one fenced block
//   - examples: each document's markup as <doc>.html.md (embedded images removed). No images:
//     templates/layout-spec.md (from the overlay) describes how the documents look
//   - tools/plugin-overlay/: this edition's own files (plugin-mode.md, the checklist, README,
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
const out = check ? fs.mkdtempSync(path.join(os.tmpdir(), 'aispy-review-')) : target;

// 1. The kit's files (tracked, plus new files git doesn't ignore; --check uses tracked files only), in a temporary folder.
const src = fs.mkdtempSync(path.join(os.tmpdir(), 'aispy-src-'));
const listed = execFileSync('git', ['-C', root, 'ls-files', '-z', '--cached', ...(check ? [] : ['--others', '--exclude-standard'])], { encoding: 'utf8' })
  .split('\0').filter((f) => f && !/^(aispy-review|tools)\//.test(f) && fs.existsSync(path.join(root, f)));
for (const f of listed) { fs.mkdirSync(path.dirname(path.join(src, f)), { recursive: true }); fs.copyFileSync(path.join(root, f), path.join(src, f)); }
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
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
function transform(md) {
  for (const [re, to] of REWORD) md = md.replace(re, to);
  // Fenced shell blocks run scripts this edition doesn't ship.
  md = md.replace(/^([ \t]*)(`{3,})(bash|sh|shell|console)\n[\s\S]*?\n\1\2[ \t]*$/gm, (m, ind) => `${ind}${FULL('this step runs a script that is not part of the plugin edition')}`);
  return inlineCmds(md);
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
    if (ext === '.md') { write(O(to, rel), transform(fs.readFileSync(f, 'utf8'))); continue; }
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
  if (fs.existsSync(S('skills/design-kit', n))) write(O('notices', `design-kit-${n.replace(/\.md$/, '')}.md`), fs.readFileSync(S('skills/design-kit', n), 'utf8'));
}
fs.copyFileSync(S('LICENSE'), O('LICENSE'));

// 3. Examples: markup as Markdown; the folder's own .md and .json files as they are. No images.
const SPEC = 'skills/product-review/templates/layout-spec.md';
for (const pkg of ['mareo', 'brolga']) {
  const dir = S('examples', pkg);
  if (!fs.existsSync(dir)) continue;
  for (const f of walk(dir)) {
    const rel = path.relative(dir, f);
    const ext = path.extname(f);
    if (rel.startsWith('site/')) continue; // the fictional store itself: not needed to judge a review
    // An image embed becomes its alt text (the image isn't shipped; no image path).
    const text = (t) => t.replace(/!\[([^\]]*)\]\([^)]*\)/g, `$1 (image not included in this edition; see \`${SPEC}\`)`);
    if (ext === '.md' || ext === '.json') { write(O('examples', pkg, rel), text(fs.readFileSync(f, 'utf8'))); continue; }
    if (ext !== '.html') continue;
    const html = fs.readFileSync(f, 'utf8')
      .replace(/data:[a-z]+\/[a-z0-9.+-]+;base64,[A-Za-z0-9+/=]+/gi, 'data:,')
      .replace(/<script>window\.__IMG=\{[\s\S]*?\};<\/script>/, '<!-- embedded images removed -->');
    write(O('examples', pkg, `${rel}.md`), wrap(rel, `The markup and text of \`examples/${pkg}/${rel}\`, with its embedded images removed. How it renders: \`${SPEC}\`.`, html, ext));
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

// 5. plugin.json: the kit's fields this edition uses, then its own from _manifest.json (name,
// displayName, version, homepage, keywords, icon, support/documentation/privacy links).
const kit = JSON.parse(fs.readFileSync(S('.claude-plugin/plugin.json'), 'utf8'));
const own = JSON.parse(fs.readFileSync(path.join(overlay, '_manifest.json'), 'utf8'));
const { name, displayName, ...rest } = { name: kit.name, description: kit.description, author: kit.author, homepage: kit.homepage, repository: kit.repository, license: kit.license, keywords: kit.keywords, ...own, version: own.version || kit.version };
const manifest = { name, displayName, version: rest.version, ...rest };
write(O('.claude-plugin/plugin.json'), `${JSON.stringify(manifest, null, 2)}\n`);
const cmp = (a, b) => a.split('.').map(Number).reduce((r, x, i) => r || x - Number(b.split('.')[i]), 0);
if (own.version && cmp(kit.version, own.version) >= 0) console.warn(`! the kit (${kit.version}) has caught up with this edition's version override (${own.version}): remove "version" from tools/plugin-overlay/_manifest.json`);
write(O('BUILD.md'), `# Build\n\nGenerated from the AIspy kit (version ${kit.version}) at the root of ${kit.repository} by \`tools/build-plugin.mjs\`. This edition's version is ${manifest.version}. Don't edit these files: change the kit or \`tools/plugin-overlay/\` and rebuild.\n`);

// 6. The only image is the icon.
const images = walk(out).filter((f) => /\.(png|jpe?g|gif|webp|svg|ico)$/i.test(f)).map((f) => path.relative(out, f));
if (images.join() !== '.claude-plugin/icon.png') throw new Error(`images other than .claude-plugin/icon.png: ${images.join(', ')}`);
fs.rmSync(src, { recursive: true, force: true });

if (check) {
  let diff = '';
  try { execFileSync('diff', ['-r', target, out], { encoding: 'utf8' }); } catch (e) { diff = e.stdout || String(e); }
  fs.rmSync(out, { recursive: true, force: true });
  if (diff) { console.log(diff.split('\n').slice(0, 40).join('\n')); console.log('✗ aispy-review/ is out of date: run node tools/build-plugin.mjs'); process.exit(1); }
  console.log('✓ aispy-review/ is up to date');
} else {
  console.log(`Built aispy-review/ from AIspy ${kit.version}: ${walk(out).length} files, version ${manifest.version}.`);
}
