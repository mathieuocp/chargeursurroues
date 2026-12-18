// Simulateur de conduite : commandes nommées selon l'appareil, comme le simulateur de chariot élévateur.
// Les consignes (étapes, missions, messages) portent des jetons {B}, {P}, {E}… Chaque jeton devient :
//  - au clavier : la touche (<kbd>) ;
//  - à la manette : la pastille du bouton (marquage imprimé) et son nom français, marquage entre parenthèses
//    (Loi 101) ;
//  - sur écran tactile : rien (les boutons à l'écran portent déjà leur nom).
// Les touches et les boutons sont ceux de src/sim-input.js (KEY_ACTIONS, PAD_ACTIONS, manches, gâchettes).
// Le panneau Commandes (toujours affiché pendant la conduite) met en évidence la commande demandée.

import { padIconsSVG, fnIcon } from './manette.js';

const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Pastilles de la manette (classes du style du chariot : .pb, .pb-face, .pb-a…)
const PB = {
  A: 'pb pb-face pb-a', B: 'pb pb-face pb-b', X: 'pb pb-face pb-x', Y: 'pb pb-face pb-y',
  RB: 'pb pb-bump', LB: 'pb pb-bump', RT: 'pb pb-trig', LT: 'pb pb-trig',
  G: 'pb pb-stick', D: 'pb pb-stick', L3: 'pb pb-stick', '✛': 'pb pb-misc', '☰': 'pb pb-misc', '⧉': 'pb pb-misc',
};
export const chip = (mark, title, tok) => `<span class="${PB[mark] || 'pb'}"${title ? ` title="${esc(title)}"` : ''}${tok ? ` data-tok="${tok}"` : ''}>${esc(mark)}</span>`;

// jeton → touche du clavier, pastille(s) de la manette, nom français de la commande à la manette
// pad : [marquage(s)] ; say : nom affiché après la pastille ; plain : nom en texte simple (bilan, lecteur d'écran)
export const CMD = {
  W: { kb: 'W', pad: ['RT'], say: 'gâchette droite (RT)' },
  S: { kb: 'S', pad: ['LT'], say: 'gâchette gauche (LT)' },
  E: { kb: 'E', pad: ['RB'], say: 'bouton supérieur droit (RB)' },
  Q: { kb: 'Q', pad: ['LB'], say: 'bouton supérieur gauche (LB)' },
  X: { kb: 'X', pad: ['RB', 'LB'], say: 'bouton supérieur droit ou gauche (RB ou LB)' },
  R: { kb: 'R', pad: ['D'], say: 'manche droit tiré vers vous' },
  F: { kb: 'F', pad: ['D'], say: 'manche droit poussé' },
  T: { kb: 'T', pad: ['D'], say: 'manche droit à gauche' },
  G: { kb: 'G', pad: ['D'], say: 'manche droit à droite' },
  P: { kb: 'P', pad: ['X'], say: 'bouton gauche (X)' },
  B: { kb: 'B', pad: ['B'], say: 'bouton droit (B)' },
  H: { kb: 'H', pad: ['A'], say: 'bouton du bas (A)' },
  C: { kb: 'C', pad: ['Y'], say: 'bouton du haut (Y)' },
  1: { kb: '1', pad: ['✛'], say: 'pavé directionnel ↓' },
  2: { kb: '2', pad: ['✛'], say: 'pavé directionnel ↑' },
  Esc: { kb: 'Échap', pad: ['☰'], say: 'bouton Menu ☰' },
};
const TOK = / ?\{(\w+)\}/g;

// jetons d'un texte (pour mettre en évidence les commandes dans le panneau Commandes)
export const tokensOf = (text) => [...String(text).matchAll(TOK)].map((m) => m[1]).filter((k) => CMD[k]);

// texte simple : clavier « (B) », manette « (bouton droit (B)) » devient « (bouton droit, B) », tactile : rien
export function guideText(text, dev) {
  return String(text).replace(TOK, (m, k) => {
    const c = CMD[k];
    if (!c || dev === 'touch') return '';
    if (dev === 'pad') return ` (${c.say.replace(/ \(([^)]+)\)/, ', $1')})`;
    return ` (${c.kb})`;
  });
}
// texte sans aucune commande (bilan de la pause : valable pour tous les appareils)
export const plainText = (text) => String(text).replace(TOK, '');

// consigne en HTML : touche ou pastille qui clignote, nom français de la commande
export function guideHTML(text, dev) {
  return esc(text).replace(TOK, (m, k) => {
    const c = CMD[k];
    if (!c || dev === 'touch') return '';
    if (dev === 'pad') return ' ' + c.pad.map((p) => chip(p, c.say).replace('class="pb', 'class="step-chip pb')).join('') + `<span class="step-say">${esc(c.say)}</span>`;
    return ` <kbd class="step-key">${esc(c.kb)}</kbd>`;
  });
}

// ---------------------------------------------------------------- panneau Commandes (toujours affiché)
// [action, touches (clavier), codes des touches, jetons qui rendent la ligne utile (absent : toujours utile)]
// Exercice (point C3 du guide de la signature) : seulement les commandes de l'exercice en cours. Rouler, freiner,
// articuler, la marche, le frein de stationnement, la ceinture et le klaxon servent à chaque exercice (départ,
// marche arrière) ; le rapport, le bras et le godet seulement si une étape les demande. Conduite libre : tout.
const K = (...k) => k.map(([t, tok]) => `<kbd${tok ? ` data-tok="${tok}"` : ''}>${esc(t)}</kbd>`).join(' ');
// Comme le chariot (renderControls, demande 290) : un pictogramme par fonction (src/manette.js, IC), le nom de la
// fonction, puis les touches ; les lignes sont groupées par tâche, chaque groupe a sa couleur (bande à gauche) :
// démarrer (orange), rouler (vert), bras et godet (bleu), regarder et aide (violet).
// [pictogrammes, action, touches, codes des touches, groupe, jetons qui rendent la ligne utile (absent : toujours utile)]
const KB_ROWS = [
  [['belt', 'park'], 'Ceinture · Frein P', K(['B', 'B'], ['P', 'P']), 'KeyB KeyP', 'start'],
  [['#AV N AR'], 'Sélecteur de marche', K(['E', 'E'], ['X', 'X'], ['Q', 'Q']), 'KeyE KeyX KeyQ', 'start'],
  [['#1 · 2'], 'Rapport 1 · 2', K(['1', '1'], ['2', '2']), 'Digit1 Digit2 Numpad1 Numpad2', 'start', ['1', '2']],
  [['thr'], 'Accélérer', K(['W', 'W'], ['↑', 'W']), 'KeyW ArrowUp', 'roll'],
  [['brake'], 'Freiner', K(['S', 'S'], ['↓', 'S'], ['Espace', 'S']), 'KeyS ArrowDown Space', 'roll'],
  [['artic'], 'Articuler (diriger)', K(['A'], ['D']) + ' ' + K(['←'], ['→']), 'KeyA KeyD ArrowLeft ArrowRight', 'roll'],
  [['arm'], 'Lever · abaisser le bras', K(['R', 'R'], ['F', 'F']), 'KeyR KeyF PageUp PageDown', 'load', ['R', 'F']],
  [['bucket'], 'Caver · déverser le godet', K(['T', 'T'], ['G', 'G']), 'KeyT KeyG', 'load', ['T', 'G']],
  [['horn'], 'Klaxon', K(['H', 'H']), 'KeyH', 'look'],
  [['cam', 'orbL'], 'Vue · tourner la caméra', K(['C', 'C']) + ' ' + K(['J'], ['L']), 'KeyC KeyJ KeyL', 'look'],
  [['help', 'pause'], 'Aide · pause', K(['Tabulation']) + ' ' + K(['Échap', 'Esc']), 'Tab Escape', 'look'],
];
// pictogramme d'une fonction ; « #texte » : l'inscription de la commande (sélecteur AV N AR, rapports)
const ico = (k) => (k[0] === '#' ? `<b class="fn-tx">${esc(k.slice(1))}</b>` : fnIcon(k));
const TOKS = (html) => [...new Set([...html.matchAll(/data-tok="([^"]+)"/g)].flatMap((m) => m[1].split(' ')))].join(' ');

// jetons de toutes les consignes d'un exercice (étapes de src/sim-exercises.js) ; null : conduite libre
export const exerciseTokens = (ex) => (ex && ex.steps ? new Set(ex.steps.flatMap((st) => tokensOf(st.text || ''))) : null);

// contenu du panneau selon l'appareil ('kb' ou 'pad') ; need : jetons de l'exercice (null : toutes les commandes)
export function commandsHTML(dev, need = null) {
  // manette : le dessin (modèle du chariot) ; chaque commande porte la fonction du chargeur et celle à utiliser clignote
  if (dev === 'pad') return `<div class="crow pad-crow" data-tok="${TOKS(padIconsSVG())}">${padIconsSVG()}</div>`;
  return KB_ROWS.filter((r) => !need || !r[5] || r[5].some((k) => need.has(k)))
    .map(([ic, l, h, codes, g], i, arr) => `<div class="crow g-${g}${i && arr[i - 1][4] !== g ? ' g-first' : ''}" data-tok="${TOKS(h)}" data-codes="${codes}"><span class="c-ic">${ic.map(ico).join('')}</span><span class="c-l" title="${esc(l)}">${esc(l).replace(/ · /g, '\u00a0· ')}</span><span class="c-k">${h}</span></div>`).join('');
}
