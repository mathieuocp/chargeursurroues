// Commandes dessinées de la fiche de départ d'un défi (demande 270, comme le pont roulant : src/cheatsheet.js,
// controlsArt) : l'appareil utilisé est dessiné et chaque touche ou bouton porte le dessin de sa fonction.
// Aucun nom de touche dans une phrase : le nom est imprimé sur la touche, comme sur le clavier.
// Clavier : touches de src/sim-input.js (DRIVE_KEYS de src/data.js) ; manette : src/manette.js ; écran tactile :
// la légende seule (les boutons à l'écran portent déjà ces dessins et ces noms).
import { IC, padIconsSVG } from './manette.js';

// pictogramme (grille 24) dessiné en x, y, taille s (px)
const pic = (k, x, y, s = 26) => `<g class="ka-ic" transform="translate(${x} ${y}) scale(${s / 24})">${IC[k] || ''}</g>`;
const arrow = (x, y, d) => `<text class="ka-ar" x="${x}" y="${y}">${d}</text>`;
// touche : x, y, largeur, nom imprimé, contenu (pictogramme)
function key(x, y, w, name, inner) {
  return `<g class="ka-key"><rect x="${x}" y="${y}" width="${w}" height="52" rx="7"/><text class="ka-kn" x="${x + 6}" y="${y + 13}">${name}</text>${inner(x + w / 2, y + 33)}</g>`;
}
const P = (k, d) => (cx, cy) => pic(k, cx - (d ? 17 : 13), cy - 14, 26) + (d ? arrow(cx + 14, cy + 5, d) : '');
const T = (t, cls = 'ka-w') => (cx, cy) => `<text class="${cls}" x="${cx}" y="${cy + 6}">${t}</text>`;

function keyboard() {
  const k = [
    key(10, 10, 60, 'Échap', P('pause')), key(84, 10, 52, '1', T('1')), key(142, 10, 52, '2', T('2')),
    key(10, 68, 96, 'Tabulation', P('help')), key(112, 68, 52, 'Q', T('AR')), key(170, 68, 52, 'W', P('thr')), key(228, 68, 52, 'E', T('AV')),
    key(286, 68, 52, 'R', P('arm', '↑')), key(344, 68, 52, 'T', P('bucket', '↶')), key(634, 68, 52, 'P', P('park')),
    key(126, 126, 52, 'A', P('artic', '◀')), key(184, 126, 52, 'S', P('brake')), key(242, 126, 52, 'D', P('artic', '▶')),
    key(300, 126, 52, 'F', P('arm', '↓')), key(358, 126, 52, 'G', P('bucket', '↷')), key(416, 126, 52, 'H', P('horn')),
    key(200, 184, 52, 'X', T('N')), key(258, 184, 52, 'C', P('cam')), key(374, 184, 52, 'B', P('belt')),
    key(200, 242, 230, 'Espace', P('brake')),
    key(660, 184, 52, '↑', P('thr')), key(602, 242, 52, '←', P('artic', '◀')), key(660, 242, 52, '↓', P('brake')), key(718, 242, 52, '→', P('artic', '▶')),
  ];
  return `<svg class="ka-svg" viewBox="0 0 780 302" role="img" aria-label="Clavier : chaque touche porte le dessin de sa fonction">${k.join('')}</svg>`;
}

// légende des dessins (nom de la fonction, jamais de touche)
const LEG = [
  [P('thr'), 'Accélérer'], [P('brake'), 'Freiner'], [P('artic'), 'Articuler'], [T('AV N AR', 'ka-w ka-sm'), 'Sélecteur de marche'],
  [T('1 · 2', 'ka-w ka-sm'), 'Rapport'], [P('arm'), 'Bras : lever · abaisser'], [P('bucket'), 'Godet : caver · déverser'], [P('park'), 'Frein de stationnement'],
  [P('belt'), 'Ceinture'], [P('horn'), 'Klaxon'], [P('cam'), 'Vue'], [P('help'), 'Aide-mémoire'], [P('pause'), 'Pause'],
];
const WIDE = /^(Sélecteur|Rapport)/;
const legend = () => `<ul class="ka-leg">${LEG.map(([f, l]) => `<li><svg class="${WIDE.test(l) ? 'wide' : ''}" viewBox="0 0 ${WIDE.test(l) ? 60 : 34} 34" aria-hidden="true">${f(WIDE.test(l) ? 30 : 17, 18)}</svg>${l}</li>`).join('')}</ul>`;

// commandes de l'appareil utilisé : 'kb' (clavier), 'pad' (manette) ou 'touch' (écran tactile)
export function controlsArt(dev) {
  const art = dev === 'pad' ? padIconsSVG() : dev === 'touch' ? '' : keyboard();
  return `${art ? `<figure class="ka-card ka-${dev}">${art}</figure>` : ''}${dev === 'pad' ? '' : legend()}`;
}
