// Simulateur de conduite : angles morts du chargeur, dessinés au sol (option « Angles morts »).
//
// Méthode des ombres, économe pour un ordinateur de bureau : l'œil de l'opérateur est une lampe. Chaque pièce
// opaque de la machine (capot, contrepoids, bras, godet, montants de la cabine, garde-boue, roues…) est une
// boîte ; ses coins sont projetés depuis l'œil sur un plan horizontal. L'enveloppe de ces points est l'« ombre »
// de la pièce : un triangle ou un trapèze qui part de la pièce et s'élargit vers l'extérieur. Dans cette zone,
// l'opérateur ne voit pas une personne. Les vitres ne cachent rien ; on ne tient pas compte des rétroviseurs ni
// de la caméra de recul : la zone montrée est celle de la vue directe.
//  - rouge foncé : une personne debout (tête à 1,6 m) est cachée ;
//  - rouge pâle : une personne accroupie ou penchée (1 m) est cachée.
// Le calcul (quelques milliers d'opérations, moins d'une milliseconde) se refait seulement quand la pose change
// (bras, godet, articulation), au plus 10 fois par seconde. Les ombres qui se chevauchent ne foncent pas : le
// tampon de pochoir (stencil) ne colore chaque pixel qu'une fois, et le rouge foncé passe avant le rouge pâle.
import * as THREE from 'three';

const EYE = new THREE.Vector3(-1.28, 3.12, -0.26);      // œil de l'opérateur (repère du châssis arrière)
const R_MAX = 14;                                         // portée du dessin autour de l'œil (m)
const LEVELS = [
  { h: 1.6, color: 0xc81414, opacity: 0.5, y: 0.05 },    // personne debout
  { h: 1.0, color: 0xf07366, opacity: 0.3, y: 0.04 },    // personne accroupie
];
const EDGES = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
const MAX_V = 24;                                         // points au plus par ombre

// enveloppe convexe (chaîne monotone) de points [x, z]
function hull(P) {
  if (P.length < 3) return P;
  P.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], up = [];
  for (const p of P) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
  for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
  return lo.slice(0, -1).concat(up.slice(0, -1));
}

export class BlindSpots {
  constructor(machine) {
    this.m = machine;
    this.on = false;
    this.pose = null; this.t = 0;
    this.group = new THREE.Group();
    this.layers = LEVELS.map((L, i) => {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(400 * MAX_V * 3 * 3), 3));
      geo.setDrawRange(0, 0);
      const mat = new THREE.MeshBasicMaterial({
        color: L.color, transparent: true, opacity: L.opacity, depthWrite: false, side: THREE.DoubleSide,
        polygonOffset: true, polygonOffsetFactor: -4,
        stencilWrite: true, stencilRef: 1, stencilFunc: THREE.NotEqualStencilFunc, stencilZPass: THREE.ReplaceStencilOp,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.y = L.y; mesh.renderOrder = 2 + i; mesh.frustumCulled = false;
      this.group.add(mesh);
      return { ...L, mesh, geo };
    });
    this.group.visible = false;
    this.mesh = this.group;   // nom gardé pour sim.js (visible)
  }

  // pièces opaques de la machine (une seule fois) : la boîte de leur géométrie, dans le repère de la pièce
  collect() {
    const m = this.m, out = [];
    m.root.traverse((o) => {
      if (!o.isMesh || o.isInstancedMesh) return;
      for (let p = o; p; p = p.parent) if (p === m.driver || p === this.group) return;   // opérateur, ce dessin
      if (o.material && o.material.transparent && o.material.opacity < 0.6) return;        // vitres
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      const b = o.geometry.boundingBox, s = b.getSize(new THREE.Vector3()).multiply(o.getWorldScale(new THREE.Vector3()));
      if (Math.max(s.x, s.y, s.z) < 0.12) return;                                          // petits détails
      const c = [];
      for (let i = 0; i < 8; i++) c.push(new THREE.Vector3(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z));
      out.push({ o, c });
    });
    this.parts = out;
  }

  setOn(on) {
    this.on = on;
    if (on && !this.group.parent) this.m.root.add(this.group);
    this.group.visible = on;
    if (on) this.pose = null;
  }

  // pose qui change les angles morts : bras, godet, articulation
  poseKey(st) { return [Math.round(st.lift * 40), Math.round(st.curl * 20), Math.round(st.steer * 180 / Math.PI)].join(','); }

  update(st) {
    if (!this.on) return;
    const key = this.poseKey(st), now = performance.now();
    if (key === this.pose || now - this.t < 100) return;
    this.pose = key; this.t = now;
    if (!this.parts) this.collect();
    const root = this.m.root;
    root.updateMatrixWorld(true);
    const inv = root.matrixWorld.clone().invert(), M = new THREE.Matrix4(), E = EYE;
    const top = E.y - 0.03, w = new Array(8);
    for (let i = 0; i < 8; i++) w[i] = new THREE.Vector3();
    const polys = this.layers.map(() => []);
    for (const { o, c } of this.parts) {
      if (!o.visible) continue;
      M.multiplyMatrices(inv, o.matrixWorld);
      let lo = Infinity, hi = -Infinity;
      for (let i = 0; i < 8; i++) { w[i].copy(c[i]).applyMatrix4(M); lo = Math.min(lo, w[i].y); hi = Math.max(hi, w[i].y); }
      this.layers.forEach((L, li) => {
        const h = L.h;
        if (hi < h || lo > top) return;           // pièce sous la tête, ou au-dessus de l'œil : pas d'ombre
        // partie de la boîte entre la hauteur h et l'œil : coins dans la tranche, et arêtes coupées par ses plans
        const pts = [];
        for (let i = 0; i < 8; i++) if (w[i].y >= h && w[i].y <= top) pts.push(w[i]);
        for (const [a, b] of EDGES) {
          const A = w[a], B = w[b];
          for (const yv of [h, top]) {
            if ((A.y - yv) * (B.y - yv) < 0) { const t = (yv - A.y) / (B.y - A.y); pts.push(new THREE.Vector3(A.x + (B.x - A.x) * t, yv, A.z + (B.z - A.z) * t)); }
          }
        }
        if (pts.length < 2) return;
        // projection depuis l'œil sur le plan y = h, bornée à R_MAX de l'œil
        const P = pts.map((p) => {
          const k = (E.y - h) / Math.max(0.03, E.y - p.y);
          let x = E.x + (p.x - E.x) * k, z = E.z + (p.z - E.z) * k;
          const d = Math.hypot(x - E.x, z - E.z);
          if (d > R_MAX) { x = E.x + (x - E.x) * R_MAX / d; z = E.z + (z - E.z) * R_MAX / d; }
          return [x, z];
        });
        const H = hull(P);
        if (H.length >= 3) polys[li].push(H.length > MAX_V ? H.filter((_, i) => i % Math.ceil(H.length / MAX_V) === 0) : H);
      });
    }
    // triangles (éventail) de chaque ombre
    this.layers.forEach((L, li) => {
      const arr = L.geo.attributes.position.array, cap = arr.length / 9;
      let n = 0;
      for (const H of polys[li]) {
        for (let i = 1; i < H.length - 1 && n < cap; i++, n++) {
          const o = n * 9;
          arr[o] = H[0][0]; arr[o + 1] = 0; arr[o + 2] = H[0][1];
          arr[o + 3] = H[i][0]; arr[o + 4] = 0; arr[o + 5] = H[i][1];
          arr[o + 6] = H[i + 1][0]; arr[o + 7] = 0; arr[o + 8] = H[i + 1][1];
        }
      }
      L.geo.setDrawRange(0, n * 3);
      L.geo.attributes.position.needsUpdate = true;
    });
  }
}
