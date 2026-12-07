// Simulateur de conduite : vue de côté simplifiée du godet (section « Godet » du tableau de bord).
// L'avant est à droite. On voit le sol, la roue avant, le bras de levage et le godet à sa vraie position :
// hauteur au-dessus du sol, angle (cavé, à plat, lame vers le bas) et matériau dans le godet.
// Repères : 40 cm (transport) et rebord de la benne (2,45 m). Une cote donne la hauteur du point le plus bas.
import { ARM } from './loader.js';
import { L } from './sim-balance.js';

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
  else if (deg > 15) txt = 'cavé';
  else if (deg > 4) txt = 'un peu cavé';
  else if (deg >= -4) txt = low ? 'à plat au sol' : 'à plat';
  else txt = low ? 'lame vers le bas' : 'déversé';
  return { deg, txt, kind: S.inPile ? 'pile' : deg > 4 ? 'curl' : deg >= -4 ? 'flat' : 'dump' };
}

export class BucketView {
  constructor(canvas) { this.c = canvas; }

  // full : volume du godet comble (m³)
  // name : nom du matériau dans le godet
  draw(S, full, name = '') {
    const c = this.c;
    if (!c || c.offsetParent === null) return;
    const g = c.getContext('2d'), W = c.width, H = c.height, k = W / 200;
    g.clearRect(0, 0, W, H);
    // cadre fixe : de −0,3 m à 5,4 m de haut ; la roue avant à gauche, le godet à droite
    const y0 = -0.35, s = (H - 4 * k) / 5.75, x0 = 0.95;
    const X = (x) => 26 * k + (x - x0) * s, Y = (y) => H - 2 * k - (y - y0) * s;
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
      g.beginPath(); g.moveTo(24 * k, Y(m)); g.lineTo(W, Y(m)); g.stroke();
      g.fillStyle = '#8496a5'; g.textAlign = 'right'; g.fillText(`${m} m`, 21 * k, Y(m));
    }
    // repères : transport (40 cm) et rebord de la benne
    const mark = (y, col) => {
      g.strokeStyle = col; g.lineWidth = 1.2 * k; g.setLineDash([4 * k, 3 * k]);
      g.beginPath(); g.moveTo(24 * k, Y(y)); g.lineTo(W, Y(y)); g.stroke(); g.setLineDash([]);
    };
    mark(CARRY, 'rgba(201,211,221,.7)');
    mark(BED, '#ff7a70');
    // sol
    g.fillStyle = '#3a3730'; g.fillRect(0, Y(0), W, H - Y(0));
    g.strokeStyle = '#a3927a'; g.lineWidth = 1.5 * k;
    g.beginPath(); g.moveTo(0, Y(0)); g.lineTo(W, Y(0)); g.stroke();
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
    let matPt = null;
    if (S.load > 0.02) { const lv = Math.min(...inside.map((p) => p[1])); matPt = [inside.reduce((a, p) => a + p[0], 0) / 4, lv + 0.12]; }
    poly(plate, 'rgba(245,196,0,.16)', 'rgba(245,196,0,.85)', 1.4);
    poly(plate, null, '#f5c400', 3.6, true);
    // fond du godet prolongé : comparer son angle avec le sol
    const heel = S.bucket(0.32, -0.45), edge = S.bucket(1.75, -0.52);
    const fx = edge.x - heel.x, fy = edge.y - heel.y, fn = Math.hypot(fx, fy) || 1;
    g.strokeStyle = 'rgba(245,196,0,.55)'; g.lineWidth = 1.2 * k; g.setLineDash([3 * k, 3 * k]);
    g.beginPath(); g.moveTo(X(edge.x), Y(edge.y)); g.lineTo(X(edge.x + fx / fn * 0.9), Y(edge.y + fy / fn * 0.9)); g.stroke(); g.setLineDash([]);
    // cote : hauteur du point le plus bas du godet
    const low = Math.min(...SHELL.slice(0, 3).map((p) => S.bucket(...p).y)), h = S.carryHeight();
    const cx = Math.min(Math.max(...SHELL.map((p) => S.bucket(...p).x)) + 0.3, x0 + (W - 62 * k) / s);
    if (h > 0.08) {
      g.strokeStyle = '#cfe8f5'; g.fillStyle = '#cfe8f5'; g.lineWidth = 1.3 * k;
      g.beginPath(); g.moveTo(X(cx), Y(0)); g.lineTo(X(cx), Y(low)); g.stroke();
      for (const [y, d] of [[0, -1], [low, 1]]) {
        g.beginPath(); g.moveTo(X(cx), Y(y)); g.lineTo(X(cx) - 3.5 * k, Y(y) + d * 6 * k); g.lineTo(X(cx) + 3.5 * k, Y(y) + d * 6 * k); g.closePath(); g.fill();
      }
      font(13, 700); g.textAlign = 'left'; g.fillText(`${nf(h)} m`, X(cx) + 4 * k, Y(low / 2));
    }
    // nom du matériau, avec une flèche vers le contenu du godet
    if (matPt && name) {
      font(12, 800); g.textAlign = 'right'; g.textBaseline = 'top';
      const tx = W - 4 * k, ty = 4 * k, tw = g.measureText(name).width;
      g.strokeStyle = 'rgba(16,24,32,.9)'; g.lineWidth = 3 * k; g.lineJoin = 'round'; g.strokeText(name, tx, ty);
      g.fillStyle = '#fff'; g.fillText(name, tx, ty);
      const ax = tx - tw / 2, ay = ty + 15 * k, bx = X(matPt[0]), by = Y(matPt[1]);
      const n = Math.hypot(bx - ax, by - ay) || 1, ux = (bx - ax) / n, uy = (by - ay) / n;
      g.strokeStyle = '#fff'; g.fillStyle = '#fff'; g.lineWidth = 1.6 * k;
      g.beginPath(); g.moveTo(ax, ay); g.lineTo(bx - ux * 6 * k, by - uy * 6 * k); g.stroke();
      g.beginPath(); g.moveTo(bx, by); g.lineTo(bx - ux * 7 * k - uy * 3.5 * k, by - uy * 7 * k + ux * 3.5 * k); g.lineTo(bx - ux * 7 * k + uy * 3.5 * k, by - uy * 7 * k - ux * 3.5 * k); g.closePath(); g.fill();
    }
    font(9, 700); g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.lineJoin = 'round';
    for (const [y, col, label] of [[CARRY, '#dfe7ee', '40 cm'], [BED, '#ff9a92', 'Benne 2,45 m']]) {
      g.strokeStyle = 'rgba(16,24,32,.85)'; g.lineWidth = 3 * k; g.strokeText(label, 26 * k, Y(y) - 3 * k);
      g.fillStyle = col; g.fillText(label, 26 * k, Y(y) - 3 * k);
    }
  }
}
