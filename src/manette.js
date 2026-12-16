// Manette de jeu dessinée (modèle du chariot élévateur, demande 224) : chaque bouton, manche et gâchette porte
// le dessin de la fonction du chargeur qu'il commande. Correspondance réelle : src/sim-input.js (PAD_ACTIONS,
// manches, gâchettes ; disposition « standard » du navigateur, voir src/gamepad.js).
// Noms des boutons en français ; le marquage imprimé sur la manette entre parenthèses (Loi 101).
// Chaque commande porte aussi data-tok (jetons de src/sim-guide.js) : la commande demandée clignote.

// Icônes des fonctions (grille 24 × 24, trait blanc ; .f = forme pleine)
export const IC = {
  // accélérateur : la pédale enfoncée par le pied
  thr: '<path d="M8.2 2.5h7.6l2.2 15.5H6z" class="f"/><path d="M9.5 6.5h5M9.2 9.5h5.6M8.9 12.5h6.2" stroke="#23824c" stroke-width="1.5"/><path d="M4 21h16" stroke-width="2.6"/><path d="M12 18v3"/>',
  brake: '<circle cx="12" cy="12" r="5.5"/><path d="M5 5.5a9.5 9.5 0 0 0 0 13M19 5.5a9.5 9.5 0 0 1 0 13M12 9v3.2M12 14.6v.4"/>',
  // chargeur articulé vu de dessus : l'arrière droit, l'avant (godet) plié, flèche courbe de l'articulation
  artic: '<rect x="8" y="13" width="8" height="9" rx="1.2" class="f"/><path d="M12 13v-1.5" stroke-width="2.4"/><g transform="rotate(-28 12 11.5)"><rect x="8.5" y="4" width="7" height="7" rx="1" class="f"/><path d="M7 3.2h10" stroke-width="2.6"/></g><path d="M20.5 9.5a9 9 0 0 0-3-6" /><path d="M3.5 9.5a9 9 0 0 1 3-6"/>',
  // bras du chargeur vu de côté : le bras qui pivote et le godet au bout
  arm: '<path d="M3 20.5h6"/><path d="M5 19.5 15 8" stroke-width="3.2"/><path d="M14 5h6.5l-1.5 6.5h-5z" class="f"/>',
  // godet vu de côté : la lame et le fond
  bucket: '<path d="M4 6h13.5l2.5 4-3 9.5H8.5C5.5 19.5 4 16 4 12.5z" class="f"/><path d="M20 10l2.5 2" stroke-width="2.4"/>',
  vert: '<path d="M12 3v18M8 7l4-4 4 4M8 17l4 4 4-4" stroke-width="2.6"/>',
  horz: '<path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4" stroke-width="2.6"/>',
  // klaxon : un cornet (jamais un haut-parleur, réservé au bouton Son)
  horn: '<path d="M2.5 10.2h4.5v3.6H2.5z" class="f"/><path d="M7 10.2c5 0 9.5-2.2 13.5-6v15.6c-4-3.8-8.5-6-13.5-6z" class="f"/>',
  belt: '<circle cx="12" cy="5" r="2.6"/><path d="M7.5 21v-6.5a4.5 4.5 0 0 1 9 0V21M8 10.5 16.5 19"/>',
  park: '<circle cx="12" cy="12" r="9"/><path d="M9.5 17V7h3.5a3 3 0 0 1 0 6H9.5"/>',
  cam: '<rect x="2.5" y="7" width="13.5" height="10" rx="2"/><path d="M16 10.5l5.5-3v9l-5.5-3z"/>',
  // aide-mémoire : une fiche et un point d'interrogation
  help: '<rect x="4.5" y="2.5" width="15" height="19" rx="2"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.5v.7"/><circle cx="12" cy="17" r=".6" class="f"/>',
  pause: '<path d="M8.5 6v12M15.5 6v12" stroke-width="3"/>',
  // tourner la caméra autour du chargeur
  orbL: '<path d="M20 12a8 8 0 1 1-2.4-5.7" stroke-width="2.4"/><path d="M18.4 2.2l-.8 4.5 4.5.5" stroke-width="2.4"/>',
  orbR: '<path d="M4 12a8 8 0 1 0 2.4-5.7" stroke-width="2.4"/><path d="M5.6 2.2l.8 4.5-4.5.5" stroke-width="2.4"/>',
};
const ic = (k, x, y, s, cls = '') => `<g class="pi ${cls}" transform="translate(${x - 12 * s} ${y - 12 * s}) scale(${s})">${IC[k] || ''}</g>`;
export const fnIcon = (k) => `<svg class="fn-ic" viewBox="0 0 24 24" aria-hidden="true">${IC[k] || ''}</svg>`;

// Boutons : nom français (marquage Xbox), fonction, icône, couleur de la fonction, jetons des consignes
const BTN = {
  a: { name: 'bouton du bas (A)', mark: 'A', fn: 'Klaxon', icon: 'horn', color: '#2f6fd6', tok: 'H' },
  b: { name: 'bouton droit (B)', mark: 'B', fn: 'Ceinture', icon: 'belt', color: '#f5a300', dark: true, tok: 'B' },
  x: { name: 'bouton gauche (X)', mark: 'X', fn: 'Frein de stationnement', icon: 'park', color: '#d9342b', tok: 'P' },
  y: { name: 'bouton du haut (Y)', mark: 'Y', fn: 'Vue suivante', icon: 'cam', color: '#f2c200', dark: true, tok: 'C' },
  view: { name: 'bouton Affichage ⧉', mark: '⧉', fn: 'Aide-mémoire des commandes', icon: 'help', color: '#1f6f8b' },
  menu: { name: 'bouton Menu ☰', mark: '☰', fn: 'Pause', icon: 'pause', color: '#2a3039', tok: 'Esc' },
  lb: { name: 'bouton supérieur gauche (LB)', mark: 'LB', fn: "Sélecteur : un cran vers l'arrière (AV, N, AR)", tok: 'Q X' },
  rb: { name: 'bouton supérieur droit (RB)', mark: 'RB', fn: "Sélecteur : un cran vers l'avant (AR, N, AV)", tok: 'E X' },
};
const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const low = (t) => t.charAt(0).toLowerCase() + t.slice(1);
const cross = (x, y, w, L) => `M${x - w},${y - L} h${2 * w} v${L - w} h${L - w} v${2 * w} h${w - L} v${L - w} h${-2 * w} v${w - L} h${w - L} v${-2 * w} h${L - w} Z`;
const BODY = 'M300,166 Q450,148 600,166 Q662,176 684,232 L734,384 Q748,446 702,452 Q662,456 630,402 L600,352 Q450,336 300,352 L270,402 Q238,456 198,452 Q152,446 166,384 L216,232 Q238,176 300,166 Z';
const SEL = '#7b4fd0';

// Petite manette dessinée : chaque commande montre la fonction du chargeur
export function padIconsSVG() {
  const T = (tok) => (tok ? ` data-tok="${tok}"` : '');
  const btn = (id, x, y, r, s) => {
    const b = BTN[id];
    return `<g class="pbtn" data-b="${id}"${T(b.tok)}><title>${cap(b.name)} : ${low(b.fn)}</title><circle cx="${x}" cy="${y}" r="${r + 7}" class="pd-halo"/><circle cx="${x}" cy="${y}" r="${r}" fill="${b.color}" class="pd-face"/>${ic(b.icon, x, y, s, b.dark ? 'dark' : '')}</g>`;
  };
  // sélecteur de marche : AV → N → AR, un cran par appui (LB vers l'arrière, RB vers l'avant)
  const bump = (id, x) => {
    const b = BTN[id], back = id === 'lb';
    const lab = back ? ['AR', 'N'] : ['N', 'AV'];
    const arrow = back ? `M${x + 60},155 l12,-8 v16 Z` : `M${x + 78},155 l-12,-8 v16 Z`;
    return `<g class="pbtn" data-b="${id}"${T(b.tok)}><title>${cap(b.name)} : ${low(b.fn)}</title><rect x="${x - 7}" y="131" width="152" height="48" rx="22" class="pd-halo"/><rect x="${x}" y="138" width="138" height="34" rx="15" class="pd-bump" style="fill:${SEL}"/>`
      + `<text x="${x + 34}" y="162" text-anchor="middle" style="fill:#fff;font:800 18px sans-serif">${lab[0]}</text><path d="${arrow}" style="fill:#fff"/><text x="${x + 104}" y="162" text-anchor="middle" style="fill:#fff;font:800 18px sans-serif">${lab[1]}</text></g>`;
  };
  const trig = (id, x, fill, k, name, tok) => `<g class="pbtn" data-b="${id}"${T(tok)}><title>${name}</title><rect x="${x - 7}" y="73" width="108" height="70" rx="25" class="pd-halo"/><rect x="${x}" y="80" width="94" height="56" rx="18" class="pd-trig" style="fill:${fill}"/>${ic(k, x + 47, 108, 1.75)}</g>`;
  // manche droit : le bras ↕ en haut, le godet ↔ en bas, chacun sur une pastille de sa couleur
  const pill = (x, y, k, ax, col) => `<rect x="${x - 27}" y="${y - 13}" width="54" height="26" rx="12" style="fill:${col}"/>${ic(k, x - 10, y, 0.95)}${ic(ax, x + 15, y, 0.7)}`;
  const [lx, ly, rx, ry] = [330, 235, 515, 300];
  const [dx, dy] = [385, 307];
  const arm = (id, x, y, inner, col, t, tok) => `<g class="pbtn" data-b="${id}"${T(tok)}><title>${t}</title><circle cx="${x}" cy="${y}" r="18" class="pd-halo"/><circle cx="${x}" cy="${y}" r="13" fill="${col}" class="pd-face"/>${inner}</g>`;
  const num = (x, y, n) => `<text x="${x}" y="${y + 6}" text-anchor="middle" style="fill:#fff;font:800 17px sans-serif">${n}</text>`;
  return `<svg class="pad-icons" viewBox="190 74 520 312" role="img" aria-label="Manette : chaque commande montre la fonction du chargeur qu'elle commande">
    ${trig('lt', 288, '#da3a42', 'brake', 'Gâchette gauche (LT) : frein de service (progressif)', 'S')}
    ${trig('rt', 518, '#23824c', 'thr', 'Gâchette droite (RT) : accélérateur', 'W')}
    <path class="pd-body" d="${BODY}"/>
    ${bump('lb', 262)}${bump('rb', 500)}
    <g class="pbtn" data-b="ls"><title>Manche gauche : articuler le chargeur vers la gauche (←) ou vers la droite (→)</title><circle cx="${lx}" cy="${ly}" r="47" class="pd-halo"/><circle cx="${lx}" cy="${ly}" r="40" class="pd-well" style="stroke:#8a96a3;stroke-width:5"/><circle cx="${lx}" cy="${ly}" r="31" class="pd-stick"/>${ic('artic', lx, ly, 1.9)}</g>
    <g class="pbtn" data-b="rs" data-tok="R F T G"><title>Manche droit : tiré vers vous, lever le bras ; poussé, abaisser le bras ; à gauche, caver le godet ; à droite, déverser le godet</title><circle cx="${rx}" cy="${ry}" r="51" class="pd-halo"/><circle cx="${rx}" cy="${ry}" r="44" class="pd-well" style="stroke:#d9342b;stroke-width:5"/><circle cx="${rx}" cy="${ry}" r="38" class="pd-stick"/>${pill(rx, ry - 14, 'arm', 'vert', '#d9342b')}${pill(rx, ry + 14, 'bucket', 'horz', '#e0700f')}</g>
    <g class="pbtn" data-b="dpad"><title>Pavé directionnel (la croix) : rapport 2 (↑) et rapport 1 (↓) ; tourner la caméra (← →)</title><circle cx="${dx}" cy="${dy}" r="56" class="pd-halo"/><circle cx="${dx}" cy="${dy}" r="49" class="pd-well"/><path class="pd-dpad" d="${cross(dx, dy, 15, 43)}"/></g>
    ${arm('up', dx, dy - 28, num(dx, dy - 28, 2), '#2b7399', 'Pavé directionnel ↑ : rapport 2', '2')}${arm('down', dx, dy + 28, num(dx, dy + 28, 1), '#2b7399', 'Pavé directionnel ↓ : rapport 1', '1')}
    ${arm('left', dx - 28, dy, ic('orbL', dx - 28, dy, 0.8), '#1f6f8b', 'Pavé directionnel ← : tourner la caméra vers la gauche')}${arm('right', dx + 28, dy, ic('orbR', dx + 28, dy, 0.8), '#1f6f8b', 'Pavé directionnel → : tourner la caméra vers la droite')}
    ${btn('view', 424, 224, 16, 1.0)}${btn('menu', 476, 224, 16, 1.0)}
    ${btn('y', 582, 196, 23, 1.45)}${btn('b', 626, 240, 23, 1.45)}${btn('x', 538, 240, 23, 1.45)}${btn('a', 582, 284, 23, 1.45)}
  </svg>`;
}

// Pastille d'un bouton (marquage imprimé) et nom français en info-bulle
const B = (id, name) => {
  const cls = /^[abxy]$/.test(id) ? `pb pb-face pb-${id}` : /^[lr]t$/.test(id) ? 'pb pb-trig' : /^[lr]b$/.test(id) ? 'pb pb-bump' : /^[GD]$/.test(id) ? 'pb pb-stick' : 'pb pb-misc';
  const mark = id === 'dpad' ? '✛' : /^[lr]t$/.test(id) ? id.toUpperCase() : /^[GD]$/.test(id) ? id : BTN[id].mark;
  return `<span class="${cls}" title="${name}">${mark}</span>`;
};
const R = (id, label) => [id, BTN[id].name, label || BTN[id].fn];

// Fonctions regroupées par tâche : pastille du bouton, fonction, nom français du bouton
export function padCardHTML(big) {
  const groups = [
    ['Démarrer', [R('b'), R('x'), R('rb', 'Sélecteur : AR → N → AV'), R('lb', 'Sélecteur : AV → N → AR')]],
    ['Rouler', [['rt', 'gâchette droite (RT)', 'Accélérateur'], ['lt', 'gâchette gauche (LT)', 'Frein de service'], ['G', 'manche gauche', 'Articuler ← →'], ['dpad', 'pavé directionnel', 'Rapport 2 ↑ · rapport 1 ↓']]],
    ['Bras et godet', [['D', 'manche droit', 'Bras : lever (tirer) · abaisser (pousser)'], ['D', 'manche droit', 'Godet : caver ← · déverser →']]],
    ['Autres', [R('a'), R('y'), ['dpad', 'pavé directionnel', 'Tourner la caméra ← →'], R('view', 'Aide-mémoire'), R('menu')]],
  ];
  return `<div class="padcard${big ? ' big' : ''}">${groups.map(([t, rows]) => `<div class="pc-group"><div class="pc-t">${t}</div>${
    rows.map(([k, name, l]) => `<span class="pc-row">${B(k, name)}<span>${l}<small class="pc-name">${name}</small></span></span>`).join('')}</div>`).join('')}</div>`;
}
