// Simulateur de conduite : panneau « Données » (lecture technique de l'équilibre).
// Charge sur chaque roue, vue de dessus (avant en haut), et mesures : essieux, centre de gravité, réserve
// avant le basculement, marge sur le côté, freinage, virage, pente.
//
// Répartition des charges : le chargeur repose sur trois appuis, les deux roues avant et le pivot de l'essieu
// arrière (essieu oscillant). Le poids, déplacé par l'inertie (freinage, pente, force centrifuge), se partage
// entre ces trois appuis selon la position du centre de gravité dans le triangle (coordonnées barycentriques).
// Le pivot porte la charge de l'essieu arrière : elle se partage toujours moitié-moitié entre les deux roues
// arrière. Sur le côté, ce sont donc les roues avant qui se chargent et se déchargent.
import { L, rot } from './sim-balance.js';
import { riskColor } from './sim-balance-view.js';

const nf = (n, d = 1) => n.toLocaleString('fr-CA', { minimumFractionDigits: d, maximumFractionDigits: d });

// coordonnées barycentriques de q dans le triangle (a, b, c)
function bary(q, a, b, c) {
  const det = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1]);
  const la = ((b[1] - c[1]) * (q[0] - c[0]) + (c[0] - b[0]) * (q[1] - c[1])) / det;
  const lb = ((c[1] - a[1]) * (q[0] - c[0]) + (a[0] - c[0]) * (q[1] - c[1])) / det;
  return [la, lb, 1 - la - lb];
}

// charges (kg) : roues avant gauche et droite, roues arrière gauche et droite ; lift : roue qui décolle
export function wheelLoads(b) {
  const T = b.tri, [fl, fr, p] = bary(b.eff, T.fl, T.fr, T.p);
  const m = b.Mt;
  // z positif = droite de l'opérateur : T.fl est en z négatif (gauche)
  const w = { avG: fl * m, avD: fr * m, arG: p * m / 2, arD: p * m / 2 };
  return { w, lift: { avG: fl < 0, avD: fr < 0, ar: p < 0 } };
}

export class DataPanel {
  // ref : charge d'une roue avant à la charge nominale du godet, godet en transport (pneu jaune puis rouge
  // au-delà) ; charge d'une roue arrière du chargeur vide (pneu gris sous 25 % : presque soulevée)
  constructor(root, ref) {
    this.root = root; this.ref = ref;
    this.c = root.querySelector('canvas');
    this.cells = {};
    for (const el of root.querySelectorAll('[data-v]')) this.cells[el.dataset.v] = el;
    this.sm = null; this.t = 0;
  }

  draw(S) {
    if (this.root.offsetParent === null) return;
    const b = S.bal;
    if (!b) return;
    const { w, lift } = wheelLoads(b);
    // valeurs lissées (lecture stable)
    const now = performance.now(), dt = Math.min(0.1, (now - (this.t || now)) / 1000); this.t = now;
    const sm = this.sm || (this.sm = { ...w }), al = 1 - Math.exp(-dt / 0.15);
    for (const k in w) sm[k] += (w[k] - sm[k]) * al;
    this.canvas(S, b, sm, lift);
    this.table(S, b, sm);
  }

  // même lecture que la jauge « transfert de masse » du chariot élévateur : triangle de stabilité, pneus
  // colorés selon la charge (vert, jaune, rouge ; gris pointillé : roue presque soulevée), part du poids
  // sur chaque roue, cercle pointillé = centre de gravité au repos, flèche = déplacement par l'inertie
  canvas(S, b, w, lift) {
    const c = this.c, g = c.getContext('2d'), W = c.width, H = c.height, k = W / 240;
    g.clearRect(0, 0, W, H);
    const gam = S.gamma, s = 22 * k, ox = W / 2, oy = 12 * k + 4.6 * s;
    // comme le vrai chargeur : chaque châssis pivote de la moitié de l'articulation, en sens contraires
    // (l'avant reste en haut du schéma) ; les roues arrière tournent donc aussi
    const P = (x, z) => { const [a, bb] = rot(x, z, -gam / 2); return [ox + bb * s, oy - a * s]; };
    const path = (pts, fill, stroke, lw = 1) => { g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(...P(...p)) : g.moveTo(...P(...p)))); g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw * k; g.stroke(); } };
    const font = (sz, wt = 700) => { g.font = `${wt} ${sz * k}px Barlow, system-ui, sans-serif`; };
    const now = performance.now(), blink = Math.floor(now / 250) % 2 === 0;
    const risk = Math.max(S.stab.front, S.stab.side), col = riskColor(risk);
    // silhouette (repère) : châssis arrière, châssis avant et godet
    path([[-3.4, -1.0], [0, -0.9], [0, 0.9], [-3.4, 1.0]], null, 'rgba(255,255,255,.14)', 1.2);
    path([[0, -0.75], [2.4, -1.0], [2.4, 1.0], [0, 0.75]].map(([u, v]) => rot(u, v, gam)), null, 'rgba(255,255,255,.14)', 1.2);
    const edge = S.bucket(1.75, -0.52).x;
    path([[edge - 1.2, -1.5], [edge, -1.5], [edge, 1.5], [edge - 1.2, 1.5]].map(([u, v]) => rot(u, v, gam)), 'rgba(255,255,255,.08)', 'rgba(255,255,255,.18)', 1);
    // essieu arrière oscillant : poutre et pivot central
    g.strokeStyle = 'rgba(255,255,255,.3)'; g.lineWidth = 2 * k;
    g.beginPath(); g.moveTo(...P(-L, -1.12)); g.lineTo(...P(-L, 1.12)); g.stroke();
    // triangle de stabilité
    const T = b.tri;
    path([T.fl, T.fr, T.p], risk > 0.85 ? 'rgba(255,90,78,.16)' : 'rgba(52,208,122,.10)', risk > 0.85 ? '#ff5a4e' : 'rgba(52,208,122,.95)', 1.6);
    g.fillStyle = '#c9d3dd'; g.beginPath(); g.arc(...P(...T.p), 2.4 * k, 0, Math.PI * 2); g.fill();
    // roues
    const total = b.Mt, ref = this.ref;
    const wheels = [
      { key: 'avG', u: L, v: -1.12, front: true, side: -1 },
      { key: 'avD', u: L, v: 1.12, front: true, side: 1 },
      { key: 'arG', u: -L, v: -1.12, front: false, side: -1 },
      { key: 'arD', u: -L, v: 1.12, front: false, side: 1 },
    ];
    g.textBaseline = 'middle';
    for (const wh of wheels) {
      const kg = Math.max(0, w[wh.key]), n = kg / (wh.front ? ref.front : ref.rear);
      const light = wh.front ? kg / total < 0.03 : n < 0.25;
      const c0 = light ? '#6b7480' : wh.front ? (n > 0.95 ? '#ff5a4e' : n > 0.7 ? '#f5b800' : '#34d07a') : '#34d07a';
      const tr = (a, bb) => (wh.front ? rot(a, bb, gam) : [a, bb]);
      const tire = [[wh.u - 0.8, wh.v - 0.3], [wh.u + 0.8, wh.v - 0.3], [wh.u + 0.8, wh.v + 0.3], [wh.u - 0.8, wh.v + 0.3]].map(([a, bb]) => tr(a, bb));
      g.globalAlpha = light ? 0.55 : 1; path(tire, c0); g.globalAlpha = 1;
      // crampons
      g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1 * k;
      for (let q = -0.6; q <= 0.61; q += 0.3) { g.beginPath(); g.moveTo(...P(...tr(wh.u + q, wh.v - 0.24))); g.lineTo(...P(...tr(wh.u + q, wh.v + 0.24))); g.stroke(); }
      if (light) g.setLineDash([3 * k, 2.5 * k]);
      path(tire, null, light ? (blink ? '#ffffff' : 'rgba(255,255,255,.2)') : '#0d1116', light ? 1.5 : 1);
      g.setLineDash([]);
      const [tx, ty] = P(...tr(wh.u, wh.v + wh.side * 0.48));
      g.textAlign = wh.side < 0 ? 'right' : 'left';
      font(11); g.fillStyle = light ? '#c9d3dd' : c0;
      g.fillText(`${Math.round(kg / total * 100)} %`, tx, ty - 5 * k);
      font(9, 600); g.fillStyle = '#dfe7ee';
      g.fillText(`${nf(kg / 1000)} t`, tx, ty + 6 * k);
    }
    g.textBaseline = 'alphabetic'; g.textAlign = 'left';
    // centre de gravité au repos (cercle pointillé), flèche de l'inertie et point effectif
    const [sx, sz] = P(b.cg.x, b.cg.z), [ex, ez] = P(...b.eff);
    g.setLineDash([2.5 * k, 2.5 * k]); g.strokeStyle = 'rgba(220,228,236,.8)'; g.lineWidth = 1.2 * k;
    g.beginPath(); g.arc(sx, sz, 4.5 * k, 0, Math.PI * 2); g.stroke(); g.setLineDash([]);
    const D = Math.hypot(ex - sx, ez - sz);
    if (D > 7 * k) {
      const ux = (ex - sx) / D, uz = (ez - sz) / D;
      g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 2.2 * k;
      g.beginPath(); g.moveTo(sx, sz); g.lineTo(ex - ux * 8 * k, ez - uz * 8 * k); g.stroke();
      g.beginPath(); g.moveTo(ex - ux, ez - uz); g.lineTo(ex - ux * 9 * k - uz * 4.5 * k, ez - uz * 9 * k + ux * 4.5 * k); g.lineTo(ex - ux * 9 * k + uz * 4.5 * k, ez - uz * 9 * k - ux * 4.5 * k); g.closePath(); g.fill();
    }
    g.fillStyle = col; g.globalAlpha = 0.25 + 0.25 * Math.min(1, risk);
    g.beginPath(); g.arc(ex, ez, (8 + 7 * Math.min(1, risk)) * k, 0, Math.PI * 2); g.fill(); g.globalAlpha = 1;
    g.fillStyle = col; g.strokeStyle = '#111'; g.lineWidth = 1.2 * k;
    g.beginPath(); g.arc(ex, ez, 4 * k, 0, Math.PI * 2); g.fill(); g.stroke();
    font(8, 600); g.fillStyle = '#9fb0bd'; g.textAlign = 'center';
    g.fillText('AVANT', ox, 9 * k);
    g.fillText('Pivot de l\'essieu arrière oscillant', ox, H - 3 * k);
    g.textAlign = 'left';
  }

  table(S, b, w) {
    const set = (k, v) => { const el = this.cells[k]; if (el && el.textContent !== v) el.textContent = v; };
    const t = (kg) => `${nf(kg / 1000)} t`;
    const av = Math.max(0, w.avG) + Math.max(0, w.avD), ar = Math.max(0, w.arG) + Math.max(0, w.arD), tot = Math.max(1, av + ar);
    set('mt', t(b.Mt));
    set('av', `${t(av)} · ${Math.round(av / tot * 100)} %`);
    set('ar', `${t(ar)} · ${Math.round(ar / tot * 100)} %`);
    set('gd', `${t(w.avG)} / ${t(w.avD)}`);
    const d = L - b.uEff;
    set('cgx', d >= 0 ? `${nf(d, 2)} m derrière l'essieu avant` : `${nf(-d, 2)} m devant l'essieu avant`);
    set('cgh', `${nf(b.cg.h, 2)} m`);
    // réserve : masse de plus dans le godet, à la même position, avant que l'arrière décolle
    const arm = b.load.u - L, used = b.front * b.hold;
    set('res', arm > 0.05 ? (b.front >= 1 ? 'aucune' : `${t(Math.max(0, (b.hold - used) / arm))}`) : '—');
    set('side', b.sideMargin > 0 ? `${nf(b.sideMargin * 100, 0)} cm` : 'aucune');
    set('acc', `${nf(Math.max(0, S.aLong) / 9.81, 2)} g · ${nf(Math.abs(S.aLat) / 9.81, 2)} g`);
    set('pente', `${nf(Math.abs(Math.tan(S.pitch)) * 100, 0)} %`);
    set('art', `${nf(Math.abs(S.gamma) * 180 / Math.PI, 0)}°${Math.abs(S.gamma) > 0.02 ? (S.gamma > 0 ? ' à gauche' : ' à droite') : ''}`);
  }

  reset() { this.sm = null; }
}
