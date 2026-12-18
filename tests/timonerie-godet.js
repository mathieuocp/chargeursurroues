// Timonerie du godet (demande du propriétaire, déc. 2026 : la tige du vérin du godet traversait le godet).
// Sans navigateur : construit le vrai modèle 3D (src/loader.js) et parcourt toutes les poses (bras levé 0 à 1,
// godet −0,85 à 0,7 rad). Vérifie que :
//  1. aucun sommet du vérin du godet, de sa tige, du levier ou de la biellette n'entre dans le godet
//     (coque ou creux, dans le repère du godet), avec une marge de 0,1 m ;
//  2. le levier trouve sa position à chaque pose (la biellette garde sa longueur) ;
//  3. le vérin sort quand le godet se cave (pas de point mort) et sa longueur reste plausible.
// Usage : npm run test:timonerie
const path = require('path');
const fs = require('fs');
const os = require('os');
const esbuild = require('esbuild');

const ROOT = path.resolve(__dirname, '..');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'timonerie-'));
const entry = path.join(tmp, 'entry.js');
fs.writeFileSync(entry, `import * as THREE from 'three'; import { Loader } from ${JSON.stringify(path.join(ROOT, 'src/loader.js'))}; export { THREE, Loader };`);
const out = path.join(tmp, 'bundle.cjs');
esbuild.buildSync({ entryPoints: [entry], bundle: true, platform: 'node', format: 'cjs', outfile: out, loader: { '.webp': 'dataurl' }, logLevel: 'error', nodePaths: [path.join(ROOT, 'node_modules')] });

// le modèle charge des images (logos) et dessine des visages sur un canevas : simples substituts ici
const noop = () => {};
const ctx = new Proxy({}, { get: (t, k) => (k === 'measureText' ? () => ({ width: 10 }) : noop) });
const el = () => ({ addEventListener: noop, removeEventListener: noop, style: {}, width: 1, height: 1, getContext: () => ctx, set src(v) {} });
global.document = { createElementNS: el, createElement: el };
global.self = global;

const { THREE, Loader } = require(out);
const m = new Loader(new THREE.Scene());
const P = m.bucketProfile;
const poly = [...P];   // creux du godet : profil fermé par le plan d'ouverture (de la lame au bord du dos)
function inside(x, y) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const a = poly[i], b = poly[j];
    if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c;
  }
  return c;
}
function distProfile(x, y) {
  let d = 9;
  for (let i = 0; i < P.length - 1; i++) {
    const [ax, ay] = P[i], [bx, by] = P[i + 1], dx = bx - ax, dy = by - ay;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
    d = Math.min(d, Math.hypot(x - ax - t * dx, y - ay - t * dy));
  }
  return d;
}
const MARGE = 0.1, SHELL = 0.06;   // marge demandée ; épaisseur de la coque (vers l'extérieur)
const parts = ['verinCavage', 'timonerie'];
const meshes = parts.flatMap((id) => m.parts[id] || []);
if (!meshes.length) throw new Error('pièces verinCavage / timonerie introuvables');
const errors = [];
let lmin = 9, lmax = 0, worst = { d: 9 };
const v = new THREE.Vector3(), inv = new THREE.Matrix4();
for (let lift = 0; lift <= 1.0001; lift += 0.1) {
  let prev = null; m.phi = undefined;
  for (let curl = -0.85; curl <= 0.7001; curl += 0.05) {
    const before = m.phi;
    m.update({ lift, curl, steer: 0 }, 0);
    m.root.updateMatrixWorld(true);
    // 2. le levier a trouvé sa position (la biellette a la bonne longueur)
    const low = new THREE.Vector3(m.r1, 0, 0).applyMatrix4(m.crank.matrixWorld);
    const K = new THREE.Vector3(m.K.x, m.K.y, 0).applyMatrix4(m.bucketG.matrixWorld);
    const lk = low.distanceTo(K);
    if (Math.abs(lk - m.Lk) > 0.005) errors.push(`levier sans position : bras ${lift.toFixed(1)}, godet ${curl.toFixed(2)} (biellette ${lk.toFixed(3)} m au lieu de ${m.Lk} m)`);
    // 3. longueur du vérin : fond -> bout haut du levier
    const up = new THREE.Vector3(-m.r2, 0, 0).applyMatrix4(m.crank.matrixWorld);
    const base = m.tiltCyl.g.getWorldPosition(new THREE.Vector3());
    const len = up.distanceTo(base);
    lmin = Math.min(lmin, len); lmax = Math.max(lmax, len);
    if (prev !== null && len - prev < 0.002) errors.push(`le vérin ne sort pas pour caver : bras ${lift.toFixed(1)}, godet ${curl.toFixed(2)}`);
    prev = len;
    // 1. aucun sommet dans le godet
    inv.copy(m.bucketG.matrixWorld).invert();
    for (const mesh of meshes) {
      const pos = mesh.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        v.fromBufferAttribute(pos, i).applyMatrix4(mesh.matrixWorld).applyMatrix4(inv);
        if (Math.abs(v.z) > 1.55) continue;
        // la biellette s'attache au godet par son axe (BUCKET_K, sur le cadre de l'attache, derrière la coque) :
        // son bout près de l'axe est permis
        if (mesh === m.link && Math.hypot(v.x - m.K.x, v.y - m.K.y) < 0.2) continue;
        const d = inside(v.x, v.y) ? -distProfile(v.x, v.y) : distProfile(v.x, v.y) - SHELL;
        if (d < worst.d) worst = { d, lift, curl, part: mesh === m.link ? 'biellette' : (meshes.indexOf(mesh) < (m.parts.verinCavage || []).length ? 'vérin' : 'levier') };
      }
    }
  }
}
if (worst.d < MARGE) errors.push(`la timonerie (${worst.part}) touche le godet : ${worst.d.toFixed(3)} m (bras ${worst.lift.toFixed(1)}, godet ${worst.curl.toFixed(2)})`);
if (lmax / lmin > 1.7) errors.push(`course du vérin peu plausible : ${lmin.toFixed(2)} à ${lmax.toFixed(2)} m`);
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`Vérin du godet : ${lmin.toFixed(2)} à ${lmax.toFixed(2)} m ; dégagement minimal avec le godet : ${worst.d.toFixed(3)} m, ${worst.part} (bras ${worst.lift.toFixed(1)}, godet ${worst.curl.toFixed(2)})`);
if (errors.length) { console.error([...new Set(errors)].slice(0, 20).join('\n')); process.exit(1); }
console.log('Timonerie du godet : OK');
