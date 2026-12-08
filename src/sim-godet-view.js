// Simulateur de conduite : vue de côté simplifiée du godet (section « Godet » du tableau de bord).
// L'avant est à droite. On voit le sol, la roue avant, le bras de levage et le godet à sa vraie position :
// hauteur au-dessus du sol, angle (cavé, à plat, lame vers le bas) et matériau dans le godet.
// Repères : 40 cm (transport) et rebord de la benne (2,45 m). Une cote donne la hauteur du point le plus bas.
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
  else if (deg > 15) txt = 'cavé';
  else if (deg > 4) txt = 'un peu cavé';
  else if (deg >= -4) txt = low ? 'à plat au sol' : 'à plat';
  else txt = low ? 'lame vers le bas' : 'déversé';
  return { deg, txt, kind: S.inPile ? 'pile' : deg > 4 ? 'curl' : deg >= -4 ? 'flat' : 'dump' };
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
      g.strokeText(`${nf(h)} m`, X(cx) - 4 * k, Y(low / 2)); g.fillText(`${nf(h)} m`, X(cx) - 4 * k, Y(low / 2));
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
    } else {
      const xa = X(x1), xb = Math.min(X(xMax), X(x1 + F.depth));
      g.fillStyle = F.color; g.globalAlpha = 0.85; g.fillRect(xa, Y(F.top), xb - xa, Y(F.base) - Y(F.top)); g.globalAlpha = 1;
      g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 1 * k; g.strokeRect(xa, Y(F.top), xb - xa, Y(F.base) - Y(F.top));
      if (F.edge) { g.strokeStyle = F.edge; g.lineWidth = 2.4 * k; g.beginPath(); g.moveTo(xa, Y(F.top)); g.lineTo(xb, Y(F.top)); g.stroke(); }
      if (F.kind === 'truck' && F.base > 0.4) {
        // roues du camion sous la benne
        g.fillStyle = '#1d1f22'; g.strokeStyle = '#6f7a85';
        for (const t of [0.35, 0.75]) { const wx = xa + (xb - xa) * t, r = (Y(0) - Y(0.5)); g.beginPath(); g.arc(wx, Y(0.5), r, 0, Math.PI * 2); g.fill(); g.stroke(); }
      }
    }
    g.restore();
  }

  // cote horizontale : de la lame du godet à l'obstacle, à la hauteur de la lame ; nom de l'obstacle
  drawGap(g, S, F, lip, { X, Y, k, W, xMax }) {
    const font = (sz, wt = 800) => { g.font = `${wt} ${sz * k}px Barlow, system-ui, sans-serif`; };
    const xl = X(lip.x), x1 = X(Math.min(lip.x + F.gap, xMax)), off = lip.x + F.gap > xMax;
    const yy = Y(Math.max(0.15, lip.y)), objTop = F.prof ? Math.max(...F.prof.map((p) => p[1])) : F.top;
    const near = F.gap < 1 ? '#ff7a70' : F.gap < 2.5 ? '#ffd36b' : '#8df0b5';
    g.save(); g.lineJoin = 'round';
    const outlined = (t, x, y, col, al = 'center') => { g.textAlign = al; g.strokeStyle = 'rgba(16,24,32,.9)'; g.lineWidth = 3.2 * k; g.strokeText(t, x, y); g.fillStyle = col; g.fillText(t, x, y); };
    if (F.gap >= 0.05) {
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
    const nx = Math.min(W - 3 * k, Math.max(x1 + 2 * k, xl)), ny = Math.max(12 * k, Y(objTop) - 4 * k);
    const label = F.name;
    g.textAlign = 'left';
    const tw = g.measureText(label).width;
    outlined(label, Math.min(nx, W - tw - 3 * k), ny, '#ffffff', 'left');
    g.restore();
  }
}
