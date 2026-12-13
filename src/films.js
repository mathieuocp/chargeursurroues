// Section 3, Prévention : films de démonstration joués dans la cour du simulateur, avec le vrai modèle 3D et la
// vraie physique (src/sim-physics.js : traction, freins, pente, stabilité, basculement). Lecteur : src/prevention.js.
//
// Comme les démonstrations du chariot élévateur (src/demos.js du chariot), chaque film se déroule en 3 temps :
//   1. « Ce qui peut arriver » : la conduite à risque, à vitesse réelle, en entier (seule l'ouverture est dite) ;
//   2. « Les moments clés » : la même scène reprend, avec des arrêts sur image (repère rouge, phrase dite),
//      dans l'ordre de la chaîne de causes ; le dernier arrêt nomme la conséquence ;
//   3. « Le bon geste » : la même situation faite correctement, légendes dites ; puis « À retenir ».
// Titre = le bon geste ; risque en sous-titre. Chaque fait vient des fiches de la section Sécurité (src/data.js).
// Aucun chiffre qui ne vient pas d'une fiche (règle 187 du chariot).
// Appui dans le document de formation « 24Formation Chargeur sur pneus.pdf » (docs/sources/ du chariot ; document de
// formation, pas une source officielle : en cas d'écart, la CNESST et le RSST priment) :
//   film 1 (pente) : p. 49, « Pour transporter la charge en descente, roulez en marche arrière » ;
//   film 2 (recul) : p. 33, autocollant « La machine recule » ; alarme de recul à réenclenchement automatique : Code de sécurité
//     pour les travaux de construction, art. 3.10.12 (engins de terrassement) ; « regardez derrière » : fiche Piétons de src/data.js ;
//   film 3 (articulation) : p. 33, « Risque de coincement au niveau de l'articulation du châssis lorsque la machine braque » ;
//   film 4 (ligne électrique) : p. 17, ne pas travailler près de câbles électriques ; distance de 3 m sous 125 000 V : Code de sécurité pour les travaux de construction, art. 5.2.1 (fiche de src/data.js).
//
// Segment : { id, d (s), intro, in (commandes, ou (ctx) => commandes), cap (légende), cam, end(ctx) (fin anticipée),
//   every(ctx, h) (à chaque pas de 1/120 s), at(ctx) (au début du segment) }.
// Commandes : { throttle, brake, steer (+ = gauche), lift, curl, gear: 'AV' | 'N' | 'AR' } (comme le simulateur).
// Caméras : { mode: 'fixed', pos, look } (monde) ; { mode: 'follow', off: [u, y, w], look: [u, y, w] } (repère du
//   châssis arrière : u vers l'avant, w vers la droite) ; { mode: 'cab', back } (yeux de l'opérateur).
// Arrêt sur image : { t | seg + after | when(ctx), target(ctx) → [x, y, z], say, kind: 'consequence' }.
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

// ---------------------------------------------------------------- ligne électrique (film 4)
// Ligne en travers de la cour, sur deux poteaux ; les fils pendent un peu entre les poteaux (point le plus bas au
// milieu). Plus bas point : 5,7 m. Godet levé au maximum : le haut du godet monte à environ 6,1 m.
export const LINE = { x: -20, z0: -31.0, z1: -19.6, top: 7.0, low: 5.7, wires: [-0.75, 0, 0.75] };
export function wireHeight(z) {
  const m = (LINE.z0 + LINE.z1) / 2, hw = (LINE.z1 - LINE.z0) / 2, k = Math.max(-1, Math.min(1, (z - m) / hw));
  return LINE.low + (LINE.top - 0.2 - LINE.low) * k * k;
}
// haut du godet (point le plus haut du dos du godet, repère du godet) : point du monde
export function bucketTop(S) {
  const p = S.bucket(1.54, 1.1), [x, z] = S.frontPt(p.x, 0);
  return [x, S.y + p.y, z];
}
// distance (m) entre le haut du godet et le fil le plus proche, et le point du fil
export function lineGap(S) {
  const [x, y, z] = bucketTop(S);
  let best = null;
  for (const dx of LINE.wires) {
    const wx = LINE.x + dx, wy = wireHeight(z), d = Math.hypot(x - wx, y - wy);
    if (!best || d < best.d) best = { d, p: [wx, wy, z], from: [x, y, z], hit: d < 0.12 || (Math.abs(x - wx) < 0.2 && y > wy - 0.04) };
  }
  return best;
}
const WIRE = (c) => { const g = lineGap(c.S); return g ? g.p : [LINE.x, LINE.low, -25.3]; };

export const FILMS = [
  // ================================================================ 1. pente
  {
    id: 'pente',
    title: 'Godet chargé : descendre en marche arrière',
    risk: 'basculement vers l\'avant',
    ill: 'pente',
    replay: true,
    reprise: { de: 2.8, a: 6.4 },   // demande 213 : descente, freinage, roues arrière qui décollent
    stops: [
      { seg: 'go', after: 2.85, target: BUCKET, say: 'Le godet est chargé et levé : le centre de gravité est haut.' },
      { when: (c) => c.S.pitch < -0.12, target: MACHINE, say: 'Le chargeur descend en marche avant : le godet, le côté lourd, est du côté du bas.' },
      { seg: 'brake', after: 0.15, target: CAB, say: 'L\'opérateur descend vite, puis il freine fort.' },
      { when: (c) => c.S.pitchTip > 0.06 && c.S.pitchVel <= 0, target: REAR_WHEELS, kind: 'consequence', say: 'Les roues arrière quittent le sol : le chargeur bascule vers l\'avant.' },
    ],
    retenir: 'Godet chargé, descendez la pente en marche arrière, avec le godet bas.',
    lesson: [
      'Gardez toujours le côté lourd de la machine du côté du haut de la pente. Sinon, elle peut basculer vers le bas.',
      'Godet chargé, le godet est le côté lourd : montez en marche avant et descendez en marche arrière.',
    ],
    phases: [
      {
        kind: 'bad',
        setup(ctx) { base(ctx, { x: -21.3, z: 20, psi: Math.PI, lift: 0.75, load: 3.4, kmh: 16 }); },
        cam: { mode: 'track', off: [1.5, 7.2, 32.5], look: [-1, 1.4, 0] },
        segments: [
          { d: 4, intro: true, in: { brake: 1 }, cap: 'Le godet est plein de gravier. L\'opérateur va descendre la rampe.' },
          { id: 'go', d: 7, in: { throttle: 1 }, cap: 'Il descend vite, en marche avant, avec le godet levé.', end: (c) => c.S.x < -31.2 },
          { id: 'brake', d: 4, in: { brake: 1 }, cap: 'Il freine fort dans la descente.', end: (c) => c.state.tipT !== undefined && c.time - c.state.tipT > 2.2,
            every(c) { if (c.S.pitchTip > 0.01 && c.state.tipT === undefined) c.state.tipT = c.time; } },
        ],
      },
      {
        kind: 'good',
        setup(ctx) { base(ctx, { x: -27.5, z: 20, psi: 0, lift: 0.06, load: 3.4, gear: 'AR' }); },
        cam: { mode: 'track', off: [1.5, 7.2, 32.5], look: [-1, 1.4, 0] },
        segments: [
          { d: 3.5, intro: true, in: { brake: 1 }, cap: 'Même pente, même charge : le godet chargé est bas, et il reste du côté du haut.' },
          { d: 12, in: { throttle: 0.3 }, cap: 'L\'opérateur descend en marche arrière, lentement.', end: (c) => c.S.x < -40.5 },
          { d: 3, in: { brake: 1 }, cap: 'Le chargeur reste stable sur ses quatre roues.' },
        ],
      },
    ],
  },

  // ================================================================ 2. marche arrière
  {
    id: 'recul',
    title: 'Vérifier l\'alarme de recul, puis regarder derrière',
    risk: 'piéton heurté dans l\'angle mort',
    ill: 'angleMort',
    replay: true,
    reprise: { de: 2.9, a: 6.2 },   // demande 213 : le travailleur derrière, le recul, le choc
    stops: [
      { t: 3.0, target: PERSON, say: 'Un travailleur à pied passe derrière le chargeur, dans la zone que l\'opérateur ne voit pas.' },
      { t: 3.4, target: CAB, say: 'Le chargeur recule. L\'arrière n\'est pas vérifié, ni du regard ni dans les rétroviseurs.' },
      { t: 3.8, target: CAB, say: 'L\'alarme de recul ne sonne pas : le travailleur n\'est pas averti.' },
      { seg: 'impact', after: 0.7, target: PERSON, kind: 'consequence', say: 'Le contrepoids heurte le travailleur.' },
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
          base(ctx, { x: -16, z: -25.5, psi: 0, load: 0, gear: 'AR' });
          ctx.person(true, -24.6, -19.6);
        },
        cam: { mode: 'fixed', pos: [-31, 6.5, -14], look: [-21.5, 0.8, -25] },
        segments: [
          { d: 3.5, intro: true, in: { brake: 1 }, cap: 'L\'opérateur va reculer. Un travailleur à pied arrive par le côté.',
            every(c, h) { walkTo(c.W, -24.6, -21.3, 1.0, h); } },
          { id: 'go', d: 8, in: { throttle: 0.45 }, cap: 'Le chargeur recule. L\'arrière n\'est pas vérifié.',
            every(c, h) {
              // le travailleur traverse derrière le chargeur ; il arrive sur le trajet du contrepoids en même temps que lui
              const { S, W } = c;
              // il arrive devant le contrepoids (0,5 m du centre) quand l'arrière du chargeur atteint son passage
              const [rx] = S.rearPt(-3.5, 0), tr = Math.max(0.2, (rx - W.x - 0.4) / Math.max(0.6, Math.abs(S.v)));
              walkTo(W, -24.6, -31, Math.min(1.7, Math.max(0.6, (W.z - (S.jz + 0.5)) / tr)), h);
            } },
          { id: 'impact', d: 2.2, in: { brake: 1 }, cap: 'Le chargeur heurte le travailleur.' },
        ],
        onContact(ctx) { ctx.jump('impact'); },
        alarm: false,   // l'alarme de recul ne sonne pas (src/prevention.js, sound)
      },
      {
        kind: 'good',
        setup(ctx) {
          base(ctx, { x: -16, z: -25.5, psi: 0, load: 0, gear: 'AR' });
          ctx.person(true, -24.6, -19.6);
        },
        cam: { mode: 'fixed', pos: [-31, 6.5, -14], look: [-21.5, 0.8, -25] },
        segments: [
          { d: 3, intro: true, in: { brake: 1 }, cap: 'Même situation : l\'opérateur va reculer, et un travailleur arrive par le côté.',
            every(c, h) { walkTo(c.W, -24.6, -22.2, 1.0, h); } },
          { d: 3, in: { brake: 1 }, cap: 'L\'opérateur vérifie que l\'alarme de recul sonne. Elle avertit les piétons derrière la machine.',
            at(c) { c.alarm(2.4); },
            every(c, h) { walkTo(c.W, -24.6, -22.2, 1.0, h); } },
          { d: 4, in: { brake: 1 }, cap: 'Avant de reculer, l\'opérateur regarde derrière lui et dans les rétroviseurs.', cam: { mode: 'cab', back: true },
            every(c, h) { walkTo(c.W, -24.6, -24.0, 0.8, h); } },
          { d: 3, in: { brake: 1 }, cap: 'Il voit le travailleur. Il attend que le travailleur sorte de la zone.',
            every(c, h) { walkTo(c.W, -24.6, -31, 1.2, h); } },
          { d: 3.5, in: { brake: 1 }, cap: 'Le travailleur est sorti de la zone.', cam: { mode: 'fixed', pos: [-31, 6.5, -14], look: [-21.5, 0.8, -25] },
            every(c, h) { walkTo(c.W, -24.6, -31, 1.2, h); } },
          { d: 5, in: { throttle: 0.3 }, cap: 'La zone est libre : il recule.',
            every(c, h) { if (walkTo(c.W, -24.6, -31, 1.2, h)) face(c.W, -20, -25); } },
        ],
      },
    ],
  },

  // ================================================================ 3. articulation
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
      { seg: 'turn', after: 0.05, target: PERSON, say: 'Le travailleur se tient entre les roues, près de l\'articulation. Le moteur tourne.' },
      { seg: 'turn', after: 0.35, target: ART, say: 'L\'opérateur tourne le volant : les deux châssis pivotent à l\'articulation.' },
      { seg: 'impact', after: 0.8, target: PERSON, kind: 'consequence', say: 'La roue avant pivote, heurte le travailleur et le pousse contre la roue arrière.' },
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
          { d: 5.5, intro: true, in: { brake: 1 }, cap: 'Le moteur tourne. Un travailleur vient parler à l\'opérateur. Il se place entre les roues.',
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
          { d: 4.5, intro: true, in: { brake: 1 }, cap: 'Même situation : un travailleur veut parler à l\'opérateur.',
            every(c, h) { if (walkTo(c.W, -29.0, -30.0, 1.1, h)) face(c.W, c.S.jx, c.S.jz); } },
          { d: 4.5, in: { brake: 1 }, cap: 'Il reste hors du rayon d\'action, devant la cabine, où l\'opérateur le voit.',
            every(c, h) { face(c.W, c.S.jx, c.S.jz); } },
          { d: 4, in: { brake: 1 }, cap: 'Le travailleur s\'éloigne. L\'opérateur attend que la zone soit libre.',
            every(c, h) { walkTo(c.W, -24, -31, 1.2, h); } },
          { d: 4, in: { steer: 1, brake: 1 }, cap: 'La zone est libre : il tourne le volant.',
            every(c, h) { if (walkTo(c.W, -24, -31, 1.2, h)) face(c.W, c.S.jx, c.S.jz); } },
        ],
      },
    ],
  },

  // ================================================================ 4. ligne électrique
  {
    id: 'ligne',
    title: 'Godet bas sous une ligne électrique',
    risk: 'électrisation',
    ill: 'ligne',
    replay: true,
    reprise: { de: 5.6, a: 9.9 },   // demande 213 : le godet monte à moins de 3 m, puis touche la ligne
    showGap: true,
    stops: [
      { t: 5.7, target: BUCKET, say: 'L\'opérateur lève le godet en roulant vers la ligne.' },
      { when: (c) => { const g = lineGap(c.S); return g && g.d < 3; }, target: WIRE, say: 'Le godet est à moins de 3 m de la ligne.' },
      { seg: 'contact', after: 0.3, target: WIRE, kind: 'consequence', say: 'Le godet touche la ligne : le courant passe dans la machine et dans le sol autour d\'elle.' },
    ],
    retenir: 'Gardez le godet bas, à 3 m ou plus d\'une ligne de moins de 125 000 volts.',
    lesson: [
      'Plus la tension est haute, plus la distance est grande.',
      'Si la machine touche une ligne, restez dans la cabine. Le sol autour de la machine est sous tension : gardez les personnes loin de la machine, du godet et des câbles.',
    ],
    phases: [
      {
        kind: 'bad',
        setup(ctx) { base(ctx, { x: -35, z: -25.3, psi: 0, lift: 0.06, load: 2.6 }); ctx.powerLine(true); },
        cam: { mode: 'fixed', pos: [-32, 4.5, -15], look: [-26.5, 3.6, -25.3], fov: 60 },
        segments: [
          { d: 4.5, intro: true, in: { brake: 1 }, cap: 'Une ligne électrique de moins de 125 000 volts traverse la cour. La distance minimale est de 3 m.' },
          { id: 'go', d: 12, in: { throttle: 0.25, lift: 1, curl: 0.3 }, cap: 'L\'opérateur lève le godet en roulant vers la ligne.',
            every(c) { const g = lineGap(c.S); c.state.gap = g; if (g && g.hit) c.contact(g.p); } },
          { id: 'contact', d: 2.6, in: { brake: 1 }, cap: 'Le godet touche la ligne.' },
        ],
      },
      {
        kind: 'good',
        setup(ctx) { base(ctx, { x: -35, z: -25.3, psi: 0, lift: 0.06, load: 2.6 }); ctx.powerLine(true); },
        cam: { mode: 'fixed', pos: [-32, 4.5, -15], look: [-26.5, 3.6, -25.3], fov: 60 },
        segments: [
          { d: 3.5, intro: true, in: { brake: 1 }, cap: 'Même trajet : l\'opérateur repère la ligne avant de s\'approcher.' },
          { d: 11, in: { throttle: 0.25 }, cap: 'Il garde le godet bas pour passer sous la ligne.', end: (c) => c.S.x > -18.5,
            every(c) { c.state.gap = lineGap(c.S); } },
          { d: 3.5, in: { brake: 1 }, cap: 'Le godet reste à plus de 3 m de la ligne.', every(c) { c.state.gap = lineGap(c.S); } },
        ],
      },
    ],
  },
];

// Phrases fixes des films (comme le chariot)
export const FILM_VOICE = {
  observe: 'Observez la situation.',
  toReplay: 'La scène reprend et montre ce qui a mené à cette situation.',
  toGood: 'La scène reprend, cette fois avec le bon geste.',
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
