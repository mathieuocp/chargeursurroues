// Simulateur de conduite : équilibre du chargeur articulé (masses, centres de gravité, zone de stabilité).
//
// Repère : celui du châssis arrière, origine à l'articulation, x vers l'avant, z vers la droite de l'opérateur,
// y vers le haut. Le châssis avant (bras, godet, charge) tourne de γ autour de l'articulation (+ = à gauche) :
// un point (u, w) du châssis avant est en x = u cos γ + w sin γ, z = −u sin γ + w cos γ.
//
// Charge de basculement (ISO 14397-1) : bras horizontal, godet cavé à fond, charge au centre du godet. Le chargeur
// vide (godet baissé, en ligne droite) porte alors environ 42 % de son poids sur l'essieu avant, 58 % à l'arrière,
// comme les chargeuses de cette taille (fiches JCB 427 et 437 : 45 et 47 % ; Cat 986K : 44 à 47 %).
// Masses (fiche type STAB_EXAMPLE : 18 724 kg) : châssis arrière (moteur, contrepoids, cabine), châssis avant,
// bras de levage, godet vide, puis le matériau du godet. La position du châssis arrière est réglée pour que la
// charge de basculement en ligne droite, bras horizontal, soit celle de la fiche (13 586 kg). Le même modèle
// donne, au braquage maximal (40°), environ 11 800 kg (fiche : 11 682 kg) : le contrepoids se rapproche de
// la ligne de basculement.
//
// Zone de stabilité (vue de dessus) : triangle entre les deux roues avant (bord extérieur des pneus) et l'axe
// d'oscillation de l'essieu arrière (au centre de l'essieu arrière). Le chargeur bascule quand le centre de
// gravité combiné, déplacé par l'inertie (freinage, force centrifuge, pente), sort du triangle :
//  - avant : rapport du moment qui fait basculer (charge, freinage, pente) au moment qui retient (machine) ;
//    100 % = le centre de gravité combiné est au-dessus de l'essieu avant ;
//  - côté : 1 − marge actuelle / marge du chargeur vide en ligne droite (distance du centre de gravité aux
//    côtés du triangle) ; 100 % = le centre de gravité est sur un côté du triangle.
export const L = 1.65;            // articulation – essieu (m)
export const EDGE_W = 1.4;        // demi-largeur au bord extérieur des pneus (m)
const G = 9.81;
export const MASS = { rear: 12224, front: 3200, arm: 1700, bucket: 1600 };
const H_REAR = 1.3, U_FRONT = 1.4, H_FRONT = 1.0;
const BUCKET_CG = [0.7, 0.1];     // centre de gravité du godet vide (repère du godet)

// point du châssis avant → repère du châssis arrière
export function rot(u, w, g) { const c = Math.cos(g), s = Math.sin(g); return [u * c + w * s, -u * s + w * c]; }

// bp(lift, curl, bx, by) : point du godet dans le châssis avant (Loader.bucketPoint)
export function makeBalance(bp, armPivot, loadCg, liftRef, tipLine, refCurl = 0) {
  // pièces du châssis avant (u, h) pour une pose
  const frontParts = (lift, curl) => {
    const pin = bp(lift, curl, 0, 0), bk = bp(lift, curl, ...BUCKET_CG);
    return [
      { k: 'front', m: MASS.front, u: U_FRONT, h: H_FRONT },
      { k: 'arm', m: MASS.arm, u: (armPivot[0] + pin.x) / 2, h: (armPivot[1] + pin.y) / 2 },
      { k: 'bucket', m: MASS.bucket, u: bk.x, h: bk.y },
    ];
  };
  // position du châssis arrière : moment qui retient, en ligne droite, bras horizontal = charge de basculement
  const ref = bp(liftRef, refCurl, ...loadCg), refArm = ref.x - L;
  const tip0 = tipLine * refArm + frontParts(liftRef, refCurl).reduce((a, p) => a + p.m * (p.u - L), 0);
  const xRear = L - tip0 / MASS.rear;

  // triangle de stabilité (repère arrière) pour une articulation γ
  const triangle = (g) => ({ fl: rot(L, -EDGE_W, g), fr: rot(L, EDGE_W, g), p: [-L, 0] });
  // distance signée (positive à l'intérieur) d'un point à la droite a→b ; inside : un point du côté intérieur
  const sdist = (q, a, b, inside) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], n = Math.hypot(dx, dz);
    const cr = (pt) => (dx * (pt[1] - a[1]) - dz * (pt[0] - a[0])) / n;
    return cr(q) * Math.sign(cr(inside));
  };

  function compute({ lift, curl, gamma, loadKg, aLong = 0, aLat = 0, pitch = 0, forward = true }) {
    const parts = [{ k: 'rear', m: MASS.rear, x: xRear, z: 0, h: H_REAR, front: false }];
    for (const p of frontParts(lift, curl)) { const [x, z] = rot(p.u, 0, gamma); parts.push({ ...p, x, z, front: true }); }
    const lc = bp(lift, curl, ...loadCg);
    const load = { k: 'load', m: loadKg, u: lc.x, h: Math.max(0.5, lc.y), front: true };
    [load.x, load.z] = rot(load.u, 0, gamma);
    const all = loadKg > 1 ? [...parts, load] : parts;
    const Mt = all.reduce((a, p) => a + p.m, 0);
    const cg = { x: 0, z: 0, h: 0 };
    for (const p of all) { cg.x += p.m * p.x; cg.z += p.m * p.z; cg.h += p.m * p.h; }
    cg.x /= Mt; cg.z /= Mt; cg.h /= Mt;
    // machine seule (sans le matériau)
    const Mm = parts.reduce((a, p) => a + p.m, 0);
    const mc = { x: parts.reduce((a, p) => a + p.m * p.x, 0) / Mm, z: parts.reduce((a, p) => a + p.m * p.z, 0) / Mm, h: parts.reduce((a, p) => a + p.m * p.h, 0) / Mm };
    // avant : distances le long du châssis avant (u), mesurées depuis l'essieu avant
    const uOf = (x, z) => x * Math.cos(gamma) - z * Math.sin(gamma);
    const hold = parts.reduce((a, p) => a + p.m * (L - uOf(p.x, p.z)), 0);          // moment qui retient (kg·m)
    const brake = forward ? Math.max(0, aLong) / G * Mt * cg.h : 0;
    const slope = -Math.sin(pitch) * Mt * cg.h;                                      // pente : l'avant descend → +
    const front = (loadKg * (load.u - L) + brake + slope) / hold;
    // déplacement du centre de gravité par l'inertie : freinage et pente vers l'avant, force centrifuge sur le côté
    const shiftX = brake / Mt + slope / Mt, shiftZ = aLat * cg.h / G;
    const eff = [cg.x + shiftX, cg.z + shiftZ];
    const T = triangle(gamma), ins = [(T.fl[0] + T.fr[0] + T.p[0]) / 3, (T.fl[1] + T.fr[1] + T.p[1]) / 3];
    const dR = sdist(eff, T.p, T.fr, ins), dL = sdist(eff, T.p, T.fl, ins);
    const dmin = Math.min(dR, dL);
    // lignes de basculement : distance du centre de gravité (d0, au repos) et du centre de gravité déplacé par
    // l'inertie (dE). Triangle : roue avant – axe d'oscillation ; quadrilatère (essieu arrière en butée) : roue
    // avant – roue arrière du même côté. Avant : essieu avant.
    const cgp = [cg.x, cg.z], rr = [-L, EDGE_W], rl = [-L, -EDGE_W];
    const lines = {
      1: { tri: [sdist(cgp, T.p, T.fr, ins), dR], quad: [sdist(cgp, rr, T.fr, ins), sdist(eff, rr, T.fr, ins)] },
      [-1]: { tri: [sdist(cgp, T.p, T.fl, ins), dL], quad: [sdist(cgp, rl, T.fl, ins), sdist(eff, rl, T.fl, ins)] },
      front: [L - uOf(cg.x, cg.z), L - uOf(...eff)],
    };
    return { parts, load, all, Mt, cg, mc, eff, tri: T, front, sideMargin: dmin, sideDir: dR < dL ? 1 : -1, hold, uEff: uOf(...eff), lines };
  }
  // marge de référence : chargeur vide, ligne droite, godet en position de transport
  const empty = compute({ lift: 0.06, curl: 0.2, gamma: 0, loadKg: 0 });
  const refMargin = empty.sideMargin;
  return {
    compute(st) { const r = compute(st); r.side = Math.max(0, 1 - r.sideMargin / refMargin); return r; },
    xRear, refMargin, refArm, empty,
    tipLoad: (gamma) => { const r = compute({ lift: liftRef, curl: refCurl, gamma, loadKg: 0 }); return r.hold / refArm; },
  };
}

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
