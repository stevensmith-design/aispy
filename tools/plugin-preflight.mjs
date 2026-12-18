// Local pre-check of the plugin folder against the plugin directory's rules for an unverified
// publisher, as the validator reported them. It catches the mechanical ones before submitting;
// the directory's validator is still the authority.
// Usage: node tools/plugin-preflight.mjs [plugin folder, default aispy-review]
import fs from 'node:fs';
import path from 'node:path';

const dir = path.resolve(process.argv[2] || 'aispy-review');
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const files = walk(dir);
const TEXT = new Set(['.md', '.txt', '.json', '.yaml', '.yml']);
const IMG = new Set(['.png', '.jpg', '.jpeg', '.gif', '.webp', '.ico']);
const ALLOWED_NOEXT = new Set(['LICENSE', '.gitignore']);
const BAN_NAMES = /^(package(-lock)?\.json|pnpm-(lock|workspace)\.yaml|yarn\.lock|requirements.*\.txt|Pipfile.*|hooks\.json|\.mcp\.json|\.lsp\.json|monitors\.json)$/;
// Lines a community plugin must not carry: install or run commands, registry changes.
const CMD = [
  /\b(npm|pnpm|yarn|bun)\s+(install|i|add|ci|exec|dlx|x)\b/,
  /\bnpx\s+\S/,
  /\bpip3?\s+install\b/, /\bbrew\s+install\b/, /\b(curl|wget)\s+\S*https?:/,
  /\bgit\s+clone\b/,
  /(^|`|\$\s*)(node|python3?|bash|sh|deno|bun)\s+[\w./<>-]+\.(mjs|cjs|js|ts|py|sh)\b/,
  /\bregistry\s*=|--registry\b|index-url/,
];
const PLUGIN_FIELDS = new Set(['name', 'displayName', 'version', 'description', 'author', 'homepage', 'repository', 'license', 'keywords', 'icon', 'skills', 'commands', 'agents', 'supportUrl', 'documentationUrl', 'privacyPolicyUrl', 'termsOfServiceUrl', 'dependencies']);

let errors = 0; let warnings = 0;
const err = (m) => { console.log(`✗ ${m}`); errors++; };
const warn = (m) => { console.log(`! ${m}`); warnings++; };
const rel = (f) => path.relative(dir, f);

if (files.length > 512) err(`${files.length} files: the limit is 512`);
for (const f of files) {
  const r = rel(f); const base = path.basename(f); const ext = path.extname(f).toLowerCase();
  if (!/^[A-Za-z0-9._\-/@]+$/.test(r)) err(`${r}: path has a character not every computer keeps`);
  if (BAN_NAMES.test(base)) { err(`${r}: package-manager or tool config file`); continue; }
  if (r.startsWith('.claude/') || (r.includes('.claude-plugin/') && !r.startsWith('.claude-plugin/'))) err(`${r}: nested .claude or .claude-plugin folder`);
  if (ext === '.svg') { err(`${r}: SVG not accepted (use PNG)`); continue; }
  const buf = fs.readFileSync(f);
  if (IMG.has(ext)) {
    if (ext === '.ico') warn(`${r}: .ico can't be read in full by the validator`);
    if (buf.includes(Buffer.from('PK\x03\x04', 'binary'))) err(`${r}: image looks like it holds a zip archive`);
    if (buf.length > 2 * 1024 * 1024) warn(`${r}: image over 2 MB`);
    // The directory screens an image's bytes as text: by chance, compressed data can spell a
    // download-and-run pattern (RUNTIME_FETCH_EXEC). Re-encode or resize the image if this fires.
    const chance = buf.toString('latin1').match(/(curl|wget|iwr|irm|invoke|fetch|https?|s?ftp|scp|\bnc[\s-]|ncat|socat|bash|\bsh[\s|;-]|\|\s*sh|python|perl|eval|exec)/gi);
    if (chance) err(`${r}: its bytes contain text that reads like a download or run command (${[...new Set(chance)].slice(0, 5).map((m) => JSON.stringify(m)).join(', ')}): re-encode or resize it`);
    continue;
  }
  if (!TEXT.has(ext) && !ALLOWED_NOEXT.has(base)) { err(`${r}: file type not accepted (Markdown, text, JSON, YAML or PNG/JPEG/GIF/WebP only)`); continue; }
  if (buf.includes(0)) err(`${r}: NUL byte`);
  const s = buf.toString('utf8');
  if (Buffer.from(s, 'utf8').length !== buf.length) err(`${r}: not valid UTF-8`);
  if (s.startsWith('#!')) err(`${r}: starts with #!`);
  if (buf.length > 256 * 1024) err(`${r}: ${Math.round(buf.length / 1024)} KB: text over 256 KB isn't read in full`);
  // Installing packages, downloading, or loading files from other servers: the directory sends a plugin
  // that does any of these to a person's review ("sending data elsewhere ... running a package").
  s.split('\n').forEach((line, i) => { const m = line.match(/\b(?:npm|pnpm|yarn|pip3?|uv|brew|gem|cargo|go)\s+(?:install|add|i|get)\b|playwright install|\b(?:curl|wget)\s|<(?:link|script|img|iframe)\b[^>]*(?:href|src)="https?:/i) || line.match(/\b(?:npx|uvx|bunx|pipx)\s+[a-z@]/) || line.match(/\buses? (?:its|the kit's|the full kit's) scripts\b|\bfull mode\b|\bwhen the shell can reach\b/i); if (m) err(`${r}:${i + 1}: installs, downloads or loads from elsewhere ("${m[0]}"): ${line.trim().slice(0, 100)}`); });
  s.split('\n').forEach((line, i) => { for (const re of CMD) if (re.test(line)) { warn(`${r}:${i + 1}: command line: ${line.trim().slice(0, 120)}`); break; } });
}

const mf = path.join(dir, '.claude-plugin/plugin.json');
if (!fs.existsSync(mf)) err('.claude-plugin/plugin.json missing');
else {
  const m = JSON.parse(fs.readFileSync(mf, 'utf8'));
  if (m.dependencies) err('plugin.json: "dependencies" is accepted only from Verified organizations (LOCAL_CODE_DEPENDENCY): remove it');
  for (const k of Object.keys(m)) if (!PLUGIN_FIELDS.has(k)) err(`plugin.json: field "${k}" not on the allowed list`);
  const others = fs.readdirSync(path.join(dir, '.claude-plugin')).filter((n) => n !== 'plugin.json' && !/\.(png|jpe?g)$/i.test(n));
  if (others.length) err(`.claude-plugin/ holds ${others.join(', ')}`);
}
const iconRel = fs.existsSync(mf) ? (JSON.parse(fs.readFileSync(mf, 'utf8')).icon || '').replace(/^\.\//, '') : '';
const icon = iconRel && path.join(dir, iconRel);
if (!icon || !fs.existsSync(icon)) warn('no icon: plugin.json "icon" should name a square PNG in .claude-plugin/ (512–2048 px, under 2 MB)');
else {
  const b = fs.readFileSync(icon); const w = b.readUInt32BE(16); const h = b.readUInt32BE(20);
  if (w !== h || w < 512 || w > 2048) err(`${iconRel} is ${w}×${h}: needs square, 512–2048 px`);
  if (b.length > 2 * 1024 * 1024) err(`${iconRel} over 2 MB`);
  // The directory refuses a new plugin whose text names its icon, and it matches the file's name
  // loosely: a plain word such as "icon" in a skill counts. The icon's name must appear in no text.
  const stem = path.basename(iconRel).replace(/\.[^.]+$/, '');
  const re = new RegExp(`\\b${stem.replace(/[-.]/g, '\\$&')}\\b`, 'i');
  for (const f of files) if (TEXT.has(path.extname(f).toLowerCase()) && !f.endsWith('plugin.json') && re.test(fs.readFileSync(f, 'utf8'))) err(`${rel(f)} names "${stem}", the icon's file name: the directory counts that as pointing to an image`);
}
const imgs = files.filter((f) => IMG.has(path.extname(f).toLowerCase())).map(rel);
if (imgs.some((i) => i !== iconRel)) err(`images other than the icon: ${imgs.filter((i) => i !== iconRel).join(', ')}`);
const textBytes = files.filter((f) => !IMG.has(path.extname(f).toLowerCase())).reduce((n, f) => n + fs.statSync(f).size, 0);
if (textBytes > 500 * 1024) err(`${Math.round(textBytes / 1024)} KiB of text: the limit for an unverified publisher is 500 KiB (images don't count)`);
if (fs.existsSync(path.join(dir, 'CLAUDE.md'))) warn('CLAUDE.md at the plugin root is not loaded: move what it says into a skill');
if (!fs.existsSync(path.join(dir, 'skills'))) err('no skills/ folder');

console.log(`\n${files.length} files · ${Math.round(textBytes / 1024)} KiB of text · ${errors} error(s) · ${warnings} warning(s)`);
process.exit(errors ? 1 : 0);
