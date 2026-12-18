// Simulateur de conduite : le chantier autour de la cour (même style que l'entrepôt du chariot).
// Repère : x vers l'avant du chargeur au départ, z vers la droite, y vers le haut (voir sim-yard.js).
// - trois tas : gravier (devant), sable (à gauche, au fond), pierre concassée (à droite, au fond) ;
// - trémie avec convoyeur (à gauche, derrière le départ), rampe d'essai (montée, palier, descente) ;
// - roulotte de chantier, zone piétonne protégée par des glissières de béton, passage pour piétons,
//   abri du signaleur et un piéton qui va de la roulotte à l'abri ;
// - clôture du chantier, panneaux (vitesse, zone piétonne, angle mort, ÉPI, rampe, trémie, stationnement) ;
// - cibles au sol des exercices (seulement les deux prochaines).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { Personnage } from './personnage.js';

// ---- plan du chantier (m) : utilisé par la physique, le plan (minicarte) et les exercices
export const SITE = {
  fence: { x0: -46, x1: 46, z0: -32, z1: 32 },
  gate: { x: 21, half: 4 },   // portail ouvert de la clôture du fond (+z) : sortie du camion plein (TRUCK_PATH, sim-yard.js)
  park: { x0: -10, x1: 0, z0: -2.2, z1: 2.2 },
  ramp: { x0: -38, x1: -12, z0: 16.75, z1: 23.25, up: -21, top: -29, H: 1.5 },   // montée de x1 à up, palier, descente
  hopper: { x: -24, z: -17, half: 1.45, top: 2.5 },
  trailer: { x: -8, z: -13, hx: 4.8, hz: 1.4 },
  cross: { x: 4.2, z0: -9.0, z1: 6.8 },          // passage pour piétons (ligne du centre)
  walk: [[-6, -10.9], [-6, -9.8], [4.2, -9.8], [4.2, 7.5], [-1.4, 7.5]],   // trajet du piéton : roulotte → abri
  booth: { x: -3.2, z: 7.6 },
};

// hauteur du sol de la rampe (0 ailleurs)
export function rampHeight(x, z) {
  const R = SITE.ramp;
  if (z < R.z0 || z > R.z1 || x < R.x0 || x > R.x1) return 0;
  if (x >= R.up) return (R.x1 - x) / (R.x1 - R.up) * R.H;
  if (x >= R.top) return R.H;
  return (x - R.x0) / (R.top - R.x0) * R.H;
}

// panneau (texte sur toile), tourné vers rotY (0 = face vers +x)
function signTexture(lines, { bg = '#ffffff', fg = '#1e516d', border = '#1e516d', w = 512, h = 320, icon = null } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d');
  x.fillStyle = bg; x.fillRect(0, 0, w, h);
  x.lineWidth = 18; x.strokeStyle = border; x.strokeRect(9, 9, w - 18, h - 18);
  let y0 = 40;
  if (icon) { icon(x, w, h); y0 = h * 0.5; }
  const n = lines.length, lh = (h - y0 - 30) / n;
  x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle';
  lines.forEach((t, i) => {
    let fs = Math.min(lh * 0.8, 96);
    x.font = `800 ${fs}px Arial, sans-serif`;
    while (x.measureText(t).width > w - 60 && fs > 20) { fs -= 4; x.font = `800 ${fs}px Arial, sans-serif`; }
    x.fillText(t, w / 2, y0 + lh * (i + 0.5));
  });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

// pictogramme : silhouette de piéton
const walker2D = (fg) => (x, w, h) => {
  x.fillStyle = fg; const cx = w / 2, s = h / 320;
  x.beginPath(); x.arc(cx, 52 * s, 20 * s, 0, 7); x.fill();
  x.lineWidth = 16 * s; x.strokeStyle = fg; x.lineCap = 'round';
  x.beginPath(); x.moveTo(cx, 78 * s); x.lineTo(cx - 4 * s, 120 * s); x.lineTo(cx - 26 * s, 152 * s); x.moveTo(cx - 4 * s, 120 * s); x.lineTo(cx + 22 * s, 150 * s);
  x.moveTo(cx - 24 * s, 100 * s); x.lineTo(cx + 2 * s, 86 * s); x.lineTo(cx + 26 * s, 108 * s); x.stroke();
};

export function buildSite(Y, { Heightfield, Box2 }) {
  const g = Y.g;
  const M = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: o.r ?? 0.9, metalness: o.m ?? 0, transparent: !!o.op, opacity: o.op ?? 1, side: o.side ?? THREE.FrontSide, emissive: o.e ?? 0 });
  const box = (w, h, d, mat, x, y, z, parent = g, round = 0) => {
    const geo = round ? new RoundedBoxGeometry(w, h, d, 2, round) : new THREE.BoxGeometry(w, h, d);
    const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m;
  };
  const flat = (w, d, mat, x, z, y = 0.013, rot = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat); m.rotation.set(-Math.PI / 2, 0, rot); m.position.set(x, y, z); m.receiveShadow = true; g.add(m); return m; };
  const solid = (cx, cz, hx, hz, top, kind, ang = 0) => { const b = new Box2(cx, cz, hx, hz, ang, top); b.kind = kind; Y.blocks.push(b); return b; };
  const conc = M(0xc9c6bd, { r: 0.95 }), yel = M(0xf2c200, { r: 0.8 }), white = M(0xf2f2ee, { r: 0.8 }), steel = M(0x8c939a, { r: 0.5, m: 0.4 });
  const blue = M(0x2b7399, { r: 0.6 }), marine = M(0x1e516d, { r: 0.6 }), dark = M(0x2e3237, { r: 0.7 });

  // ---- trois matériaux : densité (t/m³) et angle de talus naturel propres à chaque tas
  // gravier : 1,8 t/m³, 37° ; sable sec (fin, lisse, clair) : 1,6 t/m³, 33°, tas plus étalé ;
  // pierre concassée (anguleuse, grise, bosselée) : 1,7 t/m³, 40°, tas plus raide
  Y.piles[0].material({ name: 'gravier', density: 1.8, repose: 37, color: 0x7a6f5f });
  Y.piles.push(new Heightfield(g, { cx: 32, cz: -17, size: 16, n: 64, color: 0xc49a5a, floor: 0x978d7b,
    init: (dx, dz) => { const r = Math.hypot(dx * 0.95, dz * 1.1); const t = Math.max(0, 1 - r / 6.0); return Math.min(2.2, 3.1 * t); } })
    .material({ name: 'sable', density: 1.6, repose: 33, color: 0xc49a5a }));
  Y.piles.push(new Heightfield(g, { cx: 33, cz: 17, size: 16, n: 64, color: 0x5d6269, floor: 0x978d7b,
    init: (dx, dz) => { const r = Math.hypot(dx * 1.05, dz); const t = Math.max(0, 1 - r / 5.0); return t > 0 ? Math.min(3.0, 3.9 * t) + 0.16 * Math.sin(dx * 5.3 + dz * 1.7) * Math.sin(dz * 4.1 - dx) * Math.min(1, t * 3) : 0; } })
    .material({ name: 'pierre', density: 1.7, repose: 40, color: 0x5d6269 }));

  // ---- clôture du chantier : poteaux, lisse du haut, grillage (texture de mailles)
  const F = SITE.fence;
  const mesh = document.createElement('canvas'); mesh.width = mesh.height = 64;
  { const x = mesh.getContext('2d'); x.strokeStyle = 'rgba(70,76,82,0.9)'; x.lineWidth = 3; x.beginPath(); x.moveTo(0, 0); x.lineTo(64, 64); x.moveTo(64, 0); x.lineTo(0, 64); x.stroke(); }
  const meshTex = new THREE.CanvasTexture(mesh); meshTex.wrapS = meshTex.wrapT = THREE.RepeatWrapping;
  const fenceSide = (x0, z0, x1, z1) => {
    const L = Math.hypot(x1 - x0, z1 - z0), ang = Math.atan2(-(z1 - z0), x1 - x0);
    const t = meshTex.clone(); t.needsUpdate = true; t.repeat.set(L / 0.6, 2 / 0.6);
    const p = new THREE.Mesh(new THREE.PlaneGeometry(L, 1.9), new THREE.MeshStandardMaterial({ map: t, transparent: true, alphaTest: 0.3, side: THREE.DoubleSide, roughness: 0.8 }));
    p.position.set((x0 + x1) / 2, 1.05, (z0 + z1) / 2); p.rotation.y = ang; g.add(p);
    const rail = box(L, 0.06, 0.06, steel, (x0 + x1) / 2, 2.0, (z0 + z1) / 2); rail.rotation.y = ang;
    const n = Math.round(L / 3);
    for (let i = 0; i <= n; i++) { const k = i / n; box(0.08, 2.1, 0.08, steel, x0 + (x1 - x0) * k, 1.05, z0 + (z1 - z0) * k); }
  };
  const G = SITE.gate;
  fenceSide(F.x0, F.z0, F.x1, F.z0); fenceSide(F.x0, F.z1, G.x - G.half, F.z1); fenceSide(G.x + G.half, F.z1, F.x1, F.z1);
  fenceSide(F.x0, F.z0, F.x0, F.z1); fenceSide(F.x1, F.z0, F.x1, F.z1);
  // portail : deux battants ouverts vers l'extérieur, le long du chemin ; chemin de gravier qui sort de la cour
  for (const sd of [-1, 1]) {
    const hx = G.x + sd * G.half;
    box(0.16, 2.4, 0.16, steel, hx, 1.2, F.z1);
    const leaf = new THREE.Group(); leaf.position.set(hx, 0, F.z1); g.add(leaf);
    box(0.06, 0.06, G.half - 0.2, steel, 0, 1.95, (G.half - 0.2) / 2, leaf); box(0.06, 0.06, G.half - 0.2, steel, 0, 0.25, (G.half - 0.2) / 2, leaf);
    box(0.06, 1.75, 0.06, steel, 0, 1.1, G.half - 0.25, leaf);
    const t = meshTex.clone(); t.needsUpdate = true; t.repeat.set((G.half - 0.2) / 0.6, 1.7 / 0.6);
    const pnl = new THREE.Mesh(new THREE.PlaneGeometry(G.half - 0.2, 1.7), new THREE.MeshStandardMaterial({ map: t, transparent: true, alphaTest: 0.3, side: THREE.DoubleSide, roughness: 0.8 }));
    pnl.rotation.y = Math.PI / 2; pnl.position.set(0, 1.1, (G.half - 0.2) / 2); leaf.add(pnl);
  }
  flat(7, 40, M(0x978d7b, { r: 1 }), G.x, F.z1 + 20, 0.011);
  // merlon de terre au fond de la cour, derrière les tas (arrête une machine qui recule trop loin)
  const bs = new THREE.Shape([new THREE.Vector2(-1.8, 0), new THREE.Vector2(-0.5, 1.1), new THREE.Vector2(0.5, 1.1), new THREE.Vector2(1.8, 0)]);
  const berm = new THREE.Mesh(new THREE.ExtrudeGeometry(bs, { depth: 50, bevelEnabled: true, bevelThickness: 0.6, bevelSize: 0.3, bevelSegments: 2 }), M(0x8a7a62, { r: 1 }));
  berm.position.set(42.5, 0, -25); berm.castShadow = berm.receiveShadow = true; g.add(berm);
  solid(42.5, 0, 1.6, 25, 0.9, 'berm');

  // ---- stationnement et inspection : deux places, grand « P », bande jaune d'inspection autour de la place 1
  const P = SITE.park;
  flat(10.6, 0.12, white, -5, -6.6); flat(0.12, 4.5, white, -10, -4.4);
  const ptex = signTexture(['P'], { bg: 'rgba(0,0,0,0)', fg: '#f2f2ee', border: 'rgba(0,0,0,0)', w: 256, h: 256 });
  const pm = flat(2.4, 2.4, new THREE.MeshStandardMaterial({ map: ptex, transparent: true, roughness: 0.8 }), -8.6, 0, 0.014, -Math.PI / 2);
  pm.material.depthWrite = false;
  for (const [w, d, x, z] of [[11.2, 0.18, -5, -2.6], [11.2, 0.18, -5, 2.6], [0.18, 5.4, -10.6, 0]]) flat(w, d, yel, x, z, 0.012);

  // ---- rampe d'essai : montée (17 %), palier de 8 m, descente ; murets de chaque côté
  const R = SITE.ramp;
  const prof = new THREE.Shape([new THREE.Vector2(R.x1, 0), new THREE.Vector2(R.up, R.H), new THREE.Vector2(R.top, R.H), new THREE.Vector2(R.x0, 0)]);
  const rampGeo = new THREE.ExtrudeGeometry(prof, { depth: R.z1 - R.z0, bevelEnabled: false });
  const ramp = new THREE.Mesh(rampGeo, M(0xa39b8d, { r: 1 })); ramp.position.z = R.z0; ramp.castShadow = ramp.receiveShadow = true; g.add(ramp);
  for (const z of [R.z0 - 0.2, R.z1]) {
    const wall = new THREE.Shape([new THREE.Vector2(R.x1, 0), new THREE.Vector2(R.x1, 0.6), new THREE.Vector2(R.up, R.H + 0.6), new THREE.Vector2(R.top, R.H + 0.6), new THREE.Vector2(R.x0, 0.6), new THREE.Vector2(R.x0, 0)]);
    const w = new THREE.Mesh(new THREE.ExtrudeGeometry(wall, { depth: 0.2, bevelEnabled: false }), conc); w.position.z = z; w.castShadow = w.receiveShadow = true; g.add(w);
    solid((R.x0 + R.x1) / 2, z + 0.1, (R.x1 - R.x0) / 2, 0.14, R.H + 0.6, 'ramp');
  }
  // bandes jaunes au haut de la montée et de la descente (début du palier)
  for (const x of [R.up, R.top]) { const s = flat(0.25, R.z1 - R.z0, yel, x, (R.z0 + R.z1) / 2, R.H + 0.012); s.rotation.set(-Math.PI / 2, 0, 0); }

  // ---- trémie et convoyeur
  const H = SITE.hopper;
  const hop = new THREE.Group(); hop.position.set(H.x, 0, H.z); g.add(hop);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(0.22, H.top - 1.1, 0.22, steel, sx * 1.2, (H.top - 1.1) / 2, sz * 1.2, hop);
  const fun = new THREE.Mesh(new THREE.CylinderGeometry(H.half * Math.SQRT2 + 0.1, 0.7, 1.3, 4, 1, true), M(0x2b7399, { r: 0.6, side: THREE.DoubleSide }));
  fun.rotation.y = Math.PI / 4; fun.position.y = H.top - 0.65; fun.castShadow = true; hop.add(fun);
  for (const [w, d, x, z] of [[3.2, 0.12, 0, -1.6], [3.2, 0.12, 0, 1.6], [0.12, 3.2, -1.6, 0], [0.12, 3.2, 1.6, 0]]) box(w, 0.14, d, marine, x, H.top, z, hop);
  box(2.4, 0.06, 2.4, M(0x111316, { r: 1 }), 0, H.top - 1.25, 0, hop);   // grille (fond visible)
  // convoyeur : vers l'ouest, il monte de 1,2 m à 4,5 m
  const cv = box(14.2, 0.35, 1.0, dark, H.x - 8.5, 2.45, H.z); cv.rotation.z = -Math.atan(3.1 / 14);
  for (const k of [0.35, 0.7, 1]) { const x = H.x - 1.5 - k * 13, h = 0.7 + k * 3.1; box(0.18, h, 0.18, steel, x, h / 2, H.z - 0.4); box(0.18, h, 0.18, steel, x, h / 2, H.z + 0.4); }
  solid(H.x, H.z, 1.7, 1.7, H.top + 0.1, 'hopper');
  solid(H.x - 8.5, H.z, 7.2, 0.6, 2.5, 'hopper');
  flat(3.4, 0.3, yel, H.x, H.z + 2.2);                // ligne d'arrêt des roues avant (comme au camion)
  Y.hopper = { bed: new Box2(H.x, H.z, H.half, H.half, 0, H.top), top: H.top, vol: 0 };

  // ---- roulotte de chantier (bureau), sur blocs ; porte et marches côté zone piétonne
  const T = SITE.trailer;
  const tr = new THREE.Group(); tr.position.set(T.x, 0, T.z); g.add(tr);
  for (const x of [-3.8, 0, 3.8]) for (const s of [-1, 1]) box(0.5, 0.5, 0.5, conc, x, 0.25, s * 1.1, tr);
  box(T.hx * 2, 2.5, T.hz * 2, M(0xe9e6df, { r: 0.8 }), 0, 1.75, 0, tr, 0.06);
  box(T.hx * 2 + 0.1, 0.12, T.hz * 2 + 0.1, marine, 0, 3.02, 0, tr);
  box(T.hx * 2 + 0.02, 0.25, T.hz * 2 + 0.02, blue, 0, 0.62, 0, tr);
  const glass = M(0x8fb3c4, { r: 0.2 });
  for (const x of [-3, -0.5, 3.2]) box(1.2, 0.8, 0.05, glass, x, 2.0, T.hz + 0.01, tr);
  box(0.95, 2.0, 0.05, M(0x5d6670, { r: 0.6 }), 2.0, 1.5, T.hz + 0.02, tr);   // porte
  for (let i = 0; i < 3; i++) box(1.1, 0.12, 0.32, steel, 2.0, 0.18 + i * 0.17, T.hz + 0.9 - i * 0.28, tr);
  solid(T.x, T.z, T.hx + 0.1, T.hz + 0.1, 3.1, 'trailer');
  solid(T.x + 2.0, T.z + T.hz + 0.6, 0.6, 0.5, 0.6, 'trailer');

  // ---- zone piétonne : allée jaune hachurée, glissières de béton (côté circulation), passage pour piétons
  const Wk = SITE.walk, C = SITE.cross;
  const walkMat = M(0xe8c547, { r: 0.85 });
  flat(11.2, 1.5, walkMat, -1.4, -9.8, 0.012);                 // allée roulotte → passage
  flat(6.4, 1.4, walkMat, 1.4, 7.5, 0.012);                    // allée passage → abri
  for (let z = C.z0 + 0.3; z < C.z1; z += 1.0) flat(1.6, 0.5, white, C.x, z, 0.014);   // bandes du passage
  flat(0.12, C.z1 - C.z0, white, C.x - 1.0, (C.z0 + C.z1) / 2, 0.014); flat(0.12, C.z1 - C.z0, white, C.x + 1.0, (C.z0 + C.z1) / 2, 0.014);
  const jersey = (x0, x1, z) => {
    for (let x = x0; x < x1 - 0.1; x += 2) {
      const L = Math.min(2, x1 - x) - 0.06;
      const b = box(L, 0.5, 0.6, conc, x + L / 2, 0.25, z, g, 0.05); b.receiveShadow = true;
      box(L, 0.4, 0.3, conc, x + L / 2, 0.68, z, g, 0.05);
      box(L * 0.9, 0.1, 0.31, M(0xd8423a, { r: 0.7 }), x + L / 2, 0.8, z);
    }
    solid((x0 + x1) / 2, z, (x1 - x0) / 2, 0.32, 0.88, 'barrier');
  };
  jersey(-6.8, 3.0, -8.75); jersey(-1.8, 3.0, 6.55);
  // abri du signaleur
  const B = SITE.booth;
  box(1.6, 2.3, 1.6, M(0xf2f2ee, { r: 0.7 }), B.x, 1.15, B.z, g, 0.05); box(1.8, 0.1, 1.8, marine, B.x, 2.35, B.z);
  box(0.05, 0.6, 1.0, glass, B.x + 0.81, 1.6, B.z);
  solid(B.x, B.z, 0.9, 0.9, 2.4, 'booth');

  // ---- panneaux sur poteaux (face vers rotY ; 0 = face vers +x, π = vers −x)
  const sign = (x, z, rotY, lines, o = {}, w = 1.5, h = 0.95, post = 2.0) => {
    const s = new THREE.Group(); s.position.set(x, 0, z); s.rotation.y = rotY; g.add(s);
    box(0.09, post, 0.09, steel, 0, post / 2, 0, s);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: signTexture(lines, o), roughness: 0.6 }));
    face.rotation.y = Math.PI / 2; face.position.set(0.06, post + h / 2 - 0.1, 0); s.add(face);
    box(0.04, h, w, M(0xdfe3e6, { r: 0.6 }), 0.02, post + h / 2 - 0.1, 0, s);
    solid(x, z, 0.2, 0.2, post + h, 'sign');
    return s;
  };
  const speed = (x, w, h) => { x.fillStyle = '#fff'; x.strokeStyle = '#c4313a'; x.lineWidth = 26; x.beginPath(); x.arc(w / 2, h * 0.28, h * 0.2, 0, 7); x.fill(); x.stroke(); x.fillStyle = '#1d1f22'; x.font = `800 ${h * 0.2}px Arial`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('10', w / 2, h * 0.29); };
  // à l'entrée de l'aire de travail, à gauche après le passage pour piétons : hors du trajet tas ↔ camion
  sign(6.5, -7.5, Math.PI, ['VITESSE MAXIMALE', '10 km/h'], { icon: speed, h: 400 }, 1.2, 1.0);
  // repère de chaque tas : nom du matériau, densité, couleur et flèche vers le tas (vu en arrivant du départ)
  const matIcon = (hex, dir) => (x, w, h) => {
    const cy = h * 0.27, sw = h * 0.3, ax = dir > 0 ? w * 0.62 : w * 0.38, sx = dir > 0 ? w * 0.24 : w * 0.76;
    x.fillStyle = '#' + hex.toString(16).padStart(6, '0'); x.strokeStyle = '#1d1f22'; x.lineWidth = 6;
    x.beginPath(); x.moveTo(sx - sw * 0.75, cy + sw * 0.5); x.lineTo(sx, cy - sw * 0.5); x.lineTo(sx + sw * 0.75, cy + sw * 0.5); x.closePath(); x.fill(); x.stroke();
    // flèche oblique vers le tas (en avant, à droite ou à gauche)
    x.save(); x.translate(ax, cy); x.rotate(dir > 0 ? -Math.PI / 4 : -3 * Math.PI / 4);
    x.fillStyle = '#1d1f22'; x.beginPath();
    x.moveTo(-60, -14); x.lineTo(20, -14); x.lineTo(20, -38); x.lineTo(70, 0); x.lineTo(20, 38); x.lineTo(20, 14); x.lineTo(-60, 14); x.closePath(); x.fill();
    x.restore();
  };
  const pileSign = (px, pz, dir, name, dens, hex) => sign(px, pz, Math.PI, [name, dens], { bg: '#f2f2ee', fg: '#1d1f22', border: '#1d1f22', icon: matIcon(hex, dir), h: 400 }, 1.4, 1.1, 1.6);
  pileSign(15.2, -6.8, 1, 'GRAVIER', '1,8 t/m³', 0x7a6f5f);
  pileSign(24.3, -24.4, 1, 'SABLE', '1,6 t/m³', 0xc49a5a);
  pileSign(25.8, 23.6, -1, 'PIERRE CONCASSÉE', '1,7 t/m³', 0x5d6269);
  sign(2.2, -11.4, Math.PI, ['ZONE PIÉTONNE', 'CÉDEZ LE PASSAGE'], { bg: '#f2c200', fg: '#1d1f22', border: '#1d1f22', icon: walker2D('#1d1f22'), h: 400 }, 1.2, 1.0);
  sign(-2.8, -10.95, -Math.PI / 2, ['ANGLE MORT', 'RESTEZ LOIN DES MACHINES'], { bg: '#c4313a', fg: '#ffffff', border: '#ffffff' }, 1.6, 0.9);
  sign(-12, 3.6, 0, ['STATIONNEMENT', 'INSPECTION AVANT USAGE'], { bg: '#1e516d', fg: '#ffffff', border: '#ffffff' }, 1.8, 0.9);
  sign(-9.6, 14.4, 0, ['RAMPE 17 %', 'GODET BAS'], { bg: '#f2c200', fg: '#1d1f22', border: '#1d1f22' }, 1.4, 0.9);
  sign(-20.8, -14.1, 0, ['TRÉMIE', 'ARRÊT À LA LIGNE'], { bg: '#1e516d', fg: '#ffffff', border: '#ffffff' }, 1.4, 0.9);
  // ÉPI : sur le mur de la roulotte, à côté de la porte
  const epi = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.75), new THREE.MeshStandardMaterial({ map: signTexture(['ÉPI OBLIGATOIRES', 'CASQUE · DOSSARD · BOTTES'], { bg: '#2b7399', fg: '#ffffff', border: '#ffffff' }), roughness: 0.6 }));
  epi.position.set(T.x + 0.9, 1.9, T.z + T.hz + 0.04); g.add(epi);

  // ---- cônes : entrée de la rampe et coin de la trémie
  for (const [x, z] of [[-11, 15.8], [-11, 24.2], [-21.5, -13.6], [-26.5, -13.6]]) Y.addCone(x, z);
  // portes du parcours de cônes (exercice 2) : deux cônes par porte, 5,4 m entre les cônes
  for (const [x, z] of [[-18, -1], [-25, 1], [-32, -1], [-27, 9]]) { Y.addCone(x, z - 2.7); Y.addCone(x, z + 2.7); }

  // ---- piéton
  Y.walker = new Walker(g, Wk);
  // ---- cibles des exercices
  Y.targets = new Targets(g);
}

// Piéton en dossard (personnage commun du chariot) : va de la roulotte à l'abri du signaleur et revient.
// Il attend au bord du passage tant qu'un chargeur en mouvement en est à moins de 9 m (il ne traverse pas devant
// une machine qui roule) ; il traverse quand le chargeur est loin ou arrêté.
// Il ne marche jamais vers une machine qui lui barre le chemin : si le chargeur (même arrêté) passe à moins de
// PED_CLEAR de son trajet, dans les PED_AHEAD prochains mètres, il reste où il est (blocked) jusqu'à ce que le chemin
// soit libre. Au bord du passage, il regarde tout le passage : il ne s'engage pas sur un passage occupé et attend sur
// le trottoir, hors de la zone de 3,5 m du chargeur (l'opérateur peut alors dégager sans faute). Seul un chargeur
// qui roule peut donc toucher le piéton (règle « piéton heurté » de sim.js).
const PED_CLEAR = 0.8;            // distance gardée entre le piéton et le contour de la machine (m)
const PED_AHEAD = 4.5;            // longueur du trajet regardée devant le piéton (m) ; au bord du passage : tout le passage

// contour du chargeur vu de haut : côtés du châssis (points de bodyPts(), par paires gauche/droite), puis lame du godet
function machineOutline(S) {
  const pts = S.bodyPts(), L = [], R = [];
  for (let k = 0; k + 1 < pts.length; k += 2) { L.push(pts[k]); R.push(pts[k + 1]); }
  const front = [];
  if (S.bucket) { const u = S.bucket(1.75, -0.52).x; front.push(S.frontPt(u, -1.5), S.frontPt(u, 1.5)); }
  else if (pts.length % 2) front.push(pts[pts.length - 1]);
  return [...L, ...front, ...R.reverse()];
}
// distance d'un point au contour du chargeur (0 dedans)
export function machineDist(S, x, z) {
  const P = machineOutline(S);
  let d = 99, inside = false;
  for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
    const [ax, az] = P[j], [bx, bz] = P[i];
    if ((az > z) !== (bz > z) && x < ax + (z - az) * (bx - ax) / (bz - az)) inside = !inside;
    const ex = bx - ax, ez = bz - az, l2 = ex * ex + ez * ez;
    const t = l2 ? Math.max(0, Math.min(1, ((x - ax) * ex + (z - az) * ez) / l2)) : 0;
    d = Math.min(d, Math.hypot(ax + ex * t - x, az + ez * t - z));
  }
  return inside ? 0 : d;
}

export class Walker {
  constructor(parent, path) {
    // personnage commun des formations (src/personnage.js)
    const f = this.fig = new Personnage({ role: 'pieton' });
    const g = this.g = f.g; parent.add(g);
    this.legs = f.legs;
    this.arms = f.arms;
    this.path = path;
    this.reset();
  }
  reset() { this.i = 0; this.dir = 1; this.x = this.path[0][0]; this.z = this.path[0][1]; this.wait = 3; this.phase = 0; this.h = 0; this.stopped = false; this.blocked = false; this.sync(); }
  // sur le passage pour piétons (entre les deux trottoirs)
  crossing() { return Math.abs(this.x - SITE.cross.x) < 0.3 && this.z > SITE.cross.z0 + 0.2 && this.z < SITE.cross.z1 - 0.2; }
  update(dt, S) {
    let moving = false;
    if (this.wait > 0) this.wait -= dt;
    else {
      const P = this.path, j = this.i + this.dir;
      const [tx, tz] = P[j];
      // au bord du passage : attendre que le chargeur soit loin ou arrêté
      const atCurb = Math.abs(this.x - SITE.cross.x) < 0.05 && !this.crossing() && Math.abs(tx - SITE.cross.x) < 0.05;
      let go = true;
      if (atCurb && S) {
        const dx = Math.max(0, Math.abs(S.jx - SITE.cross.x) - 1), dzc = Math.max(0, SITE.cross.z0 - S.jz, S.jz - SITE.cross.z1);
        const near = Math.hypot(dx, dzc) < 9;
        this.stillT = Math.abs(S.v) < 0.15 ? (this.stillT || 0) + dt : 0;
        go = !near || this.stillT > 1.2;
      }
      // machine sur le trajet (roulant ou arrêtée) : le piéton reste où il est
      this.blocked = false;
      if (go && S && S.bodyPts) {
        const dx = tx - this.x, dz = tz - this.z, d = Math.hypot(dx, dz);
        if (d > 1e-6) {
          const now = machineDist(S, this.x, this.z);
          const look = atCurb ? d : Math.min(d, PED_AHEAD);
          for (let k = 0.4; k <= look + 0.25; k += 0.5) {
            const f = Math.min(k, look) / d, a = machineDist(S, this.x + dx * f, this.z + dz * f);
            if (a < PED_CLEAR && a < now) { this.blocked = true; break; }
          }
        }
        go = !this.blocked;
      }
      this.stopped = !go;
      if (go) {
        const dx = tx - this.x, dz = tz - this.z, d = Math.hypot(dx, dz), step = 1.25 * dt;
        if (d <= step) {
          this.x = tx; this.z = tz; this.i = j;
          if (j === P.length - 1 || j === 0) { this.dir = -this.dir; this.wait = j === 0 ? 8 : 6; }
        } else { this.x += dx / d * step; this.z += dz / d * step; this.h = Math.atan2(dx, dz); moving = true; }
      }
    }
    this.phase = moving ? this.phase + dt * 7 : this.phase * 0.85;
    this.sync();
  }
  sync() {
    this.g.position.set(this.x, 0, this.z); this.g.rotation.y = this.h;
    // amplitude tirée de la phase : immobile (phase ramenée à 0) = jambes droites ; les films pilotent la phase
    this.fig.marche(this.phase, Math.min(1, Math.abs(Math.sin(this.phase)) * 3));
  }
}

// Cibles au sol : anneau, colonne de lumière, numéro. Seulement les deux prochaines (la suivante plus pâle).
export class Targets {
  constructor(parent) {
    this.g = new THREE.Group(); parent.add(this.g);
    this.items = [0, 1].map((k) => {
      const t = new THREE.Group(); this.g.add(t); t.visible = false;
      const c = k ? 0xffffff : 0xf2c200;
      const ring = new THREE.Mesh(new THREE.RingGeometry(1.9, 2.3, 48), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: k ? 0.5 : 0.95, side: THREE.DoubleSide, depthWrite: false }));
      ring.rotation.x = -Math.PI / 2; ring.position.y = 0.03; t.add(ring);
      const col = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.1, 3.5, 32, 1, true), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: k ? 0.08 : 0.16, side: THREE.DoubleSide, depthWrite: false }));
      col.position.y = 1.75; t.add(col);
      const cv = document.createElement('canvas'); cv.width = cv.height = 128;
      const tex = new THREE.CanvasTexture(cv);
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, opacity: k ? 0.6 : 1 }));
      sp.scale.set(1.4, 1.4, 1); sp.position.y = 4.3; t.add(sp);
      // flèche « par ici » au-dessus de la cible (comme le chariot) : elle monte et descend
      let arrow = null;
      if (!k) {
        const am = new THREE.MeshStandardMaterial({ color: 0xf2c200, emissive: 0x6a5200, roughness: 0.5 });
        arrow = new THREE.Group();
        const head = new THREE.Mesh(new THREE.ConeGeometry(0.55, 0.9, 20), am); head.rotation.x = Math.PI; arrow.add(head);
        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.8, 14), am); shaft.position.y = 0.8; arrow.add(shaft);
        arrow.position.y = 5.6; t.add(arrow);
      }
      return { t, ring, col, cv, tex, sp, arrow, label: null };
    });
    // chevrons au sol (demande 273, comme le chariot et le pont) : trois chevrons devant le chargeur, tournés vers la
    // prochaine cible, qui s'allument l'un après l'autre dans le sens de la marche (visibles quand la cible est à plus de 13 m)
    const sh = new THREE.Shape([[0, 0.88], [0.8, -0.08], [0.4, -0.08], [0, 0.4], [-0.4, -0.08], [-0.8, -0.08]].map(([x, y]) => new THREE.Vector2(x, y)));
    const geo = new THREE.ShapeGeometry(sh); geo.rotateX(Math.PI / 2);
    this.guide = new THREE.Group(); this.guide.visible = false; this.g.add(this.guide);
    for (let i = 0; i < 3; i++) {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0xf2c200, transparent: true, opacity: 0.85, depthWrite: false, side: THREE.DoubleSide }));
      m.position.z = i * 1.1; m.scale.setScalar(1.25); m.renderOrder = 2; this.guide.add(m);
    }
  }
  // list : [{ x, z, y?, label }] (au plus deux)
  set(list) {
    this.items.forEach((it, k) => {
      const p = list[k];
      it.t.visible = !!p;
      if (!p) return;
      it.t.position.set(p.x, p.y || 0, p.z);
      const s = p.r ? p.r / 2.1 : 1; it.ring.scale.set(s, s, 1); it.col.scale.set(s, 1, s);
      if (it.label !== p.label) {
        it.label = p.label;
        const x = it.cv.getContext('2d'); x.clearRect(0, 0, 128, 128);
        x.fillStyle = k ? '#5a6068' : '#1e516d'; x.beginPath(); x.arc(64, 64, 58, 0, 7); x.fill();
        x.lineWidth = 8; x.strokeStyle = '#fff'; x.stroke();
        x.fillStyle = '#fff'; x.font = '800 64px Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(p.label ?? ''), 64, 68);
        it.tex.needsUpdate = true;
      }
    });
  }
  pulse(t, S, y0 = 0) {
    const it = this.items[0];
    if (it.t.visible) { it.col.material.opacity = 0.12 + 0.07 * Math.sin(t * 4); it.arrow.position.y = 5.4 + 0.35 * Math.sin(t * 3.5); it.arrow.rotation.y = t; }
    const g = this.guide;
    g.visible = false;
    if (!it.t.visible || !S) return;
    const dx = it.t.position.x - S.jx, dz = it.t.position.z - S.jz, d = Math.hypot(dx, dz);
    if (d < 13) return;
    // à 8,5 m de l'articulation (2 m au-delà de la lame du godet : visibles par-dessus le godet), vers la cible
    const ux = dx / d, uz = dz / d;
    g.visible = true;
    g.position.set(S.jx + ux * 8.5, y0 + 0.05, S.jz + uz * 8.5);
    g.rotation.y = Math.atan2(ux, uz);
    g.children.forEach((m, i) => { const ph = (t * 1.6 - i * 0.3) % 1; m.material.opacity = 0.9 * (0.25 + 0.75 * Math.max(0, Math.sin((ph < 0 ? ph + 1 : ph) * Math.PI))); });
  }
}
