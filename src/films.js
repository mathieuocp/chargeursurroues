// Section 3, Prévention : films de démonstration joués avec le vrai modèle 3D et la vraie physique
// (src/sim-physics.js : traction, freins, hydraulique). Lecteur : src/prevention.js.
//
// Règle du propriétaire (déc. 2026) : chaque film reproduit un accident réel documenté, comme il a été vécu, et cite son
// rapport d'enquête de la CNESST (champ src) ; on garde seulement les films qui ont du sens. Les faits du rapport ne sont
// pas enrichis : ce qui n'y est pas est une mise en scène neutre (décor, trajets, angles de caméra), jamais présentée
// comme un fait du rapport. Faits retenus (transmis par le propriétaire ; rapports EN004398, EN004234 et EN004349) :
//   film 1 (recul) : EN004398, Laval, 6 février 2023 : une chargeuse déneige le stationnement d'un commerce ; en reculant,
//     elle heurte un employé qui ramasse les paniers. Cause retenue par la CNESST : la méthode de déneigement ne permet pas
//     d'éviter les collisions entre les travailleurs et les véhicules ;
//   film 2 (angle mort) : EN004234, Mont-Laurier, 5 février 2019 : un piéton est heurté par une chargeuse qui avance ; le
//     godet crée un angle mort devant la machine ;
//   film 4 (boyau) : EN004349, Gatineau (carrière), 12 avril 2022 : pendant le remplacement d'un boyau hydraulique, sans
//     contrôle des énergies (cadenassage) ni support du bras, le bras de levage descend sur le travailleur.
//   film 3 (ligne électrique) : situation type, pas un cas de la CNESST ; règle : Code de sécurité pour les travaux de
//     construction, art. 5.2.1 (fiche « Rester loin des lignes électriques » de src/data.js).
//
// Comme les démonstrations du chariot élévateur (src/demos.js du chariot), chaque film se déroule en 3 temps :
//   1. « Situation dangereuse » : la scène à vitesse réelle, en entier (seule l'ouverture est dite) ;
//   2. « Les moments clés » : la même scène reprend, avec des arrêts sur image (repère rouge, phrase dite),
//      dans l'ordre de la chaîne de causes ; le dernier arrêt nomme la conséquence ;
//   3. « Méthode sécuritaire » : la même situation faite correctement, légendes dites ; puis « À retenir ».
// Titre = le bon geste ; risque en sous-titre. Chaque bon geste vient des fiches de la section Sécurité (src/data.js) :
//   recul : fiche « Garder les piétons hors du rayon d'action » (piétons hors de la zone, arrêter si une personne entre,
//     regarder derrière et dans les rétroviseurs, alarme de recul) ; zone balisée et ramassage des paniers hors de la zone :
//     organisation du travail décidée par l'employeur (dit ainsi) ; alarme à réenclenchement automatique : Code de sécurité
//     pour les travaux de construction, art. 3.10.12 ;
//   angle mort : fiche « Rouler godet bas et cavé » (un godet levé cache la route ; charge qui cache la vue : marche
//     arrière ou signaleur), fiche Piétons (arrêter si une personne entre dans la zone), symbole « Klaxon » (klaxonner
//     avant de bouger près des piétons), passage pour piétons de la cour (src/sim-site.js) ;
//   boyau : pièce « Bras de levage » (ne passez jamais sous le bras levé ; godet au sol ou support du fabricant), fiches
//     « Stationner godet au sol, clé retirée » (point mort, frein, commandes verrouillées, moteur arrêté, clé),
//     « Chercher une fuite avec un carton » (relâcher la pression selon le manuel), « Cadenasser avant l'entretien »
//     (RSST, art. 195 à 207) et procédure « Cadenassage avant l'entretien » de src/procedures.js (cadenas personnel au
//     point de coupure prévu par l'employeur) ; « Monter et descendre face à la machine » (trois points d'appui).
// Aucun chiffre qui ne vient pas d'une fiche (règle 187 du chariot).
//
// Segment : { id, d (s), intro, in (commandes, ou (ctx) => commandes), cap (légende), cam, end(ctx) (fin anticipée),
//   every(ctx, h) (à chaque pas de 1/120 s), at(ctx) (au début du segment) }.
// Commandes : { throttle, brake, steer (+ = gauche), lift, curl, gear: 'AV' | 'N' | 'AR' } (comme le simulateur).
// Caméras : { mode: 'fixed', pos, look } (monde) ; { mode: 'follow', off: [u, y, w], look: [u, y, w] } (repère du
//   châssis arrière : u vers l'avant, w vers la droite) ; { mode: 'cab', back } (yeux de l'opérateur).
// Arrêt sur image : { t | seg + after | when(ctx), target(ctx) → [x, y, z], say, kind: 'consequence', shot (gros plan) }.
// Gros plans (demande 283) : chaque arrêt sur image et chaque segment de la bonne version ont le leur (tests/films.js).
// Réactions (demande 212) : une personne heurtée tombe dans le sens de la vitesse du point de la machine qui la
// touche (calculée par la simulation, src/prevention.js).

const DEG = Math.PI / 180;

// position de départ commune : machine prête à rouler (ceinture, frein desserré) ; lieu et accessoires des films remis à zéro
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
  ctx.lot(false); ctx.plow(false); ctx.zone(false); ctx.driver(true); ctx.padlock(false); ctx.reach(null);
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


// ---------------------------------------------------------------- opérateur qui descend du chargeur (film 4, bonne version)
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

// ---------------------------------------------------------------- repères et aides des films
const CTRL = REL(-0.85, 2.25, 0.45);                 // manettes, sélecteur et clé (main droite de l'opérateur)
// godet à plat : écart de hauteur entre le talon et la lame (m ; positif = lame plus basse, godet piqué)
const flatErr = (S) => S.bucket(0.32, -0.45).y - S.bucket(1.75, -0.52).y;
// point du châssis avant (u, y, w) : point du monde
const FREL = (u, y, w) => (c) => { const [x, z] = c.S.frontPt(u, w); return [x, c.S.y + y, z]; };
// lame du godet (x monde, pour les rendez-vous avec un piéton)
const edgeX = (S) => { const e = S.bucket(1.97, -0.52); return S.frontPt(e.x, 0)[0]; };
// le piéton règle son pas pour arriver au point M de son trajet quand la machine y arrive (mise en scène du heurt)
function meetWalk(c, pts, j, tr, h) {
  const left = pathLeft(c, pts, j);
  walkPath(c, pts, left > 0.1 ? Math.min(1.9, Math.max(0.7, left / Math.max(0.2, tr))) : 1.3, h);
}

// ---------------------------------------------------------------- film 1 : stationnement (EN004398)
// Le chargeur pousse la neige vers le banc de l'est (x = LOT.bank), puis recule pour la passe suivante. Le préposé
// sort de l'abri à paniers et va chercher un panier laissé au sud de la voie : son trajet coupe la voie derrière le
// chargeur (point PREP[MEET_P]).
const PREP = [[-8.3, 6.4], [-4.7, 3.3], [-4.5, 1.9], [-4.35, -2.3]];
const MEET_P = 2;
// bonne version : le préposé ramasse les paniers hors de la zone balisée (à l'ouest et au sud)
const PREP_OK = [[-8.3, 6.4], [-11.6, 3.0], [-12.6, -4.6]];
const CAM_LOT = { mode: 'fixed', pos: [4.5, 4.8, -11.5], look: [-2.5, 1.0, 1.5], fov: 50 };
const PUSH = { x: -3.4, z: 0 };                       // essieu arrière au début de la poussée
const plow = { throttle: 0.38 };                   // poussée : lame du godet au sol (pose du setup)
const REAR = REL(-3.3, 1.1, 0);                      // contrepoids
// entre le préposé et le contrepoids : le trajet du préposé et le chargeur qui recule dans la même image
const PREP_MID = (c) => { const a = PERSON(c), b = REAR(c); return [(a[0] + b[0]) / 2, 1.0, (a[2] + b[2]) / 2]; };

// ---------------------------------------------------------------- film 2 : angle mort du godet (EN004234)
// Le chargeur revient du tas vers l'ouest (cap π), godet chargé ; un piéton suit le passage pour piétons de la cour
// (x = 4,2, du sud au nord) et traverse la voie du chargeur.
const WALK_X = 4.2;
const PED = [[1.2, -9.8], [WALK_X, -9.8], [WALK_X, -0.2], [WALK_X, 9.0]];
const MEET_A = 2;
const CAM_ANGLE = { mode: 'fixed', pos: [15.0, 5.0, -13.5], look: [8.0, 1.0, -0.5], fov: 50 };
// vue des yeux de l'opérateur, vers l'avant
const CAB_FWD = { mode: 'cab' };
// entre le piéton et le godet : le chargeur arrêté et le piéton qui traverse dans la même image
const PED_MID = (c) => { const a = PERSON(c), b = BUCKET(c); return [(a[0] + b[0]) / 2, 1.2, (a[2] + b[2]) / 2]; };

// ---------------------------------------------------------------- film 3 : camion sous la ligne
// spectateur à l'est, de côté (pas derrière l'opérateur) : le chargeur, le godet qui monte, les fils et le camion
const CAM_LIGNE = { mode: 'fixed', pos: [25, 4, 4], look: [8.9, 3.4, 10.8], fov: 50 };   // le chargeur entier près du camion (films en 1/3 – 2/3)
// bonne version : le chargeur part 5,6 m plus à l'est ; la caméra recule d'autant
const CAM_LIGNE_OK = { mode: 'fixed', pos: [29, 4.6, 0], look: [11.5, 3.6, 12], fov: 46 };
// le camion et les fils au-dessus de la benne, vus du sud-ouest, d'en bas
const SHOT_TRUCK_LINE = view(() => [11, 3.2, 15], [2.6, 1.7, 8.6], 64);
// l'arc entre le fil et le godet, vu de l'ouest, à hauteur du godet levé
const SHOT_ARC = near(ARC_MID, [3.2, 4.4, -5.5], 24);

// ---------------------------------------------------------------- film 4 : remplacement d'un boyau (EN004349)
// Chargeur arrêté, bras levé. Le travailleur se tient devant la roue avant gauche, sous le bras gauche, et dévisse
// un boyau du vérin de levage (point HOSE, repère du bras : 1,55 m le long du bras, 0,32 m dessous).
const BOOM = { x: -30, z: 2.0, lift: 0.5 };
const WORK_SPOT = [2.95, -0.86];                      // place du travailleur (repère du châssis avant : u, w)
const armA = (S) => -35.4 * DEG + (48 + 35.4) * DEG * Math.max(0, Math.min(1, S.lift));
// point du bras (d le long du bras, o au-dessus de l'axe ; côté w) : point du monde
const ARMPT = (d, o, w = -0.62) => (c) => {
  const a = armA(c.S), u = 0.9 + d * Math.cos(a) - o * Math.sin(a), y = 2.2 + d * Math.sin(a) + o * Math.cos(a);
  const [x, z] = c.S.frontPt(u, w); return [x, c.S.y + y, z];
};
const HOSE = ARMPT(1.55, -0.32);
const ARM_MID = ARMPT(1.5, 0);
// dessous du bras au-dessus du travailleur (m)
const armUnder = (S) => { const a = armA(S), d = (WORK_SPOT[0] - 0.9) / Math.cos(a); return 2.2 + d * Math.sin(a) - 0.2 / Math.cos(a); };
const HEAD_TOP = 1.8;
const CAM_BOOM = { mode: 'fixed', pos: [-21.9, 3.6, -5.6], look: [-28.1, 1.6, 1.4], fov: 46 };
// point de coupure (boîtier cadenassé) : flanc gauche du contrepoids (repère du châssis arrière)
export const LOCKOUT = [-3.22, 1.12, -1.08];
const LOCK = REL(...LOCKOUT);
const LOCK_GOAL = { to: [0, 0], face: [0, 0] };       // calculé au début du segment (place devant le boîtier)
function workerSpot(c) {
  const [x, z] = c.S.frontPt(...WORK_SPOT), r = c.S.frontPt(0, 1), o = c.S.frontPt(0, 0);
  return { x, z, h: Math.atan2(r[0] - o[0], r[1] - o[1]) };   // face au centre de la machine
}

// ordre d'importance (demande 264) : le heurt d'une personne d'abord, puis électrisation, coincement
export const FILMS = [
  // ================================================================ 1. recul dans un stationnement (EN004398)
  {
    id: 'recul',
    src: { cas: 'EN004398', lieu: 'Laval', an: 2023 },
    lot: true,
    title: 'Tenir les piétons hors de la zone de déneigement',
    risk: 'piéton heurté par le chargeur qui recule',
    ill: 'angleMort',
    replay: true,
    reprise: { de: 8.2, a: 11.8, intro: true },   // le préposé derrière, le recul, le heurt
    stops: [
      { seg: 'back', after: 2.6, target: PERSON, shot: view(PREP_MID, off(PREP_MID, -6.5, 1.8, -6.0), 44),
        say: 'Le préposé va chercher un panier. Son trajet passe derrière le chargeur, dans la zone de déneigement.' },
      { seg: 'back', after: 3.5, target: REAR, shot: view(REAR, off(REAR, -3.0, 2.2, -5.5), 40),
        say: 'À chaque passe, le chargeur recule de plusieurs mètres. Derrière lui, la zone cachée est grande, et rien ne sépare les piétons de la zone de déneigement.' },
      { seg: 'impact', after: 0.7, target: PERSON, kind: 'consequence', shot: view(PERSON, off(PERSON, -3.6, 2.4, 4.4), 40),
        say: 'Le chargeur recule et heurte le préposé.' },
    ],
    retenir: 'Gardez les piétons hors de la zone de déneigement. Avant de reculer, regardez derrière vous et dans les rétroviseurs.',
    lesson: [
      'L\'employeur organise le déneigement pour séparer les piétons des machines : zone balisée, ou ramassage des paniers ailleurs pendant le déneigement.',
      'Vérifiez que l\'alarme de recul sonne. Si une personne entre dans la zone, arrêtez la machine.',
    ],
    phases: [
      {
        kind: 'bad',
        setup(ctx) {
          base(ctx, { x: PUSH.x, z: PUSH.z, psi: 0, lift: 0, curl: -0.03 });
          ctx.lot(true); ctx.plow(true);
          ctx.person(true, ...PREP[0]);
        },
        cam: CAM_LOT,
        segments: [
          { d: 5.2, intro: true, in: plow, cap: 'Un chargeur déneige le stationnement d\'un commerce : il pousse la neige en va-et-vient. Un préposé ramasse les paniers d\'épicerie.' },
          { d: 0.8, in: { brake: 1 }, at(c) { c.S.gear = 'AR'; }, cap: 'La neige est poussée contre le banc. Le chargeur va reculer pour la passe suivante.',
            every(c, h) { walkPath(c, PREP, 1.2, h); } },
          { id: 'back', d: 8, in: { throttle: 0.45 }, cap: 'Le chargeur recule pour la passe suivante.',
            every(c, h) {
              // le préposé arrive sur la voie en même temps que le contrepoids (point PREP[MEET_P])
              const { S } = c, [rx] = S.rearPt(-3.5, 0), M = PREP[MEET_P];
              meetWalk(c, PREP, MEET_P, (rx - M[0] - 0.4) / Math.max(0.6, Math.abs(S.v)), h);
            } },
          { id: 'impact', d: 2.2, in: { brake: 1 }, cap: 'Le chargeur heurte le préposé.' },
        ],
        onContact(ctx) { ctx.jump('impact'); },
      },
      {
        kind: 'good',
        setup(ctx) {
          base(ctx, { x: PUSH.x, z: PUSH.z, psi: 0, lift: 0, curl: -0.03 });
          ctx.lot(true); ctx.plow(true); ctx.zone(true);
          ctx.person(true, ...PREP_OK[0]);
        },
        cam: CAM_LOT,
        segments: [
          { d: 5.2, intro: true, in: plow, cap: 'Même stationnement. L\'employeur a balisé la zone de déneigement : les piétons restent dehors.',
            every(c, h) { walkPath(c, PREP_OK, 1.1, h); } },
          { d: 3.5, in: { brake: 1 }, cap: 'Le préposé ramasse les paniers hors de la zone balisée.',
            shot: { cam: view(PERSON, off(PERSON, 6.0, 1.6, 3.0), 38) },
            every(c, h) { walkPath(c, PREP_OK, 1.1, h); } },
          { d: 3, in: { brake: 1 }, cap: 'Avant de reculer, l\'opérateur vérifie que l\'alarme de recul sonne. Elle avertit les piétons derrière la machine.',
            shot: { cam: near(ALARM, [-9.0, 2.2, 4.2], 34) },
            at(c) { c.S.gear = 'AR'; c.alarm(2.4); },
            every(c, h) { walkPath(c, PREP_OK, 1.1, h); } },
          { d: 3.5, in: { brake: 1 }, cap: 'Il regarde derrière lui et dans les rétroviseurs.',
            shot: { cam: near(FACE, [-0.4, 3.0, 4.8], 30) },
            every(c, h) { c.look(-2.0 * ease((c.time - 0.4) / 1.1)); walkPath(c, PREP_OK, 1.1, h); } },
          { d: 4.5, in: { throttle: 0.35 }, cap: 'La zone derrière le chargeur est libre : il recule.',
            shot: { cam: view(REAR, off(REAR, -4.5, 2.6, -5.0), 44) },
            every(c, h) { c.look(-2.0); walkPath(c, PREP_OK, 1.1, h); } },
        ],
      },
    ],
  },

  // ================================================================ 2. angle mort du godet (EN004234)
  {
    id: 'angle-mort',
    src: { cas: 'EN004234', lieu: 'Mont-Laurier', an: 2019 },
    title: 'Rouler godet bas pour voir devant',
    risk: 'piéton heurté dans l\'angle mort du godet',
    ill: 'transport',
    replay: true,
    reprise: { de: 6.1, a: 10.0, intro: true },   // le godet levé, le piéton, la vue de la cabine, le heurt
    stops: [
      { seg: 'go', after: 3.0, target: BUCKET, shot: near(BUCKET, [5.5, 2.6, -6.8], 40),
        say: 'Le godet chargé est levé devant la cabine. Il cache le sol et les personnes devant le chargeur.' },
      { seg: 'go', after: 3.8, target: PERSON, shot: view(PERSON, off(PERSON, -3.5, 1.2, -3.0), 38),
        say: 'Un piéton traverse au passage pour piétons, devant le chargeur.' },
      { seg: 'go', after: 4.6, target: BUCKET, shot: CAB_FWD,
        say: 'De son siège, l\'opérateur ne voit pas le piéton : le godet le cache.' },
      { seg: 'impact', after: 0.6, target: PERSON, kind: 'consequence', shot: view(PERSON, off(PERSON, -2.5, 1.8, -4.5), 40),
        say: 'Le chargeur heurte le piéton.' },
    ],
    retenir: 'Roulez avec le godet bas et cavé, lentement. Arrêtez-vous avant le passage d\'un piéton.',
    lesson: [
      'Un godet levé cache le sol devant le chargeur. Si la charge cache la vue, roulez en marche arrière ou travaillez avec un signaleur.',
      'Gardez les piétons hors du rayon d\'action. Si une personne entre dans la zone, arrêtez la machine.',
    ],
    phases: [
      {
        kind: 'bad',
        setup(ctx) {
          base(ctx, { x: 19.5, z: 0, psi: Math.PI, lift: 0.36, curl: 0.6, load: 3.0 });
          ctx.person(true, ...PED[0]);
        },
        cam: CAM_ANGLE,
        segments: [
          { d: 3.5, intro: true, in: { brake: 1 }, cap: 'Le godet est plein. L\'opérateur revient du tas avec le godet levé. Un piéton marche vers le passage pour piétons.',
            every(c, h) { walkPath(c, PED, 1.2, h); } },
          { id: 'go', d: 9, in: { throttle: 0.5 }, cap: 'Le chargeur avance vers le passage pour piétons, godet levé.',
            every(c, h) {
              // le piéton arrive devant la voie quand la lame du godet y arrive (point PED[MEET_A])
              const { S } = c, M = PED[MEET_A];
              meetWalk(c, PED, MEET_A, (edgeX(S) - M[0] - 0.25) / Math.max(0.6, Math.abs(S.v)), h);
            } },
          { id: 'impact', d: 2.2, in: { brake: 1 }, cap: 'Le chargeur heurte le piéton.' },
        ],
        onContact(ctx) { ctx.jump('impact'); },
      },
      {
        kind: 'good',
        setup(ctx) {
          base(ctx, { x: 19.5, z: 0, psi: Math.PI, lift: 0.06, curl: 0.6, load: 3.0, kmh: 8 });
          ctx.person(true, ...PED[0]);
        },
        cam: CAM_ANGLE,
        segments: [
          { d: 3.5, intro: true, in: { brake: 1 }, cap: 'Même trajet, même charge : un piéton marche vers le passage pour piétons.',
            every(c, h) { walkPath(c, PED, 1.0, h); } },
          { d: 4, in: { throttle: 0.3 }, cap: 'L\'opérateur roule lentement, godet bas et cavé. Il voit le sol devant le chargeur.',
            shot: { at: 0.8, cam: CAB_FWD },
            every(c, h) { walkPath(c, PED, 1.0, h); } },
          { d: 6, in: (c) => (edgeX(c.S) > WALK_X + 3.2 ? { throttle: 0.3 } : { brake: 1 }), cap: 'Il voit le piéton au passage pour piétons : il arrête le chargeur avant le passage.',
            end: (c) => c.time > 2 && Math.abs(c.S.v) < 0.02,
            // spectateur sur le côté (films en 1/3 – 2/3) : le chargeur, godet bas, qui s'arrête, et le piéton au passage
            shot: { cam: { mode: 'fixed', pos: [11.5, 3.0, -12.0], look: [9.5, 1.0, -2.0], fov: 46 } },
            every(c, h) { walkPath(c, PED, 1.0, h); } },
          { d: 7, in: { brake: 1 }, cap: 'Le piéton traverse devant le chargeur arrêté. L\'opérateur attend que le passage soit libre.',
            end: (c) => c.W.z > 3.2 && c.time > 2.5,
            shot: { at: 1.0, cam: view(PED_MID, [-1.0, 2.4, -8.0], 44) },
            every(c, h) { walkPath(c, PED, 1.0, h); } },
          { d: 4, in: (c) => (c.time < 1.2 ? { brake: 1 } : { throttle: 0.3 }), cap: 'Le passage est libre : il klaxonne, puis il repart.',
            at(c) { c.horn(0.9); },
            shot: { cam: near(CAB, [8.0, 2.8, 6.5], 40) },
            every(c, h) { walkPath(c, PED, 1.0, h); } },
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
    src: { texte: 'Règle : Code de sécurité pour les travaux de construction, art. 5.2.1' },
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
        cam: CAM_LIGNE_OK,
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
            shot: { cam: near(BUCKET, [10, 6, 3], 44) },
            every(c) { c.state.gap = lineGap(c.S); } },
          { d: 3.5, in: { brake: 1 }, cap: 'Placez le camion loin de la ligne quand c\'est possible : le godet reste à plus de 3 m des fils.',
            shot: { cam: { mode: 'fixed', pos: [27, 7, -1], look: [10, 3, 13], fov: 48 } },
            every(c) { c.state.gap = lineGap(c.S); } },
        ],
      },
    ],
  },

  // ================================================================ 4. remplacement d'un boyau hydraulique (EN004349)
  {
    id: 'boyau',
    src: { cas: 'EN004349', lieu: 'Gatineau', an: 2022 },
    title: 'Cadenasser avant de remplacer un boyau',
    risk: 'coincement sous le bras de levage',
    ill: 'entretien',
    replay: true,
    reprise: { de: 4.2, a: 9.0, intro: true },   // le travailleur sous le bras, le boyau dévissé, le bras qui descend
    debris: true,
    stops: [
      { seg: 'work', after: 0.4, target: PERSON, shot: view(PERSON, off(PERSON, 2.2, 0.6, -3.6), 40),
        say: 'Le travailleur se tient sous le bras levé pour remplacer un boyau hydraulique.' },
      { seg: 'work', after: 1.3, target: ARM_MID, shot: view(ARM_MID, off(ARM_MID, 4.0, 1.6, -4.2), 42),
        say: 'Aucun support ne bloque le bras, et la machine n\'est pas cadenassée : les énergies ne sont pas contrôlées.' },
      { seg: 'drop', after: 0.05, target: HOSE, shot: view(HOSE, off(HOSE, 3.2, -0.5, -3.4), 38),
        say: 'Le boyau est dévissé : la pression tombe dans le vérin, et le bras descend.' },
      { seg: 'impact', after: 0.5, target: PERSON, kind: 'consequence', shot: view(PERSON, off(PERSON, 2.4, 0.9, -3.6), 40),
        say: 'Le bras de levage descend sur le travailleur et le coince.' },
    ],
    retenir: 'Avant de remplacer un boyau, posez le godet au sol, arrêtez le moteur, retirez la clé, relâchez la pression et cadenassez.',
    lesson: [
      'Ne passez jamais sous le bras levé : il peut descendre. Si le bras doit rester levé, bloquez-le d\'abord avec le support du fabricant.',
      'Appliquez la procédure de cadenassage de l\'employeur. Chaque personne qui travaille sur la machine pose son propre cadenas.',
    ],
    phases: [
      {
        kind: 'bad',
        setup(ctx) {
          base(ctx, { x: BOOM.x, z: BOOM.z, psi: 0, lift: BOOM.lift, curl: 0.3, gear: 'N' });
          ctx.driver(false);
          const p = workerSpot(ctx); ctx.person(true, p.x, p.z); ctx.W.h = p.h; ctx.W.sync();
          ctx.reach([HOSE, HOSE]);
        },
        cam: CAM_BOOM,
        segments: [
          { d: 4.5, intro: true, in: { brake: 1 }, cap: 'Dans une carrière, un boyau hydraulique du chargeur doit être remplacé. Le bras est levé, et le travailleur se tient dessous.' },
          { id: 'work', d: 2.6, in: { brake: 1 }, cap: 'Le travailleur dévisse le boyau.',
            every(c) { c.reachWiggle(0.04); } },
          { id: 'drop', d: 5, in: { brake: 1 }, cap: 'La pression tombe : le bras descend.',
            every(c, h) {
              const S = c.S;
              // huile qui s'échappe du boyau
              c.state.oil = (c.state.oil || 0) + h;
              if (c.state.oil > 0.06 && c.time < 2.5) { c.state.oil = 0; c.chunk(HOSE(c), [(c.rnd() - 0.5) * 0.4, -0.2, (c.rnd() - 0.5) * 0.4], 'oil'); }
              if (c.state.frozen) return;
              S.lift = Math.max(0, S.lift - 0.13 * h);
              if (armUnder(S) <= HEAD_TOP) {
                // le bras touche le travailleur : il le pousse vers le bas et vers l'extérieur
                const o = S.frontPt(0, 0), l = S.frontPt(0, -1);
                c.crush([l[0] - o[0], l[1] - o[1]], 0.5);
              }
            } },
          { id: 'impact', d: 2.4, in: { brake: 1 }, cap: 'Le bras coince le travailleur.' },
        ],
      },
      {
        kind: 'good',
        setup(ctx) {
          base(ctx, { x: BOOM.x, z: BOOM.z, psi: 0, lift: BOOM.lift, curl: 0.3, gear: 'N' });
          opSeat(ctx);
        },
        cam: CAM_BOOM,
        segments: [
          { d: 3.5, intro: true, in: { brake: 1 }, cap: 'Même travail : un boyau hydraulique du chargeur doit être remplacé. Le travailleur s\'assoit d\'abord aux commandes.',
            every(c) { opSeat(c); } },
          { d: 5, in: (c) => ({ brake: 1, lift: -1, curl: Math.max(-0.6, Math.min(0.6, flatErr(c.S) * 5)) }), cap: 'Il pose le godet à plat au sol : le bras ne peut plus descendre.',
            shot: { cam: near(FREL(2.0, 1.2, 0), [8.5, 2.8, -7.5], 44) },
            end: (c) => c.time > 2.4 && c.S.lift < 0.005 && Math.abs(flatErr(c.S)) < 0.03,
            every(c) { opReach(c, [-0.82, 2.2, 0.5], 0); } },
          { d: 3.5, in: { brake: 1 }, cap: 'Il met le sélecteur au point mort, serre le frein de stationnement et verrouille les commandes.',
            shot: { cam: near(CTRL, [-0.6, 2.9, 2.9], 34) },
            every(c) { opReach(c, [-1.02, 2.1, 0.47], c.time / 1.4); if (c.time > 0.6) c.S.gear = 'N'; if (c.time > 2.0) c.S.park = true; if (c.time > 1.4) opReach(c, [-0.98, 2.1, 0.44], (c.time - 1.4) / 1.4); } },
          { d: 3, in: { brake: 1 }, cap: 'Il arrête le moteur et retire la clé : personne ne peut démarrer la machine.',
            shot: { cam: near(CTRL, [-0.6, 2.9, 2.9], 34) },
            every(c) { opReach(c, [-0.3, 1.98, 0.3], c.time / 1.6); } },
          { d: 3.5, in: { brake: 1 }, cap: 'Moteur arrêté, il relâche la pression hydraulique selon le manuel.',
            shot: { cam: near(CTRL, [-0.6, 2.9, 2.9], 34) },
            every(c) { opReach(c, [-0.82, 2.2, 0.5], Math.min(1, c.time / 0.6)); } },
          { d: T_LAND + 5.6, in: { brake: 1 }, cap: 'Il descend face à la machine, puis il pose son cadenas au point de coupure.',
            at(c) {
              const S = c.S, [x, z] = S.rearPt(LOCKOUT[0] + 0.45, LOCKOUT[2] - 0.55), [fx, fz] = S.rearPt(LOCKOUT[0], LOCKOUT[2]);
              LOCK_GOAL.to = [x, z]; LOCK_GOAL.face = [fx, fz];
            },
            shot: { at: T_LAND + 1.2, cam: near(LOCK, [-6.8, 1.8, -4.6], 40) },
            every(c, h) {
              c.state.lt = (c.state.lt || 0) + h; opLeave(c, c.state.lt, c.door, LOCK_GOAL);
              if (c.time > T_LAND + 3.4) c.padlock(true);
            } },
          { d: 4, in: { brake: 1 }, cap: 'Le godet est au sol, et la machine est cadenassée : il peut remplacer le boyau.',
            shot: { cam: view(ARMPT(1.4, 0), (c) => { const p = ARMPT(1.4, 0)(c); return [p[0] + 3.2, 2.4, p[2] - 4.4]; }, 44) },
            every(c, h) {
              const st = c.state, [tx, tz] = c.S.frontPt(1.7, -2.1), [fx, fz] = c.S.frontPt(1.7, -0.62);
              st.lt += h;
              if (!st.wp2) { const L = c.op.g.position; st.wp2 = [L.x, L.z]; }
              const [x, z] = st.wp2, dx = tx - x, dz = tz - z, d = Math.hypot(dx, dz), s = Math.min(d, 1.1 * h);
              if (d > 0.03) { st.wp2 = [x + dx / d * s, z + dz / d * s]; st.ph2 = (st.ph2 || 0) + s * 5.6; c.op.walk(st.wp2[0], st.wp2[1], Math.atan2(dx, dz), st.ph2); }
              else c.op.walk(x, z, Math.atan2(fx - x, fz - z), 0);
            } },
        ],
      },
    ],
  },
];

// mention de la source sous le titre : cas réel (rapport d'enquête de la CNESST) ou règle
export const filmSource = (f) => (f.src && f.src.cas ? `Cas réel : rapport d'enquête ${f.src.cas}, CNESST (${f.src.lieu}, ${f.src.an})` : f.src && f.src.texte ? f.src.texte : '');

// Phrases fixes des films (comme le chariot)
export const FILM_VOICE = {
  observe: 'Observez la situation.',
  toReplay: 'La scène reprend et montre ce qui a mené à cette situation.',
  toGood: 'La scène reprend, cette fois avec la méthode de travail sécuritaire.',
};
const lowerFirst = (t) => t.charAt(0).toLowerCase() + t.slice(1);
// ouverture : numéro, titre, puis la légende de l'ouverture du film
// (cas réel : le lieu et l'année de l'accident ; le numéro du rapport reste à l'écran)
export function filmOpenVoice(f, i) {
  const bad = f.phases.find((ph) => ph.kind === 'bad');
  const intro = bad && bad.segments.find((sg) => sg.intro && sg.cap);
  const cas = f.src && f.src.cas ? `Ce film reproduit un accident réel, survenu à ${f.src.lieu} en ${f.src.an}. ` : '';
  return `Film ${i + 1} : ${f.title}. ${cas}${intro ? intro.cap : ''}`.trim();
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
