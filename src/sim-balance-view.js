// Simulateur de conduite : schéma « Équilibre » du tableau de bord (comme le chariot élévateur).
// À gauche, vue de côté (l'avant à droite) : roues, essieu avant (ligne de basculement vers l'avant), centre de
// gravité de la machine, de la charge du godet et centre de gravité combiné. À droite, vue de dessus (l'avant
// en haut) : triangle de stabilité (deux roues avant et axe d'oscillation de l'essieu arrière) et centre de
// gravité combiné, déplacé par l'articulation, le freinage, la pente et la force centrifuge.
// Le point glisse (position lissée), laisse une trace de 3 s et part du repère « à vide » (cercle pointillé).
import { BALANCE } from './sim-physics.js';
import { L, rot } from './sim-balance.js';

const nf = (n, d = 1) => n.toLocaleString('fr-CA', { minimumFractionDigits: d, maximumFractionDigits: d });
// contour du godet (repère du godet) et du matériau
const BUCKET = [[1.75, -0.52], [0.32, -0.45], [0.14, -0.15], [0.02, 0.75], [0.3, 0.95], [0.45, 0.6]];
const HEAP = [[1.6, -0.42], [0.4, -0.34], [0.22, 0.6], [1.0, 0.45]];
export const riskColor = (r) => (r >= 0.85 ? '#ff5a4e' : r >= 0.6 ? '#f5b800' : '#34d07a');

export class BalanceView {
  constructor(canvas) { this.c = canvas; this.trail = []; this.sm = null; this.t = 0; }

  draw(S) {
    const c = this.c;
    if (!c || c.offsetParent === null) return;
    const b = S.bal || BALANCE.compute({ lift: S.lift, curl: S.curl, gamma: S.gamma, loadKg: S.loadMass() });
    const g = c.getContext('2d'), W = c.width, H = c.height, k = W / 240;
    g.clearRect(0, 0, W, H);
    const risk = Math.max(S.stab.front, S.stab.side), col = riskColor(risk);
    const gam = S.gamma, cg = Math.cos(gam);
    // position lissée (le point glisse) et trace des 3 dernières secondes
    const now = performance.now(), dtv = Math.min(0.1, (now - (this.t || now)) / 1000); this.t = now;
    const tgt = { u: b.uEff, h: b.cg.h, x: b.eff[0], z: b.eff[1] };
    const sm = this.sm || (this.sm = { ...tgt }), al = 1 - Math.exp(-dtv / 0.12);
    for (const key of ['u', 'h', 'x', 'z']) sm[key] += (tgt[key] - sm[key]) * al;
    this.trail = this.trail.filter((q) => now - q.t < 3000);
    const last = this.trail[this.trail.length - 1];
    if (!last || now - last.t > 80) this.trail.push({ ...sm, t: now });
    const E = BALANCE.empty, ref = { u: E.uEff, h: E.cg.h, x: E.eff[0], z: E.eff[1] };
    const font = (s, w = 600) => { g.font = `${w} ${s * k}px Barlow, system-ui, sans-serif`; };
    const arrow = (x0, y0, x1, y1, e = 5 * k) => {
      const n = Math.hypot(x1 - x0, y1 - y0); if (n < 5 * k) return;
      const ux = (x1 - x0) / n, uy = (y1 - y0) / n;
      g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1 - ux * e, y1 - uy * e); g.stroke();
      g.beginPath(); g.moveTo(x1, y1); g.lineTo(x1 - ux * e - uy * 3 * k, y1 - uy * e + ux * 3 * k); g.lineTo(x1 - ux * e + uy * 3 * k, y1 - uy * e - ux * 3 * k); g.closePath(); g.fill();
    };
    const dot = (x, y, r, fill) => { g.fillStyle = fill; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); };
    const target = (x, y, r) => {
      g.fillStyle = col; g.strokeStyle = '#111'; g.lineWidth = 1.4 * k;
      g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); g.stroke();
      g.fillStyle = '#111'; g.fillRect(x - r, y - 0.6 * k, 2 * r, 1.2 * k); g.fillRect(x - 0.6 * k, y - r, 1.2 * k, 2 * r);
    };
    const ghost = (x, y, r) => { g.strokeStyle = '#c9d3dd'; g.lineWidth = 1.1 * k; g.setLineDash([2 * k, 2 * k]); g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.stroke(); g.setLineDash([]); };
    const matCol = S.mat && S.mat.color !== undefined ? '#' + S.mat.color.toString(16).padStart(6, '0') : '#8a7d68';

    // ---------------------------------------------------------- vue de côté : u de −3,7 à 5,6 m
    const sw = 146 * k, top = 15 * k, hMax = Math.max(3.6, ...BUCKET.map((p) => S.bucket(...p).y)) + 0.2;
    const s = Math.min(sw / 9.3, (H - top - 8 * k) / hMax);
    const X = (u) => (u + 3.7) * s, Y = (h) => H - 8 * k - h * s;
    const poly = (pts, fill, stroke) => { g.beginPath(); pts.forEach(([u, h], i) => (i ? g.lineTo(X(u), Y(h)) : g.moveTo(X(u), Y(h)))); g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.stroke(); } };
    g.strokeStyle = '#5b6672'; g.lineWidth = 1 * k;
    g.beginPath(); g.moveTo(0, Y(0)); g.lineTo(sw, Y(0)); g.stroke();
    // silhouette : châssis arrière (raccourci par l'articulation, vu de côté), cabine, châssis avant, bras, godet
    g.lineWidth = 0.8 * k;
    poly([[-3.5 * cg, 0.7], [-0.2 * cg, 0.7], [-0.2 * cg, 1.9], [-3.5 * cg, 1.9]], 'rgba(224,168,13,.28)');
    poly([[-1.9 * cg, 1.9], [-0.4 * cg, 1.9], [-0.5 * cg, 3.3], [-1.8 * cg, 3.3]], 'rgba(120,185,217,.22)');
    poly([[0, 0.7], [2.3, 0.7], [2.3, 1.5], [0, 1.6]], 'rgba(224,168,13,.28)');
    const pin = S.bucket(0, 0);
    g.strokeStyle = 'rgba(224,168,13,.75)'; g.lineWidth = 3 * k;
    g.beginPath(); g.moveTo(X(0.9), Y(2.2)); g.lineTo(X(pin.x), Y(pin.y)); g.stroke();
    g.lineWidth = 0.9 * k;
    poly(BUCKET.map((p) => { const q = S.bucket(...p); return [q.x, q.y]; }), 'rgba(160,170,180,.35)', 'rgba(200,210,220,.7)');
    if (S.load > 0.05) poly(HEAP.map((p) => { const q = S.bucket(...p); return [q.x, q.y]; }), matCol);
    // roues : essieu avant et essieu arrière (vu de côté, l'essieu arrière se rapproche en virage)
    g.fillStyle = '#1d1f22'; g.strokeStyle = '#9aa3ad'; g.lineWidth = 1 * k;
    for (const u of [L, -L * cg]) { g.beginPath(); g.arc(X(u), Y(0.8), 0.8 * s, 0, Math.PI * 2); g.fill(); g.stroke(); }
    // ligne de basculement vers l'avant : essieu avant
    g.strokeStyle = '#ff5a4e'; g.lineWidth = 1 * k; g.setLineDash([2 * k, 2 * k]);
    g.beginPath(); g.moveTo(X(L), Y(0)); g.lineTo(X(L), top + 2 * k); g.stroke(); g.setLineDash([]);
    g.fillStyle = '#ff5a4e'; g.beginPath(); g.moveTo(X(L), Y(0)); g.lineTo(X(L) - 4 * k, Y(0) + 7 * k); g.lineTo(X(L) + 4 * k, Y(0) + 7 * k); g.fill();
    // centre de gravité de chaque pièce (taille selon la masse)
    for (const p of b.all) {
      const u = p.front ? p.u : p.x * cg;
      dot(X(u), Y(p.h), (1.3 + Math.sqrt(p.m) / 30) * k, p.k === 'load' ? matCol : p.k === 'rear' ? '#b0b7bf' : '#7d848c');
    }
    ghost(X(ref.u), Y(ref.h), 4.5 * k);
    g.strokeStyle = 'rgba(201,211,221,.8)'; g.fillStyle = 'rgba(201,211,221,.8)'; g.lineWidth = 1.1 * k;
    arrow(X(ref.u), Y(ref.h), X(sm.u), Y(sm.h));
    this.drawTrail(g, (q) => [X(q.u), Y(q.h)], col, k, now);
    g.strokeStyle = col; g.setLineDash([3 * k, 3 * k]); g.lineWidth = 1.2 * k;
    g.beginPath(); g.moveTo(X(sm.u), Y(sm.h)); g.lineTo(X(sm.u), Y(0)); g.stroke(); g.setLineDash([]);
    target(X(sm.u), Y(sm.h), 5 * k);
    font(9.5, 700); g.fillStyle = col;
    const d = L - sm.u;
    g.fillText(d > 0 ? `${nf(d, 2)} m derrière l'essieu avant` : 'Devant l\'essieu avant : bascule', 1 * k, 10 * k);

    // ---------------------------------------------------------- vue de dessus : avant en haut
    const ox = sw + 47 * k, ts = Math.min((H - 22 * k) / 9.4, 9.5 * k);
    const oy = 13 * k + 5.6 * ts;
    const P = (x, z) => [ox + z * ts, oy - x * ts];
    const path = (pts, fill, stroke, lw = 1) => { g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(...P(...p)) : g.moveTo(...P(...p)))); g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw * k; g.stroke(); } };
    // contour : châssis arrière, châssis avant et godet (tournés de γ)
    path([[-3.5, -1.25], [0, -1.1], [0, 1.1], [-3.5, 1.25]], 'rgba(224,168,13,.18)', 'rgba(224,168,13,.45)', 0.8);
    const edge = S.bucket(1.75, -0.52).x, fr = [[0, -0.8], [2.3, -1.1], [2.3, 1.1], [0, 0.8]].map(([u, w]) => rot(u, w, gam));
    path(fr, 'rgba(224,168,13,.18)', 'rgba(224,168,13,.45)', 0.8);
    path([[edge - 1.4, -1.5], [edge, -1.5], [edge, 1.5], [edge - 1.4, 1.5]].map(([u, w]) => rot(u, w, gam)), S.load > 0.05 ? matCol : 'rgba(160,170,180,.35)', 'rgba(200,210,220,.7)', 0.8);
    // roues
    g.fillStyle = '#1d1f22';
    for (const [u, w, fr2] of [[L, -1.12, 1], [L, 1.12, 1], [-L, -1.12, 0], [-L, 1.12, 0]]) path([[u - 0.8, w - 0.3], [u + 0.8, w - 0.3], [u + 0.8, w + 0.3], [u - 0.8, w + 0.3]].map(([a, bb]) => (fr2 ? rot(a, bb, gam) : [a, bb])), '#1d1f22', '#6f7a85', 0.6);
    // triangle de stabilité
    const T = b.tri;
    path([T.fl, T.fr, T.p], 'rgba(52,208,122,.13)', col, 1.4);
    dot(...P(...T.p), 2.2 * k, col);
    ghost(...P(ref.x, ref.z), 4 * k);
    this.drawTrail(g, (q) => P(q.x, q.z), col, k, now);
    // force centrifuge (et freinage) : flèche du centre de gravité au repos vers sa position déplacée
    const [sx, sz] = P(b.cg.x, b.cg.z), [cx, cz] = P(sm.x, sm.z);
    g.strokeStyle = 'rgba(201,211,221,.85)'; g.fillStyle = 'rgba(201,211,221,.85)'; g.lineWidth = 1.2 * k;
    arrow(sx, sz, cx, cz);
    target(cx, cz, 4.5 * k);
    font(8.5); g.fillStyle = '#9fb0bd';
    g.textAlign = 'center'; g.fillText('Zone de stabilité', ox, 10 * k); g.textAlign = 'left';
    const notes = [];
    if (Math.abs(S.pitch) > 0.02) notes.push(`Pente ${nf(Math.abs(Math.tan(S.pitch)) * 100, 0)} %`);
    if (Math.abs(S.aLat) > 0.4) notes.push('Virage');
    if (notes.length) { font(8.5, 700); g.fillStyle = '#cfe8f5'; g.fillText(notes.join(' · '), sw + 4 * k, H - 3 * k); }
  }

  drawTrail(g, P, col, k, now) {
    g.strokeStyle = col; g.lineWidth = 1.8 * k;
    for (let i = 1; i < this.trail.length; i++) {
      const q0 = this.trail[i - 1], q1 = this.trail[i];
      g.globalAlpha = 0.55 * (1 - (now - q1.t) / 3000);
      g.beginPath(); g.moveTo(...P(q0)); g.lineTo(...P(q1)); g.stroke();
    }
    g.globalAlpha = 1;
  }
  reset() { this.trail = []; this.sm = null; }
}
