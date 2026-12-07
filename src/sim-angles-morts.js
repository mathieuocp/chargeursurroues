// Simulateur de conduite : angles morts du chargeur, dessinés au sol (option « Angles morts »).
//
// Calcul réel, pas un dessin fixe : des rayons partent de l'œil de l'opérateur vers des points autour de la
// machine (grille polaire jusqu'à 14 m de l'articulation). Si une pièce de la machine (capot, contrepoids,
// bras, godet, montants de la cabine, garde-boue…) coupe le rayon avant le point, ce point n'est pas vu
// directement. Les vitres ne cachent rien. On ne tient pas compte des rétroviseurs ni de la caméra de recul :
// la zone montrée est celle de la vue directe.
//  - rouge foncé : une personne debout (tête à 1,6 m) est entièrement cachée ;
//  - rouge pâle : une personne accroupie ou penchée (1 m) est cachée.
// Les zones suivent la pose : bras levé, godet, articulation. Le calcul se fait par petites parties, sur
// plusieurs images, puis recommence quand la pose change.
import * as THREE from 'three';

const EYE = new THREE.Vector3(-1.28, 3.12, -0.26);      // œil de l'opérateur (repère du châssis arrière)
const NA = 144, R0 = 1, R1 = 14, DR = 0.5;               // 2,5° par secteur, de 1 m à 14 m
const NR = Math.round((R1 - R0) / DR) + 1;
const HEIGHTS = [1.0, 1.6];

export class BlindSpots {
  constructor(machine) {
    this.m = machine;
    this.on = false;
    this.level = new Uint8Array(NA * NR);       // 0 : vu ; 1 : caché à 1 m ; 2 : caché à 1,6 m
    this.next = new Uint8Array(NA * NR);
    this.ray = new THREE.Raycaster();
    this.i = 0; this.busy = false; this.pose = null;
    const geo = new THREE.BufferGeometry();
    const n = NA * NR * 6;
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 4), 4));
    this.mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4 }));
    this.mesh.position.y = 0.04; this.mesh.renderOrder = 2; this.mesh.visible = false;
    this.mesh.frustumCulled = false;
    this.buildCells();
  }

  // quadrilatères de la grille polaire (fixes) ; seule la couleur change
  buildCells() {
    const pos = this.mesh.geometry.attributes.position.array;
    const da = Math.PI * 2 / NA;
    let k = 0;
    for (let a = 0; a < NA; a++) for (let r = 0; r < NR; r++) {
      const a0 = (a - 0.5) * da, a1 = (a + 0.5) * da, r0 = R0 + (r - 0.5) * DR, r1 = r0 + DR;
      const p = (rr, aa) => [rr * Math.cos(aa), 0, -rr * Math.sin(aa)];
      for (const v of [p(r0, a0), p(r1, a0), p(r1, a1), p(r0, a0), p(r1, a1), p(r0, a1)]) { pos.set(v, k); k += 3; }
    }
  }

  setOn(on) {
    this.on = on;
    if (on && !this.mesh.parent) this.m.root.add(this.mesh);
    this.mesh.visible = on;
    if (on) { this.pose = null; this.start(); }
  }

  // pose qui change les angles morts : bras, godet, articulation
  poseKey(st) { return [Math.round(st.lift * 12), Math.round(st.curl * 6), Math.round(st.steer * 180 / Math.PI / 4)].join(','); }

  start() { this.i = 0; this.busy = true; this.next.fill(0); }

  // une part du calcul à chaque image (environ 0,3 s pour un tour complet)
  update(st) {
    if (!this.on) return;
    const key = this.poseKey(st);
    if (!this.busy) { if (key !== this.pose) { this.pose = key; this.start(); } else return; }
    const m = this.m, root = m.root;
    root.updateMatrixWorld(true);
    const targets = this.targets || (this.targets = []);
    targets.length = 0;
    root.traverse((o) => {
      if (!o.isMesh || o === this.mesh || !o.visible) return;
      if (o.material && o.material.transparent && o.material.opacity < 0.6) return;     // vitres
      for (let p = o; p; p = p.parent) if (p === m.driver) return;                     // l'opérateur
      targets.push(o);
    });
    const eye = EYE.clone().applyMatrix4(root.matrixWorld);
    const q = new THREE.Vector3(), dir = new THREE.Vector3(), da = Math.PI * 2 / NA;
    const end = Math.min(NA, this.i + 10);
    for (let a = this.i; a < end; a++) {
      const ca = Math.cos(a * da), sa = Math.sin(a * da);
      for (let r = 0; r < NR; r++) {
        const rr = R0 + r * DR;
        let lv = 0;
        for (let h = HEIGHTS.length - 1; h >= 0; h--) {
          q.set(rr * ca, HEIGHTS[h], -rr * sa).applyMatrix4(root.matrixWorld);
          dir.subVectors(q, eye); const dist = dir.length(); dir.divideScalar(dist);
          this.ray.set(eye, dir); this.ray.far = dist - 0.05;
          if (this.ray.intersectObjects(targets, false).length) { lv = h + 1; break; }
        }
        // caché à 1,6 m : aussi caché plus bas (la machine est entre l'œil et le sol)
        this.next[a * NR + r] = lv;
      }
    }
    this.i = end;
    if (this.i >= NA) { this.level.set(this.next); this.busy = false; this.paint(); }
  }

  paint() {
    const col = this.mesh.geometry.attributes.color, c = col.array;
    const C = [[0, 0, 0, 0], [0.95, 0.45, 0.4, 0.32], [0.85, 0.08, 0.08, 0.55]];
    let k = 0;
    for (let i = 0; i < NA * NR; i++) { const v = C[this.level[i]]; for (let j = 0; j < 6; j++) { c.set(v, k); k += 4; } }
    col.needsUpdate = true;
  }
}
