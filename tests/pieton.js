// Piéton du chantier (simulateur) : il ne marche jamais vers un chargeur qui lui barre le chemin.
// Signalé par le propriétaire (18 déc. 2026) : chargeur arrêté sur le passage pour piétons avant l'arrivée du piéton ;
// le piéton avançait jusqu'à la machine et l'exercice comptait « piéton heurté ». Le piéton doit rester où il est.
// Usage : npm run test:pieton (Node seulement, sans navigateur).
const path = require('path');
const os = require('os');
const fs = require('fs');
const { buildSync } = require('esbuild');

const root = path.resolve(__dirname, '..');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pieton-'));
const pack = (src) => {
  const out = path.join(dir, path.basename(src, '.js') + '.cjs');
  buildSync({ entryPoints: [path.join(root, 'src', src)], bundle: true, format: 'cjs', platform: 'node', outfile: out, loader: { '.webp': 'dataurl' }, logLevel: 'error' });
  return require(out);
};
const { Walker, SITE, machineDist } = pack('sim-site.js');
const { LoaderSim } = pack('sim-physics.js');
const { ZONE_R } = pack('sim-zone.js');
const THREE = require('three');

let fails = 0;
const fail = (m) => { fails++; console.error('✖ ' + m); };
const ok = (m) => console.log('✔ ' + m);

// chargeur réduit à sa position (mêmes calculs de contour que le simulateur)
const P = LoaderSim.prototype;
const loader = (jx, jz, psi, v = 0) => ({ jx, jz, psi, gamma: 0, v, lift: 0.05, curl: 0, frontPt: P.frontPt, rearPt: P.rearPt, bodyPts: P.bodyPts, bucket: P.bucket });
// distance de la règle « piéton » de sim.js (siteRules) : zone de 3,5 m et piéton heurté
const ruleDist = (S, x, z) => {
  let d = 99;
  for (const [px, pz] of S.bodyPts()) d = Math.min(d, Math.hypot(px - x, pz - z));
  const b = S.bucket(1.75, -0.52), [bx, bz] = S.frontPt(b.x, 0);
  return Math.min(d, Math.hypot(bx - x, bz - z) - 1.4);
};
const DT = 1 / 60;
const run = (W, S, secs, each) => { for (let t = 0; t < secs; t += DT) { W.update(DT, S); if (each) each(t); } };

// 1. Chargeur arrêté en travers du passage avant l'arrivée du piéton : le piéton s'arrête et attend.
{
  const W = new Walker(new THREE.Group(), SITE.walk), S = loader(SITE.cross.x, 0, 0);
  let dmin = 99;
  run(W, S, 90, () => { dmin = Math.min(dmin, machineDist(S, W.x, W.z)); });
  if (dmin < 0.7) fail(`passage bloqué : le piéton s'approche à ${dmin.toFixed(2)} m du chargeur arrêté`);
  else ok(`passage bloqué : le piéton reste à ${dmin.toFixed(2)} m du chargeur arrêté`);
  if (!W.blocked || W.i >= 3 || W.crossing()) fail('passage bloqué : le piéton devrait attendre sur le trottoir, avant le passage');
  else ok('passage bloqué : le piéton attend sur le trottoir (blocked)');
  const r = ruleDist(S, W.x, W.z);
  if (r < ZONE_R) fail(`passage bloqué : le piéton attend dans la zone de ${ZONE_R} m (${r.toFixed(2)} m) : l'opérateur ne pourrait pas dégager sans faute`);
  else ok(`passage bloqué : le piéton attend hors de la zone de ${ZONE_R} m (${r.toFixed(2)} m)`);
  // 2. Le chargeur dégage le passage : le piéton repart et traverse.
  S.jx = -20; S.jz = 0;
  run(W, S, 30);
  if (W.i >= 3 && !W.blocked) ok('passage dégagé : le piéton traverse');
  else fail(`passage dégagé : le piéton n'a pas traversé (étape ${W.i})`);
}

// 2 b. Au retour (de l'abri vers la roulotte), même chose de l'autre côté du passage.
{
  const W = new Walker(new THREE.Group(), SITE.walk), S = loader(SITE.cross.x, -3, 0);
  W.i = 4; W.dir = -1; W.x = W.path[4][0]; W.z = W.path[4][1]; W.wait = 0;
  let dmin = 99;
  run(W, S, 60, () => { dmin = Math.min(dmin, ruleDist(S, W.x, W.z)); });
  if (dmin < ZONE_R || W.crossing() || !W.blocked) fail(`retour : le piéton s'approche à ${dmin.toFixed(2)} m ou s'engage sur le passage`);
  else ok(`retour : le piéton attend de l'autre côté, à ${dmin.toFixed(2)} m`);
}

// 3. Chargeur arrêté avant les bandes blanches (point 1 de l'exercice « Piéton et marche arrière ») : le piéton traverse.
{
  const W = new Walker(new THREE.Group(), SITE.walk), S = loader(10.4, -1.5, Math.PI);
  W.i = 1; W.dir = 1; W.x = W.path[1][0]; W.z = W.path[1][1]; W.wait = 0;
  let dmin = 99;
  run(W, S, 40, () => { dmin = Math.min(dmin, machineDist(S, W.x, W.z)); });
  if (W.i >= 3) ok(`chargeur arrêté avant le passage : le piéton traverse (à ${dmin.toFixed(2)} m au plus près)`);
  else fail(`chargeur arrêté avant le passage : le piéton ne traverse pas (étape ${W.i}, ${W.x.toFixed(1)}, ${W.z.toFixed(1)})`);
}

// 4. Le piéton est déjà sur le passage ; le chargeur s'arrête devant lui : il s'arrête aussi.
{
  const W = new Walker(new THREE.Group(), SITE.walk);
  W.i = 2; W.dir = 1; W.x = SITE.cross.x; W.z = -6; W.wait = 0;
  const S = loader(SITE.cross.x, 1.2, 0);
  let dmin = 99;
  run(W, S, 30, () => { dmin = Math.min(dmin, machineDist(S, W.x, W.z)); });
  if (dmin < 0.7) fail(`sur le passage : le piéton s'approche à ${dmin.toFixed(2)} m du chargeur arrêté`);
  else ok(`sur le passage : le piéton s'arrête à ${dmin.toFixed(2)} m du chargeur`);
}

fs.rmSync(dir, { recursive: true, force: true });
if (fails) { console.error(`${fails} échec(s)`); process.exit(1); }
console.log('Piéton : tout est conforme.');
