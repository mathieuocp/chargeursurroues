#!/usr/bin/env node
// Synchronise le style de la formation « chargeur sur roues » avec celui du simulateur de chariot élévateur.
//
// Principe : la feuille de style du chariot (app/style.css) est copiée TELLE QUELLE dans
// app/style-chariot.css. Les deux formations partagent donc les mêmes couleurs, polices, barre de
// navigation, cartes, diapositives, quiz et fenêtres. Ce qui est propre au chargeur sur roues est dans
// app/style.css, chargé après (il ne fait qu'ajouter ou ajuster).
//
// Usage :
//   node tools/sync-style.mjs            copie les fichiers qui ont changé et écrit le rapport
//   node tools/sync-style.mjs --check    vérifie seulement (code de sortie 1 si le style a changé)
//   node tools/sync-style.mjs --from ../simulateur-chariot-elevateur   lit une copie locale du dépôt
//
// Sorties : style-source.json (commit et empreintes de la dernière synchronisation) et
// docs/synchro-style.md (rapport : sélecteurs et variables ajoutés ou retirés, à adapter au besoin).
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const CFG_PATH = join(ROOT, 'style-source.json');
const cfg = JSON.parse(readFileSync(CFG_PATH, 'utf8'));
const args = process.argv.slice(2);
const CHECK = args.includes('--check');
const fromIdx = args.indexOf('--from');
const FROM = fromIdx >= 0 ? args[fromIdx + 1] : null;

const sha = (buf) => createHash('sha256').update(buf).digest('hex');
const headers = { 'User-Agent': 'formation-chargeur-sync-style' };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

async function latestCommit() {
  if (FROM) {
    // copie locale : commit courant du dépôt local, s'il s'agit d'un dépôt git
    try { return execFileSync('git', ['-C', FROM, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim(); } catch (e) { return 'local'; }
  }
  const r = await fetch(`https://api.github.com/repos/${cfg.repo}/commits/${cfg.branch}`, { headers });
  if (!r.ok) throw new Error(`GitHub a répondu ${r.status} pour le dernier commit de ${cfg.repo}`);
  return (await r.json()).sha;
}

async function readSource(path, commit) {
  if (FROM) return readFileSync(join(FROM, path));
  // le commit exact : tous les fichiers viennent de la même version du chariot
  const r = await fetch(`https://raw.githubusercontent.com/${cfg.repo}/${commit}/${path}`, { headers });
  if (!r.ok) throw new Error(`Lecture impossible : ${path} (${r.status})`);
  return Buffer.from(await r.arrayBuffer());
}

// Sélecteurs et variables d'une feuille de style (analyse simple, suffisante pour un rapport)
function cssInventory(css) {
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const selectors = new Set(), vars = new Set();
  for (const m of clean.matchAll(/([^{}@;]+)\{/g)) {
    for (const s of m[1].split(',')) {
      const t = s.trim().replace(/\s+/g, ' ');
      if (t && !/^(from|to|\d+%)$/.test(t)) selectors.add(t);
    }
  }
  for (const m of clean.matchAll(/(--[\w-]+)\s*:/g)) vars.add(m[1]);
  return { selectors, vars };
}
const diff = (a, b) => [...b].filter((x) => !a.has(x)).sort();

const commit = await latestCommit();
const changed = [];
for (const f of cfg.files) {
  const buf = await readSource(f.src, commit);
  const h = sha(buf);
  const dest = join(ROOT, f.dest);
  const cur = existsSync(dest) ? readFileSync(dest) : null;
  if (!cur || sha(cur) !== h) changed.push({ f, buf, h, old: cur });
}

// Polices : le lien Google Fonts de index.html suit celui du chariot
const FONT_RE = /<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com[^"]*">/;
const srcHtml = (await readSource('index.html', commit)).toString('utf8');
const ourHtmlPath = join(ROOT, 'index.html');
const ourHtml = readFileSync(ourHtmlPath, 'utf8');
const srcFont = (srcHtml.match(FONT_RE) || [])[0], ourFont = (ourHtml.match(FONT_RE) || [])[0];
const fontChanged = !!(srcFont && ourFont && srcFont !== ourFont);
if (fontChanged) changed.push({ f: { src: 'index.html (polices)', dest: 'index.html (polices)' }, font: true });

const short = commit === 'local' ? 'copie locale' : commit.slice(0, 7);
if (!changed.length) {
  console.log(`Style identique au simulateur de chariot (${short}).`);
  if (!CHECK) {
    cfg.checkedAt = new Date().toISOString();
    writeFileSync(CFG_PATH, JSON.stringify(cfg, null, 2) + '\n');
  }
  process.exit(0);
}

console.log(`Le style du simulateur de chariot a changé (${short}) :`);
for (const c of changed) console.log(`  - ${c.f.src} → ${c.f.dest}`);

// Rapport : ce qui a été ajouté ou retiré dans la feuille de style (pour adapter la formation au besoin)
let report = `# Synchronisation du style avec le simulateur de chariot élévateur\n\n`
  + `Source : [${cfg.repo}](https://github.com/${cfg.repo}) — commit \`${short}\` — ${new Date().toISOString().slice(0, 10)}\n\n`
  + `Fichiers copiés tels quels :\n\n${changed.map((c) => `- \`${c.f.src}\` → \`${c.f.dest}\``).join('\n')}\n`;
const css = changed.find((c) => !c.font && c.f.dest.endsWith('.css'));
if (css) {
  const a = cssInventory(css.old ? css.old.toString('utf8') : ''), b = cssInventory(css.buf.toString('utf8'));
  const sec = (title, list) => `\n## ${title} (${list.length})\n\n${list.length ? list.slice(0, 200).map((x) => `- \`${x}\``).join('\n') + (list.length > 200 ? `\n- … ${list.length - 200} de plus` : '') : '_aucun_'}\n`;
  const addS = diff(a.selectors, b.selectors), delS = diff(b.selectors, a.selectors);
  const addV = diff(a.vars, b.vars), delV = diff(b.vars, a.vars);
  report += sec('Variables ajoutées', addV) + sec('Variables retirées', delV) + sec('Sélecteurs ajoutés', addS) + sec('Sélecteurs retirés', delS);
  // classes retirées du chariot mais encore utilisées par la formation chargeur sur roues : à adapter
  const ours = readFileSync(join(ROOT, 'index.html'), 'utf8') + readFileSync(join(ROOT, 'src', 'main.js'), 'utf8');
  const gone = new Set();
  for (const s of delS) for (const m of s.matchAll(/\.([a-zA-Z][\w-]*)/g)) if (!b.selectors.has(s) && ![...b.selectors].some((x) => x.includes('.' + m[1]))) gone.add(m[1]);
  const used = [...gone].filter((c) => new RegExp(`\\b${c}\\b`).test(ours)).sort();
  report += `\n## Classes disparues du chariot mais utilisées ici (${used.length})\n\n`
    + (used.length ? used.map((c) => `- \`.${c}\` : à remplacer ou à redéfinir dans \`app/style.css\``).join('\n') : '_aucune : rien à adapter_') + '\n';
  console.log(`  ${addS.length} sélecteur(s) ajouté(s), ${delS.length} retiré(s) ; ${used.length} classe(s) à adapter ici.`);
  if (used.length) console.log(`  À adapter : ${used.join(', ')}`);
}

if (CHECK) process.exit(1);

for (const c of changed) {
  if (c.font) { writeFileSync(ourHtmlPath, ourHtml.replace(FONT_RE, srcFont)); continue; }
  const dest = join(ROOT, c.f.dest);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, c.buf);
  c.f.sha256 = c.h;
}
cfg.commit = commit;
cfg.checkedAt = new Date().toISOString();
writeFileSync(CFG_PATH, JSON.stringify(cfg, null, 2) + '\n');
mkdirSync(join(ROOT, 'docs'), { recursive: true });
writeFileSync(join(ROOT, 'docs', 'synchro-style.md'), report);
console.log('Fichiers mis à jour. Rapport : docs/synchro-style.md');
