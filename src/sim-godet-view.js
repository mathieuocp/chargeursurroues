// Simulateur de conduite : vue de côté simplifiée du godet (section « Godet » du tableau de bord).
// L'avant est à droite. On voit le sol, la roue avant, le bras de levage et le godet à sa vraie position :
// hauteur au-dessus du sol, angle (cavé, à plat, lame vers le bas) et matériau dans le godet.
// Repères : 40 cm (transport) et rebord de la benne (2,45 m). Une cote donne la hauteur du point le plus bas.
// Camion (demandes 228, 229) : coupe du camion dans le plan vertical de l'axe du chargeur, à échelle fixe, selon
// l'angle réel entre les deux machines (vue de l'arrière ou de l'avant quand elles sont perpendiculaires : roues
// jumelées vues de face, benne en coupe), et distance pneu ou godet ↔ camion sur une bande verte, jaune, rouge.
// Devant le godet, à la même échelle : l'obstacle le plus proche (tas, benne, trémie, blocs, glissière, muret,
// clôture, cône, piéton) et la distance horizontale entre la lame et cet obstacle. La vue reste de côté, quelle
// que soit la caméra : à l'écran, la profondeur est difficile à juger, surtout quand la caméra filme de l'arrière.
import { ARM } from './loader.js';
import { L } from './sim-balance.js';
import { SITE } from './sim-site.js';

const nf = (n, d = 1) => n.toLocaleString('fr-CA', { minimumFractionDigits: d, maximumFractionDigits: d });
// contour du godet (repère du godet : x vers la lame, y vers le haut du dos)
const SHELL = [[1.75, -0.52], [0.32, -0.45], [0.14, -0.15], [0.02, 0.75], [0.3, 0.95], [0.45, 0.6]];
// intérieur du godet : lame, fond, dos ; la ligne de rasage va du haut du dos à la lame
const INSIDE = [[1.7, -0.46], [0.36, -0.39], [0.2, -0.13], [0.1, 0.66]];
const BED = 2.45, CARRY = 0.4;

// couleur de la charge du godet (pc = part de la charge nominale) : vert vide, jaune à mi-chemin, rouge plein
// (100 %) ; au-delà, surcharge (rouge, clignote dans les vues)
const STOPS = [[0, [52, 208, 122]], [0.55, [245, 184, 0]], [0.82, [255, 140, 50]], [1, [255, 90, 78]]];
export function loadColor(pc) {
  const x = Math.max(0, Math.min(1, pc));
  let i = 1; while (i < STOPS.length - 1 && x > STOPS[i][0]) i++;
  const [a, ca] = STOPS[i - 1], [b, cb] = STOPS[i], t = (x - a) / (b - a || 1);
  return `rgb(${ca.map((v, k) => Math.round(v + (cb[k] - v) * t)).join(',')})`;
}

// partie d'un polygone (x, y) sous le niveau y = lv
// surface d'un polygone (m²)
function area(P) { let a = 0; for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length]; a += p[0] * q[1] - q[0] * p[1]; } return Math.abs(a) / 2; }

function below(poly, lv) {
  const out = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length], ain = a[1] <= lv, bin = b[1] <= lv;
    if (ain) out.push(a);
    if (ain !== bin) { const t = (lv - a[1]) / (b[1] - a[1]); out.push([a[0] + t * (b[0] - a[0]), lv]); }
  }
  return out;
}

// état du godet lu par l'apprenant : angle du fond par rapport au sol et position
export function bucketState(S) {
  const heel = S.bucket(0.32, -0.45), edge = S.bucket(1.75, -0.52);
  const deg = Math.atan2(edge.y - heel.y, edge.x - heel.x) * 180 / Math.PI;
  const low = S.carryHeight() < 0.15;
  let txt;
  if (S.inPile) txt = 'dans le tas';
  else if (S.scraping) txt = 'raclage';
  else if (deg > 15) txt = 'cavé';
  else if (deg > 4) txt = 'un peu cavé';
  else if (deg >= -4) txt = low ? 'à plat au sol' : 'à plat';
  else txt = low ? 'lame vers le bas' : 'déversé';
  return { deg, txt, kind: S.inPile || S.scraping ? 'pile' : deg > 4 ? 'curl' : deg >= -4 ? 'flat' : 'dump' };
}

// ---------------------------------------------------------------- devant le godet
const MAT_FR = { gravier: 'gravier', sable: 'sable', pierre: 'pierre concassée' };
const BOX = {
  block: ['Blocs de béton', '#9aa0a6'], barrier: ['Glissière', '#b9bcbf'], hopper: ['Trémie', '#7d8a96'],
  trailer: ['Roulotte', '#d8d2c4'], booth: ['Abri', '#c9c3b5'], sign: ['Panneau', '#c9d3dd'],
  ramp: ['Muret de la rampe', '#a7a59f'], berm: ['Merlon', '#8f846f'],
};
const hex = (c, d) => (typeof c === 'number' ? '#' + c.toString(16).padStart(6, '0') : d);

// Cherche, devant la lame du godet (sur toute la largeur du godet, 3 m), le premier obstacle jusqu'à max m.
// Rend { kind, name, gap (m, horizontal), top, base, depth, color, prof (tas : [[d, h]…]), over (sous le godet) }
// ou null. d = distance le long de l'axe du châssis avant, depuis la lame.
export function frontScan(S, Y, max = 10) {
  if (!S || !Y || !Y.truck) return null;
  const lip = S.bucket(1.75, -0.52), low = S.carryHeight(), F = SITE.fence, T = Y.truck, H = Y.hopper;
  const W = [0, -0.7, 0.7, -1.4, 1.4];
  const at = (x, z) => {
    if (T.bed.contains(x, z)) return { kind: 'truck', name: 'Benne du camion', top: 2.45, base: 1.0, color: '#b8332b', edge: '#ff7a70' };
    for (const o of T.obstacles.slice(1)) if (o.contains(x, z)) return { kind: 'truck', name: 'Cabine du camion', top: o.top, base: 0.5, color: '#d9dde0' };
    if (H && H.bed.contains(x, z)) return { kind: 'hopper', name: 'Trémie', top: H.top, base: 0, color: '#7d8a96', edge: '#ff7a70' };
    const W2 = Y.walker;
    if (W2 && Math.hypot(x - W2.x, z - W2.z) < 0.45) return { kind: 'ped', name: 'Piéton', top: 1.75, base: 0, color: '#ff8a1e' };
    for (const c of Y.cones || []) if (!c.down && Math.hypot(x - c.x, z - c.z) < 0.3) return { kind: 'cone', name: 'Cône', top: 0.7, base: 0, color: '#ff6a00' };
    for (const o of Y.blocks || []) if (o.contains(x, z)) { const [n, col] = BOX[o.kind] || ['Obstacle', '#9aa0a6']; return { kind: o.kind || 'block', name: n, top: o.top, base: 0, color: col }; }
    if (x < F.x0 + 0.1 || x > F.x1 - 0.1 || z < F.z0 + 0.1 || z > F.z1 - 0.1) return { kind: 'fence', name: 'Clôture', top: 1.9, base: 0, color: '#aeb6bd' };
    const hp = Y.pileHeight(x, z);
    if (hp > 0.3) { const pl = Y.pileAt(x, z); return { kind: 'pile', name: `Tas${pl && pl.name ? ' de ' + (MAT_FR[pl.name] || pl.name) : ''}`, top: hp, base: 0, color: hex(pl && pl.color, '#8a7d68'), hf: pl }; }
    if (Y.zone && Y.zone.height(x, z) > 0.3) return { kind: 'pile', name: 'Matériau déposé', top: Y.zone.height(x, z), base: 0, color: hex(Y.zone.color, '#8a7d68'), hf: Y.zone };
    return null;
  };
  let hit = null;
  for (let d = -1.3; d <= max && !hit; d += 0.1) {
    for (const w of W) {
      const [x, z] = S.frontPt(lip.x + d, w), r = at(x, z);
      if (r) { hit = r; r.gap = Math.max(0, d); r.d0 = d; break; }
    }
  }
  if (!hit) return null;
  if (hit.kind === 'truck') { hit.T = T; hit.gaps = truckGaps(S, T); }
  // sous le godet (godet levé au-dessus de la benne, de la trémie, d'un tas) : distance nulle, « sous le godet »
  hit.over = hit.d0 <= 0 && low > hit.top + 0.02;
  // profondeur (boîtes) ou profil (tas), le long de l'axe, pour le dessin
  const hAt = (d) => { let h = 0; for (const w of W) { const [x, z] = S.frontPt(lip.x + d, w); h = Math.max(h, hit.hf ? hit.hf.height(x, z) : 0); } return h; };
  if (hit.kind === 'pile') {
    hit.prof = [];
    for (let d = Math.max(-1.3, hit.d0 - 0.4); d <= hit.d0 + 6; d += 0.2) hit.prof.push([d, hAt(d)]);
  } else {
    let e = hit.d0;
    while (e < hit.d0 + 4) { e += 0.1; let any = false; for (const w of W) { const [x, z] = S.frontPt(lip.x + e, w), r = at(x, z); if (r && r.name === hit.name) { any = true; break; } } if (!any) break; }
    hit.depth = Math.max(0.15, e - hit.d0);
  }
  return hit;
}

// ---------------------------------------------------------------- camion vu dans le plan du chargeur
// Repère du camion (src/sim-yard.js, src/camion-modele.js) : origine au centre de la benne, x vers la cabine,
// z en travers. Le camion tourne quand il sort par le portail : tout passe par truckLocal.
const TIRE_R = 0.528, TIRE_W = 0.3;
const TRUCK_TIRES = [[4.1, -1.02], [4.1, 1.02], ...[-1.4, -2.75].flatMap((x) => [[x, -1.16], [x, -0.84], [x, 0.84], [x, 1.16]])];
const TRUCK_PARTS = [
  // [x0, x1, z0, z1, y0, y1, couleur]
  [-3.95, 5.35, -0.5, -0.4, 0.78, 1.06, '#2a2e33'], [-3.95, 5.35, 0.4, 0.5, 0.78, 1.06, '#2a2e33'],   // longerons
  [2.2, 3.8, -1.15, 1.15, 1.08, 2.92, '#d8d4ca'],     // cabine
  [3.8, 5.2, -0.95, 0.95, 1.1, 1.85, '#d8d4ca'],      // capot
];
const TBED = { o: [-3.7, 1.96, -1.3, 1.3], i: [-3.65, 1.84, -1.2, 1.2], y0: 1.23, floor: 1.35, top: 2.45 };
// Seuils de la distance pneu ou godet ↔ camion (demande 229) :
//  - rouge, « Arrêtez », sous 1 m : la ligne d'arrêt jaune est à 0,9 m du côté de la benne ; au pas (3 km/h),
//    0,75 s de réaction et un freinage doux (1,5 m/s²) demandent environ 0,85 m. Plus près, le contact suit.
//  - jaune, « Ralentissez », de 1 à 3 m : à 6 km/h (rapport 1), il faut environ 2,2 m pour s'arrêter ; 3 m
//    laissent le temps de passer au pas avant la ligne.
//  - vert, « Place », au-delà de 3 m.
export const GAP_STOP = 1, GAP_SLOW = 3;
export const GAP_COL = { stop: '#ff5a4e', slow: '#f5b400', ok: '#34d07a' };
export const gapLevel = (d) => (d < GAP_STOP ? 'stop' : d < GAP_SLOW ? 'slow' : 'ok');
const GAP_WORD = { stop: 'Arrêtez', slow: 'Ralentissez', ok: 'Place' };

// point (x, z) et direction (dx, dz) du monde dans le repère du camion (même formule que Box2.local)
export function truckLocal(T, x, z, dx = 0, dz = 0) {
  const a = T.g.rotation.y, c = Math.cos(a), s = Math.sin(a), ox = x - T.g.position.x, oz = z - T.g.position.z;
  return [ox * c - oz * s, ox * s + oz * c, dx * c - dz * s, dx * s + dz * c];
}

// entrée d'une droite (point P0 + d · f, dans le repère du camion) dans un rectangle [x0, x1] × [z0, z1] : [d0, d1] ou null
function slab(px, pz, fx, fz, x0, x1, z0, z1) {
  let a = -Infinity, b = Infinity;
  for (const [p, f, lo, hi] of [[px, fx, x0, x1], [pz, fz, z0, z1]]) {
    if (Math.abs(f) < 1e-9) { if (p < lo || p > hi) return null; continue; }
    let t0 = (lo - p) / f, t1 = (hi - p) / f; if (t0 > t1) [t0, t1] = [t1, t0];
    a = Math.max(a, t0); b = Math.min(b, t1);
  }
  return a <= b ? [a, b] : null;
}

// distances horizontales, le long de l'axe du châssis avant, jusqu'au côté du camion (benne et cabine) :
// tire = de l'avant des pneus avant ; bucket = de la lame, seulement si le godet est plus bas que le haut du camion
// à cet endroit (sinon il passe au-dessus) ; gap = la plus petite des deux, who = 'pneu' ou 'godet'
export function truckGaps(S, T) {
  const a = S.psi + S.gamma;
  const lip = S.bucket(1.75, -0.52), low = S.carryHeight();
  const boxes = [[...TBED.o, TBED.top], [2.2, 5.35, -1.3, 1.3, 3.1]];
  const first = (u, lanes, maxH) => {
    let best = Infinity;
    for (const w of lanes) {
      const [x, z, fx, fz] = truckLocal(T, ...S.frontPt(u, w), Math.cos(a), -Math.sin(a));
      for (const [x0, x1, z0, z1, top] of boxes) {
        if (maxH !== undefined && maxH > top + 0.02) continue;
        const r = slab(x, z, fx, fz, x0, x1, z0, z1);
        if (r && r[1] >= 0) best = Math.min(best, Math.max(0, r[0]));
      }
    }
    return best;
  };
  const tire = first(L + 0.8, [-1.4, -1.12, -0.84, 0.84, 1.12, 1.4]);
  const bucket = first(lip.x, [-1.5, -0.75, 0, 0.75, 1.5], low);
  const gap = Math.min(tire, bucket);
  return { tire, bucket, gap, who: bucket < tire ? 'godet' : 'pneu' };
}

export class BucketView {
  constructor(canvas) { this.c = canvas; }

  // full : volume du godet comble (m³)
  // name : nom du matériau dans le godet
  // front : obstacle devant le godet (frontScan) ou null
  draw(S, full, name = '', front = null) {
    const c = this.c;
    if (!c || c.offsetParent === null) return;
    const g = c.getContext('2d'), W = c.width, H = c.height, k = W / 200;
    g.clearRect(0, 0, W, H);
    // cadre fixe : de −0,35 m à 5,4 m de haut ; la roue avant à gauche, le godet, puis environ 6 m devant la lame
    const y0 = -0.35, s = (H - 4 * k) / 5.75, x0 = 1.0, AX = 14 * k;
    const X = (x) => AX + (x - x0) * s, Y = (y) => H - 2 * k - (y - y0) * s, xMax = x0 + (W - AX) / s;
    const font = (sz, wt = 700) => { g.font = `${wt} ${sz * k}px Barlow, system-ui, sans-serif`; };
    const poly = (pts, fill, stroke, lw = 1, open = false) => {
      g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y)))); if (!open) g.closePath();
      if (fill) { g.fillStyle = fill; g.fill(); }
      if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw * k; g.lineJoin = 'round'; g.stroke(); }
    };
    // échelle des hauteurs (traits fins tous les mètres)
    font(9, 600); g.textBaseline = 'middle';
    for (let m = 1; m <= 5; m++) {
      g.strokeStyle = 'rgba(255,255,255,.07)'; g.lineWidth = 1 * k;
      g.beginPath(); g.moveTo(AX, Y(m)); g.lineTo(W, Y(m)); g.stroke();
      g.fillStyle = '#8496a5'; g.textAlign = 'right'; g.fillText(`${m}`, AX - 2 * k, Y(m));
    }
    // repères : transport (40 cm) et rebord de la benne
    const mark = (y, col) => {
      g.strokeStyle = col; g.lineWidth = 1.2 * k; g.setLineDash([4 * k, 3 * k]);
      g.beginPath(); g.moveTo(AX, Y(y)); g.lineTo(W, Y(y)); g.stroke(); g.setLineDash([]);
    };
    mark(CARRY, 'rgba(201,211,221,.7)');
    mark(BED, '#ff7a70');
    // sol
    g.fillStyle = '#3a3730'; g.fillRect(0, Y(0), W, H - Y(0));
    g.strokeStyle = '#a3927a'; g.lineWidth = 1.5 * k;
    g.beginPath(); g.moveTo(0, Y(0)); g.lineTo(W, Y(0)); g.stroke();
    const lip = S.bucket(1.75, -0.52);
    if (front) this.drawFront(g, S, front, lip, { X, Y, s, k, W, H, xMax });
    // roue avant et bras de levage
    g.fillStyle = '#1d1f22'; g.strokeStyle = '#6f7a85'; g.lineWidth = 1.2 * k;
    g.beginPath(); g.arc(X(L), Y(0.8), 0.8 * s, 0, Math.PI * 2); g.fill(); g.stroke();
    g.fillStyle = '#6f7a85'; g.beginPath(); g.arc(X(L), Y(0.8), 0.28 * s, 0, Math.PI * 2); g.fill();
    const pin = S.bucket(0, 0);
    g.strokeStyle = '#e0a80d'; g.lineWidth = 6 * k; g.lineCap = 'round';
    g.beginPath(); g.moveTo(X(ARM.px), Y(ARM.py)); g.lineTo(X(pin.x), Y(pin.y)); g.stroke(); g.lineCap = 'butt';
    // godet vu à travers sa paroi latérale : fond sombre de la paroi, matériau, paroi teintée par-dessus,
    // puis le dos et le fond du godet en trait épais
    const P = (p) => { const q = S.bucket(...p); return [q.x, q.y]; };
    const inside = INSIDE.map(P), plate = SHELL.map(P);
    poly(plate, 'rgba(10,14,18,.55)');
    if (S.load > 0.02) {
      const col = S.mat && S.mat.color !== undefined ? '#' + S.mat.color.toString(16).padStart(6, '0') : '#9a8a70';
      const frac = Math.min(1.1, S.load / Math.max(0.1, full));
      const minY = Math.min(...inside.map((p) => p[1])), spill = Math.min(inside[0][1], inside[3][1]);
      if (frac >= 0.9 && spill > minY + 0.05) {
        // godet comble : tout l'intérieur, plus le dôme au-dessus de la ligne de rasage
        const a = inside[3], b = inside[0], h = 0.12 + 0.25 * Math.min(1, (frac - 0.9) / 0.2);
        const dx = b[0] - a[0], dy = b[1] - a[1], n = Math.hypot(dx, dy) || 1;
        let nx = -dy / n, ny = dx / n; if (ny < 0) { nx = -nx; ny = -ny; }
        const apex = [(a[0] + b[0]) / 2 + nx * h, (a[1] + b[1]) / 2 + ny * h];
        poly([...inside, apex], col);
      } else if (spill > minY) {
        // niveau du matériau : la surface sous le niveau est la part du godet ras (frac / 0,9) ; godet incliné
        // (déversement), le matériau qui reste se voit encore, contre la lame ou le fond
        const want = Math.min(1, frac / 0.9) * area(inside), atSpill = area(below(inside, spill));
        let lv = spill;
        if (want < atSpill) { let lo = minY, hi = spill; for (let i = 0; i < 18; i++) { const m = (lo + hi) / 2; if (area(below(inside, m)) < want) lo = m; else hi = m; } lv = hi; }
        const pts = below(inside, lv);
        if (pts.length > 2) poly(pts, col);
      }
    }
    poly(plate, 'rgba(245,196,0,.16)', 'rgba(245,196,0,.85)', 1.4);
    poly(plate, null, '#f5c400', 3.6, true);
    // fond du godet prolongé : comparer son angle avec le sol
    const heel = S.bucket(0.32, -0.45), edge = S.bucket(1.75, -0.52);
    const fx = edge.x - heel.x, fy = edge.y - heel.y, fn = Math.hypot(fx, fy) || 1;
    g.strokeStyle = 'rgba(245,196,0,.55)'; g.lineWidth = 1.2 * k; g.setLineDash([3 * k, 3 * k]);
    g.beginPath(); g.moveTo(X(edge.x), Y(edge.y)); g.lineTo(X(edge.x + fx / fn * 0.9), Y(edge.y + fy / fn * 0.9)); g.stroke(); g.setLineDash([]);
    // cote : hauteur du point le plus bas du godet
    const low = Math.min(...SHELL.slice(0, 3).map((p) => S.bucket(...p).y)), h = S.carryHeight();
    const cx = Math.max(...SHELL.map((p) => S.bucket(...p).x)) - 0.15;
    if (h > 0.08) {
      g.strokeStyle = '#cfe8f5'; g.fillStyle = '#cfe8f5'; g.lineWidth = 1.3 * k;
      g.beginPath(); g.moveTo(X(cx), Y(0)); g.lineTo(X(cx), Y(low)); g.stroke();
      for (const [y, d] of [[0, -1], [low, 1]]) {
        g.beginPath(); g.moveTo(X(cx), Y(y)); g.lineTo(X(cx) - 3.5 * k, Y(y) + d * 6 * k); g.lineTo(X(cx) + 3.5 * k, Y(y) + d * 6 * k); g.closePath(); g.fill();
      }
      font(12, 700); g.textAlign = 'right'; g.lineJoin = 'round'; g.strokeStyle = 'rgba(16,24,32,.85)'; g.lineWidth = 3 * k;
      // libellé près du godet (au plus 40 cm sous lui) : la cote de distance au camion reste libre, près du sol
      const ly = Y(Math.max(low / 2, low - 0.4));
      g.strokeText(`${nf(h)} m`, X(cx) - 4 * k, ly); g.fillText(`${nf(h)} m`, X(cx) - 4 * k, ly);
    }
    // libellés des repères, au bord droit (la roue avant et le godet sont à gauche)
    font(9, 700); g.textAlign = 'right'; g.textBaseline = 'alphabetic'; g.lineJoin = 'round';
    for (const [y, col, label] of [[CARRY, '#dfe7ee', '40 cm'], [BED, '#ff9a92', '2,45 m']]) {
      g.strokeStyle = 'rgba(16,24,32,.85)'; g.lineWidth = 3 * k; g.strokeText(label, W - 2 * k, Y(y) - 3 * k);
      g.fillStyle = col; g.fillText(label, W - 2 * k, Y(y) - 3 * k);
    }
    if (front) this.drawGap(g, S, front, lip, { X, Y, s, k, W, H, xMax });
  }

  // obstacle devant le godet, à la même échelle (l'avant à droite)
  drawFront(g, S, F, lip, { X, Y, k, xMax }) {
    const x1 = lip.x + F.d0;
    g.save();
    if (F.prof) {
      g.beginPath(); g.moveTo(X(lip.x + F.prof[0][0]), Y(0));
      for (const [d, h] of F.prof) g.lineTo(X(lip.x + d), Y(h));
      g.lineTo(X(lip.x + F.prof[F.prof.length - 1][0]), Y(0)); g.closePath();
      g.fillStyle = F.color; g.globalAlpha = 0.9; g.fill(); g.globalAlpha = 1;
      g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 1.2 * k; g.stroke();
    } else if (F.kind === 'fence') {
      const xa = X(x1), xb = Math.min(X(xMax), xa + 10 * k);
      g.strokeStyle = F.color; g.lineWidth = 2 * k;
      g.beginPath(); g.moveTo(xa, Y(0)); g.lineTo(xa, Y(F.top)); g.lineTo(xb, Y(F.top)); g.stroke();
      g.lineWidth = 0.8 * k; g.globalAlpha = 0.6;
      for (let y = 0.25; y < F.top; y += 0.3) { g.beginPath(); g.moveTo(xa, Y(y)); g.lineTo(xb, Y(y + 0.2)); g.stroke(); }
      g.globalAlpha = 1;
    } else if (F.kind === 'ped') {
      const cx = X(x1 + 0.2), r = 0.13 * (Y(0) - Y(1));
      g.fillStyle = F.color; g.strokeStyle = '#111'; g.lineWidth = 1 * k;
      g.beginPath(); g.arc(cx, Y(1.62), r, 0, Math.PI * 2); g.fill(); g.stroke();
      g.fillRect(cx - r * 0.9, Y(1.45), r * 1.8, Y(0.85) - Y(1.45));
      g.fillStyle = '#2a3440'; g.fillRect(cx - r * 0.8, Y(0.85), r * 1.6, Y(0) - Y(0.85));
    } else if (F.kind === 'cone') {
      const cx = X(x1 + 0.15), w = Y(0) - Y(0.18);
      g.fillStyle = F.color; g.beginPath(); g.moveTo(cx - w, Y(0)); g.lineTo(cx, Y(F.top)); g.lineTo(cx + w, Y(0)); g.closePath(); g.fill();
    } else if (F.kind === 'truck' && F.T) {
      this.drawTruck(g, S, F.T, lip, { X, Y, k });
    } else {
      const xa = X(x1), xb = Math.min(X(xMax), X(x1 + F.depth));
      g.fillStyle = F.color; g.globalAlpha = 0.85; g.fillRect(xa, Y(F.top), xb - xa, Y(F.base) - Y(F.top)); g.globalAlpha = 1;
      g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 1 * k; g.strokeRect(xa, Y(F.top), xb - xa, Y(F.base) - Y(F.top));
      if (F.edge) { g.strokeStyle = F.edge; g.lineWidth = 2.4 * k; g.beginPath(); g.moveTo(xa, Y(F.top)); g.lineTo(xb, Y(F.top)); g.stroke(); }
    }
    g.restore();
  }

  // Camion dans le plan vertical de l'axe du chargeur (demande 228). d = distance le long de l'axe du châssis
  // avant depuis la lame. L'avant du chargeur est à droite de l'écran : on regarde donc le côté DROIT du chargeur,
  // et profondeur > 0 = vers la droite du chargeur = vers celui qui regarde.
  // Machines perpendiculaires : on voit le camion de l'arrière (ou de l'avant) : pneus jumelés vus de face
  // (rectangles), benne en coupe. Machines parallèles : pneus vus de côté (cercles).
  // La benne est coupée par le plan (parois, fond, matériau) ; les roues et les longerons, plus bas que la benne,
  // sont tous dessinés (les plus loin en pâle) ; la cabine et le capot devant le plan sont omis (ils cacheraient la
  // coupe). Avant la demande 228, la benne venait d'un balayage limité à 4 m et coupé au bord du cadre : sa
  // longueur dessinée changeait en approchant. Ici tout vient de la géométrie du camion : échelle fixe.
  drawTruck(g, S, T, lip, { X, Y, k }) {
    const a = S.psi + S.gamma;
    const [px, pz, fx, fz] = truckLocal(T, ...S.frontPt(lip.x, 0), Math.cos(a), -Math.sin(a)), rx = -fz, rz = fx;
    const sink = T.sink || 0, c = Math.abs(fx), sn = Math.abs(fz);   // c = |cos| de l'angle entre l'axe du camion et celui du chargeur
    const D = (d) => X(lip.x + d);
    // projection d'un rectangle du camion sur l'axe du chargeur : [d min, d max] et profondeur du centre
    const proj = (x0, x1, z0, z1) => {
      const ds = [[x0, z0], [x1, z0], [x0, z1], [x1, z1]].map(([x, z]) => (x - px) * fx + (z - pz) * fz);
      return { d0: Math.min(...ds), d1: Math.max(...ds), depth: ((x0 + x1) / 2 - px) * rx + ((z0 + z1) / 2 - pz) * rz };
    };
    const rect = (d0, d1, y0, y1, fill, alpha, stroke) => {
      g.globalAlpha = alpha; g.fillStyle = fill; g.fillRect(D(d0), Y(y1), D(d1) - D(d0), Y(y0) - Y(y1));
      if (stroke) { g.strokeStyle = stroke; g.lineWidth = 1 * k; g.strokeRect(D(d0), Y(y1), D(d1) - D(d0), Y(y0) - Y(y1)); }
      g.globalAlpha = 1;
    };
    // pneu : vu de face (rectangle) quand les machines sont perpendiculaires, de côté (cercle) quand elles sont parallèles
    const tire = (cx, cz, alpha) => {
      const P = proj(cx, cx, cz, cz), hw = TIRE_R * c + TIRE_W / 2 * sn, x0 = D(P.d0 - hw), x1 = D(P.d0 + hw);
      const rr = Math.min((x1 - x0) / 2, (Y(0) - Y(2 * TIRE_R)) / 2) * Math.min(1, c * 1.15 + 0.12);
      g.globalAlpha = alpha; g.fillStyle = '#1d1f22'; g.strokeStyle = '#7d8893'; g.lineWidth = 1 * k;
      g.beginPath();
      if (g.roundRect) g.roundRect(x0, Y(2 * TIRE_R), x1 - x0, Y(0) - Y(2 * TIRE_R), rr); else g.rect(x0, Y(2 * TIRE_R), x1 - x0, Y(0) - Y(2 * TIRE_R));
      g.fill(); g.stroke();
      if (c > 0.5) { g.fillStyle = '#9aa3ab'; g.beginPath(); g.ellipse((x0 + x1) / 2, Y(TIRE_R), 0.28 * s1 * c, 0.28 * s1, 0, 0, Math.PI * 2); g.fill(); }
      g.globalAlpha = 1;
    };
    const s1 = Y(0) - Y(1);
    const items = [];
    for (const [x, z] of TRUCK_TIRES) {
      const cut = slab(px, pz, fx, fz, x - TIRE_R, x + TIRE_R, z - TIRE_W / 2, z + TIRE_W / 2);
      items.push({ depth: proj(x, x, z, z).depth, cut: !!cut, low: true, draw: (al) => tire(x, z, al) });
    }
    for (const [x0, x1, z0, z1, y0, y1, col] of TRUCK_PARTS) {
      const P = proj(x0, x1, z0, z1), cut = slab(px, pz, fx, fz, x0, x1, z0, z1);
      items.push({ depth: P.depth, cut: !!cut, low: y1 < TBED.y0, draw: (al) => (cut ? rect(cut[0], cut[1], y0 - sink, y1 - sink, col, al, 'rgba(255,255,255,.55)') : rect(P.d0, P.d1, y0 - sink, y1 - sink, col, al)) });
    }
    // derrière le plan d'abord (du plus loin au plus proche, en pâle), puis la benne, puis ce que le plan coupe,
    // puis les roues devant le plan (sous la benne : elles ne cachent pas la coupe)
    for (const it of items.filter((q) => !q.cut && q.depth < 0).sort((p, q) => p.depth - q.depth)) it.draw(0.5);
    // benne : coupe (parois, fond, matériau) ou, si le plan ne la coupe pas, sa projection
    const o = slab(px, pz, fx, fz, ...TBED.o), i = slab(px, pz, fx, fz, ...TBED.i), y0 = TBED.y0 - sink, fl = TBED.floor - sink, top = TBED.top - sink;
    if (o) {
      if (i) {
        // intérieur de la benne vu derrière la coupe (paroi du fond), puis le matériau
        rect(i[0], i[1], fl, top, '#5e1a16', 0.9);
        if (T.load && T.load.visible) {
          const col = '#' + T.load.material.color.getHexString();
          rect(i[0], i[1], fl, fl + T.load.scale.y, col, 1);
        }
        for (const [d0, d1] of [[o[0], i[0]], [i[1], o[1]]]) rect(d0, d1, y0, top, '#b8332b', 1, 'rgba(255,255,255,.7)');
        rect(i[0], i[1], y0, fl, '#b8332b', 1, 'rgba(255,255,255,.7)');
        g.strokeStyle = '#ff7a70'; g.lineWidth = 2.4 * k;
        for (const d of [o[0], i[1]]) { g.beginPath(); g.moveTo(D(d), Y(top)); g.lineTo(D(d + (d === o[0] ? i[0] - o[0] : o[1] - i[1])), Y(top)); g.stroke(); }
      } else rect(o[0], o[1], y0, top, '#b8332b', 1, 'rgba(255,255,255,.7)');
    } else {
      const P = proj(TBED.o[0], TBED.o[1], TBED.o[2], TBED.o[3]);
      rect(P.d0, P.d1, y0, top, '#b8332b', 0.55);
    }
    for (const it of items.filter((q) => q.cut)) it.draw(1);
    for (const it of items.filter((q) => !q.cut && q.depth >= 0 && q.low).sort((p, q) => p.depth - q.depth)) it.draw(1);
  }

  // distance pneu ou godet ↔ camion (demande 229) : bande au sol, verte, jaune ou rouge, de l'avant des pneus au
  // camion, et cote à la hauteur de ce qui touchera le premier (godet bas : à la hauteur de la lame)
  drawTruckGap(g, S, F, lip, { X, Y, k, W }) {
    const G = F.gaps; if (!G || !isFinite(G.gap)) return;
    const lv = gapLevel(G.gap), col = GAP_COL[lv], tf = L + 0.8;
    const font = (sz, wt = 800) => { g.font = `${wt} ${sz * k}px Barlow, system-ui, sans-serif`; };
    const outlined = (t, x, y, cl, al = 'center') => { g.textAlign = al; g.strokeStyle = 'rgba(16,24,32,.9)'; g.lineWidth = 3.2 * k; g.strokeText(t, x, y); g.fillStyle = cl; g.fillText(t, x, y); };
    g.save(); g.lineJoin = 'round';
    // bande au sol, de l'avant des pneus au camion
    if (isFinite(G.tire)) {
      const xa = X(tf), xb = Math.min(W, X(tf + G.tire));
      g.globalAlpha = 0.85; g.fillStyle = col; g.fillRect(xa, Y(-0.02), Math.max(2 * k, xb - xa), Y(-0.24) - Y(-0.02)); g.globalAlpha = 1;
    }
    // cote : de ce qui touchera le premier jusqu'au camion
    const godet = G.who === 'godet', u0 = godet ? lip.x : tf, yy = godet ? Y(Math.max(0.15, lip.y)) : Y(0.32);
    const xa = X(u0), xb = Math.min(W - 2 * k, X(u0 + G.gap));
    g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 1.6 * k;
    if (xb - xa > 3 * k) {
      g.beginPath(); g.moveTo(xa, yy); g.lineTo(xb, yy); g.stroke();
      const head = (x, d) => { g.beginPath(); g.moveTo(x, yy); g.lineTo(x - d * 6 * k, yy - 3.5 * k); g.lineTo(x - d * 6 * k, yy + 3.5 * k); g.closePath(); g.fill(); };
      if (xb - xa > 14 * k) { head(xb, 1); head(xa, -1); }
    }
    font(13);
    const tx = Math.min(W - 34 * k, Math.max(xa + 30 * k, (xa + xb) / 2));
    outlined(G.gap < 0.05 ? 'Contact' : `${nf(G.gap)} m`, tx, yy - 5 * k, col);
    font(10, 800);
    outlined(`${godet ? 'Godet' : 'Pneu'} · ${GAP_WORD[lv]}`, tx, yy + 11 * k, col);
    g.restore();
  }

  // cote horizontale : de la lame du godet à l'obstacle, à la hauteur de la lame ; nom de l'obstacle
  drawGap(g, S, F, lip, { X, Y, k, W, xMax }) {
    const font = (sz, wt = 800) => { g.font = `${wt} ${sz * k}px Barlow, system-ui, sans-serif`; };
    const xl = X(lip.x), x1 = X(Math.min(lip.x + F.gap, xMax)), off = lip.x + F.gap > xMax;
    const yy = Y(Math.max(0.15, lip.y)), truck = F.kind === 'truck' && F.gaps;
    const objTop = truck ? 3.0 : F.prof ? Math.max(...F.prof.map((p) => p[1])) : F.top;
    // tas : on y entre, pas de couleur d'alerte ; autres obstacles : mêmes seuils que le camion
    const near = F.kind === 'pile' ? '#cfe8f5' : GAP_COL[gapLevel(F.gap)];
    g.save(); g.lineJoin = 'round';
    const outlined = (t, x, y, col, al = 'center') => { g.textAlign = al; g.strokeStyle = 'rgba(16,24,32,.9)'; g.lineWidth = 3.2 * k; g.strokeText(t, x, y); g.fillStyle = col; g.fillText(t, x, y); };
    if (truck) this.drawTruckGap(g, S, F, lip, { X, Y, k, W });
    else if (F.gap >= 0.05) {
      // repère vertical pointillé sur la face de l'obstacle, jusqu'à la hauteur de la lame
      g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 1 * k; g.setLineDash([2.5 * k, 2.5 * k]);
      g.beginPath(); g.moveTo(x1, Y(0)); g.lineTo(x1, yy); g.stroke(); g.setLineDash([]);
      g.strokeStyle = near; g.fillStyle = near; g.lineWidth = 1.6 * k;
      g.beginPath(); g.moveTo(xl, yy); g.lineTo(x1, yy); g.stroke();
      const head = (x, d) => { g.beginPath(); g.moveTo(x, yy); g.lineTo(x - d * 6 * k, yy - 3.5 * k); g.lineTo(x - d * 6 * k, yy + 3.5 * k); g.closePath(); g.fill(); };
      if (x1 - xl > 14 * k) { head(x1, off ? 1 : 1); head(xl, -1); }
      font(13);
      outlined(`${off ? '> ' : ''}${nf(F.gap)} m`, Math.min(W - 26 * k, Math.max(xl + 22 * k, (xl + x1) / 2)), yy - 4 * k, near);
    } else {
      font(11.5);
      outlined(F.over ? 'Sous le godet' : 'Contact', Math.min(W - 40 * k, xl + 30 * k), yy - 5 * k, F.over ? '#8df0b5' : '#ff7a70');
    }
    // nom de l'obstacle, au-dessus de lui (dans le cadre)
    font(10, 700);
    // camion : à droite du trait de la hauteur du godet (sinon les deux libellés se touchent)
    const cote = X(Math.max(...SHELL.map((p) => S.bucket(...p).x)) - 0.15) + 4 * k;
    const nx = Math.min(W - 3 * k, truck ? Math.max(X(L + 0.8 + F.gaps.tire) + 2 * k, cote) : Math.max(x1 + 2 * k, xl)), ny = Math.max(12 * k, Y(objTop) - 4 * k);
    const label = truck ? 'Camion' : F.name;
    g.textAlign = 'left';
    const tw = g.measureText(label).width;
    outlined(label, Math.min(nx, W - tw - 3 * k), ny, '#ffffff', 'left');
    g.restore();
  }
}
