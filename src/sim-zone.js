// Simulateur de conduite : zone interdite aux piétons, dessinée au sol autour du chargeur (bouton « Zone piétons »).
//
// La zone suit le contour de la machine (châssis arrière, châssis avant articulé, godet) agrandi de 3,5 m :
// c'est la distance de la règle « piéton » du simulateur (sim.js, siteRules). Aucun piéton ne doit y entrer.
// Si un piéton y entre, l'opérateur arrête le travail et attend qu'il sorte. Couleur : jaune quand la zone est
// libre, rouge quand le piéton est dedans.
// Coût : une vingtaine de points (enveloppe convexe agrandie), refaite seulement quand la pose change
// (articulation, bras, godet) ; un seul maillage transparent, posé sur le châssis arrière.
import * as THREE from 'three';
import { Loader } from './loader.js';

export const ZONE_R = 3.5;                 // distance autour de la machine (m)
const ARC = 6;                             // segments par coin arrondi
const MAXP = 64;                           // points du contour au plus
const BAND = 0.35;                         // largeur de la bordure (m)

// point du châssis avant (u, w) dans le repère du châssis arrière, articulation γ
const rot = (u, w, g) => { const c = Math.cos(g), s = Math.sin(g); return [u * c + w * s, -u * s + w * c]; };

function hull(P) {
  if (P.length < 3) return P;
  P.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], up = [];
  for (const p of P) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
  for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
  return lo.slice(0, -1).concat(up.slice(0, -1));
}

// contour de la machine (repère du châssis arrière) pour une pose
export function machineOutline({ lift, curl, steer }) {
  const R = 0.8, rear = [[-3.5, -1.25], [-3.5, 1.25], [-1.65 - R, -1.4], [-1.65 - R, 1.4], [-1.7, -1.45], [-1.7, 1.45], [0, -1.3], [0, 1.3]];
  const front = [[1.65 - R, -1.45], [1.65 - R, 1.45], [1.65 + R, -1.4], [1.65 + R, 1.4]];
  const b = Loader.bucketPoint(lift, curl, 1.75, -0.52), bb = Loader.bucketPoint(lift, curl, 0, 0);
  for (const w of [-1.55, 1.55]) front.push([Math.max(b.x, bb.x), w]);
  return hull([...rear, ...front.map(([u, w]) => rot(u, w, steer))]);
}

// contour agrandi de r (somme de Minkowski avec un disque) : côtés décalés, coins arrondis
export function offsetOutline(H, r) {
  const n = H.length, out = [];
  // sens des points : la chaîne monotone donne le sens antihoraire dans le plan (x, z)
  for (let i = 0; i < n; i++) {
    const p = H[i], a = H[(i - 1 + n) % n], b = H[(i + 1) % n];
    const na = Math.atan2(-(p[0] - a[0]), p[1] - a[1]), nb = Math.atan2(-(b[0] - p[0]), b[1] - p[1]);
    let d = nb - na; while (d < 0) d += 2 * Math.PI; while (d > 2 * Math.PI) d -= 2 * Math.PI;
    if (d > Math.PI) d -= 2 * Math.PI;
    const k = Math.max(1, Math.round(Math.abs(d) / (Math.PI / 2) * ARC));
    for (let j = 0; j <= k; j++) { const t = na + d * j / k; out.push([p[0] + r * Math.cos(t), p[1] + r * Math.sin(t)]); }
  }
  return out;
}

export class PedZone {
  constructor(machine) {
    this.m = machine;
    this.on = false;
    this.pose = null; this.inside = null;
    this.group = new THREE.Group();
    const mk = (n, color, opacity, y, ro) => {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 9), 3));
      geo.setDrawRange(0, 0);
      const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4 });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.y = y; mesh.renderOrder = ro; mesh.frustumCulled = false;
      this.group.add(mesh);
      return { geo, mat };
    };
    this.fill = mk(MAXP, 0xf5c400, 0.14, 0.04, 2);
    this.band = mk(MAXP * 2, 0xf5c400, 0.75, 0.05, 3);
    this.group.visible = false;
    this.mesh = this.group;   // nom gardé pour sim.js (visible)
  }

  setOn(on) {
    this.on = on;
    if (on && !this.group.parent) this.m.root.add(this.group);
    this.group.visible = on;
    if (on) this.pose = null;
  }

  // st : { lift, curl, steer } ; inside : piéton dans la zone
  update(st, inside = false) {
    if (!this.on) return;
    if (inside !== this.inside) {
      this.inside = inside;
      const c = inside ? 0xe0262b : 0xf5c400;
      this.fill.mat.color.setHex(c); this.band.mat.color.setHex(c);
      this.fill.mat.opacity = inside ? 0.26 : 0.14;
    }
    const key = [Math.round(st.lift * 20), Math.round(st.curl * 10), Math.round(st.steer * 90 / Math.PI)].join(',');
    if (key === this.pose) return;
    this.pose = key;
    const O = offsetOutline(machineOutline(st), ZONE_R).slice(0, MAXP);
    const I = offsetOutline(machineOutline(st), ZONE_R - BAND).slice(0, MAXP);
    // intérieur : éventail depuis le centre ; bordure : bande entre le contour et le contour réduit
    const cx = O.reduce((a, p) => a + p[0], 0) / O.length, cz = O.reduce((a, p) => a + p[1], 0) / O.length;
    const fa = this.fill.geo.attributes.position.array, ba = this.band.geo.attributes.position.array;
    const put = (arr, o, p) => { arr[o] = p[0]; arr[o + 1] = 0; arr[o + 2] = p[1]; };
    const n = O.length;
    for (let i = 0; i < n; i++) {
      const a = O[i], b = O[(i + 1) % n];
      put(fa, i * 9, [cx, cz]); put(fa, i * 9 + 3, a); put(fa, i * 9 + 6, b);
    }
    // bordure : contour et contour réduit ont le même nombre de points (mêmes coins)
    const m = Math.min(n, I.length);
    for (let i = 0; i < m; i++) {
      const a = O[i], b = O[(i + 1) % m], c = I[i], d = I[(i + 1) % m];
      put(ba, i * 18, a); put(ba, i * 18 + 3, b); put(ba, i * 18 + 6, c);
      put(ba, i * 18 + 9, b); put(ba, i * 18 + 12, d); put(ba, i * 18 + 15, c);
    }
    this.fill.geo.setDrawRange(0, n * 3); this.fill.geo.attributes.position.needsUpdate = true;
    this.band.geo.setDrawRange(0, m * 6); this.band.geo.attributes.position.needsUpdate = true;
  }
}
