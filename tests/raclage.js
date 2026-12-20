// Godet et gravier (simulateur) : remplir le godet à plat, déposer au sol, racler pour étendre, reprendre.
// Demande du propriétaire (20 déc. 2026) : godet à plat (angle 0), entrer dans le tas suffit à remplir le godet ; godet
// lame vers le bas, couper le tas et racler pour étendre le gravier autour ; puis reprendre ce gravier étendu ou déposé
// au sol, godet à plat, et le rapporter au tas.
// Usage : npm run test:raclage (Node seulement, sans navigateur).
const path = require('path');
const os = require('os');
const fs = require('fs');
const { buildSync } = require('esbuild');

// toile 2D minimale : la cour dessine ses textures (grain du gravier, panneaux) sur des toiles
const ctx2d = new Proxy({}, { get: (o, k) => (k === 'createImageData' || k === 'getImageData' ? (a, b, w, h) => ({ data: new Uint8ClampedArray((w || a) * (h || b) * 4) })
  : k === 'measureText' ? () => ({ width: 10 }) : /Gradient$/.test(k) ? () => ({ addColorStop() {} }) : () => {}) });
global.document = { createElement: () => ({ width: 0, height: 0, getContext: () => ctx2d }) };

const root = path.resolve(__dirname, '..');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'raclage-'));
const pack = (src) => {
  const out = path.join(dir, path.basename(src, '.js') + '.cjs');
  buildSync({ entryPoints: [path.join(root, 'src', src)], bundle: true, format: 'cjs', platform: 'node', outfile: out, loader: { '.webp': 'dataurl' }, logLevel: 'error' });
  return require(out);
};
const { Yard } = pack('sim-yard.js');
const { LoaderSim } = pack('sim-physics.js');
const THREE = require('three');

let fails = 0;
const fail = (m) => { fails++; console.error('✖ ' + m); };
const ok = (m) => console.log('✔ ' + m);
const f2 = (v) => v.toFixed(2).replace('.', ',');

const DT = 1 / 120;
function cour() {
  const yard = new Yard(new THREE.Scene()), S = new LoaderSim(yard), P = yard.pile;
  S.park = false; S.belt = true;
  const step = (secs, inp = {}, until) => { for (let t = 0; t < secs; t += DT) { S.step(DT, { throttle: 0, brake: 0, steer: 0, lift: 0, curl: 0, ...inp }); yard.update(DT); if (until && until(t)) return; } };
  // bras et godet à la pose voulue, à l'arrêt (le sol peut arrêter le godet avant)
  const pose = (lift, curl) => {
    for (let i = 0; i < 2400; i++) {
      const dl = lift - S.lift, dc = curl - S.curl;
      if (Math.abs(dl) < 0.002 && Math.abs(dc) < 0.002) return;
      const l0 = S.lift, c0 = S.curl;
      step(DT, { brake: 1, lift: Math.max(-1, Math.min(1, dl * 20)), curl: Math.max(-1, Math.min(1, dc * 20)) });
      if (S.lift === l0 && S.curl === c0) return;
    }
  };
  const lipX = () => S.frontPt(S.bucket(1.75, -0.52).x, 0)[0];
  const drive = (gear, thr, until, max = 40) => { S.gear = gear; step(max, { throttle: thr }, until); S.gear = 'N'; step(1.5, { brake: 1 }); };
  const settle = () => { for (let i = 0; i < 600; i++) yard.update(DT); };
  // matériau au sol dans la bande x0..x1 (entre le départ et le pied du tas, x < 14)
  const ground = (x0, x1) => { let mx = 0, vol = 0; P.each(x0, x1, -9, 9, (k) => { mx = Math.max(mx, P.h[k]); vol += P.h[k] * P.cell * P.cell; }); return { mx, vol }; };
  return { yard, S, P, step, pose, lipX, drive, settle, ground, total: () => P.volume() + S.load };
}

// 1. Godet à plat (angle 0) : pousser dans le tas suffit à le remplir ; caver le rend comble.
{
  const C = cour(), { S } = C;
  C.pose(0, 0);
  let t0 = null;
  S.gear = 'AV'; C.step(40, { throttle: 0.5 }, (t) => { if (S.inPile && t0 === null) t0 = t; return t0 !== null && t - t0 > 6; });
  if (S.load < 2.6) fail(`à plat : 6 s dans le tas sans caver remplissent le godet de ${f2(S.load)} m³ seulement (au moins 2,6 m³ attendus)`);
  else ok(`à plat : le godet se remplit en poussant dans le tas, sans caver (${f2(S.load)} m³ ; à ras : 3,1 m³)`);
  C.step(2, { throttle: 0.5, curl: 1 });
  if (S.load < 3.3) fail(`à plat puis cavé : ${f2(S.load)} m³ (comble : 3,4 m³)`);
  else ok(`en cavant ensuite, le godet est comble (${f2(S.load)} m³)`);
}

// 2. Déposé au sol à 5 m du pied du tas : le gravier reste au sol (il ne disparaît plus) et se reprend à plat.
{
  const C = cour(), { S } = C;
  S.x = 2; S.joint(); S.load = 3.0; S.mat = C.P;
  const V0 = C.total();
  C.pose(0.3, 0.5);
  C.drive('AV', 0.3, () => C.lipX() > 10);
  C.pose(0.3, -0.8); C.step(2, { brake: 1 }); C.settle();
  const g = C.ground(6.5, 13.5);
  if (S.load > 0.05 || S.delivered.spilt > 0.01 || g.vol < 2.9) fail(`déposé au sol : ${f2(g.vol)} m³ au sol, ${f2(S.load)} m³ au godet, ${f2(S.delivered.spilt)} t perdues`);
  else ok(`déposé au sol vers x = 10 : les ${f2(g.vol)} m³ restent en butte (${f2(g.mx)} m de haut), rien n'est perdu`);
  C.pose(0.15, 0.3); C.drive('AR', 0.4, () => C.lipX() < 6);
  C.pose(0, 0);
  C.drive('AV', 0.4, () => C.lipX() > 13 || S.load >= S.heldMax() - 0.02);
  if (S.load < 2.4) fail(`reprise de la butte à plat : ${f2(S.load)} m³ repris sur 3`);
  else ok(`reprise à plat : ${f2(S.load)} m³ repris sur 3, sans caver`);
  if (Math.abs(C.total() - V0) > 1e-3) fail(`volume non conservé : ${f2(V0)} → ${f2(C.total())} m³`);
}

// 3. Étendre : lame levée de 10 cm, reculer à travers la butte ; il reste une couche d'environ 10 cm.
//    Puis la reprendre, godet à plat au sol, et la rapporter au tas.
{
  const C = cour(), { S, P } = C;
  for (let i = 0; i < 30; i++) P.add(10.5, 0, 0.1, 0.7);
  C.settle();
  const V0 = C.total(), before = C.ground(6.5, 13.5);
  S.x = 3; S.joint();
  C.pose(0.25, 0); C.drive('AV', 0.3, () => C.lipX() > 13);
  C.pose(0, 0);
  for (let i = 0; i < 2000 && S.edgeHeight() < 0.1; i++) C.step(DT, { brake: 1, lift: 0.3 });
  let scraped = 0;
  C.drive('AR', 0.3, () => { if (S.scraping) scraped++; return C.lipX() < 5; });
  C.settle();
  const after = C.ground(6.5, 13.5), layer = [8.5, 9.5, 10.5, 11.5].map((x) => P.height(x, 0));
  if (!(after.mx < 0.45 && before.mx > 1.1 && layer.every((h) => h > 0.06 && h < 0.4))) fail(`raclage lame à 10 cm : butte de ${f2(before.mx)} m → ${f2(after.mx)} m ; couche ${layer.map(f2).join(' / ')} m`);
  else ok(`raclage en reculant, lame à 10 cm : la butte de ${f2(before.mx)} m devient une couche de ${layer.map(f2).join(' / ')} m (bourrelet ${f2(after.mx)} m)`);
  if (!scraped) fail('raclage : le godet n\'indique pas le raclage (S.scraping)');
  if (Math.abs(C.total() - V0) > 1e-3) fail(`raclage : volume non conservé : ${f2(V0)} → ${f2(C.total())} m³`);
  // reprise de la couche, godet à plat au sol
  C.pose(0.15, 0.3); C.drive('AR', 0.4, () => C.lipX() < 4);
  C.pose(0, 0);
  const l0 = S.load;
  C.drive('AV', 0.4, () => C.lipX() > 13.5 || S.load >= S.heldMax() - 0.02);
  const got = S.load - l0;
  if (got < 0.7 * after.vol) fail(`reprise de la couche : ${f2(got)} m³ repris sur ${f2(after.vol)}`);
  else ok(`reprise de la couche à plat : ${f2(got)} m³ sur ${f2(after.vol)} en une passe (le reste : bourrelets sur les côtés)`);
  // rapporter au tas : caver, lever un peu, avancer au pied du tas et déverser sur le tas
  const pile0 = C.ground(14, 39).vol;
  C.pose(0.2, 0.6); C.drive('AV', 0.4, () => C.lipX() > 16.5);
  C.pose(0.55, 0.6); C.pose(0.55, -0.8); C.step(2, { brake: 1 }); C.settle();
  const pile1 = C.ground(14, 39).vol;
  if (S.load > 0.05 || pile1 - pile0 < got - 0.05) fail(`retour au tas : ${f2(pile1 - pile0)} m³ ajoutés au tas sur ${f2(got)}`);
  else ok(`le gravier repris est déversé sur le tas (${f2(pile1 - pile0)} m³)`);
  if (Math.abs(C.total() - V0) > 1e-3) fail(`volume non conservé : ${f2(V0)} → ${f2(C.total())} m³`);
}

// 4. Lame vers le bas (dents au sol en premier), en avançant au pied du tas : le godet coupe le tas ; ce qu'il ne retient
//    pas est poussé devant la lame.
{
  const C = cour(), { S } = C, V0 = C.total();
  S.x = 8; S.joint();                     // lame à 2 m du pied du tas (dents au sol : le chargeur avance lentement)
  C.pose(0.06, -0.2);
  const e = S.edgeHeight();
  let pushed = 0;
  S.gear = 'AV'; C.step(30, { throttle: 1 }, () => { if (S.scraping) pushed++; return S.inPile && S.v < 0.05; });
  if (!(e < 0.06 && pushed > 0 && S.load < S.heldMax() + 0.05)) fail(`lame vers le bas : lame à ${f2(e)} m, poussé ${pushed} pas, godet ${f2(S.load)} m³`);
  else ok(`lame vers le bas au pied du tas : le godet prend ${f2(S.load)} m³ et pousse le reste devant la lame`);
  if (Math.abs(C.total() - V0) > 1e-3) fail(`lame vers le bas : volume non conservé : ${f2(V0)} → ${f2(C.total())} m³`);
}

if (fails) { console.error(`\n${fails} échec(s)`); process.exit(1); }
console.log('\nGodet et gravier : tout est correct.');
