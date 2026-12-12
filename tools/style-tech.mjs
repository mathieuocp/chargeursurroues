#!/usr/bin/env node
// Sections 3, 4 et 5 (Techniques, Stabilité, Le poste) : même présentation que la section Sécurité du chariot
// (rangée de vignettes, puis une fiche qui remplit l'écran). Le style du chariot vise sa seule série de
// vignettes (#tab-theory, #theory, #sec-slide). Ce script copie chacune de ces règles de app/style-chariot.css
// pour les autres séries du chargeur dans app/style-tech.css. Lancé par « npm run build » et « npm run style:sync ».
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const css = readFileSync(join(ROOT, 'app/style-chariot.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const RX = /#tab-theory(?![\w-])|#theory(?![\w-])|#sec-slide(?![\w-])/;
const TARGETS = ['tech', 'stab', 'dash'];
const swapTo = (k) => (sel) => sel.replace(/#tab-theory(?![\w-])/g, `#tab-${k}`).replace(/#theory(?![\w-])/g, `#${k}`).replace(/#sec-slide(?![\w-])/g, `#sec-slide-${k}`);

// découpe simple : règles de premier niveau et blocs @media / @supports (un niveau d'imbrication)
function blocks(src) {
  const out = [];
  let i = 0;
  while (i < src.length) {
    const open = src.indexOf('{', i);
    if (open < 0) break;
    const head = src.slice(i, open).trim();
    let depth = 1, j = open + 1;
    while (j < src.length && depth) { if (src[j] === '{') depth++; else if (src[j] === '}') depth--; j++; }
    out.push({ head, body: src.slice(open + 1, j - 1) });
    i = j;
  }
  return out;
}
function rules(list, swap) {
  const res = [];
  for (const b of list) {
    if (b.head.startsWith('@media') || b.head.startsWith('@supports')) {
      const inner = rules(blocks(b.body), swap);
      if (inner.length) res.push(`${b.head} {\n${inner.map((r) => '  ' + r).join('\n')}\n}`);
    } else if (!b.head.startsWith('@')) {
      const sels = b.head.split(',').map((x) => x.trim()).filter((x) => RX.test(x));
      if (sels.length) res.push(`${sels.map(swap).join(', ')} {${b.body.trim().replace(/\s+/g, ' ')}}`);
    }
  }
  return res;
}
const out = TARGETS.flatMap((k) => rules(blocks(css), swapTo(k)));
// apparences Claire et Nuit (copies du chariot) : mêmes règles reprises pour les sections du chargeur,
// dans app/style-tech-themes.css, chargé après app/theme-nuit.css
const themes = ['app/theme-clair.css', 'app/theme-nuit.css'].map((f) => readFileSync(join(ROOT, f), 'utf8').replace(/\/\*[\s\S]*?\*\//g, ''));
const outT = themes.flatMap((t) => TARGETS.flatMap((k) => rules(blocks(t), swapTo(k))));
writeFileSync(join(ROOT, 'app/style-tech-themes.css'), `/* FICHIER GÉNÉRÉ par tools/style-tech.mjs à partir de app/theme-clair.css et app/theme-nuit.css : ne pas modifier à la main.
   Règles des apparences Claire et Nuit pour la section Sécurité du chariot, reprises pour Techniques, Stabilité et Le poste. */
${outT.join('\n')}
`);
writeFileSync(join(ROOT, 'app/style-tech.css'), `/* FICHIER GÉNÉRÉ par tools/style-tech.mjs à partir de app/style-chariot.css : ne pas modifier à la main.
   Règles de la section Sécurité du chariot reprises pour les sections Techniques, Stabilité et Le poste
   (#tab-tech, #tab-stab, #tab-dash). */
${out.join('\n')}
`);
console.log(`app/style-tech.css : ${out.length} règles ; app/style-tech-themes.css : ${outT.length} règles`);
