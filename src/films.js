// Section 3, Prévention : films de démonstration joués dans la cour du simulateur, avec le vrai modèle 3D et la
// vraie physique (src/sim-physics.js : traction, freins, pente, stabilité, basculement). Lecteur : src/prevention.js.
//
// Comme les démonstrations du chariot élévateur (src/demos.js du chariot), chaque film se déroule en 3 temps :
//   1. « Situation dangereuse » : la conduite à risque, à vitesse réelle, en entier (seule l'ouverture est dite) ;
//   2. « Les moments clés » : la même scène reprend, avec des arrêts sur image (repère rouge, phrase dite),
//      dans l'ordre de la chaîne de causes ; le dernier arrêt nomme la conséquence ;
//   3. « Méthode sécuritaire » : la même situation faite correctement, légendes dites ; puis « À retenir ».
// Titre = le bon geste ; risque en sous-titre. Chaque fait vient des fiches de la section Sécurité (src/data.js).
// Aucun chiffre qui ne vient pas d'une fiche (règle 187 du chariot).
// Appui dans le document de formation « 24Formation Chargeur sur pneus.pdf » (docs/sources/ du chariot ; document de
// formation, pas une source officielle : en cas d'écart, la CNESST et le RSST priment) :
//   film 2 (pente) : p. 49, « Pour transporter la charge en descente, roulez en marche arrière » ;
//   film 1 (recul) : p. 33, autocollant « La machine recule » ; alarme de recul à réenclenchement automatique : Code de sécurité
//     pour les travaux de construction, art. 3.10.12 (engins de terrassement) ; « regardez derrière » : fiche Piétons de src/data.js ;
//   film 4 (articulation) : p. 33, « Risque de coincement au niveau de l'articulation du châssis lorsque la machine braque » ;
//   film 3 (ligne électrique) : p. 17, ne pas travailler près de câbles électriques ; distance de 3 m sous 125 000 V : Code de sécurité pour les travaux de construction, art. 5.2.1 (fiche de src/data.js) ;
//     camion placé loin de la ligne avant de charger : même règle (le godet levé pour vider ne doit jamais approcher à moins de 3 m) ;
//     arc électrique qui saute du fil au godet avant le contact : même fiche (« un godet levé près d'une ligne électrique peut créer un arc ») ;
//   film 1 (recul) : le chauffeur du camion va au bureau du chantier par le passage pour piétons (trajet de la cour, src/sim-site.js) ;
//   film 6 (camion) : le document ne parle pas de la cabine du camion (p. 53 et 54 : vider au centre de la benne, vérifier que le
//     camion n'est plus dessous avant d'abaisser) ; « aucune charge au-dessus de la tête des travailleurs » : Code de sécurité pour les
//     travaux de construction, art. 3.10.4, par. 4 ; godet à côté de la cabine, chauffeur dans sa cabine ou hors de la zone : technique
//     « Charger à côté de la cabine du camion » de src/data.js (demande 232) ;
//   film 5 (quitter le poste) : p. 31, « Ne quittez jamais la machine avec le sélecteur de rapport en position de marche AV ou AR avec
//     moteur tournant » ; commandes jamais abandonnées godet levé : Code de sécurité pour les travaux de construction, art. 3.10.4,
//     par. 5 ; godet au sol, point mort, frein, commandes verrouillées, moteur arrêté, clé : fiche « Stationner godet au sol, clé
//     retirée » de src/data.js ; trois points d'appui, face à la machine : p. 15 et 24, et fiche « Monter et descendre face à la machine ».
//
// Segment : { id, d (s), intro, in (commandes, ou (ctx) => commandes), cap (légende), cam, end(ctx) (fin anticipée),
//   every(ctx, h) (à chaque pas de 1/120 s), at(ctx) (au début du segment) }.
// Commandes : { throttle, brake, steer (+ = gauche), lift, curl, gear: 'AV' | 'N' | 'AR' } (comme le simulateur).
// Caméras : { mode: 'fixed', pos, look } (monde) ; { mode: 'follow', off: [u, y, w], look: [u, y, w] } (repère du
//   châssis arrière : u vers l'avant, w vers la droite) ; { mode: 'cab', back } (yeux de l'opérateur).
// Arrêt sur image : { t | seg + after | when(ctx), target(ctx) → [x, y, z], say, kind: 'consequence', shot (gros plan) }.
// Gros plans (demande 283) : chaque arrêt sur image et chaque segment de la bonne version ont le leur (tests/films.js).
// Réactions (demande 212) : une personne heurtée tombe dans le sens de la vitesse du point de la machine qui la
// touche (calculée par la simulation, src/prevention.js) ; le basculement vient de la physique du simulateur.

const DEG = Math.PI / 180;

// position de départ commune : machine prête à rouler (ceinture, frein desserré), godet chargé de gravier
export function base(ctx, { x, z, psi, lift = 0.06, curl = 0.6, load = 0, gear = 'AV', kmh = 13 }) {
  const { S, Y } = ctx;
  S.reset(); Y.reset();
  S.setLevel('normal'); S.range = 2; S.maxKmh = kmh;
  S.x = x; S.z = z; S.psi = psi; S.joint(); S.groundPose();
  S.lift = lift; S.curl = curl;
  if (load) { S.load = load; S.mat = Y.pile; }
  S.gear = gear; S.park = false; S.belt = true;
  ctx.person(false);
  ctx.powerLine(false);
  if (ctx.fill) ctx.fill(false);
}

// marche d'une personne (pas réguliers) vers (x, z) ; vrai quand elle est arrivée
export function walkTo(W, x, z, speed, h) {
  const dx = x - W.x, dz = z - W.z, d = Math.hypot(dx, dz);
  if (d < 0.03) { W.phase *= 0.85; W.sync(); return true; }
  const s = Math.min(d, speed * h);
  W.x += dx / d * s; W.z += dz / d * s; W.h = Math.atan2(dx, dz);
  W.phase += h * speed * 5.6;
  W.sync();
  return false;
}
// la personne se tourne vers un point, sans marcher
export function face(W, x, z) { W.h = Math.atan2(x - W.x, z - W.z); W.phase *= 0.85; W.sync(); }

// repères 3D des arrêts sur image (monde)
// la personne : point du torse, qu'elle soit debout ou tombée (matrice de son groupe)
const PERSON = (c) => { const e = c.W.g.matrix.elements; return [e[12] + e[4] * 1.0, e[13] + e[5] * 1.0, e[14] + e[6] * 1.0]; };
const CAB = (c) => { const [x, z] = c.S.rearPt(-1.2, -0.2); return [x, c.S.y + 2.9, z]; };
const BUCKET = (c) => { const p = c.S.bucket(0.9, 0.3), [x, z] = c.S.frontPt(p.x, 0); return [x, c.S.y + p.y, z]; };
const REAR_WHEELS = (c) => { const [x, z] = c.S.rearPt(-1.65, -1.2); return [x, c.S.y + 0.8, z]; };
const MACHINE = (c) => [c.S.jx, c.S.y + 1.6, c.S.jz];
const ART = (c) => { const [x, z] = c.S.rearPt(-0.2, -1.1); return [x, c.S.y + 1.0, z]; };
// point du châssis arrière (u vers l'avant, y, w vers la droite) : point du monde
const REL = (u, y, w) => (c) => { const [x, z] = c.S.rearPt(u, w); return [x, c.S.y + y, z]; };
const FACE = (c) => c.headPos();                       // visage de l'opérateur assis
const ALARM = REL(-3.55, 1.5, 0);                      // arrière du contrepoids : alarme de recul

// Plans de caméra sur chaque geste (demande 283) : un arrêt sur image (stop.shot) ou un segment de la bonne version
// (segment.shot = { cam, at, d }) montre l'élément en gros plan, en fondu de 0,9 s, puis la vue revient.
// near(at, from) : vise le point at(ctx) depuis un point du châssis arrière (from = [u, y, w]) ;
// view(at, pos) : vise at(ctx) depuis un point du monde (pos = [x, y, z] ou pos(ctx)).
const near = (at, from, fov = 36) => ({ mode: 'aim', at, from, fov });
const view = (at, pos, fov = 36) => ({ mode: 'aim', at, pos, fov });
// point du monde décalé de (dx, dy, dz) par rapport à un repère
const off = (P, dx, dy, dz) => (c) => { const p = P(c); return [p[0] + dx, p[1] + dy, p[2] + dz]; };
// marche le long d'un trajet (liste de points) ; c.state[key] = index du prochain point ; vrai à la fin
export function walkPath(c, pts, speed, h, key = 'wp') {
  const st = c.state; let i = st[key] || 0;
  while (i < pts.length && Math.hypot(pts[i][0] - c.W.x, pts[i][1] - c.W.z) < 0.05) i++;
  st[key] = i;
  if (i >= pts.length) { c.W.phase *= 0.85; c.W.sync(); return true; }
  walkTo(c.W, pts[i][0], pts[i][1], speed, h);
  return false;
}
// longueur du trajet qui reste jusqu'au point d'indice j (m)
function pathLeft(c, pts, j, key = 'wp') {
  let i = c.state[key] || 0, d = 0, x = c.W.x, z = c.W.z;
  for (; i <= j && i < pts.length; i++) { d += Math.hypot(pts[i][0] - x, pts[i][1] - z); x = pts[i][0]; z = pts[i][1]; }
  return d;
}

// ---------------------------------------------------------------- personne coincée à l'articulation
// Place de la personne, dans le repère du châssis arrière : à gauche, entre la roue arrière et la roue avant,
// près des marches de la cabine (porte à gauche).
// rectangle d'une roue (u0..u1, w0..w1) ; distance d'un point (repère du châssis) à ce rectangle
const rectDist = (u, w, [u0, u1, w0, w1]) => Math.hypot(Math.max(u0 - u, 0, u - u1), Math.max(w0 - w, 0, w - w1));
const FRONT_TIRE = [0.85, 2.45, -1.42, -0.7];     // roue avant gauche (repère du châssis avant)
const REAR_TIRE = [-2.45, -0.85, -1.42, -0.7];    // roue arrière gauche (repère du châssis arrière)
// écart libre (m) entre la roue avant et la roue arrière, à l'endroit où se tient la personne
export function gapAt(S, x, z) {
  const loc = (a) => { const dx = x - S.jx, dz = z - S.jz, c = Math.cos(a), s = Math.sin(a); return [dx * c - dz * s, dx * s + dz * c]; };
  const [uf, wf] = loc(S.psi + S.gamma), [ur, wr] = loc(S.psi);
  return { front: rectDist(uf, wf, FRONT_TIRE), rear: rectDist(ur, wr, REAR_TIRE) };
}
const BODY_R = 0.2;   // demi-épaisseur du corps (m)
// place libre (m) depuis (x, z) dans la direction dir, avant la roue arrière ou les marches (châssis arrière)
const STEPS = [-0.83, -0.41, -1.08, -0.88];
export function roomBehind(S, x, z, dir) {
  const c = Math.cos(S.psi), s = Math.sin(S.psi);
  for (let d = 0; d < 2; d += 0.05) {
    const px = x + dir[0] * d, pz = z + dir[1] * d, dx = px - S.jx, dz = pz - S.jz, u = dx * c - dz * s, w = dx * s + dz * c;
    if (rectDist(u, w, REAR_TIRE) < 0.12 || rectDist(u, w, STEPS) < 0.12) return d;
  }
  return 2;
}
// point du pneu avant le plus proche de (x, z) et normale du pneu vers ce point (monde)
export function tireContact(S, x, z) {
  const a = S.psi + S.gamma, c = Math.cos(a), s = Math.sin(a);
  const dx = x - S.jx, dz = z - S.jz, u = dx * c - dz * s, w = dx * s + dz * c;
  const [u0, u1, w0, w1] = FRONT_TIRE, nu = Math.min(u1, Math.max(u0, u)), nw = Math.min(w1, Math.max(w0, w));
  const px = S.jx + nu * c + nw * s, pz = S.jz - nu * s + nw * c, d = Math.hypot(x - px, z - pz) || 1;
  return { p: [px, pz], n: [(x - px) / d, (z - pz) / d] };
}

// ---------------------------------------------------------------- ligne électrique (film 3)
// Ligne de distribution le long de l'aire du camion (sud-nord, x = 7,5), sur deux poteaux ; les fils pendent un peu
// entre les poteaux (point le plus bas au milieu). wireHeight(z) = axe du fil dessiné (src/prevention.js) : la distance
// se mesure au fil tel qu'il est à l'écran. Le camion, à sa place habituelle, a l'arrière de la benne sous le fil extérieur.
// min : distance minimale d'approche d'une ligne de moins de 125 000 V, 3 m (Code de sécurité pour les travaux de
// construction, art. 5.2.1 ; fiche « Rester loin des lignes électriques » de src/data.js). Zone interdite = tout ce
// qui est à moins de 3 m d'un fil (enveloppe en transparence autour des fils, src/prevention.js).
// jump : distance où le film montre l'arc qui saute du fil au godet (« un godet levé près d'une ligne peut créer un
// arc », même fiche). Valeur de mise en scène seulement : elle n'est ni affichée ni dite.
export const LINE = { x: 7.5, z0: -6.0, z1: 25.0, top: 7.0, low: 5.3, wires: [-0.75, 0, 0.75], r: 0.025, min: 3, jump: 0.5 };
export function wireHeight(z) {
  const m = (LINE.z0 + LINE.z1) / 2, hw = (LINE.z1 - LINE.z0) / 2, k = Math.max(-1, Math.min(1, (z - m) / hw));
  return LINE.low + (LINE.top + 0.15 - LINE.low) * k * k;
}
// contour extérieur du godet (repère du godet : bx, by ; src/loader.js, buildBucket) : lèvre roulée, dos, fond,
// lame, bout des dents, haut des flancs. Côtés : w de −1,5 à 1,5 m (largeur 3,0 m).
const BUCKET_OUT = [[0.70, 1.10], [0.36, 1.01], [0.12, 0.64], [0.06, 0.2], [0.08, -0.17], [0.28, -0.5], [0.7, -0.56], [1.52, -0.58], [1.97, -0.52], [0.9, 0.95]];
const BUCKET_W = [-1.5, -0.75, 0, 0.75, 1.5];
// haut du godet (lèvre supérieure) : point du monde ; w = côté
export function bucketTop(S, w = 0) {
  const p = S.bucket(0.70, 1.10), [x, z] = S.frontPt(p.x, w);
  return [x, S.y + p.y, z];
}
// distance (m) entre la tôle du godet et le fil le plus proche (surface du fil), avec les deux points les plus proches :
// p (sur le fil) et from (sur le godet)
export function lineGap(S) {
  let best = null;
  for (const [bx, by] of BUCKET_OUT) {
    const b = S.bucket(bx, by), y = S.y + b.y;
    for (const w of BUCKET_W) {
      const [x, z] = S.frontPt(b.x, w);
      for (const dx of LINE.wires) {
        const wx = LINE.x + dx;
        // point du fil le plus proche : le fil est presque droit, on cherche autour de z
        let bz = z, bd = Infinity;
        for (let k = -4; k <= 4; k++) { const zz = z + k * 0.15, d = Math.hypot(x - wx, y - wireHeight(zz), z - zz); if (d < bd) { bd = d; bz = zz; } }
        const d = bd - LINE.r;
        if (!best || d < best.d) best = { d, p: [wx, wireHeight(bz), bz], from: [x, y, z] };
      }
    }
  }
  if (best) { best.hit = best.d < LINE.jump; best.inside = best.d < LINE.min; }
  return best;
}
// milieu de l'arc (entre le fil et le godet), pour le gros plan
const ARC_MID = (c) => { const g = c.state.arc || c.state.gap || lineGap(c.S); return g.p.map((v, i) => (v + g.from[i]) / 2); };


// ---------------------------------------------------------------- opérateur qui descend du chargeur (film 5)
// Repère du châssis arrière (x vers l'avant, z vers la droite ; porte et marches à gauche, -z). Hanche du personnage :
// 0,92 m au-dessus de ses pieds. Plancher de la cabine : 1,50 m ; dessus des marches : 1,16, 0,80 et 0,44 m (src/loader.js).
const ease = (k) => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); };
const mix = (a, b, k) => a + (b - a) * k;
const SEAT = { pos: [-0.98, 1.2, 0], h: Math.PI / 2, feet: [[-0.47, 1.56, 0.13], [-0.47, 1.56, -0.13]] };
const STAND = [-0.92, 1.5, -0.4], DOOR = [-0.62, 1.5, -0.6];
// appuis de la descente, face à la machine : y du pied, z du corps, z de la semelle
const LEVELS = [{ y: 1.5, z: -0.6, f: -0.6 }, { y: 1.16, z: -1.1, f: -1.06 }, { y: 0.8, z: -1.1, f: -1.06 }, { y: 0.44, z: -1.1, f: -1.06 }];
const T_STAND = 1.3, T_DOOR = 1.0, T_STEP = 0.8;
export const T_LAND = T_STAND + T_DOOR + LEVELS.length * T_STEP;   // pieds au sol (s)
// pieds du personnage debout (cap h, repère du parent)
const under = (p, h, y = p[1]) => [-1, 1].map((s) => [p[0] - s * 0.092 * Math.cos(h), y, p[2] + s * 0.092 * Math.sin(h)]);
// mains assises : manette du bras et du godet (droite), volant (gauche)
const SEAT_HANDS = [[-0.8, 2.24, 0.5], [-0.62, 2.43, -0.17]];
export function opSeat(c, hands = SEAT_HANDS) { c.op.show(true); c.op.set({ ...SEAT, hands }); }
// geste de la main droite vers une commande (repère du châssis), k de 0 à 1 (aller-retour)
export function opReach(c, target, k) {
  const r = Math.sin(Math.PI * Math.max(0, Math.min(1, k)));
  const p = SEAT_HANDS[0].map((v, i) => mix(v, target[i], r));
  c.op.set({ ...SEAT, hands: [p, SEAT_HANDS[1]], smooth: 1 });
}
// descente : t (s) depuis le début ; ground : hauteur du sol (repère du châssis). Au sol, la personne passe dans le
// repère de la cour, recule d'un pas, puis s'éloigne de la machine et se retourne vers elle.
// goal = { to: [x, z], face: [x, z] } : au sol, elle s'écarte de la machine, puis marche vers « to » et se tourne vers
// « face » ; c.state.halt : elle s'arrête où elle est et se tourne vers « face ».
export function opLeave(c, t, door, goal = null) {
  const { S, op } = c, st = c.state;
  door(Math.min(1.25, Math.max(0, (t - 0.9) / 1.0) * 1.25));
  if (t < T_STAND) {                                         // il se lève et se tourne vers la porte
    const k = ease(t / T_STAND), h = mix(SEAT.h, 0, k), pos = SEAT.pos.map((v, i) => mix(v, STAND[i], k));
    const end = under(STAND, 0);
    const feet = SEAT.feet.map((f, i) => f.map((v, j) => mix(v, end[i][j], k) + (j === 1 ? 0.06 * Math.sin(Math.PI * k) : 0)));
    op.set({ pos, h, feet, hands: [k < 0.3 ? SEAT_HANDS[0] : null, k < 0.3 ? SEAT_HANDS[1] : null] });
    return false;
  }
  if (t < T_STAND + T_DOOR) {                                // pas de côté vers le seuil de la porte
    const u = (t - T_STAND) / T_DOOR, k = ease(u), pos = STAND.map((v, i) => mix(v, DOOR[i], k));
    const a = under(STAND, 0), b = under(DOOR, 0);
    const feet = [0, 1].map((i) => { const ki = ease((u - i * 0.35) / 0.6); return a[i].map((v, j) => mix(v, b[i][j], ki) + (j === 1 ? 0.06 * Math.sin(Math.PI * ki) : 0)); });
    op.set({ pos, h: 0, feet, hands: [null, u > 0.4 ? [-0.08, 2.55, -0.8] : null], smooth: 0.08 });
    return false;
  }
  const ground = S.tires ? -S.tires.y : 0;
  const lv = [...LEVELS, { y: ground, z: -1.75, f: -1.75 }];
  const tc = t - T_STAND - T_DOOR, j = Math.floor(tc / T_STEP);
  if (j < LEVELS.length) {                                   // une marche : le pied de tête descend, puis l'autre
    const A = lv[j], B = lv[j + 1], u = tc / T_STEP - j, e = ease(u / 0.7);
    const pos = [-0.62, mix(A.y, B.y, e), mix(A.z, B.z, e)];
    const zOut = j === 0 ? B.f : -1.27;
    const path = (w) => {                                    // pied : recule hors de la marche, descend, revient
      const z = w < 0.3 ? mix(A.f, zOut, w / 0.3) : w < 0.7 ? zOut : mix(zOut, B.f, (w - 0.3 - 0.4) / 0.3);
      const y = w < 0.3 ? A.y + 0.05 * w / 0.3 : w < 0.7 ? mix(A.y + 0.05, B.y, (w - 0.3) / 0.4) : B.y + 0.04 * Math.sin(Math.PI * (w - 0.7) / 0.3);
      return [z, y];
    };
    const lead = j % 2, feet = [];
    for (let i = 0; i < 2; i++) {
      const w = i === lead ? Math.min(1, u / 0.7) : Math.max(0, (u - 0.7) / 0.3);
      let [z, y] = i === lead || u > 0.7 ? path(w) : [A.f, A.y];
      // le pied ne descend pas plus bas que la jambe tendue
      const dz = z - pos[2], lim = pos[1] + 0.84 - Math.sqrt(Math.max(0, 0.84 * 0.84 - dz * dz)) + 0.005;
      y = Math.max(y, Math.min(lim, A.y));
      feet.push([-0.62 + (i ? 0.092 : -0.092), y, z]);
    }
    const sh = pos[1] + 1.43, hy = sh - 0.35;
    const hands = [[-0.85, Math.min(1.4, hy), -0.98], hy >= 1.95 ? [-0.08, Math.min(2.9, hy), -0.8] : [-0.38, Math.min(1.4, hy), -0.98]];
    if (j === LEVELS.length - 1 && e > 0.75) { hands[0] = null; hands[1] = null; }
    op.set({ pos, h: 0, feet, hands, smooth: 0.1 });
    return false;
  }
  // au sol : repère de la cour
  if (!st.land) { const [x, z] = S.rearPt(-0.62, -1.75); st.land = { x, z, h: S.psi }; }
  const L = st.land, tw = t - T_LAND;
  if (goal) {
    const lx = -Math.sin(L.h), lz = -Math.cos(L.h);           // vers la gauche de la machine
    const pts = [[L.x, L.z], [L.x + lx * 0.9, L.z + lz * 0.9], goal.to];
    let d = Math.max(0, tw - 0.3) * 1.1;
    if (st.halt) { if (st.haltD === undefined) st.haltD = d; d = st.haltD; }
    let x = L.x, z = L.z, h = Math.atan2(-lx, -lz), left = d, done = true;
    for (let k = 1; k < pts.length; k++) {
      const [ax, az] = pts[k - 1], [bx, bz] = pts[k], len = Math.hypot(bx - ax, bz - az);
      h = Math.atan2(bx - ax, bz - az);
      if (left <= len) { x = ax + (bx - ax) * left / len; z = az + (bz - az) * left / len; done = false; break; }
      left -= len; x = bx; z = bz;
    }
    const walking = tw > 0.3 && !done && !st.halt;
    if (!walking && tw > 0.3) h = Math.atan2(goal.face[0] - x, goal.face[1] - z);
    op.walk(x, z, h, walking ? d * 5.6 : 0);
    return true;
  }
  // s'éloigne de 1,8 m sur le côté (gauche de la machine), puis se retourne vers elle
  const sx = Math.cos(L.h), sz = -Math.sin(L.h);              // vers l'avant de la machine (au moment de descendre)
  const lx = -Math.sin(L.h), lz = -Math.cos(L.h);             // vers la gauche de la machine
  const d = Math.min(1.8, Math.max(0, tw - 0.3) * 1.1);
  const walking = tw > 0.3 && d < 1.8;
  const x = L.x + lx * d, z = L.z + lz * d;
  const hWalk = Math.atan2(lx, lz), hFace = Math.atan2(-lx + sx * 0.6, -lz + sz * 0.6);
  const h = tw < 0.3 ? Math.atan2(-lx, -lz) : walking ? hWalk : hFace;
  op.walk(x, z, h, walking ? (tw - 0.3) * 6.2 : 0);
  return true;
}

// ---------------------------------------------------------------- films Camion et Quitter le poste : repères, caméras, aides
const TRUCK_CAB = (c) => [c.Y.truck.X + 3.6, 3.25, c.Y.truck.Z];
const CTRL = REL(-0.85, 2.25, 0.45);                 // manettes, sélecteur et clé (main droite de l'opérateur)
const FRONT_WHEELS = (c) => { const [x, z] = c.S.frontPt(1.65, -1.2); return [x, c.S.y + 0.8, z]; };
const CAM_TRUCK = { mode: 'fixed', pos: [22, 8, 25], look: [12.5, 2.4, 12] };
const CAM_QUIT = { mode: 'fixed', pos: [0.5, 4.5, -20.5], look: [7.5, 1.2, -15.5] };
const QUIT_Z = -11.4, QUIT_LIFT = 0.25;
// le manœuvre nivelle à la pelle le gravier déversé au pied des blocs de l'aire de dépôt ; l'opérateur descend lui parler
const WORKER = [8, -20.6];
const TALK = { to: [5.3, -18.2], face: WORKER };
// gravier de l'aire de dépôt (grille Y.zone, remise à zéro par Y.reset()) : tas déversé à l'est, couche déjà étalée
// à l'ouest, au pied des blocs du fond
function gravelBed(c) {
  const Z = c.Y.zone, w = Z.n + 1;
  for (let j = 0; j <= Z.n; j++) for (let i = 0; i <= Z.n; i++) {
    const x = Z.x(i), z = Z.z(j);
    const heap = Math.max(0, 1 - Math.hypot((x - 10.5) / 1.6, (z + 20.2) / 1.2)) * 0.6;
    const layer = 0.035 * Math.max(0, Math.min(1, (-19.3 - z) / 0.4)) * Math.max(0, Math.min(1, (x - 4.2) / 0.6));
    Z.h[j * w + i] = Math.max(heap, layer);
  }
  Z.dirty = true; Z.sync();
}
// bout de la lame du godet (z monde)
const edgeZ = (S) => { const e = S.bucket(1.75, -0.52); return S.frontPt(e.x, 0)[1]; };
// godet à plat : écart de hauteur entre le talon et la lame (m ; positif = lame plus basse, godet piqué)
const flatErr = (S) => S.bucket(0.32, -0.45).y - S.bucket(1.75, -0.52).y;
// un morceau de gravier quitte le dessus de la charge du godet
function spillChunk(c) {
  const S = c.S, p = S.bucket(1.25, 0.45), w = (c.rnd() - 0.5) * 2.0, [x, z] = S.frontPt(p.x - 0.3 * c.rnd(), w);
  c.chunk([x, S.y + p.y, z], [(c.rnd() - 0.5) * 0.6, 0.3 * c.rnd(), (c.rnd() - 0.5) * 0.6]);
}
// place libre (m) devant le travailleur jusqu'aux blocs de béton de l'aire de dépôt
function blockRoom(c, x, z, dir) {
  for (let d = 0; d < 2; d += 0.05) { const px = x + dir[0] * d, pz = z + dir[1] * d; if (c.Y.blocks.some((b) => b.kind === 'block' && b.contains(px, pz, 0.2))) return d; }
  return 2;
}

// ---------------------------------------------------------------- film 1 : chauffeur qui va au bureau
// Le chauffeur descend de la cabine du camion (côté gauche, vers la cour), traverse vers le passage pour piétons
// (x = 4,2) et le suit vers la roulotte de chantier (src/sim-site.js : SITE.cross, SITE.trailer).
// ---------------------------------------------------------------- film 3 : camion sous la ligne
const CAM_LIGNE = { mode: 'fixed', pos: [-2.5, 5.2, -3.5], look: [10, 2.6, 12], fov: 48 };
// le camion et les fils au-dessus de la benne, vus du sud-ouest, d'en bas
const SHOT_TRUCK_LINE = view(() => [11, 3.2, 15], [2.6, 1.7, 8.6], 64);
// l'arc entre le fil et le godet, vu de l'ouest, à hauteur du godet levé
const SHOT_ARC = near(ARC_MID, [3.2, 4.4, -5.5], 24);

const CHAUF = [[12.6, 12.4], [6.6, 5.2], [5.0, 2.2], [4.2, 0.6], [4.2, -9.8], [-6, -9.8]];
const MEET = 2;                                        // point du trajet sur la ligne du chargeur
const RECUL = { x: 13.6, z: 2.0, de: 6.7, a: 10.0 };
const CAM_RECUL = { mode: 'fixed', pos: [0.5, 6.2, -5.5], look: [9, 0.8, 5.5], fov: 50 };
// ---------------------------------------------------------------- film 2 : zone de remblai au bas de la rampe
// Petit tas de gravier entre le bas de la descente (x = -38) et la clôture (x = -46), au sud du couloir de la rampe
// (src/prevention.js : grille de hauteurs qui reçoit le godet, piquets à ruban orange).
export const FILL = { x: -43.4, z: 14.2, size: 5 };
const FILL_TOP = () => [FILL.x, 0.6, FILL.z];
// vue large : la rampe, sa descente et la zone de remblai au bas
const CAM_PENTE_WIDE = { mode: 'fixed', pos: [-17, 8, 31], look: [-35.5, 0.5, 15], fov: 50 };
// remblai et godet vus du sud-est (côté opposé à la clôture)
const SHOT_FILL = view((c) => { const b = BUCKET(c); return [(b[0] + FILL.x) / 2, 1.0, (b[2] + FILL.z) / 2]; }, [-33.5, 4.2, 6.5], 46);

// ordre d'importance (demande 264) : le heurt d'une personne d'abord, puis basculement, électrisation, coincement
export const FILMS = [
  // ================================================================ 1. marche arrière
  // Cycle de chargement : le godet vient d'être rempli au tas ; le chargeur recule pour repartir vers le camion.
  // Le chauffeur du camion descend de sa cabine et va au bureau du chantier (roulotte) par le passage pour piétons :
  // son trajet passe derrière le chargeur.
  {
    id: 'recul',
    title: 'Vérifier l\'alarme de recul, puis regarder derrière',
    risk: 'piéton heurté dans l\'angle mort',
    ill: 'angleMort',
    replay: true,
    reprise: { de: RECUL.de, a: RECUL.a, intro: true },   // demande 213 : le chauffeur derrière, le recul, le choc
    stops: [
      { seg: 'go', after: 2.8, target: PERSON, shot: view(PERSON, off(PERSON, 1.5, 0.9, -5.2), 34),
        say: 'Le chauffeur du camion marche vers le bureau du chantier. Son trajet passe derrière le chargeur.' },
      { seg: 'go', after: 3.3, target: FACE, shot: near(FACE, [1.5, 3.05, 1.5], 24),
        say: 'L\'opérateur regarde devant lui. Il ne regarde ni derrière lui ni dans les rétroviseurs.' },
      { seg: 'go', after: 3.8, target: ALARM, shot: near(ALARM, [-7.5, 1.9, 3.4], 32),
        say: 'L\'alarme de recul ne sonne pas : le chauffeur n\'est pas averti.' },
      { seg: 'impact', after: 0.7, target: PERSON, kind: 'consequence', shot: view(PERSON, off(PERSON, -2.5, 1.6, -4.5), 38),
        say: 'Le contrepoids heurte le chauffeur.' },
    ],
    retenir: 'Avant de reculer, vérifiez que l\'alarme de recul fonctionne, puis regardez derrière vous.',
    lesson: [
      'Vérifiez que l\'alarme de recul sonne en marche arrière. Elle avertit les piétons dans la zone cachée derrière le chargeur.',
      'Gardez les piétons hors du rayon d\'action. Si une personne entre dans la zone, arrêtez la machine.',
    ],
    phases: [
      {
        kind: 'bad',
        setup(ctx) {
          base(ctx, { x: RECUL.x, z: RECUL.z, psi: 0, load: 3.0, gear: 'AR' });
          ctx.person(true, ...CHAUF[0]);
        },
        cam: CAM_RECUL,
        segments: [
          { d: 4, intro: true, in: { brake: 1 }, cap: 'Le godet est plein. Le chauffeur du camion descend de sa cabine et va au bureau du chantier.',
            every(c, h) { walkPath(c, CHAUF, 1.3, h); } },
          { id: 'go', d: 8, in: { throttle: 0.4 }, cap: 'Le chargeur recule pour repartir vers le camion. L\'opérateur regarde devant lui.',
            every(c, h) {
              // le chauffeur arrive sur le trajet du contrepoids en même temps que lui (point CHAUF[MEET])
              const { S } = c, [rx] = S.rearPt(-3.5, 0), M = CHAUF[MEET];
              const tr = Math.max(0.2, (rx - M[0] - 0.4) / Math.max(0.6, Math.abs(S.v)));
              const left = pathLeft(c, CHAUF, MEET);
              walkPath(c, CHAUF, left > 0.1 ? Math.min(1.9, Math.max(0.7, left / tr)) : 1.3, h);
            } },
          { id: 'impact', d: 2.2, in: { brake: 1 }, cap: 'Le contrepoids heurte le chauffeur.' },
        ],
        onContact(ctx) { ctx.jump('impact'); },
        alarm: false,   // l'alarme de recul ne sonne pas (src/prevention.js, sound)
      },
      {
        kind: 'good',
        setup(ctx) {
          base(ctx, { x: RECUL.x, z: RECUL.z, psi: 0, load: 3.0, gear: 'AR' });
          ctx.person(true, ...CHAUF[0]);
        },
        cam: CAM_RECUL,
        segments: [
          { d: 3.5, intro: true, in: { brake: 1 }, cap: 'Même situation : le godet est plein, et le chauffeur du camion va au bureau du chantier.',
            every(c, h) { walkPath(c, CHAUF, 1.3, h); } },
          { d: 3, in: { brake: 1 }, cap: 'L\'opérateur vérifie que l\'alarme de recul sonne. Elle avertit les piétons derrière la machine.',
            shot: { cam: near(ALARM, [-7.5, 1.9, 3.4], 32) },
            at(c) { c.alarm(2.4); },
            every(c, h) { walkPath(c, CHAUF, 1.3, h); } },
          { d: 3.5, in: { brake: 1 }, cap: 'Avant de reculer, il tourne la tête et regarde derrière lui et dans les rétroviseurs.',
            shot: { cam: near(FACE, [1.5, 3.05, 1.5], 24) },
            every(c, h) { c.look(-2.0 * ease((c.time - 0.5) / 1.1)); walkPath(c, CHAUF, 1.3, h); } },
          { d: 3.5, in: { brake: 1 }, cap: 'Il voit le chauffeur derrière le chargeur. Il attend que le chauffeur passe.',
            shot: { cam: { mode: 'cab', back: true, dir: [-12, 0.8, 2.5] } },
            every(c, h) { c.look(-2.0); walkPath(c, CHAUF, 1.3, h); } },
          { d: 4.5, in: { throttle: 0.3 }, cap: 'La zone est libre : il recule.',
            shot: { cam: near(ALARM, [-9, 3.2, -3.5], 40) },
            every(c, h) { c.look(-2.0); walkPath(c, CHAUF, 1.3, h); } },
        ],
      },
    ],
  },

  // ================================================================ 2. pente
  // Transport du gravier vers la zone de remblai, au bas de la rampe d'essai (FILL) : la descente se fait godet chargé.
  // Bonne version : descente en marche arrière, puis, sur le sol plat, demi-tour vers le remblai et vidage du godet.
  {
    id: 'pente',
    title: 'Godet chargé : descendre en marche arrière',
    risk: 'basculement vers l\'avant',
    ill: 'pente',
    replay: true,
    reprise: { de: 2.8, a: 6.4 },   // demande 213 : descente, freinage, roues arrière qui décollent
    stops: [
      { seg: 'go', after: 2.85, target: BUCKET, shot: near(BUCKET, [4.5, 2.2, 5.0], 38), say: 'Le godet est chargé et levé : le centre de gravité est haut.' },
      { when: (c) => c.S.pitch < -0.12, target: MACHINE, shot: view(MACHINE, (c) => [c.S.jx - 1, 3.0, 29.5], 40), say: 'Le chargeur descend en marche avant : le godet, le côté lourd, est du côté du bas.' },
      { seg: 'brake', after: 0.15, target: CAB, shot: near(FACE, [1.6, 3.1, 1.6], 26), say: 'L\'opérateur descend vite, puis il freine fort.' },
      { when: (c) => c.S.pitchTip > 0.06 && c.S.pitchVel <= 0, target: REAR_WHEELS, kind: 'consequence', shot: view(REAR_WHEELS, (c) => [c.S.jx - 1.5, 1.6, 28.5], 34), say: 'Les roues arrière quittent le sol : le chargeur bascule vers l\'avant.' },
    ],
    retenir: 'Godet chargé, descendez la pente en marche arrière, avec le godet bas.',
    lesson: [
      'Gardez toujours le côté lourd de la machine du côté du haut de la pente. Sinon, elle peut basculer vers le bas.',
      'Godet chargé, le godet est le côté lourd : montez en marche avant et descendez en marche arrière.',
    ],
    phases: [
      {
        kind: 'bad',
        setup(ctx) { base(ctx, { x: -21.3, z: 20, psi: Math.PI, lift: 0.75, load: 3.4, kmh: 16 }); ctx.fill(true); },
        cam: { mode: 'track', off: [1.5, 7.2, 32.5], look: [-1, 1.4, 0] },
        segments: [
          { d: 4.5, intro: true, in: { brake: 1 }, cam: CAM_PENTE_WIDE, shot: { at: 2.2, cam: view(FILL_TOP, [-34.5, 4.4, 5.5], 40) },
            cap: 'Le godet est plein de gravier. L\'opérateur transporte le gravier vers la zone de remblai, au bas de la rampe.' },
          { id: 'go', d: 7, in: { throttle: 1 }, cap: 'Il descend vite, en marche avant, avec le godet levé.', end: (c) => c.S.x < -31.2 },
          { id: 'brake', d: 4, in: { brake: 1 }, cap: 'Il freine fort dans la descente.', end: (c) => c.state.tipT !== undefined && c.time - c.state.tipT > 2.2,
            every(c) { if (c.S.pitchTip > 0.01 && c.state.tipT === undefined) c.state.tipT = c.time; } },
        ],
      },
      {
        kind: 'good',
        setup(ctx) { base(ctx, { x: -27.5, z: 20, psi: 0, lift: 0.06, load: 3.4, gear: 'AR' }); ctx.fill(true); },
        cam: { mode: 'track', off: [1.5, 7.2, 32.5], look: [-1, 1.4, 0] },
        segments: [
          { d: 3.5, intro: true, in: { brake: 1 }, cam: CAM_PENTE_WIDE, cap: 'Même pente, même charge : le godet chargé est bas, et il reste du côté du haut.' },
          { d: 12, in: { throttle: 0.3 }, cap: 'L\'opérateur descend en marche arrière, lentement, et regarde derrière lui.', end: (c) => c.S.jx < -38.5,
            shot: { at: 0.8, d: 4.5, cam: near(FACE, [1.6, 3.1, 1.6], 26) },
            every(c) { c.look(-2.0 * ease((c.time - 1.2) / 1.0)); } },
          { d: 3, in: { brake: 1 }, cap: 'Le godet chargé reste bas, du côté du haut : le chargeur reste stable sur ses quatre roues.',
            shot: { cam: view(MACHINE, (c) => [c.S.jx + 0.5, 1.4, 29.0], 40) },
            every(c) { c.look(-2.0); } },
          // sur le sol plat : marche arrière en tournant (l'avant pivote vers le remblai), puis marche avant
          { d: 6.4, in: (c) => (c.time < 5.6 ? { throttle: 0.3, steer: -1 } : { brake: 1 }), cap: 'Sur le sol plat, il tourne le chargeur vers la zone de remblai.',
            shot: { cam: view(MACHINE, [-31.5, 6.5, 6.0], 48) },
            every(c) { c.look(-2.0 * (1 - ease((c.time - 4.8) / 0.8))); } },
          { d: 4, in: (c) => ({ throttle: 0.3, steer: c.time < 2 ? 1 : 0, lift: c.S.lift < 0.35 ? 1 : 0 }), cap: 'Il avance vers le remblai et lève le godet juste au-dessus du tas.',
            at(c) { c.S.gear = 'AV'; },
            shot: { cam: SHOT_FILL } },
          { d: 5, in: (c) => ({ brake: 1, curl: -0.6 }), cap: 'Il vide le godet sur le remblai.', end: (c) => c.S.load < 0.05 && !c.S.pouring,
            shot: { cam: view(FILL_TOP, [-36.5, 3.6, 9.0], 40) } },
        ],
      },
    ],
  },

  // ================================================================ 3. ligne électrique
  // Chargement d'un camion-benne stationné sous une ligne électrique : en roulant vers la benne, l'opérateur lève
  // le godet pour vider (tâche normale) ; le godet monte vers les fils. Bonne version : le camion avance de 4 m,
  // loin de la ligne, avant le chargement (on se replace quand c'est possible).
  {
    id: 'ligne',
    title: 'Charger le camion loin d\'une ligne électrique',
    risk: 'électrisation',
    ill: 'ligne',
    replay: true,
    reprise: { de: 1.8, a: 6.8 },   // demande 213 : le godet sous les fils, le godet qui monte, le contact
    showGap: true,
    stops: [
      { when: (c) => c.S.frontPt(2.45, 0)[1] > 5.8, target: () => [LINE.x + 0.75, wireHeight(14.5), 14.5], shot: SHOT_TRUCK_LINE,
        say: 'Le camion est stationné sous une ligne électrique. Pour vider le godet dans la benne, il faut le lever sous les fils.' },
      // la distance réelle passe sous la distance minimale (3 m) : le godet entre dans la zone tracée autour des fils
      { when: (c) => c.state.gap && c.state.gap.d < LINE.min, target: BUCKET, shot: near(off(BUCKET, 0, 1.4, 0), [4.6, 1.6, -6.0], 46),
        say: 'L\'opérateur lève le godet pour le vider. Le godet entre dans la zone de 3 m autour des fils.' },
      { seg: 'contact', after: 0.3, target: ARC_MID, kind: 'consequence', shot: SHOT_ARC,
        say: 'Le godet est trop près d\'un fil : un arc électrique saute du fil au godet. Le courant passe dans la machine et dans le sol autour d\'elle.' },
    ],
    retenir: 'Placez le camion loin d\'une ligne électrique, et gardez le godet à 3 m ou plus des fils.',
    lesson: [
      'La distance de 3 m vaut pour une ligne de moins de 125 000 volts. Plus la tension est haute, plus la distance est grande.',
      'Si la machine touche une ligne, restez dans la cabine. Le sol autour de la machine est sous tension : gardez les personnes loin de la machine, du godet et des câbles.',
    ],
    phases: [
      {
        kind: 'bad',
        setup(ctx) { base(ctx, { x: 8.3, z: 1.0, psi: -Math.PI / 2, lift: 0.06, load: 3.4 }); ctx.powerLine(true); },
        cam: CAM_LIGNE,
        segments: [
          { d: 4.5, intro: true, in: { brake: 1 }, cap: 'Le camion attend sous une ligne électrique de moins de 125 000 volts. La distance minimale est de 3 m.' },
          { id: 'go', d: 14, in: (c) => ({ throttle: 0.3, lift: c.S.frontPt(2.45, 0)[1] > 6.5 ? 1 : 0 }), cap: 'L\'opérateur roule vers la benne et lève le godet pour la vider.',
            every(c) { const g = lineGap(c.S); c.state.gap = g; if (g && g.hit) { c.state.arc = g; c.contact(g.p); } } },
          { id: 'contact', d: 2.6, in: { brake: 1 }, cap: 'Un arc électrique saute du fil au godet.', shot: { at: 0, cam: SHOT_ARC } },
        ],
      },
      {
        kind: 'good',
        setup(ctx) { base(ctx, { x: 13.9, z: 3.5, psi: -Math.PI / 2, lift: 0.06, load: 3.4 }); ctx.powerLine(true); },
        cam: CAM_LIGNE,
        segments: [
          { d: 3.5, intro: true, in: { brake: 1 }, cap: 'Même chargement. Avant de charger, l\'opérateur repère la ligne au-dessus du camion.' },
          { d: 5, in: { brake: 1 }, cap: 'Il demande au chauffeur d\'avancer le camion, loin de la ligne.',
            shot: { cam: SHOT_TRUCK_LINE },
            every(c) { c.truckAt(4 * ease((c.time - 0.6) / 3.6)); } },
          { d: 12, in: (c) => ({ throttle: 0.3, lift: c.S.bucketLow(c.S.lift, c.S.curl) < 2.9 ? 1 : 0 }), cap: 'Il lève le godet loin des fils : le godet reste à plus de 3 m de la ligne.',
            end: (c) => c.S.frontPt(2.45, 0)[1] > 12.75,
            shot: { at: 1.5, cam: near(BUCKET, [3.0, 3.0, -6.5], 46) },
            every(c) { c.state.gap = lineGap(c.S); } },
          { d: 5, in: { brake: 1, curl: -0.6 }, cap: 'Il vide le godet au centre de la benne.', end: (c) => c.S.load < 0.05 && !c.S.pouring,
            shot: { cam: near(BUCKET, [-1.5, 4.6, -4.5], 44) },
            every(c) { c.state.gap = lineGap(c.S); } },
          { d: 3.5, in: { brake: 1 }, cap: 'Placez le camion loin de la ligne quand c\'est possible : le godet reste à plus de 3 m des fils.',
            shot: { cam: { mode: 'fixed', pos: [-4, 6.5, -1], look: [10, 3.2, 12], fov: 50 } },
            every(c) { c.state.gap = lineGap(c.S); } },
        ],
      },
    ],
  },

  // ================================================================ 4. articulation
  // Machine arrêtée, volant tourné : les deux châssis pivotent à l'articulation, chacun de la moitié de l'angle.
  // Le pneu avant balaie l'espace entre les roues et heurte la personne qui s'y tient (calcul du modèle : à
  // 40°, l'espace entre les pneus ne se ferme pas tout à fait ; c'est le pneu qui frappe et pousse).
  {
    id: 'articulation',
    title: 'Rester hors de l\'articulation',
    risk: 'coincement entre les roues qui pivotent',
    ill: 'articulation',
    replay: false,   // demande 213 : aucune reprise ; les arrêts sur image se font dans la scène
    stops: [
      { seg: 'turn', after: 0.05, target: PERSON, shot: near(PERSON, [0.6, 1.7, -5.5], 38), say: 'Le travailleur se tient entre les roues, près de l\'articulation. Le moteur tourne.' },
      { seg: 'turn', after: 0.2, target: FACE, shot: near(FACE, [1.6, 3.1, 1.4], 26), say: 'L\'opérateur regarde devant lui. Il ne voit pas le travailleur, sous la porte de la cabine.' },
      { seg: 'turn', after: 0.35, target: ART, shot: near(ART, [0.2, 6.2, -3.2], 46), say: 'L\'opérateur tourne le volant : les deux châssis pivotent à l\'articulation.' },
      { seg: 'impact', after: 0.8, target: PERSON, kind: 'consequence', shot: near(PERSON, [1.2, 2.2, -4.8], 40), say: 'La roue avant pivote, heurte le travailleur et le pousse contre la roue arrière.' },
    ],
    retenir: 'Moteur en marche, restez hors de l\'articulation et de la trajectoire des châssis.',
    lesson: [
      'Pour tourner, le châssis avant et le châssis arrière pivotent tous les deux à l\'articulation. En virage, l\'espace entre les châssis se ferme.',
      'Pour l\'entretien, installez la barre de verrouillage de l\'articulation. La barre garde l\'articulation ouverte si quelqu\'un tourne le volant.',
    ],
    phases: [
      {
        kind: 'bad',
        setup(ctx) {
          base(ctx, { x: -33, z: -24.5, psi: 0, load: 0, gear: 'N' });
          ctx.person(true, -35, -29.6);
          // entre la roue avant et la roue arrière, derrière la roue avant
          ctx.state.spot = [ctx.S.jx + 0.4, ctx.S.jz - 1.1];
        },
        cam: { mode: 'fixed', pos: [-29.5, 9.5, -34], look: [-31.4, 0.4, -26] },
        segments: [
          { d: 5.5, intro: true, in: { brake: 1 }, cap: 'Le moteur tourne. Un travailleur vient remettre un document à l\'opérateur. Il s\'arrête près des marches, entre les roues.',
            every(c, h) { const [x, z] = c.state.spot; if (walkTo(c.W, x, z, 1.1, h)) face(c.W, c.S.jx - 0.6, c.S.jz); } },
          { id: 'turn', d: 4, in: { steer: 1, brake: 1 }, cap: 'L\'opérateur tourne le volant vers la gauche.',
            every(c, h) {
              const [x, z] = c.state.spot;
              if (walkTo(c.W, x, z, 1.1, h)) face(c.W, c.S.jx - 0.6, c.S.jz);
              // le pneu avant touche le corps : poussée dans le sens où avance ce point du pneu
              if (gapAt(c.S, c.W.x, c.W.z).front < BODY_R) { const k = tireContact(c.S, c.W.x, c.W.z); c.strike(k.p[0], k.p[1], k.n, (dir) => roomBehind(c.S, c.W.x, c.W.z, dir)); }
            } },
          { id: 'impact', d: 2.4, in: { brake: 1 }, cap: 'Le travailleur est pris entre les deux roues.' },
        ],
      },
      {
        kind: 'good',
        setup(ctx) {
          base(ctx, { x: -33, z: -24.5, psi: 0, load: 0, gear: 'N' });
          ctx.person(true, -35, -29.6);
        },
        cam: { mode: 'fixed', pos: [-29.5, 9.5, -34], look: [-31.4, 0.4, -26] },
        segments: [
          { d: 4.5, intro: true, in: { brake: 1 }, cap: 'Même situation : un travailleur vient remettre un document à l\'opérateur.',
            every(c, h) { if (walkTo(c.W, -29.0, -30.0, 1.1, h)) face(c.W, c.S.jx, c.S.jz); } },
          { d: 4.5, in: { brake: 1 }, cap: 'Il reste hors du rayon d\'action, devant la cabine, où l\'opérateur le voit.',
            shot: { cam: { mode: 'cab', back: true, dir: [6, 0.2, -9] } },
            every(c, h) { face(c.W, c.S.jx, c.S.jz); c.look(0.55); } },
          { d: 4, in: { brake: 1 }, cap: 'Le travailleur s\'éloigne. L\'opérateur le suit des yeux et attend que la zone soit libre.',
            shot: { cam: near(FACE, [1.8, 3.1, -1.2], 26) },
            every(c, h) { walkTo(c.W, -24, -31, 1.2, h); c.look(0.55 + 0.35 * ease(c.time / 3)); } },
          { d: 4, in: { steer: 1, brake: 1 }, cap: 'La zone est libre : il tourne le volant.',
            shot: { cam: near(ART, [0.2, 6.2, -3.2], 46) },
            every(c, h) { c.look(0); if (walkTo(c.W, -24, -31, 1.2, h)) face(c.W, c.S.jx, c.S.jz); } },
        ],
      },
    ],
  },

  // ================================================================ 5. quitter le poste
  // Un manœuvre nivelle à la pelle le gravier déversé au pied des blocs de l'aire de dépôt. L'opérateur arrête le
  // chargeur derrière lui et descend pour lui parler (tâche normale).
  // L'opérateur descend, moteur en marche, sélecteur en marche avant, frein de stationnement desserré : dès que
  // personne ne tient le frein, le convertisseur de couple fait avancer le chargeur au ralenti (src/sim-physics.js).
  {
    id: 'quitter',
    title: 'Immobiliser le chargeur avant de descendre',
    risk: 'coincement par la machine qui avance seule',
    ill: 'stationnement',
    replay: true,
    reprise: { de: 3.4, a: 8.3 },   // E3 (signature) : 5 s, de la descente au coincement
    stops: [
      { seg: 'leave', after: 3.6, target: CAB, shot: near(CTRL, [0.6, 2.9, -2.6], 34), say: 'L\'opérateur descend de la cabine. Le moteur tourne, et le sélecteur de marche reste en marche avant.' },
      { seg: 'leave', after: 5.0, target: FRONT_WHEELS, shot: near(FRONT_WHEELS, [3.6, 1.3, -4.2], 38), say: 'Personne ne tient le frein : le chargeur avance seul, au ralenti.' },
      { seg: 'go', after: 0.6, target: PERSON, shot: view(PERSON, [1.0, 2.2, -16.5], 38), say: 'Le manœuvre travaille dos au chargeur, devant les blocs de béton. Le godet est levé à sa hauteur.' },
      { seg: 'impact', after: 0.6, target: PERSON, kind: 'consequence', shot: view(PERSON, [2.5, 2.6, -18.0], 36), say: 'Le godet pousse le manœuvre contre les blocs : il est coincé.' },
    ],
    retenir: 'Avant de descendre, posez le godet au sol, mettez le point mort, serrez le frein, verrouillez les commandes, arrêtez le moteur et retirez la clé.',
    lesson: [
      'Moteur en marche, un chargeur laissé en marche avant avance seul dès que personne ne tient le frein. Mettez le sélecteur au point mort et serrez le frein de stationnement.',
      'Verrouillez les commandes hydrauliques. Ainsi, un geste involontaire sur un levier reste sans effet sur le bras.',
    ],
    phases: [
      {
        kind: 'bad',
        setup(ctx) {
          base(ctx, { x: 8, z: QUIT_Z, psi: Math.PI / 2, lift: QUIT_LIFT, curl: 0.35, load: 0 });
          ctx.person(true, ...WORKER); face(ctx.W, 8, -30); ctx.work(true); gravelBed(ctx);
          opSeat(ctx);
        },
        cam: CAM_QUIT,
        segments: [
          { d: 4, intro: true, in: { brake: 1 }, cap: 'Un manœuvre nivelle le gravier à la pelle, au pied des blocs. L\'opérateur arrête le chargeur derrière lui pour descendre lui parler.',
            every(c) { opSeat(c); face(c.W, 8, -30); } },
          { id: 'leave', d: T_LAND + 0.6, in: (c) => (c.time < 0.8 ? { brake: 1 } : {}), cap: 'Il descend sans serrer le frein de stationnement. Le moteur tourne, et le sélecteur est resté en marche avant.',
            every(c, h) { c.state.lt = (c.state.lt || 0) + h; opLeave(c, c.state.lt, c.door, TALK); face(c.W, 8, -30); } },
          { id: 'go', d: 10, in: {}, cap: 'Le chargeur avance seul vers le manœuvre.',
            every(c, h) {
              c.state.lt += h; opLeave(c, c.state.lt, c.door, TALK); face(c.W, 8, -30);
              const { S, W } = c;
              // le godet touche le dos du travailleur : il le pousse vers les blocs de béton
              const R = 0.2, hit = [[0, R], [R * 0.7, R * 0.7], [-R * 0.7, R * 0.7], [0, 0]].find(([dx, dz]) => S.insideMachine(W.x + dx, W.z + dz));
              if (hit) {
                const f = S.frontPt(1, 0), o = S.frontPt(0, 0), n = [f[0] - o[0], f[1] - o[1]];
                c.strike(W.x, W.z + R, n, (dir) => blockRoom(c, W.x, W.z, dir));
              }
            } },
          { id: 'impact', d: 2.4, in: { brake: 1 }, cap: 'Le godet coince le manœuvre contre les blocs de béton.',
            every(c, h) { c.state.lt += h; c.state.halt = true; opLeave(c, c.state.lt, c.door, TALK); } },
        ],
      },
      {
        kind: 'good',
        setup(ctx) {
          base(ctx, { x: 8, z: QUIT_Z, psi: Math.PI / 2, lift: QUIT_LIFT, curl: 0.35, load: 0 });
          ctx.person(true, ...WORKER); face(ctx.W, 8, -30); ctx.work(true); gravelBed(ctx);
          opSeat(ctx);
        },
        cam: CAM_QUIT,
        segments: [
          { d: 3.5, intro: true, in: { brake: 1 }, cap: 'Même situation : l\'opérateur doit descendre pour parler au manœuvre.', every(c) { opSeat(c); face(c.W, 8, -30); } },
          { d: 5, in: (c) => ({ brake: 1, lift: -1, curl: Math.max(-0.6, Math.min(0.6, flatErr(c.S) * 5)) }), cap: 'Il pose le godet à plat au sol.',
            shot: { cam: near(BUCKET, [3.4, 1.5, -4.0], 40) },
            end: (c) => c.time > 2.4 && c.S.lift < 0.005 && Math.abs(flatErr(c.S)) < 0.03,
            every(c) { opReach(c, [-0.82, 2.2, 0.5], 0); face(c.W, 8, -30); } },
          { d: 3.5, in: { brake: 1 }, cap: 'Il met le sélecteur de marche au point mort, puis il serre le frein de stationnement.',
            shot: { cam: near(CTRL, [0.6, 2.9, -2.6], 30) },
            every(c) { opReach(c, [-1.02, 2.1, 0.47], c.time / 1.4); if (c.time > 0.6) c.S.gear = 'N'; if (c.time > 2.0) c.S.park = true; if (c.time > 1.4) opReach(c, [-1.0, 2.1, 0.56], (c.time - 1.4) / 1.4); } },
          { d: 3.5, in: { brake: 1 }, cap: 'Il verrouille les commandes, arrête le moteur et retire la clé.',
            shot: { cam: near(CTRL, [0.6, 2.9, -2.6], 30) },
            every(c) { opReach(c, c.time < 1.6 ? [-0.98, 2.1, 0.44] : [-0.3, 1.98, 0.3], c.time < 1.6 ? c.time / 1.6 : (c.time - 1.6) / 1.6); } },
          { d: T_LAND + 2.4, in: {}, cap: 'Il descend face à la machine, avec trois points d\'appui.',
            shot: { at: 1.6, d: T_LAND, cam: near(REL(-0.6, 1.3, -1.0), [2.2, 1.7, -5.0], 44) },
            every(c, h) { c.state.lt = (c.state.lt || 0) + h; opLeave(c, c.state.lt, c.door, TALK); face(c.W, 8, -30); } },
          { d: 4, in: {}, cap: 'Le chargeur reste immobile, godet au sol. L\'opérateur peut aller parler au manœuvre.',
            shot: { cam: near(BUCKET, [5.0, 2.4, -5.5], 44) },
            every(c, h) { c.state.lt += h; opLeave(c, c.state.lt, c.door, TALK); face(c.W, 8, -30); } },
        ],
      },
    ],
  },
  // ================================================================ 6. camion : godet au-dessus de la cabine
  // Le godet chargé arrive face à la cabine du camion, puis l'opérateur tourne vers la benne : le godet passe
  // au-dessus de la cabine et du gravier en tombe (morceaux lâchés du dessus de la charge, src/prevention.js).
  {
    id: 'camion',
    title: 'Charger par le côté de la benne',
    risk: 'chute de matériau sur la cabine du camion',
    ill: 'camion',
    replay: true,
    reprise: { de: 0.8, a: 5.8 },   // E3 (signature) : 5 s, de l'approche à la chute de gravier
    debris: true,
    stops: [
      { seg: 'go', after: 1.2, target: BUCKET, shot: view(TRUCK_CAB, [19.5, 2.4, 6.0], 40), say: 'L\'opérateur arrive en face de la cabine du camion, et non en face de la benne.' },
      { seg: 'over', after: 0.5, target: BUCKET, shot: view(TRUCK_CAB, [20.5, 2.6, 18.5], 44), say: 'Le godet chargé passe au-dessus de la cabine, où se trouve le chauffeur.' },
      { when: (c) => (c.state.roofHits || 0) >= 3, target: TRUCK_CAB, kind: 'consequence', shot: view(TRUCK_CAB, [19.5, 4.2, 19.5], 36), say: 'Du gravier tombe du godet sur la cabine du camion.' },
    ],
    retenir: 'Chargez le camion par le côté de la benne. Ne passez jamais le godet au-dessus de la cabine.',
    lesson: [
      'Du matériau peut tomber d\'un godet chargé. Passez le godet à côté de la cabine du camion, jamais au-dessus d\'une personne.',
      'Demandez au chauffeur de rester dans sa cabine ou hors de la zone de chargement.',
    ],
    phases: [
      {
        kind: 'bad',
        setup(ctx) { base(ctx, { x: 13.8, z: 4.5, psi: -Math.PI / 2, lift: 0.55, load: 3.4 }); },
        cam: CAM_TRUCK,
        segments: [
          { d: 4, intro: true, in: { brake: 1 }, cap: 'Le godet est plein de gravier. Le chauffeur attend dans la cabine du camion.' },
          { id: 'go', d: 12, in: { throttle: 0.3, lift: 1 }, cap: 'L\'opérateur s\'approche de la cabine du camion, godet levé.', end: (c) => edgeZ(c.S) > 15.2 },
          { id: 'over', d: 3.2, in: { brake: 1, steer: -1 }, cap: 'Il tourne vers la benne : le godet passe au-dessus de la cabine.',
            at(c) { for (let i = 0; i < 4; i++) spillChunk(c); },
            every(c) { c.state.acc = (c.state.acc || 0) + 1; if (c.time < 2.6 && c.state.acc % 9 === 0) spillChunk(c); } },
          { id: 'fall', d: 2.5, in: { brake: 1 }, cap: 'Du gravier tombe sur la cabine du camion.' },
        ],
      },
      {
        kind: 'good',
        setup(ctx) { base(ctx, { x: 9.1, z: 3.0, psi: -Math.PI / 2, lift: 0.06, load: 3.4 }); },
        cam: CAM_TRUCK,
        segments: [
          { d: 3.5, intro: true, in: { brake: 1 }, cap: 'Même camion, même charge : le chauffeur attend dans sa cabine.' },
          { d: 12, in: (c) => ({ throttle: 0.3, lift: c.S.bucketLow(c.S.lift, c.S.curl) < 2.9 ? 1 : 0 }), cap: 'L\'opérateur arrive par le côté de la benne. Il lève le godet avant d\'arriver au camion.',
            end: (c) => c.S.frontPt(2.45, 0)[1] > 12.75,
            shot: { at: 2.0, cam: near(BUCKET, [4.0, 2.4, -5.0], 42) } },
          { d: 5, in: (c) => ({ brake: 1, curl: -0.6 }), cap: 'Il vide le godet lentement, au centre de la benne.', end: (c) => c.S.load < 0.05 && !c.S.pouring,
            shot: { cam: view((c) => [c.Y.truck.X - 0.9, 2.4, c.Y.truck.Z], [4.0, 6.5, 20.5], 44) } },
          { d: 4, in: (c) => ({ throttle: 0.3, lift: c.time > 1.6 ? -1 : 0, curl: 0.5 }), cap: 'Il recule avant d\'abaisser le godet.', at(c) { c.S.gear = 'AR'; },
            shot: { cam: view(BUCKET, [3.5, 4.2, 6.0], 46) } },
          { d: 3, in: { brake: 1, lift: -1 }, cap: 'Le godet n\'est jamais passé au-dessus de la cabine.',
            shot: { cam: view(TRUCK_CAB, [19.5, 4.0, 6.0], 50) } },
        ],
      },
    ],
  },

];

// Phrases fixes des films (comme le chariot)
export const FILM_VOICE = {
  observe: 'Observez la situation.',
  toReplay: 'La scène reprend et montre ce qui a mené à cette situation.',
  toGood: 'La scène reprend, cette fois avec la méthode de travail sécuritaire.',
};
const lowerFirst = (t) => t.charAt(0).toLowerCase() + t.slice(1);
// ouverture : numéro, titre, puis la légende de l'ouverture du film
export function filmOpenVoice(f, i) {
  const bad = f.phases.find((ph) => ph.kind === 'bad');
  const intro = bad && bad.segments.find((sg) => sg.intro && sg.cap);
  return `Film ${i + 1} : ${f.title}. ${intro ? intro.cap : ''}`.trim();
}
export const retenirVoice = (f) => `À retenir : ${lowerFirst(f.retenir)}`;
// toutes les phrases dites (tools/narration-texts.mjs)
export function filmTexts() {
  const out = [...Object.values(FILM_VOICE)];
  FILMS.forEach((f, i) => {
    out.push(filmOpenVoice(f, i), retenirVoice(f), ...f.stops.map((s) => s.say));
    const good = f.phases.find((ph) => ph.kind === 'good');
    for (const sg of good.segments) if (sg.cap) out.push(sg.cap);
  });
  return out;
}
export { DEG };
