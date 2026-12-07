// Simulateur de conduite : commandes nommées selon l'appareil, comme le simulateur de chariot élévateur.
// Les consignes (étapes, missions, messages) portent des jetons {B}, {P}, {E}… Chaque jeton devient :
//  - au clavier : la touche (<kbd>) ;
//  - à la manette : la pastille du bouton (marquage imprimé) et son nom français, marquage entre parenthèses
//    (Loi 101) ;
//  - sur écran tactile : rien (les boutons à l'écran portent déjà leur nom).
// Les touches et les boutons sont ceux de src/sim-input.js (KEY_ACTIONS, PAD_ACTIONS, manches, gâchettes).
// Le panneau Commandes (toujours affiché pendant la conduite) met en évidence la commande demandée.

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
  I: { kb: 'I', pad: ['L3'], say: 'clic du manche gauche (L3)' },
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
// [action, jetons, touches (clavier), codes des touches]
const K = (...k) => k.map(([t, tok]) => `<kbd${tok ? ` data-tok="${tok}"` : ''}>${esc(t)}</kbd>`).join(' ');
const KB_ROWS = [
  ['Accélérer', K(['W', 'W'], ['↑', 'W']), 'KeyW ArrowUp'],
  ['Freiner', K(['S', 'S'], ['↓', 'S'], ['Espace', 'S']), 'KeyS ArrowDown Space'],
  ['Articuler (diriger)', K(['A'], ['D']) + ' ' + K(['←'], ['→']), 'KeyA KeyD ArrowLeft ArrowRight'],
  ['Sélecteur AV · N · AR', K(['E', 'E'], ['X', 'X'], ['Q', 'Q']), 'KeyE KeyX KeyQ'],
  ['Rapport 1 · 2', K(['1', '1'], ['2', '2']), 'Digit1 Digit2 Numpad1 Numpad2'],
  ['Lever · abaisser le bras', K(['R', 'R'], ['F', 'F']), 'KeyR KeyF PageUp PageDown'],
  ['Caver · déverser le godet', K(['T', 'T'], ['G', 'G']), 'KeyT KeyG'],
  ['Frein de stationnement', K(['P', 'P']), 'KeyP'],
  ['Ceinture', K(['B', 'B']), 'KeyB'],
  ['Klaxon · inspection', K(['H', 'H'], ['I', 'I']), 'KeyH KeyI'],
  ['Vue · tourner la caméra', K(['C', 'C']) + ' ' + K(['J'], ['L']), 'KeyC KeyJ KeyL'],
  ['Aide · pause', K(['Tabulation']) + ' ' + K(['Échap', 'Esc']), 'Tab Escape'],
];
const P = (mark, name, tok) => chip(mark, name, tok);
const PAD_ROWS = [
  ['Accélérer', P('RT', 'Gâchette droite (RT)', 'W')],
  ['Freiner', P('LT', 'Gâchette gauche (LT)', 'S')],
  ['Articuler (diriger)', P('G', 'Manche gauche') + '<small>manche gauche</small>'],
  ['Sélecteur : cran AV · AR', P('RB', 'Bouton supérieur droit (RB)', 'E X') + P('LB', 'Bouton supérieur gauche (LB)', 'Q X')],
  ['Rapport 1 · 2', P('✛', 'Pavé directionnel', '1 2') + '<small>↓ · ↑</small>'],
  ['Bras : lever · abaisser', P('D', 'Manche droit', 'R F') + '<small>tirer · pousser</small>'],
  ['Godet : caver · déverser', P('D', 'Manche droit', 'T G') + '<small>gauche · droite</small>'],
  ['Frein de stationnement', P('X', 'Bouton gauche (X)', 'P')],
  ['Ceinture', P('B', 'Bouton droit (B)', 'B')],
  ['Klaxon · inspection', P('A', 'Bouton du bas (A)', 'H') + P('L3', 'Clic du manche gauche (L3)', 'I')],
  ['Vue · tourner la caméra', P('Y', 'Bouton du haut (Y)', 'C') + P('✛', 'Pavé directionnel') + '<small>← →</small>'],
  ['Aide · pause', P('⧉', 'Bouton Affichage ⧉') + P('☰', 'Bouton Menu ☰', 'Esc')],
];
const TOKS = (html) => [...new Set([...html.matchAll(/data-tok="([^"]+)"/g)].flatMap((m) => m[1].split(' ')))].join(' ');

// contenu du panneau selon l'appareil ('kb' ou 'pad')
export function commandsHTML(dev) {
  if (dev === 'pad') return PAD_ROWS.map(([l, h]) => `<div class="crow" data-tok="${TOKS(h)}"><span>${esc(l)}</span><span class="cr-pad">${h}</span></div>`).join('');
  return KB_ROWS.map(([l, h, codes]) => `<div class="crow" data-tok="${TOKS(h)}" data-codes="${codes}"><span>${esc(l)}</span><span>${h}</span></div>`).join('');
}
