// Nouveautés (Réglages › Avancé, guide de la signature B5) : extrait du README les entrées de la version en cours et
// des 2 précédentes (sections « ### X.Y.Z »), dans src/nouveautes.js (compilé avec l'application : la page marche aussi
// ouverte depuis le disque, sans fetch).
// Lancé par « npm run build ». Modèle : tools/nouveautes.mjs du chariot.
import { readFileSync, writeFileSync } from 'node:fs';

const md = readFileSync(new URL('../README.md', import.meta.url), 'utf8');
const { version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const num = (v) => v.split('.').map(Number);
const cmp = (a, b) => { const x = num(a), y = num(b); for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return y[i] - x[i]; return 0; };
const L = [...md.matchAll(/^### (\d+\.\d+\.\d+)\s*\n([\s\S]*?)(?=^### |^## |(?![\s\S]))/gm)]
  .map((m) => ({ v: m[1], t: m[2].split('\n').filter((l) => /^- /.test(l)).map((l) => l.slice(2).trim()) }))
  .filter((e) => e.t.length);
L.sort((a, b) => cmp(a.v, b.v));
const i = Math.max(0, L.findIndex((e) => cmp(e.v, version) >= 0));
writeFileSync(new URL('../src/nouveautes.js', import.meta.url), `// Généré par tools/nouveautes.mjs (npm run build) à partir du README : ne pas modifier.\nexport const NOUVEAUTES = ${JSON.stringify({ version, list: L.slice(i, i + 3) })};\n`);
