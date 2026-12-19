// Lieux de tournage des films de Prévention (src/films.js, src/prevention.js) qui ne se passent pas dans la cour du
// simulateur. Chaque lieu est un groupe ajouté à la cour pendant le film seulement : quand il est visible, le lecteur
// cache le décor de la cour (src/prevention.js, setLot) ; le simulateur n'est pas touché.
//
// Stationnement enneigé d'un commerce (film « recul », rapport EN004398 de la CNESST : déneigement du stationnement
// d'un commerce, chargeuse qui recule, préposé aux paniers). Mise en scène neutre : neige au sol, bancs de neige,
// façade du commerce (sans nom ni marque), voitures garées, abri à paniers, paniers laissés dans le stationnement,
// lampadaires. Les balises de la zone de déneigement (bonne version) se montrent avec setZone(true).
// Repère : celui de la cour (x vers l'est du film, z vers la droite) ; la chargeuse pousse la neige vers +x.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { baliseQC } from './signalisation-qc.js';

// plan du stationnement (m)
export const LOT = {
  bank: 12.0,                                   // pied du banc de neige où la neige est poussée (x)
  store: -25,                                   // façade du commerce (x)
  zone: { x0: -9.5, x1: 11.2, z0: -4.2, z1: 4.2 },   // zone de déneigement balisée (bonne version)
  carts: [[-4.3, -2.9], [2.6, -8.2], [-13.5, -5.5], [-11.8, -9.4]],   // paniers laissés dans le stationnement
  corral: { x: -10.5, z: 7.5 },                 // abri à paniers
};

const M = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: o.r ?? 0.85, metalness: o.m ?? 0, transparent: !!o.op, opacity: o.op ?? 1 });

// panier d'épicerie : panier en treillis (cadre et parois translucides), poignée, châssis, 4 roulettes ; avant = +z
export function cartMesh() {
  const g = new THREE.Group();
  const steel = M(0xb9c0c6, { r: 0.35, m: 0.7 }), wire = M(0xc8d0d6, { r: 0.4, m: 0.5, op: 0.35 }), red = M(0xc8202a, { r: 0.6 }), blk = M(0x202326, { r: 0.7 });
  const bar = (w, h, d, x, y, z, m = steel) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = true; g.add(b); return b; };
  // parois du panier (treillis) et arêtes
  bar(0.52, 0.42, 0.012, 0, 0.78, -0.36, wire); bar(0.44, 0.38, 0.012, 0, 0.78, 0.4, wire);
  for (const s of [-1, 1]) bar(0.012, 0.42, 0.78, s * 0.25, 0.78, 0.02, wire);
  bar(0.5, 0.012, 0.78, 0, 0.57, 0.02, wire);
  for (const y of [0.57, 0.99]) { bar(0.53, 0.022, 0.022, 0, y, -0.36); bar(0.45, 0.022, 0.022, 0, y, 0.4); for (const s of [-1, 1]) bar(0.022, 0.022, 0.78, s * (y > 0.8 ? 0.26 : 0.24), y, 0.02); }
  // poignée (rouge) à l'arrière
  bar(0.56, 0.035, 0.035, 0, 1.04, -0.48, red); for (const s of [-1, 1]) bar(0.022, 0.12, 0.022, s * 0.27, 1.0, -0.44);
  // châssis et roulettes
  for (const s of [-1, 1]) { bar(0.025, 0.5, 0.025, s * 0.22, 0.32, -0.33); bar(0.025, 0.025, 0.8, s * 0.2, 0.1, 0.02); }
  for (const [x, z] of [[-0.2, -0.36], [0.2, -0.36], [-0.17, 0.4], [0.17, 0.4]]) {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.04, 12), blk); w.rotation.z = Math.PI / 2; w.position.set(x, 0.06, z); g.add(w);
  }
  return g;
}

// voiture garée (caisse arrondie, habitacle vitré, roues, neige sur le toit) ; avant = +x local
function car(color) {
  const g = new THREE.Group();
  const body = M(color, { r: 0.45, m: 0.3 }), glass = M(0x2a3640, { r: 0.15, m: 0.2 }), tire = M(0x18191b, { r: 0.9 }), snow = M(0xf4f7fa, { r: 0.95 });
  const add = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; g.add(o); return o; };
  add(new RoundedBoxGeometry(4.4, 0.75, 1.8, 3, 0.18), body, 0, 0.72, 0);
  add(new RoundedBoxGeometry(2.4, 0.62, 1.62, 3, 0.16), glass, -0.25, 1.32, 0);
  add(new RoundedBoxGeometry(2.2, 0.1, 1.5, 2, 0.05), body, -0.25, 1.64, 0);
  add(new RoundedBoxGeometry(2.0, 0.12, 1.4, 2, 0.06), snow, -0.25, 1.73, 0);
  add(new RoundedBoxGeometry(1.1, 0.06, 1.5, 2, 0.03), snow, 1.6, 1.12, 0);
  for (const [x, z] of [[1.35, 0.82], [1.35, -0.82], [-1.35, 0.82], [-1.35, -0.82]]) {
    const w = add(new THREE.CylinderGeometry(0.34, 0.34, 0.24, 16), tire, x, 0.34, z); w.rotation.x = Math.PI / 2;
  }
  return g;
}

// banc de neige : suite de bosses (ellipsoïdes aplatis) le long d'un segment
function bank(g, mat, x0, z0, x1, z1, h, w) {
  const n = Math.max(2, Math.round(Math.hypot(x1 - x0, z1 - z0) / 1.6));
  let seed = Math.round(Math.abs(x0 * 13 + z0 * 7 + x1 * 3)) + 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i <= n; i++) {
    const k = i / n, s = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 10), mat);
    s.scale.set(w * (0.8 + 0.4 * rnd()), h * (0.75 + 0.45 * rnd()), w * (0.8 + 0.4 * rnd()));
    s.position.set(x0 + (x1 - x0) * k + (rnd() - 0.5) * 0.6, 0, z0 + (z1 - z0) * k + (rnd() - 0.5) * 0.6);
    s.castShadow = true; s.receiveShadow = true; g.add(s);
  }
}

export function buildLot(parent) {
  const g = new THREE.Group(); g.visible = false; parent.add(g);
  const snow = M(0xeef2f6, { r: 0.95 }), packed = M(0xc3c9cf, { r: 0.95 }), plowed = M(0x8f959b, { r: 0.9 });
  // sol enneigé ; voie déjà déneigée (asphalte mouillé, neige tassée) où la chargeuse fait ses va-et-vient
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(150, 150), snow); ground.rotation.x = -Math.PI / 2; ground.position.y = 0.005; ground.receiveShadow = true; g.add(ground);
  const strip = (x0, x1, z0, z1, m, y) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), m); p.rotation.x = -Math.PI / 2; p.position.set((x0 + x1) / 2, y, (z0 + z1) / 2); p.receiveShadow = true; g.add(p); };
  strip(-22, LOT.bank, -6, 6, packed, 0.012);
  strip(-8, LOT.bank - 0.5, -1.7, 1.7, plowed, 0.016);
  // bancs de neige : à l'est (où la neige est poussée), au nord et au sud du stationnement
  bank(g, snow, LOT.bank + 1.2, -11, LOT.bank + 1.2, 11, 2.1, 2.4);
  bank(g, snow, -20, 17, LOT.bank, 17, 1.6, 2.2);
  bank(g, snow, -20, -17, LOT.bank, -17, 1.5, 2.2);
  // façade du commerce (sans nom ni marque) : mur, vitrines, auvent, trottoir
  const wall = new THREE.Mesh(new THREE.BoxGeometry(6, 6.5, 44), M(0xb9a88f, { r: 0.9 })); wall.position.set(LOT.store - 3, 3.25, 0); wall.castShadow = true; wall.receiveShadow = true; g.add(wall);
  const glass = M(0x31495a, { r: 0.12, m: 0.4 }), frame = M(0x3a3f44, { r: 0.6 });
  for (const z of [-14, -7, 0, 7, 14]) {
    const w = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.4, 5.2), glass); w.position.set(LOT.store + 0.02, 1.5, z); g.add(w);
    const f = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.12, 5.4), frame); f.position.set(LOT.store + 0.04, 2.76, z); g.add(f);
  }
  const awn = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.18, 44), M(0x2d6a4f, { r: 0.7 })); awn.position.set(LOT.store + 0.8, 3.4, 0); awn.castShadow = true; g.add(awn);
  const roofSnow = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.2, 44.2), snow); roofSnow.position.set(LOT.store - 3, 6.6, 0); g.add(roofSnow);
  strip(LOT.store, LOT.store + 3, -22, 22, M(0xa7a9aa, { r: 0.9 }), 0.03);
  // voitures garées : rangée sud et rangée nord, perpendiculaires à la voie
  const colors = [0x8a1e24, 0x2f3b48, 0xd9dcdf, 0x4b5a3c, 0x1d1f22, 0x6d7a86, 0x23466b, 0xb8b3a6];
  let k = 0;
  for (const x of [-18, -14.8, -8.2, 5.2, 8.4]) { const c = car(colors[k++ % colors.length]); c.position.set(x, 0, -10.2); c.rotation.y = Math.PI / 2; g.add(c); }
  for (const x of [-17.5, -14.3, -4.5, 1.8, 5.0]) { const c = car(colors[k++ % colors.length]); c.position.set(x, 0, 11.0); c.rotation.y = -Math.PI / 2; g.add(c); }
  // abri à paniers : poteaux, toit, garde-fous ; paniers emboîtés dedans
  {
    const C = LOT.corral, post = M(0x2b7399, { r: 0.5, m: 0.3 }), roof = M(0x9aa3aa, { r: 0.5, m: 0.4 });
    for (const [dx, dz] of [[-1.0, -2.4], [1.0, -2.4], [-1.0, 2.4], [1.0, 2.4]]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.3, 0.1), post); p.position.set(C.x + dx, 1.15, C.z + dz); p.castShadow = true; g.add(p); }
    const r = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.08, 5.2), roof); r.position.set(C.x, 2.32, C.z); r.castShadow = true; g.add(r);
    const rs = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.1, 5.0), snow); rs.position.set(C.x, 2.41, C.z); g.add(rs);
    for (const dx of [-1.0, 1.0]) { const rail = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 4.8), post); rail.position.set(C.x + dx, 0.9, C.z); g.add(rail); }
    for (let i = 0; i < 6; i++) { const c = cartMesh(); c.position.set(C.x, 0, C.z - 1.6 + i * 0.36); g.add(c); }
  }
  // paniers laissés dans le stationnement
  for (const [x, z] of LOT.carts) { const c = cartMesh(); c.position.set(x, 0, z); c.rotation.y = 0.4 + x * 0.3; g.add(c); }
  // lampadaires
  for (const [x, z] of [[-14, 0.5], [-6.5, -14.5], [3.5, 14]]) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.13, 8, 10), M(0x5c6369, { r: 0.5, m: 0.5 })); pole.position.set(x, 4, z); pole.castShadow = true; g.add(pole);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.18, 0.4), M(0x3a3f44)); head.position.set(x + 0.35, 8, z); g.add(head);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.4, 0.5, 12), M(0xbfbab0)); base.position.set(x, 0.25, z); g.add(base);
  }
  // neige poussée devant le godet (suit la lame pendant la poussée, reste en place au recul)
  const blob = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), snow);
  blob.castShadow = true; blob.receiveShadow = true; g.add(blob);
  // balises de la zone de déneigement (bonne version) : tout autour de la zone, tous les 2,5 m
  const zone = new THREE.Group(); zone.visible = false; g.add(zone);
  {
    const Z = LOT.zone, put = (x, z) => { const b = baliseQC(); b.position.set(x, 0, z); zone.add(b); };
    for (let x = Z.x0; x <= Z.x1 + 0.01; x += (Z.x1 - Z.x0) / 8) { put(x, Z.z0); put(x, Z.z1); }
    for (const z of [Z.z0 + (Z.z1 - Z.z0) / 3, Z.z0 + 2 * (Z.z1 - Z.z0) / 3]) put(Z.x0, z);
  }
  return { g, blob, zone };
}
