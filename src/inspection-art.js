// Dessins des cartes de l'inspection avant usage (recto) : un par point de vérification, en version
// conforme ou défectueuse. La défectuosité est dessinée sans être nommée : l'apprenant doit la repérer.
// Le verso de la carte donne le constat écrit (INSPECTION, src/data.js). Même principe que le chariot élévateur.
// Style : dessin technique de manuel (traits d'encre, sol hachuré), comme src/illustrations.js.
// Repère : viewBox 200 × 130, sol à y = 118.
import { INK, GRY, YEL, STEEL, WHT, RED, BLU, MARINE, GLASS, txt, ground, loaderSide } from './illustrations.js';

const TYRE = '#3a3f45', OIL = '#2b2a27', ICE = '#bfe3f2', MUD = '#7a5a3a', STRAW = '#d9b45a';
const svg = (body) => `<svg class="ic-svg" viewBox="0 0 200 130" aria-hidden="true" fill="none" stroke-linejoin="round" stroke-linecap="round"><rect width="200" height="130" fill="${WHT}"/>${body}</svg>`;
const tag = (t, x, y, anchor = 'start') => txt(x, y, t, { size: 7, anchor });
const lead = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${INK}" stroke-width=".75"/><circle cx="${x2}" cy="${y2}" r="1.5" fill="${INK}"/>`;
// cercle de loupe : montre le détail observé
const loupe = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" stroke="${INK}" stroke-width="2"/><path d="M${cx + r * 0.7} ${cy + r * 0.7} l9 9" stroke="${INK}" stroke-width="4"/>`;

// roue de chargeur vue de côté (gros plan) : pneu à crampons, jante, écrous
function bigWheel(cx, cy, r, bad) {
  let g = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${TYRE}" stroke="${INK}" stroke-width="1.6"/>`;
  for (let k = 0; k < 16; k++) {
    const a = k * Math.PI / 8, x1 = cx + Math.cos(a) * r, y1 = cy + Math.sin(a) * r, x2 = cx + Math.cos(a + 0.12) * (r - 7), y2 = cy + Math.sin(a + 0.12) * (r - 7);
    g += `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="#16191c" stroke-width="3"/>`;
  }
  g += `<circle cx="${cx}" cy="${cy}" r="${r * 0.55}" fill="${YEL}" stroke="${INK}" stroke-width="1.3"/><circle cx="${cx}" cy="${cy}" r="${r * 0.22}" fill="${GRY}" stroke="${INK}" stroke-width="1"/>`;
  for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; g += `<circle cx="${(cx + Math.cos(a) * r * 0.36).toFixed(1)}" cy="${(cy + Math.sin(a) * r * 0.36).toFixed(1)}" r="2" fill="${STEEL}" stroke="${INK}" stroke-width=".7"/>`; }
  // coupure profonde sur le flanc : entaille ouverte, plis de la carcasse visibles
  if (bad) { const x = cx - r * 0.84, y = cy - r * 0.42; g += `<path d="M${x} ${y} l9 3 l-2 8 l10 2 l-3 9 l9 3 l-6 -1 l2 -9 l-9 -2 l2 -8 Z" fill="#d9c8a0" stroke="${RED}" stroke-width="2.2"/><path d="M${x + 3} ${y + 4} l4 2 M${x + 6} ${y + 12} l5 1 M${x + 9} ${y + 21} l5 1" stroke="${INK}" stroke-width=".8"/>`; }
  return g;
}

const ART = {
  // 1. tour de la machine : rien sous la machine (défectuosité : flaque d'huile sous le châssis avant)
  tour: (bad) => svg(`${ground(0, 200, 118)}
    ${bad ? `<ellipse cx="130" cy="118.6" rx="26" ry="3.4" fill="${OIL}"/><path class="ic-drip" d="M128 96 q-2 4 0 6 q2 -2 0 -6 Z" fill="${OIL}"/>` : ''}
    ${loaderSide({ x: 100, y: 118, s: 19, lift: 0.02, curl: 4 })}`),
  // 2. pneus et roues (défectuosité : coupure profonde sur le flanc)
  pneus: (bad) => svg(`${ground(0, 200, 122)}${bigWheel(100, 66, 52, bad)}`),
  // 3. godet, lame et dents, vu de face (défectuosité : une dent et sa goupille manquent)
  godet: (bad) => svg(`${ground(0, 200, 118)}
    <path d="M22 46 H178 L184 104 H16 Z" fill="${YEL}" stroke="${INK}" stroke-width="1.5"/>
    <path d="M30 54 H170 L174 96 H26 Z" fill="#d7a10a" stroke="${INK}" stroke-width=".8"/>
    <rect x="14" y="104" width="172" height="7" fill="${STEEL}" stroke="${INK}" stroke-width="1.2"/>
    ${[30, 58, 86, 114, 142, 170].map((x, k) => (bad && k === 3 ? `<rect x="${x - 6}" y="111" width="12" height="3" fill="${GRY}" stroke="${INK}" stroke-width=".8"/><circle cx="${x}" cy="107.5" r="1.8" fill="${INK}"/>`
      : `<path d="M${x - 7} 111 H${x + 7} L${x + 2} 118 H${x - 2} Z" fill="${GRY}" stroke="${INK}" stroke-width="1"/><circle cx="${x}" cy="107.5" r="2" fill="${STEEL}" stroke="${INK}" stroke-width=".8"/>`)).join('')}`),
  // 4. attache rapide, vue de côté : deux axes engagés dans l'outil (défectuosité : un axe sorti de son trou)
  attache: (bad) => svg(`
    <rect x="40" y="18" width="34" height="96" rx="4" fill="${YEL}" stroke="${INK}" stroke-width="1.5"/>
    <rect x="96" y="12" width="70" height="108" fill="${YEL}" stroke="${INK}" stroke-width="1.5"/>
    <path d="M96 12 V120" stroke="${INK}" stroke-width="3"/>
    <rect x="90" y="28" width="16" height="12" fill="#d7a10a" stroke="${INK}" stroke-width="1"/><rect x="90" y="92" width="16" height="12" fill="#d7a10a" stroke="${INK}" stroke-width="1"/>
    <rect x="${54}" y="30" width="${52}" height="8" fill="${STEEL}" stroke="${INK}" stroke-width="1.2"/>
    <rect x="${bad ? 40 : 54}" y="94" width="${bad ? 36 : 52}" height="8" fill="${STEEL}" stroke="${INK}" stroke-width="1.2"/>
    ${tag('Outil', 132, 70, 'middle')}${tag('Attache', 57, 70, 'middle')}`),
  // 5. vérins et flexibles (défectuosité : flexible usé jusqu'à la tresse d'acier)
  hydro: (bad) => svg(`
    <rect x="16" y="54" width="96" height="22" rx="4" fill="${YEL}" stroke="${INK}" stroke-width="1.5"/>
    <rect x="112" y="60" width="66" height="10" fill="${STEEL}" stroke="${INK}" stroke-width="1.2"/><circle cx="182" cy="65" r="7" fill="${YEL}" stroke="${INK}" stroke-width="1.3"/>
    <path d="M30 54 C30 20 90 14 104 40 L104 54" stroke="${INK}" stroke-width="7"/><path d="M30 54 C30 20 90 14 104 40 L104 54" stroke="#2f3338" stroke-width="5"/>
    ${bad ? `<path d="M52 23 C60 18 70 18 78 20" stroke="${STEEL}" stroke-width="6"/><path d="M54 21 l3 4 M58 20 l3 4 M62 19 l3 4 M66 19 l3 4 M70 19 l3 4 M74 20 l3 4 M56 25 l3 -4 M60 24 l3 -4 M64 23 l3 -4 M68 23 l3 -4 M72 24 l3 -4" stroke="${GRY}" stroke-width=".8"/>` : ''}
    ${ground(0, 200, 118)}`),
  // 6. articulation vue de dessus : barre de verrouillage rangée (défectuosité : barre installée entre les châssis)
  articulation: (bad) => svg(`
    <rect x="10" y="34" width="82" height="62" rx="4" fill="${YEL}" stroke="${INK}" stroke-width="1.5"/>
    <rect x="108" y="38" width="82" height="54" rx="4" fill="${YEL}" stroke="${INK}" stroke-width="1.5"/>
    <rect x="88" y="54" width="24" height="22" fill="#d7a10a" stroke="${INK}" stroke-width="1.2"/><circle cx="100" cy="65" r="6" fill="${STEEL}" stroke="${INK}" stroke-width="1.2"/>
    ${bad ? `<rect x="70" y="20" width="60" height="7" rx="2" fill="${RED}" stroke="${INK}" stroke-width="1.2"/><circle cx="74" cy="23.5" r="2.4" fill="${STEEL}" stroke="${INK}"/><circle cx="126" cy="23.5" r="2.4" fill="${STEEL}" stroke="${INK}"/><path d="M74 26 V36 M126 26 V40" stroke="${INK}" stroke-width="1.2"/>`
      : `<rect x="22" y="22" width="56" height="7" rx="2" fill="${RED}" stroke="${INK}" stroke-width="1.2"/><circle cx="26" cy="25.5" r="2.4" fill="${STEEL}" stroke="${INK}"/><circle cx="74" cy="25.5" r="2.4" fill="${STEEL}" stroke="${INK}"/>`}
    ${tag('Arrière', 51, 112, 'middle')}${tag('Avant', 149, 112, 'middle')}`),
  // 7. niveaux : regard de l'huile hydraulique (défectuosité : niveau sous le repère minimal)
  niveaux: (bad) => svg(`
    <rect x="40" y="10" width="120" height="110" rx="6" fill="${YEL}" stroke="${INK}" stroke-width="1.5"/>
    <rect x="80" y="22" width="40" height="86" rx="20" fill="${GLASS}" stroke="${INK}" stroke-width="1.5"/>
    <rect x="82" y="${bad ? 94 : 50}" width="36" height="${bad ? 12 : 56}" rx="${bad ? 8 : 16}" fill="#c99608" opacity=".85"/>
    <path d="M122 40 H134 M122 82 H134" stroke="${INK}" stroke-width="1.4"/>${tag('Max', 137, 43)}${tag('Min', 137, 85)}`),
  // 8. radiateur (défectuosité : ailettes bouchées par la paille et la poussière)
  radiateur: (bad) => svg(`
    <rect x="30" y="12" width="140" height="106" rx="4" fill="${GRY}" stroke="${INK}" stroke-width="1.5"/>
    ${Array.from({ length: 26 }, (_, k) => `<path d="M${38 + k * 5} 20 V110" stroke="#c3c7ca" stroke-width="1.6"/>`).join('')}
    ${bad ? `<path d="M46 30 q20 -6 40 6 q10 18 -8 26 q-24 6 -32 -10 Z M104 60 q24 -10 50 2 q6 24 -18 32 q-30 4 -32 -16 Z M60 84 q18 -4 26 8 q-6 14 -22 12 Z" fill="${STRAW}" stroke="${MUD}" stroke-width="1"/>
      <path d="M52 36 l18 6 M60 50 l20 -8 M112 70 l30 4 M118 84 l26 -10" stroke="${MUD}" stroke-width=".8"/>` : ''}`),
  // 9. marches et mains courantes (défectuosité : marche couverte de glace et de boue)
  acces: (bad) => svg(`${ground(0, 200, 120)}
    <rect x="120" y="8" width="64" height="70" fill="${GLASS}" stroke="${INK}" stroke-width="1.5"/><rect x="114" y="78" width="76" height="12" fill="${YEL}" stroke="${INK}" stroke-width="1.4"/>
    <path d="M70 92 V112 M110 92 V112" stroke="${INK}" stroke-width="2"/>
    ${[96, 110].map((y, k) => `<rect x="66" y="${y}" width="48" height="5" fill="${STEEL}" stroke="${INK}" stroke-width="1"/>${bad && k === 0 ? `<path d="M64 ${y} q6 -6 14 -2 q8 -6 16 0 q8 -5 20 1 V${y + 1} H64 Z" fill="${ICE}" stroke="${BLU}" stroke-width=".8"/><path d="M84 ${y - 3} q6 -4 12 0 q-6 3 -12 0 Z" fill="${MUD}"/>` : ''}`).join('')}
    <path d="M112 20 V88" stroke="${INK}" stroke-width="4"/><path d="M112 20 V88" stroke="${STEEL}" stroke-width="2"/>`),
  // 10. cabine et rétroviseurs (défectuosité : rétroviseur gauche cassé)
  cabine: (bad) => svg(`
    <rect x="96" y="6" width="98" height="118" fill="${GLASS}" stroke="${INK}" stroke-width="1.5"/><path d="M96 6 V124" stroke="${YEL}" stroke-width="6"/>
    <path d="M96 40 H66 V56" stroke="${INK}" stroke-width="3"/>
    <rect x="20" y="50" width="56" height="44" rx="5" fill="${GRY}" stroke="${INK}" stroke-width="1.5"/>
    <rect x="25" y="55" width="46" height="34" rx="3" fill="#dfe9ef" stroke="${INK}" stroke-width=".8"/>
    ${bad ? `<path d="M48 70 L28 58 M48 70 L68 60 M48 70 L32 86 M48 70 L62 88 M48 70 L70 76 M40 64 L36 74 M56 66 L60 76" stroke="${INK}" stroke-width=".9"/>` : `<path d="M30 80 L44 60 M42 84 L60 58" stroke="#fff" stroke-width="2.4" opacity=".8"/>`}`),
  // 11. ceinture de sécurité (défectuosité : sangle coupée)
  ceinture: (bad) => svg(`
    <path d="M52 12 H126 Q136 12 136 22 V82 H44 V22 Q44 12 52 12 Z" fill="${GRY}" stroke="${INK}" stroke-width="1.5"/>
    <path d="M36 82 H150 Q158 82 156 92 L150 110 H40 L34 92 Q32 82 36 82 Z" fill="#4a4f55" stroke="${INK}" stroke-width="1.5"/>
    ${bad ? `<path d="M40 90 H84 l3 -3 l2 4 l3 -3" stroke="${MARINE}" stroke-width="6"/><path d="M104 88 l3 4 l2 -3 l3 3 H150" stroke="${MARINE}" stroke-width="6"/>`
      : `<path d="M40 90 H150" stroke="${MARINE}" stroke-width="6"/>`}
    <rect x="${bad ? 136 : 88}" y="84" width="16" height="12" rx="2" fill="${STEEL}" stroke="${INK}" stroke-width="1.2"/>`),
  // 12. voyants et instruments, moteur en marche (défectuosité : voyant de pression de freinage allumé)
  voyants: (bad) => svg(`
    <rect x="10" y="10" width="180" height="110" rx="8" fill="#2a3039" stroke="${INK}" stroke-width="1.5"/>
    <circle cx="60" cy="58" r="34" fill="#1b2026" stroke="${STEEL}" stroke-width="2"/>
    ${Array.from({ length: 9 }, (_, k) => { const a = (-210 + k * 30) * Math.PI / 180; return `<path d="M${(60 + Math.cos(a) * 28).toFixed(1)} ${(58 + Math.sin(a) * 28).toFixed(1)} L${(60 + Math.cos(a) * 33).toFixed(1)} ${(58 + Math.sin(a) * 33).toFixed(1)}" stroke="#fff" stroke-width="1.4"/>`; }).join('')}
    <path d="M60 58 L42 40" stroke="${RED}" stroke-width="2.4"/><circle cx="60" cy="58" r="3" fill="${STEEL}"/>${txt(60, 84, 'tr/min', { size: 6, fill: '#c9d3dd', anchor: 'middle', upper: false })}
    ${[[118, 34, 'P'], [150, 34, '!'], [118, 70, '⊙'], [150, 70, '≈']].map(([x, y, t], k) => {
      const on = bad && k === 2;
      return `<rect x="${x}" y="${y}" width="26" height="26" rx="4" fill="${on ? RED : '#3a424c'}" stroke="${INK}" stroke-width="1"/>${on ? `<rect class="ic-beam" x="${x - 3}" y="${y - 3}" width="32" height="32" rx="6" stroke="${RED}" stroke-width="1.6"/>` : ''}<text x="${x + 13}" y="${y + 18}" fill="${on ? '#fff' : '#7d8794'}" font-size="13" font-weight="800" text-anchor="middle">${t}</text>`;
    }).join('')}
    ${txt(136, 110, 'Moteur en marche', { size: 6.5, fill: '#c9d3dd', anchor: 'middle' })}`),
  // 13. klaxon, feux et gyrophare (défectuosité : le gyrophare ne s'allume pas)
  feux: (bad) => svg(`
    <path d="M30 70 H170 V120 H30 Z" fill="${GLASS}" stroke="${INK}" stroke-width="1.5"/><rect x="22" y="60" width="156" height="10" fill="${YEL}" stroke="${INK}" stroke-width="1.5"/>
    <path d="M86 60 V44 Q100 32 114 44 V60 Z" fill="${bad ? '#8a6a3a' : '#f08a1a'}" stroke="${INK}" stroke-width="1.4"/>
    ${bad ? '' : `<path class="ic-beam" d="M80 40 l-14 -10 M120 40 l14 -10 M100 28 V12 M88 32 l-8 -14 M112 32 l8 -14" stroke="#f08a1a" stroke-width="2.4"/>`}
    <rect x="34" y="78" width="26" height="14" rx="3" fill="#fff6c8" stroke="${INK}" stroke-width="1.2"/><rect x="140" y="78" width="26" height="14" rx="3" fill="#fff6c8" stroke="${INK}" stroke-width="1.2"/>`),
  // 14. alarme de recul (défectuosité : aucun son en marche arrière)
  recul: (bad) => svg(`${ground(0, 200, 118)}
    ${loaderSide({ x: 112, y: 118, s: 14, lift: 0.02, curl: 4 })}
    <rect x="52" y="86" width="10" height="12" fill="${GRY}" stroke="${INK}" stroke-width="1"/>
    ${bad ? `<text x="30" y="96" fill="${GRY}" font-size="16" font-weight="800">…</text>` : `<path class="ic-wave" d="M48 86 q-6 6 0 12 M40 82 q-10 10 0 20 M32 78 q-14 14 0 28" stroke="${INK}" stroke-width="1.6"/>`}
    <rect x="6" y="6" width="34" height="18" fill="${INK}"/><text x="23" y="19" fill="${YEL}" font-size="11" font-weight="800" text-anchor="middle">AR</text>`),
  // 15. freins et direction : frein de stationnement serré (défectuosité : la machine avance quand même)
  freins: (bad) => svg(`${ground(0, 200, 118)}
    ${loaderSide({ x: bad ? 100 : 92, y: 118, s: 14, lift: 0.02, curl: 4 })}
    <circle cx="22" cy="22" r="13" fill="${RED}" stroke="${INK}" stroke-width="1.2"/><text x="22" y="27" fill="#fff" font-size="14" font-weight="800" text-anchor="middle">P</text>
    ${bad ? `<path d="M18 100 H34 M10 108 H30 M20 92 H32" stroke="${INK}" stroke-width="1.4"/><path d="M150 58 H182" stroke="${RED}" stroke-width="2.4"/><path d="M182 58 l-7 -4 v8 Z" fill="${RED}"/>` : ''}`),
  // 16. bras et godet : godet levé, levier au neutre (défectuosité : le godet descend seul)
  commandes: (bad) => {
    const o = { x: 92, y: 118, s: 13, lift: 0.85, curl: 20 }, l = loaderSide(o), t = o.bucketTip;
    return svg(`${ground(0, 200, 118)}${bad ? `<g opacity=".3">${loaderSide({ x: 92, y: 118, s: 13, lift: 0.55, curl: 20 })}</g>` : ''}${l}
      ${bad ? `<path d="M${(t[0] + 18).toFixed(1)} ${(t[1] - 6).toFixed(1)} V${(t[1] + 24).toFixed(1)}" stroke="${RED}" stroke-width="2.4"/><path d="M${(t[0] + 18).toFixed(1)} ${(t[1] + 30).toFixed(1)} l-4.5 -8 h9 Z" fill="${RED}"/>` : ''}
      <rect x="6" y="6" width="44" height="18" rx="3" fill="${MARINE}"/>${txt(28, 18, 'Neutre', { size: 7, fill: '#fff', anchor: 'middle' })}`);
  },
};

export function inspectionArt(k, bad) {
  const f = ART[k];
  return f ? f(!!bad) : '';
}
export const INSPECTION_ART_KEYS = Object.keys(ART);
