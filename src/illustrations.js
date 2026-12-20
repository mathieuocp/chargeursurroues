// Illustrations (SVG intégré) : dessin technique, traits noirs, aplats rares, sol hachuré.
// Toutes les images de la formation sont dessinées ici (aucune image du PowerPoint).
// - loaderSide() : chargeur vu de côté, paramétré (levage, cavage, outil, charge) ;
// - loaderTop() : chargeur vu de dessus, paramétré (articulation, rotation) ;
// - ILLUS : une scène par fiche (clé = champ « ill » des fiches de data.js) ;
// - signalSVG() : signaux de bras ; SYM : symboles du poste de conduite ;
// - stabSide() et stabRear() : schémas de stabilité de l'étape 4.

export const INK = '#23272b', GRY = '#5a6068', YEL = '#e8b10c', YEL2 = '#c99608', STEEL = '#cfd2d4', WHT = '#fbfaf7',
  SOIL = '#cdb48c', CONC = '#e4dfd5', RED = '#da3a42', GRN = '#2e7d32', BLU = '#2b7399', MARINE = '#1e516d', SKY = '#78b9d9',
  SKIN = '#e8c4a0', VEST = '#ff8a1f', GLASS = '#cfe4ef';

const r2 = (n) => Math.round(n * 100) / 100;
const D = Math.PI / 180;

// Lisibilité au téléphone (demande du propriétaire, les quatre) : taille 7,5 au moins, lettres rapprochées (0, 0,02 em au plus).
export function txt(x, y, t, { size = 7.5, fill = INK, anchor = 'start', weight = 600, upper = true, ls = 0 } = {}) {
  const fs = Math.max(size, 7.5), sp = Math.min(ls, 0.02);
  return `<text x="${r2(x)}" y="${r2(y)}" fill="${fill}" stroke="none" font-size="${fs}" font-weight="${weight}" letter-spacing="${sp}em" text-anchor="${anchor}">${upper ? t.toUpperCase() : t}</text>`;
}
function head(x, y, dx, dy, c = INK, s = 4.5) {
  const L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, bx = x - ux * s, by = y - uy * s, px = -uy * s * 0.36, py = ux * s * 0.36;
  return `<path d="M${r2(x)} ${r2(y)} L${r2(bx + px)} ${r2(by + py)} L${r2(bx - px)} ${r2(by - py)} Z" fill="${c}" stroke="none"/>`;
}
export function arrow(x1, y1, x2, y2, { c = BLU, w = 1.2, s = 4.5, both = false, dash = '' } = {}) {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, k = s * 0.8;
  const ax = both ? x1 + ux * k : x1, ay = both ? y1 + uy * k : y1;
  return `<path d="M${r2(ax)} ${r2(ay)} L${r2(x2 - ux * k)} ${r2(y2 - uy * k)}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
    + head(x2, y2, x2 - x1, y2 - y1, c, s) + (both ? head(x1, y1, x1 - x2, y1 - y2, c, s) : '');
}
export function ground(x1, x2, y, { d = 5, step = 4 } = {}) {
  let h = '';
  for (let x = x1 + d; x <= x2; x += step) h += `M${r2(x)} ${r2(y)} l${-d} ${d}`;
  return `<path d="${h}" stroke="${INK}" stroke-width=".5"/><path d="M${x1} ${r2(y)} H${x2}" stroke="${INK}" stroke-width="1.4"/>`;
}
export const ok = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="7" fill="${GRN}" stroke="none"/><path d="M-3.4 0.2 -1 2.8 3.6 -2.4" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g>`;
export const no = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="7" fill="${RED}" stroke="none"/><path d="M-3 -3 3 3 M3 -3 -3 3" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></g>`;
const svg = (body, vb = '0 0 240 160') => `<svg class="th-svg" viewBox="${vb}" fill="none" stroke-linejoin="round" stroke-linecap="round">${body}</svg>`;
const poly = (pts, fill, w = 1, extra = '') => `<path d="M${pts.map((p) => `${r2(p[0])} ${r2(p[1])}`).join(' L')} Z" fill="${fill}" stroke="${INK}" stroke-width="${w}"${extra}/>`;
const line = (pts, c = INK, w = 1, extra = '') => `<path d="M${pts.map((p) => `${r2(p[0])} ${r2(p[1])}`).join(' L')}" stroke="${c}" stroke-width="${w}"${extra}/>`;
const warnTri = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -8 L9 7 L-9 7 Z" fill="${YEL}" stroke="${INK}" stroke-width="1.2"/><path d="M0 -3 V2.5" stroke="${INK}" stroke-width="1.8"/><circle cx="0" cy="4.8" r="1" fill="${INK}" stroke="none"/></g>`;

// ------------------------------------------------------------------ personne (vue de face ou de côté)
// pose : 'stand', 'wave' (bras levé), 'walk'
export function person(x, y, h = 24, { vest = true, pose = 'stand', helmet = YEL } = {}) {
  const k = h / 24, P = (dx, dy) => `${r2(x + dx * k)} ${r2(y - dy * k)}`;
  const arms = pose === 'wave' ? `M${P(-3, 15)} L${P(-7, 22)} M${P(3, 15)} L${P(6, 9)}` : pose === 'walk' ? `M${P(-3, 15)} L${P(-6, 9)} M${P(3, 15)} L${P(6, 10)}` : `M${P(-3, 15)} L${P(-4.5, 8)} M${P(3, 15)} L${P(4.5, 8)}`;
  const legs = pose === 'walk' ? `M${P(-1, 9)} L${P(-4, 0)} M${P(1, 9)} L${P(4, 0)}` : `M${P(-1.5, 9)} L${P(-2, 0)} M${P(1.5, 9)} L${P(2, 0)}`;
  return `<g stroke-width="${r2(1.6 * k)}"><path d="${legs}" stroke="${MARINE}" stroke-width="${r2(2.4 * k)}"/><path d="${arms}" stroke="${vest ? VEST : GRY}" stroke-width="${r2(2 * k)}"/>`
    + `<path d="M${P(-3.2, 16.5)} L${P(3.2, 16.5)} L${P(2.4, 8.5)} L${P(-2.4, 8.5)} Z" fill="${vest ? VEST : GRY}" stroke="${INK}" stroke-width="${r2(0.7 * k)}"/>`
    + (vest ? `<path d="M${P(-2.8, 12)} L${P(2.8, 12)}" stroke="#f3f3f0" stroke-width="${r2(1 * k)}"/>` : '')
    + `<circle cx="${r2(x)}" cy="${r2(y - 19.5 * k)}" r="${r2(2.6 * k)}" fill="${SKIN}" stroke="${INK}" stroke-width="${r2(0.6 * k)}"/>`
    + `<path d="M${P(-3.2, 20.6)} Q${P(0, 25.5)} ${P(3.2, 20.6)} Z" fill="${helmet}" stroke="${INK}" stroke-width="${r2(0.6 * k)}"/></g>`;
}

// ------------------------------------------------------------------ chargeur vu de côté
// Géométrie en mètres (x vers l'avant, depuis l'articulation ; y vers le haut), même proportions que le
// modèle 3D (loader.js) : empattement 3,3 m, roues de 1,6 m, longueur hors tout environ 8,3 m.
// o : { x, y : point du sol sous l'articulation (px) ; s : px par mètre ; dir : 1 vers la droite, -1 vers
//       la gauche ; lift : 0 (godet au sol) à 1 (haut) ; curl : degrés (+ = cavé, - = déversé) ;
//       load : godet plein ; tool : 'godet', 'fourches', 'bras' ; tilt : inclinaison de la machine (degrés) }
export const ARM = { px: 1.0, py: 2.25, len: 3.0, a0: -37, a1: 45 };
export function armAngle(lift) { return ARM.a0 + (ARM.a1 - ARM.a0) * lift; }
export function loaderSide(o = {}) {
  const { x = 120, y = 140, s = 16, dir = 1, lift = 0.05, curl = 8, load = false, tool = 'godet', tilt = 0, body = YEL } = o;
  const ct = Math.cos(tilt * D), st = Math.sin(tilt * D);
  const M = (px, py) => { const rx = px * ct - py * st, ry = px * st + py * ct; return [x + dir * rx * s, y - ry * s]; };
  const P = (pts) => pts.map(([a, b]) => M(a, b));
  const W = (w) => r2(w * s / 16);
  let g = '';
  // châssis arrière : contrepoids, capot, cabine
  g += poly(P([[-3.62, 0.55], [-3.62, 1.75], [-3.35, 1.95], [-3.25, 2.2], [-1.35, 2.3], [-1.3, 1.4], [-0.25, 1.35], [-0.25, 0.85], [-1.0, 0.75], [-2.3, 0.75], [-3.0, 0.55]]), body, W(1));
  g += poly(P([[-3.62, 0.55], [-3.62, 1.35], [-3.3, 1.35], [-3.3, 0.55]]), GRY, W(0.8));                                    // contrepoids (fonte)
  g += line(P([[-3.1, 1.55], [-1.6, 1.6]]), INK, W(0.5)) + line(P([[-3.1, 1.85], [-1.6, 1.9]]), INK, W(0.5));                // grilles du capot
  g += line(P([[-2.9, 2.27], [-2.9, 3.05]]), INK, W(1.6)) + line(P([[-2.3, 2.28], [-2.3, 2.8]]), INK, W(2.2));                // échappement, préfiltre
  g += poly(P([[-1.55, 1.42], [-1.45, 3.35], [-0.2, 3.35], [-0.05, 1.42]]), GLASS, W(1));                                      // cabine
  g += poly(P([[-1.62, 3.35], [-1.62, 3.52], [0.0, 3.52], [0.0, 3.35]]), body, W(1));                                          // toit
  g += line(P([[-0.85, 1.45], [-0.82, 3.33]]), INK, W(1.3));                                                                    // montant de porte
  g += poly(P([[-1.05, 3.52], [-1.05, 3.72], [-0.85, 3.72], [-0.85, 3.52]]), '#f08a1a', W(0.7));                               // gyrophare
  g += line(P([[-0.2, 3.1], [0.25, 3.1], [0.3, 2.85]]), INK, W(1));                                                              // rétroviseur
  g += line(P([[-1.25, 1.35], [-1.25, 0.65]]), INK, W(1)) + line(P([[-1.35, 1.0], [-1.1, 1.0]]), INK, W(1)) + line(P([[-1.35, 0.68], [-1.1, 0.68]]), INK, W(1)); // marches
  // châssis avant et tour
  g += poly(P([[-0.2, 0.95], [2.35, 1.0], [2.45, 1.45], [1.35, 1.5], [1.25, 2.45], [0.75, 2.45], [0.6, 1.5], [-0.2, 1.4]]), body, W(1));
  // roues
  const wheel = (cx) => { const [wx, wy] = M(cx, 0.8); return `<circle cx="${r2(wx)}" cy="${r2(wy)}" r="${r2(0.8 * s)}" fill="#3a3f45" stroke="${INK}" stroke-width="${W(1)}"/><circle cx="${r2(wx)}" cy="${r2(wy)}" r="${r2(0.45 * s)}" fill="${body}" stroke="${INK}" stroke-width="${W(0.8)}"/><circle cx="${r2(wx)}" cy="${r2(wy)}" r="${r2(0.12 * s)}" fill="${GRY}" stroke="none"/>`; };
  g += wheel(-1.65) + wheel(1.65);
  g += line(P([[-2.55, 1.1], [-2.45, 1.75], [-0.85, 1.75]]), INK, W(0.8));                                                       // aile arrière
  g += line(P([[0.75, 1.55], [0.95, 1.8], [2.4, 1.8], [2.55, 1.55]]), INK, W(0.8));                                              // aile avant
  // bras de levage
  const a = armAngle(lift) * D, ca = Math.cos(a), sa = Math.sin(a);
  const Pv = [ARM.px, ARM.py], B = [ARM.px + ARM.len * ca, ARM.py + ARM.len * sa], nx = -sa, ny = ca;
  const at = (d, off = 0) => [Pv[0] + d * ca + off * nx, Pv[1] + d * sa + off * ny];
  // vérin de levage : du châssis (sous l'essieu avant) au bras
  const L0 = [1.9, 1.15], L1 = at(1.25, -0.2), [cx0, cy0] = M(L0[0], L0[1]);
  g += `<g class="ls-cyl" style="transform-origin:${r2(cx0)}px ${r2(cy0)}px">`;
  g += line(P([L0, [L0[0] + (L1[0] - L0[0]) * 0.55, L0[1] + (L1[1] - L0[1]) * 0.55]]), INK, W(4.2)) + line(P([L0, L1]), STEEL, W(2)) + line(P([L0, [L0[0] + (L1[0] - L0[0]) * 0.55, L0[1] + (L1[1] - L0[1]) * 0.55]]), GRY, W(3));
  g += '</g>';
  // bras, timonerie et godet : un groupe qui tourne autour de l'axe du bras (animations des fiches)
  const [ox, oy] = M(Pv[0], Pv[1]), [bx, by] = M(B[0], B[1]);
  g += `<g class="ls-arm" style="transform-origin:${r2(ox)}px ${r2(oy)}px">`;
  g += poly(P([at(-0.15, 0.18), at(1.6, 0.26), at(ARM.len + 0.1, 0.12), at(ARM.len + 0.1, -0.12), at(1.6, -0.2), at(-0.15, -0.18)]), body, W(1));
  // timonerie en Z : levier sur le bras, vérin de cavage depuis la tour, biellette vers le godet
  const C = at(1.95, 0.32), cr = (curl - 8) * D * 0.9 + a * 0.15;
  const up = [C[0] + Math.cos(1.9 + cr) * 0.55, C[1] + Math.sin(1.9 + cr) * 0.55], dn = [C[0] - Math.cos(1.9 + cr) * 0.5, C[1] - Math.sin(1.9 + cr) * 0.5];
  const T0 = [1.05, 2.6];
  g += line(P([T0, [T0[0] + (up[0] - T0[0]) * 0.55, T0[1] + (up[1] - T0[1]) * 0.55]]), GRY, W(3.4)) + line(P([T0, up]), STEEL, W(1.6));
  g += line(P([up, dn]), body, W(3.2)) + line(P([up, dn]), INK, W(0.6));
  // godet (repère local : axe d'articulation à l'origine)
  const c = curl * D, cc = Math.cos(c), sc = Math.sin(c);
  const Lb = (px0, py0) => { const px = px0 * 1.2, py = py0 * 1.2; return [B[0] + px * cc - py * sc, B[1] + px * sc + py * cc]; };
  const K = Lb(0.15, 0.55);
  g += line(P([dn, K]), INK, W(1.8));
  g += `<g class="ls-bkt" style="transform-origin:${r2(bx)}px ${r2(by)}px">`;
  if (tool === 'godet') {
    if (load) g += poly(P([Lb(0.05, 0.62), Lb(0.45, 0.95), Lb(0.9, 0.7), Lb(1.3, 0.2), Lb(1.2, -0.3)]), SOIL, W(0.7));
    // godet fermé, vu de côté : flasque pleine (dos arrondi, fond plat, lame), bord supérieur droit vers la lame ;
    // et dent : le godet se lit comme une pelle, pas comme une fourche
    g += poly(P([Lb(0.05, 0.84), Lb(0.34, 0.9), Lb(1.44, -0.4), Lb(1.3, -0.46), Lb(0.02, -0.4), Lb(-0.16, -0.1), Lb(-0.12, 0.38)]), body, W(1));
    g += line(P([Lb(0.1, 0.62), Lb(0.02, 0.3), Lb(0.06, -0.16), Lb(0.2, -0.3)]), INK, W(0.5), ' opacity=".45"');   // pli du dos (renfort)
    g += line(P([Lb(0.34, 0.9), Lb(1.44, -0.4)]), INK, W(1.4));                                                                   // bord de la flasque
    g += poly(P([Lb(1.3, -0.4), Lb(1.6, -0.45), Lb(1.3, -0.48)]), GRY, W(0.6));   // dent
  } else if (tool === 'fourches') {
    g += poly(P([Lb(-0.05, 1.0), Lb(0.12, 1.0), Lb(0.12, -0.35), Lb(-0.05, -0.35)]), GRY, W(0.8));
    g += poly(P([Lb(0.05, -0.35), Lb(1.4, -0.35), Lb(1.4, -0.26), Lb(0.12, -0.26), Lb(0.12, 0.6), Lb(0.05, 0.6)]), INK, W(0.6));
    if (load) g += poly(P([Lb(0.15, -0.25), Lb(1.35, -0.25), Lb(1.35, 0.75), Lb(0.15, 0.75)]), '#d8bc8a', W(0.8));
  } else if (tool === 'bras') {
    const tip = Lb(2.6, 0.9);
    g += poly(P([Lb(-0.05, 0.9), Lb(0.15, 0.9), Lb(2.6, 0.98), Lb(2.6, 0.82), Lb(0.15, -0.3), Lb(-0.05, -0.3)]), body, W(0.9));
    o.hook = M(tip[0], tip[1]);
  }
  g += '</g></g>';
  o.bucketTip = M(...Lb(1.38, -0.4));
  o.pin = M(B[0], B[1]);
  return `<g class="loader">${g}</g>`;
}

// ------------------------------------------------------------------ chargeur vu de dessus
// o : { x, y, s, rot (degrés, 0 = vers la droite), art : articulation (degrés, + = vers la gauche) }
export function loaderTop(o = {}) {
  const { x = 120, y = 80, s = 9, rot = 0, art = 0, body = YEL, bucket = true } = o;
  const R = rot * D, A = art * D;
  const T = (px, py, front) => {
    let u = px, v = py;
    if (front) { const cu = Math.cos(A), sa = Math.sin(A); [u, v] = [px * cu - py * sa, px * sa + py * cu]; }
    return [x + (u * Math.cos(R) - v * Math.sin(R)) * s, y - (u * Math.sin(R) + v * Math.cos(R)) * s];
  };
  const rect = (x0, x1, y0, y1, fill, front, w = 0.9) => poly([T(x0, y0, front), T(x1, y0, front), T(x1, y1, front), T(x0, y1, front)], fill, w);
  let g = '';
  g += rect(-2.45, -0.85, 0.82, 1.42, '#3a3f45', false) + rect(-2.45, -0.85, -1.42, -0.82, '#3a3f45', false);
  g += rect(0.85, 2.45, 0.82, 1.42, '#3a3f45', true) + rect(0.85, 2.45, -1.42, -0.82, '#3a3f45', true);
  g += rect(-3.62, -0.15, -0.8, 0.8, body, false);
  g += rect(-3.62, -3.3, -0.95, 0.95, GRY, false);
  g += rect(-1.55, -0.1, -0.78, 0.78, GLASS, false);
  g += rect(-0.25, 2.4, -0.55, 0.55, body, true);
  g += rect(1.0, 3.3, 0.45, 0.72, body, true) + rect(1.0, 3.3, -0.72, -0.45, body, true);
  if (bucket) g += rect(3.1, 4.45, -1.5, 1.5, body, true, 1.1) + poly([T(4.45, -1.5, true), T(4.45, 1.5, true)], 'none', 1.8);
  const [jx, jy] = T(0, 0, false);
  g += `<circle cx="${r2(jx)}" cy="${r2(jy)}" r="${r2(0.16 * s)}" fill="${INK}" stroke="none"/>`;
  o.T = T;
  return `<g class="loader-top">${g}</g>`;
}

// ------------------------------------------------------------------ autres objets
function truckSide(x, y, s = 14) {
  const M = (a, b) => [x + a * s, y - b * s];
  let g = poly([M(0, 1.1), M(5.6, 1.1), M(5.6, 2.9), M(0.2, 2.9)], '#b9c2c9', 1);
  g += poly([M(5.8, 1.0), M(7.6, 1.0), M(7.6, 2.4), M(7.2, 3.0), M(5.8, 3.0)], '#d9dde0', 1) + poly([M(6.6, 2.0), M(7.35, 2.0), M(7.2, 2.75), M(6.6, 2.75)], GLASS, 0.8);
  for (const wx of [1.2, 2.4, 6.6]) { const [cx, cy] = M(wx, 0.5); g += `<circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(0.5 * s)}" fill="#3a3f45" stroke="${INK}"/>`; }
  return g;
}
function pile(x, y, w, h, fill = SOIL) {
  return `<path d="M${x} ${y} Q${x + w * 0.25} ${y - h * 0.9} ${x + w * 0.5} ${y - h} Q${x + w * 0.8} ${y - h * 0.9} ${x + w} ${y} Z" fill="${fill}" stroke="${INK}" stroke-width="1"/>`;
}
function caption(x, y, t, c = INK) { return txt(x, y, t, { size: 6.5, fill: c }); }

// ------------------------------------------------------------------ scènes des fiches
export const ILLUS = {
  manuel: () => svg(`${ground(8, 232, 140)}${loaderSide({ x: 92, y: 140, s: 14 })}
    <g transform="translate(158 26)"><g class="ma-book"><rect width="68" height="80" fill="${WHT}" stroke="${INK}" stroke-width="1.3"/><rect x="0" y="0" width="68" height="22" fill="${MARINE}" stroke="${INK}"/>${txt(34, 9.5, 'Manuel de', { size: 7.5, fill: '#fff', anchor: 'middle' })}${txt(34, 18.5, "l'opérateur", { size: 7.5, fill: '#fff', anchor: 'middle' })}
    ${[32, 40, 48, 56, 64, 72].map((yy) => `<path d="M8 ${yy} H60" stroke="${GRY}" stroke-width="1.2"/>`).join('')}</g></g>
    <g class="ma-arrow">${arrow(158, 70, 112, 92, { c: BLU, w: 1.2, dash: '3 2' })}</g>${caption(160, 118, 'Toujours dans')}${caption(160, 126, 'la cabine')}`),

  symboles: () => {
    const tag = (x, y, word, bg, fg, tri = true) => `<g class="sy-tag" transform="translate(${x} ${y})"><rect width="200" height="32" fill="${WHT}" stroke="${INK}" stroke-width="1.2"/><rect width="200" height="14" fill="${bg}" stroke="${INK}" stroke-width="1.2"/>${tri ? warnTri(14, 7.5, 0.58) : ''}${txt(100, 10.6, word, { size: 8.6, fill: fg, anchor: 'middle', weight: 800 })}<path d="M12 21 H120 M12 27 H96" stroke="${GRY}" stroke-width="1.5"/>${loaderMini(168, 29)}</g>`;
    const loaderMini = (x, y) => `<g transform="translate(${x - 120} ${y - 140})">${loaderSide({ x: 120, y: 140, s: 2.9, lift: 0.1 })}</g>`;
    return svg(`${tag(20, 4, 'DANGER', RED, '#fff')}${tag(20, 43, 'AVERTISSEMENT', '#f08a1a', INK)}${tag(20, 82, 'ATTENTION', YEL, INK)}${tag(20, 121, 'AVIS', BLU, '#fff', false)}`);
  },

  epi: () => {
    const it = (x, y, label, art, c = '') => `<g class="${c}" transform="translate(${x} ${y})"><g class="ep-box"><rect x="-22" y="-22" width="44" height="44" fill="${WHT}" stroke="${INK}"/>${art}${txt(0, 32, label, { size: 6, anchor: 'middle' })}</g></g>`;
    return svg(`${person(120, 132, 92)}
      ${it(36, 34, 'Casque', `<path d="M-13 6 Q-13 -12 0 -12 Q13 -12 13 6 Z M-17 6 H17" fill="${YEL}" stroke="${INK}" stroke-width="1.2"/>`, 'ep-a')}
      ${it(36, 104, 'Bottes', `<path d="M-10 -12 V6 H12 V0 Q12 -3 4 -4 V-12 Z" fill="${GRY}" stroke="${INK}" stroke-width="1.2"/><path d="M-10 6 H12" stroke="${INK}" stroke-width="3"/>`, 'ep-a')}
      ${it(204, 34, 'Lunettes', `<circle cx="-7" cy="0" r="6" fill="${GLASS}" stroke="${INK}" stroke-width="1.2"/><circle cx="7" cy="0" r="6" fill="${GLASS}" stroke="${INK}" stroke-width="1.2"/><path d="M-1 0 H1" stroke="${INK}"/>`, 'ep-b')}
      ${it(204, 104, 'Protecteurs', `<path d="M-12 6 Q-12 -14 0 -14 Q12 -14 12 6" stroke="${INK}" stroke-width="2"/><rect x="-16" y="-2" width="8" height="12" rx="3" fill="${RED}" stroke="${INK}"/><rect x="8" y="-2" width="8" height="12" rx="3" fill="${RED}" stroke="${INK}"/>`, 'ep-b')}`);
  },

  troisPoints: () => {
    // marches et mains courantes, opérateur face à la machine (vue de côté)
    const sx = 120;
    return svg(`${ground(8, 232, 148)}<rect x="${sx + 20}" y="20" width="80" height="128" fill="${YEL}" stroke="${INK}" stroke-width="1.2"/><rect x="${sx + 30}" y="26" width="60" height="50" fill="${GLASS}" stroke="${INK}"/>
      <path d="M${sx + 14} 44 V120 M${sx + 6} 44 H${sx + 20}" stroke="${INK}" stroke-width="2.4"/>
      ${[86, 108, 130].map((yy) => `<path d="M${sx - 6} ${yy} H${sx + 20}" stroke="${INK}" stroke-width="3"/>`).join('')}
      <g stroke-linecap="round"><path d="M${sx - 18} 106 L${sx - 6} 108" stroke="${MARINE}" stroke-width="5"/><path d="M${sx - 18} 106 L${sx - 14} 130 L${sx - 4} 130" stroke="${MARINE}" stroke-width="5"/>
      <path d="M${sx - 20} 106 L${sx - 22} 80" stroke="${VEST}" stroke-width="9"/><path d="M${sx - 20} 84 L${sx + 12} 60 M${sx - 22} 88 L${sx + 12} 92" stroke="${VEST}" stroke-width="3.5"/>
      <circle cx="${sx - 23}" cy="70" r="6.5" fill="${SKIN}" stroke="${INK}"/><path d="M${sx - 31} 69 Q${sx - 24} 56 ${sx - 15} 67 Z" fill="${YEL}" stroke="${INK}"/></g>
      ${[[sx + 12, 60], [sx + 12, 92], [sx - 4, 130]].map(([cx, cy], i) => `<g class="tp-pt tp-${i + 1}" style="transform-origin:${cx}px ${cy}px"><circle cx="${cx}" cy="${cy}" r="7" fill="none" stroke="${GRN}" stroke-width="2"/>${txt(cx + 9, cy - 6, String(i + 1), { size: 8, fill: GRN, weight: 800 })}</g>`).join('')}
      <g class="tp-rail">${[86, 108, 130].map((yy) => `<path d="M${sx - 6} ${yy} H${sx + 20}" stroke="${GRN}" stroke-width="1.4" opacity="0"/>`).join('')}<path d="M${sx + 14} 44 V120" stroke="${GRN}" stroke-width="1.4" opacity="0"/></g>
      <g class="tp-no" style="transform-origin:40px 40px">${no(40, 40)}</g>${txt(52, 43, 'Ne sautez pas', { size: 6.5 })}<path d="M30 60 Q46 70 40 100" stroke="${RED}" stroke-width="1.2" stroke-dasharray="3 2"/>${person(40, 140, 30, { pose: 'wave' })}`);
  },

  ceinture: () => svg(`<rect x="60" y="14" width="120" height="132" fill="${WHT}" stroke="${INK}" stroke-width="1.2"/>
    <path d="M94 40 Q90 22 120 22 Q150 22 146 40 L150 98 L90 98 Z" fill="#3c4148" stroke="${INK}" stroke-width="1.2"/><path d="M84 98 H156 L152 126 H88 Z" fill="#3c4148" stroke="${INK}" stroke-width="1.2"/>
    <rect x="84" y="86" width="8" height="12" rx="1.5" fill="${STEEL}" stroke="${INK}"/><rect x="148" y="86" width="8" height="12" rx="1.5" fill="${STEEL}" stroke="${INK}"/>
    <path class="ce-belt" d="M90 92 Q120 106 150 92" stroke="${RED}" stroke-width="6" pathLength="100" stroke-dasharray="100" fill="none"/><rect class="ce-buckle" x="113" y="94" width="14" height="9" fill="${STEEL}" stroke="${INK}"/>
    ${ok(206, 34)}${txt(206, 52, 'Ceinture', { size: 6, anchor: 'middle' })}
    <g transform="translate(26 70)"><g class="ce-n"><rect x="-14" y="-24" width="28" height="48" fill="${WHT}" stroke="${INK}"/>${txt(0, -12, 'F', { size: 8, anchor: 'middle', weight: 800 })}${txt(0, 3, 'N', { size: 9, anchor: 'middle', weight: 800, fill: BLU })}${txt(0, 18, 'R', { size: 8, anchor: 'middle', weight: 800 })}<rect x="-9" y="-6" width="18" height="12" fill="none" stroke="${BLU}" stroke-width="1.6"/></g></g>${txt(26, 104, 'Point mort', { size: 6, anchor: 'middle' })}
    <g transform="translate(210 100)"><g class="ce-p"><circle r="12" fill="${WHT}" stroke="${RED}" stroke-width="2"/>${txt(0, 4, 'P', { size: 11, anchor: 'middle', weight: 800, fill: RED })}</g></g>${txt(210, 124, 'Frein serré', { size: 6, anchor: 'middle' })}`),

  rops: () => {
    // vue arrière : machine renversée sur le côté, cabine qui garde l'espace de survie
    return svg(`${ground(8, 232, 140)}
      <g transform="translate(150 96)"><g class="ro-roll"><g transform="rotate(-72) scale(.78)">
        <rect x="-50" y="-10" width="100" height="30" fill="${YEL}" stroke="${INK}" stroke-width="1.2"/>
        <rect class="ro-cab" x="-26" y="-58" width="52" height="48" fill="${GLASS}" stroke="${INK}" stroke-width="2.4"/><rect class="ro-roof" x="-30" y="-62" width="60" height="6" fill="${YEL}" stroke="${INK}"/>
        <rect x="-8" y="-32" width="16" height="20" fill="#3c4148" stroke="${INK}"/><circle cx="0" cy="-38" r="5" fill="${SKIN}" stroke="${INK}"/><path class="ro-belt" d="M-8 -24 L8 -16" stroke="${RED}" stroke-width="2.5"/>
        <circle cx="-38" cy="24" r="14" fill="#3a3f45" stroke="${INK}"/><circle cx="38" cy="24" r="14" fill="#3a3f45" stroke="${INK}"/>
      </g></g></g>
      <g class="ro-rock">${Array.from({ length: 4 }, (_, i) => `<rect x="${118 + i * 12}" y="4" width="6" height="5" fill="${GRY}" stroke="${INK}" stroke-width=".6" opacity="0"/>`).join('')}</g>
      ${ok(220, 22)}${txt(234, 41, 'Ceinture bouclée', { anchor: 'end' })}${txt(234, 50, 'dans la cabine', { anchor: 'end' })}
      ${person(40, 140, 26, { pose: 'walk' })}${no(40, 98)}${txt(40, 82, 'Ne sautez pas', { size: 6, anchor: 'middle' })}`);
  },

  angleMort: () => {
    const o = { x: 120, y: 80, s: 10.5, rot: 0 };
    const lt = loaderTop(o);
    const T = o.T;
    const zone = (pts) => poly(pts.map(([a, b]) => T(a, b, false)), 'rgba(218,58,66,.22)', 0.6, ' class="am-zone" stroke-dasharray="3 2"');
    return svg(`<rect x="2" y="2" width="236" height="156" fill="${CONC}" stroke="none"/>
      ${zone([[-3.62, -1.2], [-10.5, -3.6], [-10.5, 3.6], [-3.62, 1.2]])}${zone([[4.5, -0.7], [10.5, -1.8], [10.5, 1.8], [4.5, 0.7]])}
      ${zone([[-1.6, 0.8], [-3.4, 5.5], [-6.2, 5.5]])}${zone([[-1.6, -0.8], [-3.4, -5.5], [-6.2, -5.5]])}
      <g class="am-loader">${lt}</g><g class="am-ped">${person(26, 92, 18, { pose: 'walk' })}</g>${txt(5, 127, 'Piéton caché', { fill: RED })}
      <g class="am-arrow">${arrow(70, 149, 40, 149, { c: RED })}</g>${txt(74, 152, 'Marche arrière', { fill: RED })}`);
  },

  articulation: () => {
    const a = loaderTop({ x: 70, y: 86, s: 7.5, rot: 90, art: 0 }), b = loaderTop({ x: 178, y: 86, s: 7.5, rot: 90, art: 38 }), b0 = loaderTop({ x: 178, y: 86, s: 7.5, rot: 90, art: 0 });
    return svg(`<rect x="2" y="2" width="236" height="156" fill="${CONC}" stroke="none"/>${a}<g class="ar-b0" opacity="0">${b0}</g><g class="ar-b">${b}</g>
      ${txt(70, 152, 'En ligne droite', { size: 6.5, anchor: 'middle' })}${txt(178, 152, 'En virage', { size: 6.5, anchor: 'middle' })}
      <circle class="ar-gap" cx="171" cy="88" r="11" fill="rgba(218,58,66,.18)" stroke="${RED}" stroke-width="1.2" stroke-dasharray="3 2" style="transform-origin:171px 88px"/>${warnTri(206, 22, 0.9)}${txt(206, 40, 'Coincement', { fill: RED, anchor: 'middle' })}
      <path class="ar-bar" d="M78 86 H92" stroke="${RED}" stroke-width="3"/>${txt(94, 99, 'Barre de', { fill: RED })}${txt(94, 108, 'verrouillage', { fill: RED })}`);
  },

  ligne: () => {
    const o = { x: 108, y: 140, s: 14, lift: 0.85, curl: 20 };
    const l = loaderSide(o);
    const top = o.pin[1] - 18;
    return svg(`${ground(8, 160, 140)}<path d="M160 140 L178 140 L182 152" stroke="${INK}" stroke-width="1.4"/><path d="M182 152 H232" stroke="${INK}" stroke-width="1.4"/><g class="li-exc">${txt(220, 134, 'Excavation', { anchor: 'end' })}<path d="M162 140 L178 140 L182 152 H232" stroke="${RED}" stroke-width="1.6" opacity="0"/></g>
      <path d="M8 18 H232" stroke="${INK}" stroke-width="1.4"/><path d="M226 10 V140" stroke="${GRY}" stroke-width="3"/>
      ${l}<g class="li-dist">${arrow(150, 20, 150, top, { c: RED, both: true, s: 4 })}${txt(156, (20 + top) / 2 + 3, '3 m ou plus', { size: 7, fill: RED, weight: 800 })}</g>
      ${warnTri(40, 34, 1)}${txt(52, 37, '< 125 000 V', { size: 6.5 })}`);
  },

  pente: () => {
    // deux cas : godet chargé (godet du côté du haut), godet vide (arrière du côté du haut)
    const t = 12, ang = -t * D, len = 112;
    const panel = (x0, y0, loaded) => {
      const gx = (d) => x0 + d * Math.cos(ang), gy = (d) => y0 + d * Math.sin(ang);
      const m = loaded ? { x: gx(56), y: gy(56), s: 7.2, tilt: t, lift: 0.08, curl: 14, load: true }
        : { x: gx(56), y: gy(56), s: 7.2, tilt: -t, dir: -1, lift: 0.08, curl: 14 };
      return `<g class="pe-${loaded ? 'l' : 'r'}"><path d="M${x0} ${y0} L${r2(gx(len))} ${r2(gy(len))} L${r2(gx(len))} ${y0} Z" fill="${CONC}" stroke="${INK}" stroke-width="1.1"/><g class="pe-m">${loaderSide(m)}</g>
        ${txt(x0 + 2, y0 - 96, loaded ? 'Godet chargé' : 'Godet vide', { size: 6.6, weight: 800 })}
        ${txt(x0 + 2, y0 - 87, loaded ? 'Godet du côté du haut' : 'Arrière du côté du haut', { fill: GRN })}
        ${txt(x0 + 2, y0 - 77, 'Montée :', { fill: GRN })}${txt(x0 + 2, y0 - 69, loaded ? 'marche avant' : 'marche arrière', { fill: GRN })}
        ${txt(x0 + 2, y0 - 59, 'Descente :', { fill: GRN })}${txt(x0 + 2, y0 - 51, loaded ? 'marche arrière' : 'marche avant', { fill: GRN })}</g>`;
    };
    return svg(`${panel(4, 150, true)}${panel(124, 150, false)}<path d="M120 46 V150" stroke="${GRY}" stroke-width=".6" stroke-dasharray="2 2"/>`, '0 40 240 116');
  },

  hydraulique: () => svg(`<rect x="10" y="60" width="120" height="16" fill="${GRY}" stroke="${INK}" stroke-width="1.2"/><rect x="130" y="64" width="70" height="8" fill="${STEEL}" stroke="${INK}"/>
    <path d="M40 60 Q40 30 80 26 H130" stroke="${INK}" stroke-width="4"/><rect x="72" y="20" width="12" height="12" fill="${STEEL}" stroke="${INK}"/>
    <path class="hy-jet" d="M84 24 L140 8" stroke="${SKY}" stroke-width="0.8" stroke-dasharray="2 1.5"/>
    <g class="hy-card"><rect x="128" y="2" width="44" height="56" fill="#d9b98a" stroke="${INK}" transform="rotate(10 150 30)"/></g>${txt(150, 70 + 30, 'Carton', { size: 6.5, anchor: 'middle' })}
    <path d="M60 120 q8 -10 16 0 q8 10 16 0" stroke="${INK}" stroke-width="1"/><g class="hy-no" style="transform-origin:76px 136px">${no(76, 136)}</g>${txt(92, 139, 'Jamais la main', { size: 6.5, fill: RED })}
    <g class="hy-hot" style="transform-origin:206px 126px">${warnTri(206, 126, 1.1)}</g>${txt(160, 154, 'Pièces chaudes', { size: 6, fill: INK })}`),

  stationnement: () => svg(`${ground(8, 232, 140)}${loaderSide({ x: 110, y: 140, s: 15, lift: 0.0, curl: 0 })}
    ${ok(30, 24)}<g class="st-l1">${txt(42, 22, 'Godet à plat au sol', { size: 6.2, upper: true })}</g><g class="st-l2">${txt(42, 30, 'Frein serré · point mort', { size: 6.2 })}</g><g class="st-l3">${txt(42, 38, 'Commandes verrouillées', { size: 6.2 })}</g><g class="st-l4">${txt(42, 46, 'Moteur arrêté · clé retirée', { size: 6.2 })}</g>
    <g class="st-cale">${poly([[163, 140], [175, 140], [175, 131]], GRY, 1)}</g>
    <g transform="translate(206 40)"><circle r="12" fill="${WHT}" stroke="${RED}" stroke-width="2"/>${txt(0, 4, 'P', { size: 11, anchor: 'middle', weight: 800, fill: RED })}</g>`),

  entretien: () => svg(`${ground(8, 232, 140)}${loaderSide({ x: 104, y: 140, s: 14, lift: 0.0, curl: 0 })}
    <path class="en-bar" d="M100 116 H112" stroke="${RED}" stroke-width="4"/><path d="M122 84 L108 113" stroke="${RED}" stroke-width=".8"/>${txt(118, 82, 'Barre d\'articulation', { fill: RED })}
    <g transform="translate(206 40)"><rect x="-10" y="-4" width="20" height="16" fill="${RED}" stroke="${INK}"/><path class="en-shackle" d="M-6 -4 V-10 Q0 -17 6 -10 V-4" stroke="${INK}" stroke-width="2.2"/></g>${txt(206, 66, 'Cadenassage', { size: 6, anchor: 'middle' })}
    ${person(36, 140, 30, { vest: true })}`),

  transport: () => svg(`${ground(8, 232, 140)}<g class="tr-m">${loaderSide({ x: 96, y: 140, s: 15, lift: 0.1, curl: 30, load: true })}</g>
    <g class="tr-h">${arrow(180, 130, 180, 140, { c: BLU, both: true, s: 3 })}${txt(188, 129, 'environ', { fill: BLU })}${txt(188, 138, '40 cm', { fill: BLU })}</g>${arrow(30, 70, 70, 70, { c: GRN })}${txt(30, 62, 'Bonne visibilité', { size: 6.2, fill: GRN })}`),

  tas: () => svg(`${ground(8, 232, 140)}${pile(150, 140, 100, 70)}<g class="ta-m">${loaderSide({ x: 70, y: 140, s: 13, lift: 0.12, curl: 2 })}</g>${arrow(20, 60, 60, 60, { c: BLU })}${txt(20, 52, 'Ligne droite, lentement', { size: 6.2, fill: BLU })}`),

  nivellement: () => svg(`${ground(8, 232, 140)}<path d="M8 140 Q30 130 50 140 Q70 132 90 140" fill="${SOIL}" stroke="${INK}"/><g class="ni-m">${loaderSide({ x: 158, y: 140, s: 13, lift: 0.0, curl: -4, dir: -1 })}</g>
    ${arrow(200, 60, 230, 60, { c: BLU })}${txt(230, 52, 'Marche arrière, godet à plat', { size: 6.2, fill: BLU, anchor: 'end' })}`),

  camion: () => {
    // vue de dessus : tas, camion de côté, cycle en V
    const lt = loaderTop({ x: 120, y: 112, s: 6.5, rot: 90 });
    return svg(`<rect x="2" y="2" width="236" height="156" fill="${CONC}" stroke="none"/>
      <ellipse cx="120" cy="22" rx="46" ry="16" fill="${SOIL}" stroke="${INK}"/>${txt(120, 25, 'Tas', { size: 6.5, anchor: 'middle' })}
      ${[52, 62, 88, 98, 113].map((y) => `<rect x="157.5" y="${y}" width="27" height="5" rx="1" fill="${INK}"/>`).join('')}
      <rect x="159" y="44" width="24" height="60" rx="1.5" fill="#b9c2c9" stroke="${INK}"/><rect x="162" y="47" width="18" height="54" fill="none" stroke="${INK}" stroke-width=".6" opacity=".5"/>
      <rect class="ca-cab" x="160" y="106" width="22" height="16" rx="3" fill="#d9dde0" stroke="${INK}"/><rect x="162" y="117" width="18" height="3" rx="1" fill="#8fa3b0"/>
      ${txt(188, 76, 'Benne', { size: 6 })}${txt(188, 112, 'Cabine', { size: 5.6 })}${txt(188, 119, 'du camion', { size: 5.6 })}
      ${lt}
      <g class="ca-v1">${arrow(120, 78, 120, 44, { c: BLU, w: 1.5, dash: '4 2' })}</g><g class="ca-v2">${arrow(118, 82, 154, 76, { c: BLU, w: 1.5, dash: '4 2' })}</g>${txt(60, 74, 'Cycle en V', { size: 7, fill: BLU, weight: 800 })}
      <g class="ca-ok" style="transform-origin:214px 136px">${ok(214, 136)}</g>${txt(232, 152, 'Godet à côté de la cabine', { size: 5.8, anchor: 'end' })}`);
  },

  surplomb: () => svg(`${ground(8, 232, 140)}<path d="M150 140 L140 80 Q150 40 190 38 L232 38 V140 Z" fill="${SOIL}" stroke="${INK}" stroke-width="1.2"/><path d="M150 140 Q176 112 150 82" fill="${CONC}" stroke="${INK}" stroke-dasharray="3 2"/>
    <g class="su-m">${loaderSide({ x: 84, y: 140, s: 13, lift: 0.05, curl: 0 })}</g><path class="su-rock" d="M146 80 L158 76 L162 88 L150 92 Z" fill="${SOIL}" stroke="${INK}" opacity="0"/>${warnTri(130, 44, 1.2)}<path d="M150 58 L132 72 M160 56 L150 78" stroke="${RED}" stroke-width="1.2" stroke-dasharray="2 2"/>${txt(12, 22, 'Surplomb : ne creusez pas dessous', { size: 6.2, fill: RED })}`),

  fourches: () => svg(`${ground(8, 232, 140)}${loaderSide({ x: 88, y: 140, s: 14, lift: 0.12, curl: 10, tool: 'fourches', load: true })}${ok(206, 34)}
    <g class="fo-1">${txt(234, 58, 'Charge contre le talon', { fill: GRN, anchor: 'end' })}</g><g class="fo-2">${txt(234, 67, 'Fourches inclinées', { fill: GRN, anchor: 'end' })}</g><g class="fo-3">${txt(234, 76, 'Charge basse', { fill: GRN, anchor: 'end' })}</g>`),

  bras: () => {
    const o = { x: 64, y: 140, s: 12, lift: 0.6, curl: 0, tool: 'bras' };
    const l = loaderSide(o);
    const [hx, hy] = o.hook;
    return svg(`${ground(8, 232, 140)}${l}<g class="br-load" style="transform-origin:${r2(hx)}px ${r2(hy)}px"><path d="M${r2(hx)} ${r2(hy)} V${r2(hy + 40)}" stroke="${INK}" stroke-width="1"/><path d="M${r2(hx - 3)} ${r2(hy + 40)} q3 6 6 0" stroke="${INK}" stroke-width="1.4"/>
      <path class="br-sling" d="M${r2(hx - 10)} ${r2(hy + 58)} L${r2(hx)} ${r2(hy + 44)} L${r2(hx + 10)} ${r2(hy + 58)}" stroke="${INK}"/><rect x="${r2(hx - 22)}" y="${r2(hy + 58)}" width="44" height="12" fill="${GRY}" stroke="${INK}"/></g>
      <path class="br-rope" d="M${r2(hx + 22)} ${r2(hy + 64)} Q${r2(hx + 40)} ${r2(hy + 70)} ${r2(hx + 46)} 120" stroke="${BLU}" stroke-width="1" stroke-dasharray="3 2"/>${person(hx + 50, 140, 22)}${txt(hx + 50, 108, 'Câble guide', { fill: BLU, anchor: 'middle' })}`);
  },

  signaux: () => svg(`${[0, 1, 2, 3].map((i) => `<g transform="translate(${8 + i * 58} 20) scale(.5)">${signalBody(SIGNALS_ORDER[i])}</g>`).join('')}${[4, 5, 6, 7].map((i) => `<g transform="translate(${8 + (i - 4) * 58} 86) scale(.5)">${signalBody(SIGNALS_ORDER[i])}</g>`).join('')}`),

  plein: () => svg(`${ground(8, 232, 140)}${loaderSide({ x: 128, y: 140, s: 14, lift: 0.0, curl: 0 })}
    <rect x="12" y="84" width="26" height="56" fill="${RED}" stroke="${INK}"/><path d="M38 96 Q60 90 70 108" stroke="${INK}" stroke-width="2.2"/><path class="pl-flow" d="M38 96 Q60 90 70 108" stroke="#f3c64a" stroke-width="1" stroke-dasharray="3 4" opacity="0"/>${txt(25, 78, 'Carburant', { size: 6, anchor: 'middle' })}
    <g transform="translate(206 30)"><g class="pl-no"><circle r="12" fill="${WHT}" stroke="${RED}" stroke-width="2"/><path d="M-6 0 H6" stroke="${INK}" stroke-width="3"/><path d="M-8.5 -8.5 L8.5 8.5" stroke="${RED}" stroke-width="2"/></g></g>${txt(206, 54, 'Ne fumez pas', { size: 6, anchor: 'middle' })}`),
};

// ------------------------------------------------------------------ signaux de bras (personne de face)
const SIGNALS_ORDER = ['stop', 'urgence', 'lever', 'baisser', 'avancer', 'reculer', 'distance', 'fin'];
function signalBody(id) {
  // repère : 100 × 130, pieds à y = 124, tête à y = 22
  const sk = (d, w = 7, c = VEST) => `<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const hand = (x, y) => `<circle cx="${x}" cy="${y}" r="4" fill="${SKIN}" stroke="${INK}"/>`;
  const base = `<path d="M44 82 L41 124 M56 82 L59 124" stroke="${MARINE}" stroke-width="9" stroke-linecap="round"/><path d="M36 40 H64 L61 84 H39 Z" fill="${VEST}" stroke="${INK}" stroke-width="1.2"/><path d="M38 62 H62" stroke="#f3f3f0" stroke-width="3"/><circle cx="50" cy="26" r="9" fill="${SKIN}" stroke="${INK}"/><path d="M39 24 Q50 8 61 24 Z" fill="${YEL}" stroke="${INK}"/>`;
  const m = (x1, y1, x2, y2) => arrow(x1, y1, x2, y2, { c: BLU, w: 2, s: 7, both: true });
  const A = {
    stop: sk('M64 44 L96 46') + hand(96, 46) + sk('M36 44 L30 80') + hand(30, 80) + m(84, 34, 84, 58),
    urgence: sk('M64 44 L96 46') + hand(96, 46) + sk('M36 44 L4 46') + hand(4, 46) + m(84, 34, 84, 58) + m(16, 34, 16, 58),
    lever: sk('M64 44 L78 50 L78 20') + hand(78, 18) + sk('M36 44 L30 80') + hand(30, 80) + `<circle cx="78" cy="8" r="6" stroke="${BLU}" stroke-width="2"/>`,
    baisser: sk('M64 44 L74 92') + hand(74, 94) + sk('M36 44 L30 80') + hand(30, 80) + `<circle cx="76" cy="108" r="6" stroke="${BLU}" stroke-width="2"/>`,
    avancer: sk('M64 44 L74 66 L66 52') + hand(66, 50) + sk('M36 44 L26 66 L34 52') + hand(34, 50) + arrow(90, 50, 74, 50, { c: BLU, w: 2, s: 7 }) + arrow(10, 50, 26, 50, { c: BLU, w: 2, s: 7 }),
    reculer: sk('M64 44 L74 66 L86 60') + hand(88, 59) + sk('M36 44 L26 66 L14 60') + hand(12, 59) + arrow(80, 76, 96, 76, { c: BLU, w: 2, s: 7 }) + arrow(20, 76, 4, 76, { c: BLU, w: 2, s: 7 }),
    distance: sk('M64 44 L72 66 L72 54') + hand(72, 52) + sk('M36 44 L28 66 L28 54') + hand(28, 52) + arrow(34, 40, 66, 40, { c: BLU, w: 2, s: 6, both: true }),
    fin: sk('M64 44 L66 62 L52 58') + sk('M36 44 L34 62 L48 58') + hand(50, 58),
  };
  return base + (A[id] || '');
}
export const signalSVG = (id) => `<svg class="th-svg sig-svg" viewBox="0 0 100 130" fill="none" stroke-linejoin="round">${signalBody(id)}</svg>`;

// ------------------------------------------------------------------ symboles du poste de conduite (48 × 48)
const S = (b) => `<g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${b}</g>`;
export const SYM = {
  huileMoteur: S('<path d="M8 28 H30 L38 20 L44 22 L36 34 H8 Z"/><path d="M14 28 V22 H24 V28"/><path d="M42 30 q2 4 0 6 q-2 -2 0 -6" fill="currentColor"/>'),
  tempMoteur: S('<path d="M24 6 V26"/><circle cx="24" cy="30" r="5"/><path d="M24 12 H30 M24 18 H30"/><path d="M8 40 q4 -4 8 0 q4 4 8 0 q4 -4 8 0 q4 4 8 0"/>'),
  freinPression: S('<circle cx="24" cy="24" r="12"/><path d="M10 12 Q4 24 10 36 M38 12 Q44 24 38 36"/><path d="M24 17 V26"/><circle cx="24" cy="31" r="1.2" fill="currentColor"/>'),
  directionSecours: S('<circle cx="24" cy="24" r="16"/><circle cx="24" cy="24" r="4"/><path d="M8 24 H20 M28 24 H40 M24 28 V40"/>'),
  alarme: S('<path d="M24 6 L44 40 H4 Z"/><path d="M24 18 V30"/><circle cx="24" cy="35" r="1.4" fill="currentColor"/>'),
  batterie: S('<rect x="6" y="14" width="36" height="24" rx="2"/><path d="M12 14 V10 H18 V14 M30 14 V10 H36 V14"/><path d="M12 26 H18 M30 26 H36 M33 23 V29"/>'),
  filtreAir: S('<path d="M10 10 H38 V38 H10 Z"/><path d="M14 16 H34 M14 22 H34 M14 28 H34 M14 34 H34"/><path d="M6 6 L42 42"/>'),
  tempTrans: S('<circle cx="18" cy="24" r="10"/><circle cx="18" cy="24" r="3"/><path d="M18 10 V14 M18 34 V38 M4 24 H8 M28 24 H30"/><path d="M38 8 V28"/><circle cx="38" cy="32" r="4"/>'),
  hydro: S('<path d="M14 10 H34 V38 H14 Z"/><path d="M14 22 H34"/><path d="M24 26 q-5 6 0 9 q5 -3 0 -9" fill="currentColor"/>'),
  carburant: S('<rect x="8" y="10" width="18" height="30" rx="1.5"/><path d="M8 20 H26"/><path d="M26 16 L34 22 V34 Q34 38 38 38 Q42 38 42 34 V16"/>'),
  freinStat: S('<circle cx="24" cy="24" r="12"/><path d="M10 12 Q4 24 10 36 M38 12 Q44 24 38 36"/><path d="M20 31 V17 H26 Q30 17 30 21 Q30 25 26 25 H20"/>'),
  prechauffage: S('<path d="M8 16 q4 -6 8 0 q4 6 8 0 q4 -6 8 0 q4 6 8 0"/><path d="M8 26 q4 -6 8 0 q4 6 8 0 q4 -6 8 0 q4 6 8 0"/><path d="M14 36 H34"/>'),
  ceinture: S('<circle cx="22" cy="10" r="4"/><path d="M14 40 V24 Q14 18 22 18 Q30 18 30 24 V40"/><path d="M14 20 L32 36"/><rect x="28" y="32" width="8" height="6"/>'),
  clignotants: S('<path d="M4 24 L14 14 V20 H20 V28 H14 V34 Z"/><path d="M44 24 L34 14 V20 H28 V28 H34 V34 Z"/>'),
  phareRoute: S('<path d="M22 12 Q8 12 8 24 Q8 36 22 36 Z"/><path d="M28 14 H42 M28 20 H42 M28 26 H42 M28 32 H42"/>'),
  pharesTravail: S('<path d="M10 14 L22 10 V34 L10 30 Z"/><path d="M28 12 L42 8 M28 22 H44 M28 32 L42 36"/>'),
  gyro: S('<path d="M16 34 V22 Q16 14 24 14 Q32 14 32 22 V34"/><path d="M12 38 H36"/><path d="M24 4 V8 M10 10 L13 13 M38 10 L35 13 M6 22 H10 M38 22 H42"/>'),
  essuie: S('<path d="M6 30 Q24 6 42 30 Z"/><path d="M24 30 L14 14"/><path d="M20 38 l0 4 M28 38 l0 4"/>'),
  suspension: S('<path d="M6 36 H42"/><path d="M14 36 V24 H34 V36"/><path d="M10 14 q4 -4 8 0 q4 4 8 0 q4 -4 8 0 q4 4 8 0"/>'),
  flottement: S('<path d="M4 38 H44"/><path d="M8 30 L22 18 L30 24"/><path d="M30 24 L40 26 L38 34 L28 34 Z"/><path d="M14 10 V4 M10 8 L14 4 L18 8"/><path d="M14 18 V24 M10 20 L14 24 L18 20"/>'),
  retourCreusage: S('<path d="M4 38 H44"/><path d="M8 26 L22 22"/><path d="M22 22 L36 26 L34 36 L22 36 Z"/><path d="M38 10 A10 10 0 1 0 28 18"/><path d="M38 4 V10 H32"/>'),
  verrouHydro: S('<rect x="10" y="22" width="20" height="18" rx="1.5"/><path d="M14 22 V16 Q14 10 20 10 Q26 10 26 16 V22"/><path d="M34 10 L42 18 M34 30 V18 H42"/>'),
  levage: S('<rect x="18" y="26" width="12" height="16" rx="2"/><path d="M24 26 V12"/><circle cx="24" cy="9" r="4"/><path d="M8 10 L4 14 L8 18 M40 10 L44 14 L40 18"/><path d="M6 14 H12 M36 14 H42"/>'),
  cavage: S('<path d="M8 30 L22 26 L36 30 L34 40 L20 40 Z"/><path d="M28 6 A12 12 0 0 1 40 18"/><path d="M40 10 V18 H32"/>'),
  kickdown: S('<circle cx="24" cy="24" r="16"/><path d="M24 14 V30"/><path d="M18 24 L24 30 L30 24"/><path d="M18 34 H30"/>'),
  avar: S('<path d="M14 6 V42 M34 6 V42"/><path d="M8 12 L14 6 L20 12 M28 36 L34 42 L40 36"/>'),
  klaxon: S('<path d="M8 18 H16 L30 8 V40 L16 30 H8 Z"/><path d="M36 16 Q40 24 36 32 M40 12 Q46 24 40 36"/>'),
  cle: S('<circle cx="16" cy="24" r="8"/><path d="M24 24 H42 M36 24 V30 M42 24 V30"/>'),
};
export const symbolSVG = (id, cls = '') => `<svg class="sym-svg${cls ? ' ' + cls : ''}" viewBox="0 0 48 48" aria-hidden="true">${SYM[id] || ''}</svg>`;

// ------------------------------------------------------------------ étape 4 : schémas de stabilité
// Vue de côté : la machine pivote sur l'essieu avant ; moment de la charge contre moment de la machine.
export function stabSide({ load, tip, rated }) {
  const ratio = Math.min(1.35, load / tip), tilting = ratio >= 1;
  const rot = tilting ? 6 : ratio > 0.85 ? (ratio - 0.85) * 12 : 0;
  // roues au sol (y 140) ; en basculement, la machine pivote sur le contact de la roue avant (essieu à 1,65 m)
  const t = -rot * Math.PI / 180;
  const o = { x: 108 + 1.65 * 14 * (1 - Math.cos(t)), y: 140 + 1.65 * 14 * Math.sin(t), s: 14, lift: 0.3, curl: 20, load: load > 0, tilt: -rot };
  const l = loaderSide(o);
  const pivX = 108 + 1.65 * 14;
  const ratedX = 34, w = 172;
  const bar = (v, c) => r2(Math.min(1, v / (tip * 1.2)) * w);
  return `<svg class="th-svg stab-svg" viewBox="0 0 240 186" fill="none" stroke-linejoin="round" stroke-linecap="round">${ground(8, 232, 140)}<g class="ss-tip" style="transform-origin:${r2(pivX)}px 140px">${l}</g>
    <path d="M${r2(pivX)} 140 l-5 8 h10 Z" fill="${RED}" stroke="none"/>${txt(r2(pivX), 156.5, 'Ligne de basculement : essieu avant', { fill: RED, anchor: 'middle' })}
    ${arrow(o.pin[0] + 6, o.pin[1] - 22 - 6 - 24 * Math.min(1.3, ratio), o.pin[0] + 6, o.pin[1] - 20, { c: RED, w: 2.2, s: 6 })}
    <g transform="translate(${ratedX} 161)"><rect width="${w}" height="9" fill="${WHT}" stroke="${INK}" stroke-width=".8"/><rect width="${bar(load)}" height="9" fill="${load > tip ? RED : load > rated ? '#f08a1a' : GRN}" stroke="none"/>
    <path class="ss-rated" d="M${bar(rated)} -3 V12" stroke="${INK}" stroke-width="1.4"/><path class="ss-tipm" d="M${bar(tip)} -3 V12" stroke="${RED}" stroke-width="1.4"/>${txt(bar(rated), 21, 'nominale', { anchor: 'middle' })}${txt(bar(tip), 21, 'basculement', { anchor: 'middle', fill: RED })}</g>
    ${tilting ? `${txt(130, 20, 'Les roues arrière quittent le sol', { size: 7, fill: RED, anchor: 'middle', weight: 800 })}` : ''}</svg>`;
}
// Vue arrière : centre de gravité, pente transversale, hauteur du godet (schéma de principe).
// L'essieu arrière oscille : la machine bascule sur une ligne entre la roue avant du côté bas et l'axe
// d'oscillation de l'essieu arrière. À la position du centre de gravité (environ 45 % de l'empattement
// en arrière de l'essieu avant), cette ligne est plus proche du centre que la roue.
// Retourne aussi la marge : distance horizontale du centre de gravité à la ligne de basculement (m).
export function stabRear({ height, slope }) {
  const s = 26, cx = 120, gy = 140, half = 1.12;      // voie : 2,25 m
  const cgH = 1.25 + height * 1.15;                    // hauteur du centre de gravité (schéma de principe)
  const a = slope * D;
  const T = (px, py) => { const x = px * Math.cos(a) + py * Math.sin(a), y = -px * Math.sin(a) + py * Math.cos(a); return [cx + x * s, gy - y * s]; };
  const f = 0.45, pivH = 0.95, edge = half + 0.3;      // f : position du centre de gravité ; pivH : hauteur de l'axe d'oscillation
  const cg = T(0, cgH), low = T(edge * (1 - f), pivH * f), pivot = T(0, pivH), wheel = T(edge, 0);
  const margin = (low[0] - cg[0]) / s;
  const tips = cg[0] >= low[0];
  let g = poly([T(-5, 0), T(5, 0), T(5, -0.5), T(-5, -0.5)], CONC, 1);
  g += poly([T(-half - 0.3, 0), T(-half + 0.3, 0), T(-half + 0.3, 1.6), T(-half - 0.3, 1.6)], '#3a3f45', 1) + poly([T(half - 0.3, 0), T(half + 0.3, 0), T(half + 0.3, 1.6), T(half - 0.3, 1.6)], '#3a3f45', 1);
  g = poly([T(-1.5, 0.3 + height * 3.4), T(1.5, 0.3 + height * 3.4), T(1.5, 1.1 + height * 3.4), T(-1.5, 1.1 + height * 3.4)], YEL2, 1) + g;
  g += poly([T(-0.8, 0.9), T(0.8, 0.9), T(0.8, 2.3), T(-0.8, 2.3)], YEL, 1) + poly([T(-0.75, 2.3), T(0.75, 2.3), T(0.7, 3.4), T(-0.7, 3.4)], GLASS, 1);
  g += `<circle cx="${r2(cg[0])}" cy="${r2(cg[1])}" r="5" fill="${WHT}" stroke="${INK}" stroke-width="1.2"/><path d="M${r2(cg[0] - 5)} ${r2(cg[1])} H${r2(cg[0] + 5)} M${r2(cg[0])} ${r2(cg[1] - 5)} V${r2(cg[1] + 5)}" stroke="${INK}"/>`;
  g += `<path d="M${r2(cg[0])} ${r2(cg[1] + 6)} V${gy + 8}" stroke="${tips ? RED : BLU}" stroke-width="1.4" stroke-dasharray="3 2"/>`;
  g += `<path d="M${r2(pivot[0])} ${r2(pivot[1])} L${r2(wheel[0])} ${r2(wheel[1])}" stroke="${RED}" stroke-width="1.3" stroke-dasharray="4 2"/>`;
  g += `<circle cx="${r2(pivot[0])}" cy="${r2(pivot[1])}" r="2.2" fill="${RED}" stroke="none"/><circle cx="${r2(low[0])}" cy="${r2(low[1])}" r="2.6" fill="${WHT}" stroke="${RED}" stroke-width="1.2"/>`;
  g += `<path d="M${r2(low[0])} ${r2(low[1])} V${gy + 10}" stroke="${RED}" stroke-width="1"/>`;
  return { margin, tips, svg: `<svg class="th-svg stab-svg" viewBox="0 -26 240 204" fill="none" stroke-linejoin="round" stroke-linecap="round">${g}
    ${txt(8, -14, 'Vue arrière · schéma de principe', { fill: GRY })}${txt(8, -4, 'Tirets rouges : ligne de basculement,', { fill: RED, upper: false })}${txt(8, 5, 'de la roue avant à l\'axe de l\'essieu arrière', { fill: RED, upper: false })}${tips ? txt(120, 17, 'La machine bascule sur le côté', { size: 7, fill: RED, anchor: 'middle', weight: 800 }) : ''}</svg>` };
}

// ------------------------------------------------------------------ catégories des pièces (vignettes de l'étape 2)
const csvg = (body, label) => `<svg class="th-svg" viewBox="0 0 240 120" role="img" aria-label="${label}" fill="none" stroke-linejoin="round" stroke-linecap="round">${body}</svg>`;
const lead = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${INK}" stroke-width="0.7"/><circle cx="${x2}" cy="${y2}" r="1.4" fill="${INK}" stroke="none"/>`;
const lab = (x, y, t, anchor = 'start') => txt(x, y, t, { size: 8.5, anchor });
export const CAT_ILLUS = [
  // Vue d'ensemble : le chargeur de profil et ses grandes parties
  csvg(`${ground(8, 232, 110)}${loaderSide({ x: 104, y: 110, s: 18, lift: 0.1 })}
    ${lab(8, 12, 'Cabine')}${lead(38, 14, 86, 30)}${lab(232, 62, 'Godet', 'end')}${lead(214, 65, 200, 94)}${lab(8, 46, 'Contrepoids')}${lead(30, 49, 42, 86)}`, "Vue d'ensemble"),
  // Cabine et sécurité : la cabine de près, avec la ceinture et le gyrophare
  csvg(`${ground(8, 232, 110)}${loaderSide({ x: 166, y: 110, s: 26, lift: 0.05 })}
    ${lab(8, 12, 'Gyrophare')}${lead(52, 14, 141, 13)}${lab(8, 50, 'Cabine')}${lead(38, 52, 128, 62)}${lab(8, 92, 'Marches')}${lead(40, 94, 133, 89)}`, 'Cabine et sécurité'),
  // Équipement de travail : bras levé, flèches de levage et de cavage
  csvg(`${ground(8, 232, 110)}${loaderSide({ x: 84, y: 110, s: 15, lift: 0.75, curl: 24 })}${arrow(214, 96, 214, 34, { c: BLU, w: 1.6 })}
    ${lab(162, 30, 'Godet')}${lead(166, 33, 154, 50)}${lab(8, 12, 'Bras de levage')}${lead(62, 15, 118, 52)}${lab(232, 108, 'Levage', 'end')}`, 'Équipement de travail'),
  // Châssis et roues : vue de dessus, chargeur plié à l'articulation
  csvg(`${loaderTop({ x: 112, y: 62, s: 11, art: 28 })}<circle cx="112" cy="62" r="10" stroke="${RED}" stroke-width="1.6"/>
    ${lab(8, 12, 'Articulation')}${lead(52, 14, 104, 54)}${lab(8, 112, 'Châssis arrière')}${lab(232, 112, 'Châssis avant', 'end')}`, 'Châssis et roues'),
];

// Fiches de stabilité de la section Sécurité : dessins des vignettes (et de la fiche « Charge de basculement »)
Object.assign(ILLUS, {
  stabBascule: () => stabSide({ load: 3000, tip: 10000, rated: 5000 }),
  stabCote: () => stabSide({ load: 9000, tip: 10000, rated: 5000 }),
  stabArriere: () => stabRear({ height: 0.6, slope: 12 }).svg,
  stabPoids: () => `<svg class="th-svg" viewBox="0 0 240 160" fill="none" stroke-linejoin="round" stroke-linecap="round">${ground(8, 232, 140)}${loaderSide({ x: 104, y: 140, s: 16, lift: 0.15, curl: 20, load: true })}</svg>`,
});
