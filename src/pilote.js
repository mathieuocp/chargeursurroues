// Démonstration d'une mission (bouton « Démonstration » de l'exercice, modèle : src/pilote.js du chariot élévateur,
// demande 237) : un pilote automatique conduit le vrai chargeur dans le vrai exercice. Il écrit dans les mêmes
// entrées qu'un joueur (accélérateur, frein, articulation, bras, godet) et passe par les mêmes actions (ceinture,
// frein de stationnement, sélecteur de marche, klaxon). Les étapes se valident comme pour l'apprenant et les règles
// notées s'appliquent. De courtes phrases expliquent les gestes sécuritaires ; la voix les dit pendant le geste.
// Rythme (comme le chariot) : la phrase s'affiche et se dit, la machine repart après une courte respiration (LEAD).
// Une phrase attend la fin de la précédente : la machine reste arrêtée tant que la voix dit la phrase de l'étape
// d'avant (demande 269 ; sans voix : le temps de la lire ; garde-fou selon la longueur et la vitesse de la voix).
// Pas de ralenti : vitesse réelle. Demande 282 : aucune phrase n'est coupée par la démonstration (la suivante attend
// la fin, la fenêtre de fin aussi : voiceBusy() dans src/sim.js) ; seuls Continuer, Arrêter, la pause et la sortie
// coupent la voix. Le temps du pilote (clk) avance seulement quand la conduite tourne : la pause fige tout, et
// Continuer repart de l'instant où la scène s'est arrêtée (aucun retour en arrière). La phrase dite s'écrit dans le
// panneau « À faire maintenant » (titre « Démonstration », boutons Arrêter et Continuer) : aucune carte sur la scène.
//
// Plan : liste d'actions, jouées dans l'ordre (voir DEMO_PLANS) :
//   { cap: 'phrase', say, kb, target }   explication (cadre de l'interface éclairé) ; say : ce que dit la voix ;
//                                        kb : même phrase, touches du clavier nommées
//   { act: 'belt' | 'park' | 'gear-AV' | 'gear-N' | 'gear-AR' | 'horn' }   geste au poste (comme la touche)
//   { arm: { lift, curl, h } }           bras (0 à 1), godet (rad, + = cavé), ou hauteur du godet h (m), à l'arrêt
//   { path: [[x, z], …], v, rev, tol, h } suivre un trajet (point suivi : l'articulation) ; v en m/s ; rev : marche
//                                        arrière ; h : hauteur du godet gardée pendant le trajet
//   { line: [[x, z], …], v, look, tol, h } suivre une ligne lissée (points serrés) : poursuite d'un point situé
//                                        look m plus loin sur la ligne (4 m) ; fin au dernier point
//   { arc: { g, psi, v, rev }, h }      tourner à articulation fixe g (rad) jusqu'au cap psi (degrés)
//   { fill: [x, z], to }                 remplir le godet au tas (entrée en ligne droite, godet à plat, cavage)
//   { dump: true }                       vider le godet (déverser jusqu'à ce qu'il soit vide, puis caver)
//   { stop: true } · { wait: s } · { until: (D) => vrai, max }   rester arrêté jusqu'à la condition (max : s)

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const L = 1.65;                 // articulation – essieu (m), comme src/sim-physics.js
const GMAX = 0.69;              // articulation visée au plus (rad), un peu moins que la butée de 40°
// direction (cos ψ, −sin ψ) → cap ψ
const headingTo = (dx, dz) => Math.atan2(-dz, dx);
// ligne lissée : points tous les 0,5 m environ entre a et b, z = f(x)
const curve = (x0, x1, f, step = 0.5) => { const n = Math.max(1, Math.round(Math.abs(x1 - x0) / step)), out = []; for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n; out.push([x, f(x)]); } return out; };
const smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
// demi-cercle de centre (cx, cz), de rayon r, de l'angle a0 à a1 (rad ; 0 = +x, π/2 = +z)
const arcPts = (cx, cz, r, a0, a1, step = 0.5) => { const n = Math.max(2, Math.round(Math.abs(a1 - a0) * r / step)), out = []; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; out.push([cx + r * Math.cos(a), cz + r * Math.sin(a)]); } return out; };

// ------------------------------------------------------------------ Plans des missions
// Positions (m) : départ dans la case « P » (articulation en −2,85 ; 0), tas de gravier centré en (23 ; 0),
// benne du camion centrée en (9,1 ; 15), ligne jaune d'arrêt en z = 12,8 (src/sim-yard.js, src/sim-exercises.js).
const START = [
  { cap: 'Il boucle sa ceinture et desserre le frein.', say: "L'opérateur boucle sa ceinture et desserre le frein de stationnement. Il choisit la marche avant, puis il klaxonne avant de partir.", kb: "L'opérateur boucle sa ceinture, touche B, et desserre le frein de stationnement, touche P. Il choisit la marche avant, touche E, puis il klaxonne, touche H.", target: '#hud-dash' },
  { act: 'belt' }, { wait: 0.4 }, { act: 'park' }, { wait: 0.4 }, { act: 'gear-AV' }, { wait: 0.3 }, { act: 'horn' }, { wait: 0.6 },
];
// passer en marche arrière, chargeur arrêté (le sélecteur passe par le point mort), puis klaxonner
const REVERSE = (say) => [
  { stop: true },
  { act: 'gear-N' }, { act: 'gear-AR' },
  ...(say ? [{ cap: 'Avant de reculer, il regarde derrière et klaxonne.', say: 'Avant de reculer, il regarde derrière lui et dans les rétroviseurs, puis il klaxonne. Un piéton peut être dans l\'angle mort.', kb: 'Avant de reculer, il choisit la marche arrière, touche Q. Il regarde derrière lui et dans les rétroviseurs, puis il klaxonne, touche H.' }] : []),
  { act: 'horn' }, { wait: 0.5 },
];
const FORWARD = [{ stop: true }, { act: 'gear-N' }, { act: 'gear-AV' }, { wait: 0.3 }];
// remplir le godet au tas de gravier (pied du tas vers x = 16,8 sur l'axe z = 0)
const FILL = (first, approach, aim = [23, 0]) => [
  ...(first ? [{ cap: 'Il abaisse le godet à plat, au sol.', say: 'Avant le tas, il abaisse le godet à plat, au sol. Il entre dans le tas lentement, en ligne droite.', kb: 'Avant le tas, il abaisse le godet à plat, au sol, touche F. Il entre dans le tas lentement, en ligne droite.', target: '#dr-col' }] : []),
  { path: approach, v: 1.2, h: 0.45, tol: 0.4 },
  { stop: true },
  { arm: { lift: 0, curl: -0.015 } },
  ...(first ? [{ cap: 'Il pousse et cave le godet.', say: 'Il pousse dans le tas et cave le godet en même temps. Il remplit le godet sans dépasser la charge nominale.', kb: 'Il pousse dans le tas et cave le godet en même temps, touche T. Il remplit le godet sans dépasser la charge nominale.', target: '#bk-gauge' }] : []),
  { fill: aim, to: first ? 2.3 : 2.35 },   // caver ajoute environ 0,5 m³ : godet plein, sous la charge nominale
  { stop: true },
  { arm: { curl: 0.62 } },
  { arm: { h: 0.45 } },
];
// du tas au camion : marche arrière en tournant (le chargeur se place face au camion), puis en avant jusqu'au camion
const TO_TRUCK = (first) => [
  ...(first ? [{ cap: 'Il recule en tournant, godet cavé et bas.', say: 'Le godet est plein. Il le garde cavé et bas, à environ 40 centimètres du sol, pour voir devant lui et garder le chargeur stable.', target: '#dr-col' }] : []),
  ...REVERSE(first),
  { arc: { g: 0.66, psi: -90, v: 0.9, rev: true }, h: 0.45 },
  ...FORWARD,
  { path: [[9.1, 3.5], [9.1, 7.2]], v: 1.0, h: 0.45, tol: 0.25 },
  { stop: true },
  ...(first ? [{ cap: 'Il lève le godet à l\'arrêt, plus haut que la benne.', say: 'Il s\'arrête avant le camion. Chargeur immobile, il lève le godet plus haut que les rebords de la benne.', kb: 'Il s\'arrête avant le camion. Chargeur immobile, il lève le godet plus haut que les rebords de la benne, touche R.', target: '#dr-col' }] : []),
  { arm: { lift: 0.97 } },
  ...(first ? [{ cap: 'Il avance très lentement jusqu\'à la ligne jaune.', say: 'Il avance très lentement jusqu\'à la ligne jaune. Le godet passe au-dessus de la benne, sans toucher le camion.' }] : []),
  { path: [[9.1, 10.95]], v: 0.45, tol: 0.12 },
  { stop: true },
  ...(first ? [{ cap: 'Il vide le godet au centre de la benne.', say: 'Il vide le godet doucement, au centre de la benne. Le matériau ne tombe pas à côté.', kb: 'Il vide le godet doucement, au centre de la benne, touche G.' }] : []),
  { dump: true },
  // recul en ligne droite, godet encore levé, puis godet abaissé à l'arrêt
  ...REVERSE(false),
  { path: [[9.1, 7.0]], v: 0.5, rev: true, tol: 0.3 },
  { stop: true },
  ...(first ? [{ cap: 'Il abaisse le godet avant de rouler.', say: 'Loin du camion, il s\'arrête et abaisse le godet. Il roule ensuite avec le godet bas.', kb: 'Loin du camion, il s\'arrête et abaisse le godet, touche F. Il roule ensuite avec le godet bas.' }] : []),
  { arm: { curl: 0.5 } },
  { arm: { h: 0.45 } },
];
const PARK = [
  { cap: 'Il stationne : godet au sol, frein serré, point mort.', say: 'Dans la case, il pose le godet à plat au sol, serre le frein de stationnement et met le sélecteur au point mort. Le chargeur ne peut pas bouger.', kb: 'Dans la case, il pose le godet à plat au sol, touche F. Il serre le frein de stationnement, touche P, et met le sélecteur au point mort, touche X.', target: '#hud-dash' },
  { arm: { lift: 0, curl: -0.015 } },
  { act: 'park' }, { wait: 0.3 }, { act: 'gear-N' }, { wait: 0.5 },
];

export const DEMO_PLANS = {
  // Départ et stationnement : rouler au point 1, revenir en marche arrière dans la case « P », stationner
  depart: () => [
    ...START,
    { cap: 'Il roule godet bas, à environ 40 cm du sol.', say: 'Il roule avec le godet bas, à environ 40 centimètres du sol. Il regarde dans la direction de la marche.', target: '#dr-col' },
    { arm: { h: 0.4 } },
    { path: [[12, 0]], v: 1.4, h: 0.4, tol: 0.4 },
    ...REVERSE(true),
    { path: [[-2.85, 0]], v: 1.0, rev: true, h: 0.4, tol: 0.3 },
    { stop: true },
    ...PARK,
  ],
  // Charger le camion : deux godets de gravier dans la benne, puis retour au stationnement
  truck: () => [
    ...START,
    ...FILL(true, [[11, 0]]),
    ...TO_TRUCK(true),
    // retour au tas : marche arrière en tournant, puis en avant vers le tas
    ...REVERSE(false),
    { path: [[9.1, 3.8]], v: 0.9, rev: true, h: 0.45, tol: 0.3 },
    { arc: { g: -0.66, psi: -45, v: 0.8, rev: true }, h: 0.45 },
    ...FORWARD,
    { arc: { g: 0.66, psi: 0, v: 0.9 }, h: 0.45 },
    ...FILL(false, [[13.4, 1.5]], [23, 1.5]),
    ...TO_TRUCK(false),
    { cap: 'Il retourne au stationnement en marche arrière.', say: 'Il retourne au stationnement en marche arrière, godet bas. Il regarde derrière lui pendant toute la manœuvre.' },
    ...REVERSE(false),
    // recul droit assez long : le virage finit au centre de l'allée, loin des cônes (z = 3,6)
    { path: [[9.1, 4.2]], v: 0.8, rev: true, h: 0.45, tol: 0.3 },
    { arc: { g: -0.66, psi: 0, v: 0.8, rev: true }, h: 0.45 },
    { path: [[-2.85, 0]], v: 1.0, rev: true, h: 0.45, tol: 0.3 },
    { stop: true },
    ...PARK,
  ],
  // Parcours de cônes : trois portes en slalom, demi-tour au bout de la cour, retour par la porte 5
  cones: () => [
    ...START,
    { cap: 'Il passe au centre de chaque porte, lentement.', say: 'Il roule lentement, godet bas. Il passe au centre de chaque porte et regarde loin devant, vers la porte suivante.', target: '#dr-map' },
    { arm: { h: 0.4 } },
    // slalom doux : centre de la porte 1 (z = −1), de la porte 2 (z = +1), de la porte 3 (z = −1)
    { line: [...curve(-10.3, -18, (x) => -smooth((-10.3 - x) / 7.7)), ...curve(-18.5, -34, (x) => -Math.cos(Math.PI * (-18 - x) / 7))], v: 1.0, h: 0.4, tol: 0.6 },
    { cap: 'Il ralentit avant le demi-tour.', say: 'Avant le demi-tour, il ralentit. Un virage rapide peut renverser le chargeur sur le côté.' },
    { line: [...arcPts(-34, 4.25, 5.25, -Math.PI / 2, -3 * Math.PI / 2), ...curve(-33.5, -16, (x) => 9.5 - 0.5 * smooth((x + 33.5) / 5))], v: 0.8, h: 0.4, tol: 0.4 },
    { stop: true },
    ...PARK,
  ],
  // Alimenter la trémie : godet de sable, traversée de la cour (passage pour piétons), vidage dans la trémie
  hopper: () => [
    ...START,
    ...FILL(true, [[19, -8.6]], [32, -17]),
    { cap: 'Il recule en tournant, godet bas.', say: 'Le godet est plein. Il recule en tournant, godet bas, puis il roule vers la trémie. Il regarde derrière lui avant de reculer.', target: '#dr-col' },
    ...REVERSE(false),
    { arc: { g: 0.66, psi: -20, v: 0.8, rev: true }, h: 0.45 },
    { path: [[16.4, -12.6]], v: 0.9, rev: true, h: 0.45, tol: 0.4 },
    ...FORWARD,
    { arc: { g: -0.66, psi: 180, v: 0.8 }, h: 0.45 },
    // vers l'ouest sur l'axe libre (entre les cônes), puis virage vers la trémie après la porte de cônes
    { line: [[13, -0.6], ...curve(12, -18, (x) => -smooth((12 - x) / 10))], v: 1.3, h: 0.45, tol: 0.5 },
    { line: [...arcPts(-18, -7, 6, Math.PI / 2, Math.PI), [-24, -8]], v: 0.8, h: 0.45, tol: 0.4 },
    { stop: true },
    { cap: 'Il lève le godet à l\'arrêt, plus haut que le bord de la trémie.', say: 'Il s\'arrête avant la trémie. Chargeur immobile, il lève le godet plus haut que le bord de la trémie.', kb: 'Il s\'arrête avant la trémie. Chargeur immobile, il lève le godet plus haut que le bord de la trémie, touche R.', target: '#dr-col' },
    { arm: { lift: 0.97 } },
    { line: [[-24, -8], [-24, -11.8]], v: 0.4, tol: 0.15 },
    { stop: true },
    { cap: 'Il vide le godet au centre de la trémie.', say: 'Il vide le godet doucement, au centre de la trémie. Le sable ne tombe pas à côté.', kb: 'Il vide le godet doucement, au centre de la trémie, touche G.' },
    { dump: true },
    ...REVERSE(false),
    { line: [[-24, -11.8], [-24, -8.6]], v: 0.5, rev: true, tol: 0.3 },
    { stop: true },
    { cap: 'Il abaisse le godet avant de rouler.', say: 'Loin de la trémie, il s\'arrête et abaisse le godet. Il roule ensuite avec le godet bas.', kb: 'Loin de la trémie, il s\'arrête et abaisse le godet, touche F. Il roule ensuite avec le godet bas.' },
    { arm: { curl: 0.5 } },
    { arm: { h: 0.45 } },
    { line: [[-24, -8.6], [-24, -6.5]], v: 0.8, rev: true, h: 0.45, tol: 0.3 },
    { stop: true },
    ...PARK,
  ],
  // Rampe avec le godet chargé : godet de pierre, montée en marche avant, descente en marche arrière, puis dépôt
  ramp: () => [
    ...START,
    ...FILL(true, [[24, 17]], [33, 17]),
    ...REVERSE(false),
    { arc: { g: -0.66, psi: 180, v: 0.8, rev: true }, h: 0.45 },
    ...FORWARD,
    { line: [...curve(24, 14, (x) => 25 - 5 * smooth((24 - x) / 9)), ...curve(13.5, -8.5, () => 20)], v: 1.3, h: 0.45, tol: 0.5 },
    { cap: 'Il monte la pente en marche avant, godet bas.', say: 'Avec le godet plein, il monte la pente en marche avant, lentement. Le godet chargé reste du côté du haut de la pente : le chargeur reste stable.', target: '#dr-col' },
    { line: curve(-8.5, -25, () => 20), v: 0.8, h: 0.45, tol: 0.4 },
    { stop: true },
    ...REVERSE(false),
    { cap: 'Il descend en marche arrière, lentement.', say: 'Pour descendre, il recule lentement. Le godet chargé reste encore du côté du haut de la pente. Il regarde derrière lui pendant toute la descente.' },
    { line: curve(-25, -6, () => 20), v: 0.6, rev: true, h: 0.45, tol: 0.4 },
    { stop: true },
    // vers l'aire de dépôt : recul jusqu'au-delà du camion, puis en avant, à l'ouest du tas de gravier
    { line: curve(-6, 14, () => 20), v: 1.3, rev: true, h: 0.45, tol: 0.5 },
    { arc: { g: 0.66, psi: 90, v: 0.8, rev: true }, h: 0.45 },
    ...FORWARD,
    { line: [...curve(24.5, 16, (z) => 18.5).map(([z, x]) => [x, z]), ...curve(15.5, 7, (z) => 18.5 - 5.5 * smooth((15.5 - z) / 8.5)).map(([z, x]) => [x, z]),
      ...curve(6.5, -1.5, () => 13).map(([z, x]) => [x, z]), ...curve(-2, -9, (z) => 13 - 4.5 * smooth((-2 - z) / 7)).map(([z, x]) => [x, z])], v: 1.1, h: 0.45, tol: 0.5 },
    { line: [[8.5, -9], [8.5, -9.6], [8.5, -11]], v: 0.5, h: 0.45, tol: 0.2 },
    { stop: true },
    { cap: 'Il vide le godet dans l\'aire de dépôt.', say: 'Chargeur arrêté, il lève un peu le godet, puis il le vide entre les blocs de béton.', kb: 'Chargeur arrêté, il lève un peu le godet, touche R, puis il le vide entre les blocs de béton, touche G.', target: '#dr-col' },
    { arm: { h: 1.8 } },
    { dump: true },
    ...PARK,
  ],
  // Piéton et marche arrière : arrêt avant le passage, priorité au piéton, puis recul dans la case « P »
  pedestrian: () => [
    ...START,
    { arm: { h: 0.4 } },
    { cap: 'Il s\'arrête avant le passage pour piétons.', say: 'Il roule lentement, godet bas. Il s\'arrête avant les bandes blanches du passage pour piétons.', target: '#dr-goal' },
    { path: [[10.4, -1.5]], v: 1.2, h: 0.4, tol: 0.3 },
    { stop: true },
    { cap: 'Il laisse passer le piéton.', say: 'Le piéton a la priorité. L\'opérateur reste arrêté jusqu\'à ce que le piéton soit de l\'autre côté du passage.' },
    { until: (D) => D.yard.walker.i >= 3 && !D.yard.walker.crossing(), max: 90 },
    { path: [[-11.5, 0]], v: 1.4, h: 0.4, tol: 0.4 },
    { stop: true },
    ...REVERSE(true),
    { path: [[-5.6, 0]], v: 1.0, rev: true, h: 0.4, tol: 0.3 },
    { stop: true },
    ...PARK,
  ],
};

export const hasDemo = (ex) => !!(ex && DEMO_PLANS[ex.id]);
export const pilotTexts = () => [...new Set(Object.values(DEMO_PLANS).flatMap((f) => f().filter((a) => a.cap).flatMap((a) => [a.cap, a.say, a.kb].filter(Boolean))))]
  .concat(PED_SAY, END_SAY);
// phrase dite quand un piéton s'approche pendant la démonstration
const PED = 'Un piéton approche : il s\'arrête et attend.';
const PED_SAY = 'Un piéton approche. L\'opérateur arrête le chargeur et attend que le piéton s\'éloigne.';
export const END_SAY = 'Démonstration terminée.';

// ------------------------------------------------------------------ Pilote
export class Pilot {
  constructor(drive) {
    this.d = drive;
    this.plan = DEMO_PLANS[drive.ex.id]();
    this.i = -1; this.done = false; this.hornT = 0; this.pedT = 0;
    this.clk = 0;   // temps du pilote (s) : avance avec la conduite, s'arrête pendant la pause
    this.next();
  }

  next() {
    this.i++; this.t = 0; this.idx = 0; this.from = null; this.still = 0; this.phase = 0; this.prev = undefined; this.stall = 0;
    this.a = this.plan[this.i];
    if (!this.a) { this.done = true; return; }
    const a = this.a;
    if (a.cap) { this.shown = false; this.showCap(); return; }
    if (a.act) {
      // geste au poste : la conduite ignore les commandes de la personne pendant la démonstration
      this.d.autoActing = true;
      try { this.d.action(a.act); } finally { this.d.autoActing = false; }
      this.next();
    }
  }

  // phrase affichée dès que la précédente est finie (voix ou temps de lecture)
  showCap() {
    if (this.shown || this.busy()) return;
    this.caption(this.a);
    this.shown = true; this.t = 0;
  }

  // la voix de la démonstration peut-elle parler ? (les tests simulent une voix : window.__demoVoiceTest)
  voiceOK() { return !this.d.muted && !!this.d.app.narrator && (!navigator.webdriver || !!window.__demoVoiceTest); }
  // une phrase est-elle encore lue ou dite ? (la fenêtre de fin l'attend, demande 282 ; garde-fou : capMax)
  voiceBusy() {
    const N = this.d.app.narrator;
    return this.busy() || (this.clk < this.capMax && !!(N && N.speaking && this.voiceOK()));
  }
  // fin de l'exercice pendant que la voix parle : le chargeur reste arrêté, la phrase se termine
  hold(dt) {
    this.clk += dt;
    this.busy();
    const inp = { throttle: 0, brake: 0, steer: 0, lift: 0, curl: 0 };
    this.speed(inp, 0);
    return inp;
  }

  // Continuer (action du participant) : la démonstration enchaîne sans attendre la fin de la phrase
  release() {
    const N = this.d.app.narrator; if (N) N.stop();
    this.capHide();
    if (this.a && this.a.cap && this.shown) this.next();
  }

  // ---------------------------------------------------------------- phrase à l'écran et voix
  // Légende (demande 282, les quatre) : la phrase dite s'écrit dans le panneau « À faire maintenant » (#dr-goal,
  // en haut à gauche), à la place de la consigne, sur téléphone, tablette et ordinateur, comme au pont roulant. Le
  // panneau prend le titre « Démonstration » (body.auto-demo) ; petits boutons Arrêter et Continuer (pictogrammes,
  // infobulle). Aucune carte sur la scène. La consigne revient à la fin (syncNow, src/sim.js).
  panel() {
    const T = document.querySelector('#dr-goal .ptitle');
    if (T && !T.querySelector('.auto-title')) {
      const h = document.createElement('span');
      h.className = 'auto-title'; h.textContent = 'Démonstration';
      T.prepend(h);
      const b = document.createElement('span');
      b.className = 'auto-acts';
      b.innerHTML = '<button type="button" data-dact="demo-stop" title="Arrêter la démonstration" aria-label="Arrêter la démonstration"><svg class="i" aria-hidden="true"><use href="#i-stop"/></svg></button><button type="button" data-dact="demo-go" class="primary" title="Continuer : passer à la suite" aria-label="Continuer : passer à la suite"><svg class="i" aria-hidden="true"><use href="#i-next"/></svg></button>';
      T.querySelector('.dr-step').before(b);
    }
  }
  caption(a) {
    const D = this.d;
    this.panel();
    document.querySelectorAll('.auto-hl').forEach((e) => e.classList.remove('auto-hl'));
    if (a.target) { const t = document.querySelector(a.target); if (t && t.offsetParent) t.classList.add('auto-hl'); }
    // la phrase reste écrite jusqu'à la suivante (pas de retour à la consigne entre deux phrases)
    this.text = a.cap;
    D.nowKey = null; D.syncNow();
    this.capOn = true;
    // temps de lecture (son coupé) : environ 15 caractères par seconde
    const dur = navigator.webdriver && !window.__demoVoiceTest ? 0.2 : Math.max(1.8, a.cap.length / 15);
    const now = this.clk;
    this.capEnd = now + dur;
    // la voix dit le commentaire (say) ; au clavier, elle nomme aussi les touches (kb)
    const spoken = (D.dev() === 'kb' && a.kb) || a.say || a.cap;
    const N = D.app.narrator;
    // filet : une voix qui ne finit pas (enregistrement bloqué) ne bloque rien ; il suit la longueur de la phrase et
    // la vitesse choisie (demande 269, 282)
    this.capMax = now + Math.min(45, Math.max(dur, spoken.length / 12 / Math.min(1, (N && N.rate) || 1)) + 8);
    this.capIdle = 0;
    // conduite : la voix parle même si la narration des pages est coupée ; le bouton Son la coupe.
    // Une phrase encore dite (garde-fou dépassé) n'est jamais coupée : la nouvelle attend sa fin (demande 282).
    if (this.voiceOK()) { N.prepare([spoken]); if (N.speaking) N.say(spoken); else N.sayAll([spoken]); }
  }

  // la phrase en cours est-elle encore dite ou lue ? (elle reste écrite dans le panneau jusqu'à la suivante)
  busy() {
    if (!this.capOn) return false;
    const now = this.clk, N = this.d.app.narrator;
    const b = now < this.capMax && (now < this.capEnd || !!(N && N.speaking && this.voiceOK()));
    if (b) this.capIdle = 0;
    else if (!this.capIdle) this.capIdle = now;
    else if (now - this.capIdle > 1.5) this.capHide();
    return b;
  }

  // fin de la phrase : les minuteries s'arrêtent, le cadre éclairé s'éteint ; le texte reste dans le panneau
  capHide() {
    this.capEnd = this.capMax = 0; this.capOn = false;
    document.querySelectorAll('.auto-hl').forEach((e) => e.classList.remove('auto-hl'));
  }

  // ---------------------------------------------------------------- commandes
  // la valeur commandée ne bouge plus depuis 0,4 s (butée, godet au sol)
  stalled(v, dt, eps) {
    this.stall = this.prev !== undefined && Math.abs(v - this.prev) < eps * dt ? this.stall + dt : 0;
    this.prev = v;
    return this.stall > 0.4;
  }

  // vitesse visée (m/s, signe = sens) : accélérateur ou frein ; le convertisseur avance seul à environ 0,42 m/s
  speed(inp, vt) {
    const S = this.d.sim, v = S.v, a = Math.abs(vt), sv = Math.abs(v);
    if (a < 0.01) { inp.brake = sv > 0.05 ? clamp(0.25 + sv * 0.3, 0, 0.55) : 0.6; inp.throttle = 0; return; }
    if (v * vt < 0 && sv > 0.05) { inp.brake = 0.5; return; }
    const vmax = (S.initiation() ? 6 : S.range === 2 ? (S.maxKmh || 13) : 7) / 3.6;
    inp.throttle = clamp((a - 0.42) / (vmax - 0.42) + (a - sv) * 0.6, 0, 1);
    if (sv > a + 0.06) { inp.throttle = 0; inp.brake = clamp((sv - a) * 0.9, 0.05, 0.45); }
  }

  // articulation visée → commande (vitesse d'articulation)
  steerTo(inp, gd) {
    const g = this.d.sim.gamma;
    inp.steer = clamp((clamp(gd, -GMAX, GMAX) - g) * 5, -1, 1);
  }

  // poursuite (pure pursuit) sur l'essieu arrière : courbure 2 sin α / Ld ; articulation γ = 2 atan(L κ)
  pursue(inp, tx, tz, rev) {
    const S = this.d.sim;
    const dir = rev ? S.psi + Math.PI : S.psi;
    const al = wrap(headingTo(tx - S.x, tz - S.z) - dir);
    const Ld = Math.max(2.2, Math.hypot(tx - S.x, tz - S.z));
    const k = 2 * Math.sin(al) / Ld;
    this.steerTo(inp, (rev ? -1 : 1) * 2 * Math.atan(L * k));
    return al;
  }

  // hauteur du godet gardée pendant le trajet
  holdH(inp, h) {
    if (h === null || h === undefined) return;
    const e = h - this.d.sim.carryHeight();
    inp.lift = Math.abs(e) < 0.04 ? 0 : clamp(e * 3, -1, 1);
  }

  // piéton près de la machine, ou derrière en marche arrière : arrêt et attente (comme l'opérateur)
  pedestrian(rev) {
    const D = this.d, S = D.sim, W = D.yard.walker;
    let dmin = 99;
    for (const [x, z] of S.bodyPts()) dmin = Math.min(dmin, Math.hypot(x - W.x, z - W.z));
    { const b = S.bucket(1.75, -0.52), [bx, bz] = S.frontPt(b.x, 0); dmin = Math.min(dmin, Math.hypot(bx - W.x, bz - W.z) - 1.4); }
    if (dmin < 4.6) return true;
    if (W.crossing && W.crossing() && dmin < 7.5) return true;
    if (rev) {
      const [rx, rz] = S.rearPt(-3.5, 0), c = Math.cos(S.psi), sn = Math.sin(S.psi);
      const du = (W.x - rx) * c - (W.z - rz) * sn, dw = (W.x - rx) * sn + (W.z - rz) * c;
      if (du < 0 && du > -11 && Math.abs(dw) < 4) return true;
    }
    return false;
  }

  // piéton : arrêt et attente, avec une phrase la première fois
  waitPed(inp) {
    this.speed(inp, 0);
    if (!this.pedSaid && !this.busy()) { this.pedSaid = true; this.caption({ cap: PED, say: PED_SAY }); }
  }

  // départ en marche arrière, chargeur arrêté depuis un moment (piéton) : un coup de klaxon avant de repartir
  hornBefore(inp, rev) {
    const D = this.d;
    if (!rev || Math.abs(D.sim.v) > 0.04 || D.time - D.hornT < 5) return false;
    this.d.autoActing = true;
    try { D.action('horn'); } finally { this.d.autoActing = false; }
    this.speed(inp, 0);
    return true;
  }

  input(dt) {
    const D = this.d, S = D.sim;
    const inp = { throttle: 0, brake: 0, steer: 0, lift: 0, curl: 0 };
    this.clk += dt;
    this.busy();   // efface la phrase finie
    if (this.done) { inp.brake = 1; return inp; }
    const a = this.a;
    this.t += dt;
    if (a.cap) {
      this.speed(inp, 0);
      this.showCap();
      if (this.shown && this.t >= (a.lead !== undefined ? a.lead : Pilot.LEAD)) this.next();
      return inp;
    }
    if (a.wait !== undefined) { this.speed(inp, 0); if (this.t >= a.wait) this.next(); return inp; }
    if (a.until) { this.speed(inp, 0); if ((this.t > 0.3 && a.until(D)) || this.t > (a.max || 60)) this.next(); return inp; }
    if (a.stop) { this.speed(inp, 0); if (Math.abs(S.v) < 0.03 && this.t > 0.3) this.next(); return inp; }
    if (a.arm) {
      this.speed(inp, 0);
      const { lift, curl, h } = a.arm;
      let busy = false;
      if (curl !== undefined) {
        const e = curl - S.curl;
        if (Math.abs(e) > 0.015 && !(this.t > 0.5 && this.stalled(S.curl, dt, 0.02))) { inp.curl = clamp(e * 4, -1, 1); if (Math.abs(inp.curl) < 0.3) inp.curl = Math.sign(e) * 0.3; busy = true; }
      }
      if (lift !== undefined) {
        const e = lift - S.lift;
        // bras arrêté (godet au sol) depuis 0,4 s : on passe à la suite
        this.lst = this.pl !== undefined && Math.abs(S.lift - this.pl) < 0.02 * dt ? (this.lst || 0) + dt : 0;
        this.pl = S.lift;
        if (Math.abs(e) > 0.004 && !(this.t > 0.5 && this.lst > 0.4)) { inp.lift = clamp(e * 8, -1, 1); if (Math.abs(inp.lift) < 0.3) inp.lift = Math.sign(e) * 0.3; busy = true; }
      }
      if (h !== undefined) { this.holdH(inp, h); if (inp.lift) busy = true; }
      if (!busy || this.t > 14) { this.pl = undefined; this.lst = 0; this.next(); }
      return inp;
    }
    if (a.fill) {
      // 0 : entrer dans le tas en ligne droite, godet à plat au sol ; 1 : pousser et caver ; fin : godet assez plein
      const [tx, tz] = a.fill;
      this.pursue(inp, tx, tz, false);
      if (!S.inPile && this.phase === 0) { this.speed(inp, 0.55); if (this.t > 25) this.next(); return inp; }
      // dans le tas : pousser godet à plat, puis caver et lever un peu en poussant
      if (this.phase === 0) { this.phase = 1; this.t1 = 0; }
      this.t1 += dt;
      inp.throttle = 0.5; inp.brake = 0;
      const slow = Math.abs(S.v) < 0.08;
      this.slowT = slow ? (this.slowT || 0) + dt : 0;
      if (S.load > 1.2 || this.slowT > 0.8 || this.phase === 2) { this.phase = 2; inp.curl = 0.35; inp.lift = 0.25; }
      if (S.load >= (a.to || 2.2) || S.curl > 0.66 || this.t1 > 30) { inp.throttle = 0; inp.brake = 0.6; inp.curl = 0; inp.lift = 0; this.slowT = 0; this.next(); }
      return inp;
    }
    if (a.dump) {
      this.speed(inp, 0);
      if (this.phase === 0) {
        inp.curl = -0.55;
        if (S.load < 0.03 || S.curl <= -0.84 || this.t > 15) { this.phase = 1; this.t = 0; }
      } else {
        // godet vide : le cavage le remet en position, sans toucher la benne
        inp.curl = 1;
        if (S.curl >= 0.3 || this.t > 4) this.next();
      }
      return inp;
    }
    if (a.arc) {
      const { g, psi, v, rev } = a.arc, target = psi * Math.PI / 180;
      this.holdH(inp, a.h);
      if (this.phase === 1) {
        // fin du virage : chargeur arrêté, articulation redressée (les deux châssis pivotent : le cap visé est atteint)
        this.speed(inp, 0);
        if (Math.abs(S.v) < 0.03) this.steerTo(inp, 0);
        if ((Math.abs(S.gamma) < 0.01 && Math.abs(S.v) < 0.03) || this.t > 8) this.next();
        return inp;
      }
      // cap une fois l'articulation redressée à l'arrêt : ψ + tan(γ / 2)
      const e = wrap(target - (S.psi + Math.tan(S.gamma / 2)));
      if (this.e0 === undefined) this.e0 = e;
      if (Math.sign(e) !== Math.sign(this.e0) || Math.abs(e) < 0.01 || this.t > 40) { this.e0 = undefined; this.phase = 1; this.t = 0; return inp; }
      if (this.pedestrian(rev)) { this.waitPed(inp); return inp; }
      if (this.hornBefore(inp, rev)) return inp;
      this.steerTo(inp, g);
      // articulation pas encore en place : on avance au pas
      const vt = Math.abs(S.gamma - g) > 0.15 ? 0.3 : (Math.abs(e) < 0.25 ? 0.5 : v);
      this.speed(inp, rev ? -vt : vt);
      return inp;
    }
    if (a.line) {
      const pts = a.line, rev = !!a.rev, px = S.jx, pz = S.jz;
      // point de la ligne le plus proche de l'articulation (on ne revient jamais en arrière)
      let k = this.idx, best = 1e9;
      for (let i = this.idx; i < Math.min(pts.length, this.idx + 30); i++) { const d = Math.hypot(pts[i][0] - px, pts[i][1] - pz); if (d < best) { best = d; k = i; } }
      this.idx = k;
      const [ex, ez] = pts[pts.length - 1], [qx, qz] = pts[Math.max(0, pts.length - 2)];
      const dEnd = Math.hypot(ex - px, ez - pz), sl = Math.hypot(ex - qx, ez - qz) || 1;
      const past = (px - ex) * (ex - qx) / sl + (pz - ez) * (ez - qz) / sl > 0;
      this.holdH(inp, a.h);
      if (k >= pts.length - 3 && (dEnd < (a.tol || 0.35) || past) && this.t > 0.3) { this.next(); return inp; }
      if (this.pedestrian(rev)) { this.waitPed(inp); return inp; }
      if (this.hornBefore(inp, rev)) return inp;
      // point visé : look m plus loin sur la ligne ; au-delà du dernier point, dans le prolongement
      const Ld = a.look || 4;
      let j = k, acc = 0;
      while (j < pts.length - 1 && acc < Ld) { acc += Math.hypot(pts[j + 1][0] - pts[j][0], pts[j + 1][1] - pts[j][1]); j++; }
      let [tx, tz] = pts[j];
      if (acc < Ld) { tx += (ex - qx) / sl * (Ld - acc); tz += (ez - qz) / sl * (Ld - acc); }
      this.pursue(inp, tx, tz, rev);
      let vt = (a.v || 1) * clamp(dEnd / 2 + 0.2, 0.25, 1);
      if (S.carryHeight() > 1) vt = Math.min(vt, 0.5);
      this.speed(inp, rev ? -vt : vt);
      return inp;
    }
    if (a.path) {
      const pts = a.path, rev = !!a.rev;
      const px = S.jx, pz = S.jz;
      // prochain point (on passe au suivant à 1,6 m, sauf le dernier)
      while (this.idx < pts.length - 1 && Math.hypot(pts[this.idx][0] - px, pts[this.idx][1] - pz) < 1.6) this.idx++;
      const [tx, tz] = pts[this.idx], d = Math.hypot(tx - px, tz - pz), last = this.idx === pts.length - 1;
      // point dépassé : projection sur la direction de marche du châssis arrière
      const dir = rev ? S.psi + Math.PI : S.psi, hx = Math.cos(dir), hz = -Math.sin(dir);
      const ahead = (tx - px) * hx + (tz - pz) * hz;
      this.holdH(inp, a.h);
      this.still = Math.abs(S.v) < 0.03 ? this.still + dt : 0;
      if (last && (d < (a.tol || 0.35) || ahead < 0) && this.t > 0.3) { this.next(); return inp; }
      // piéton : arrêt et attente, avec une phrase la première fois
      if (this.pedestrian(rev)) { this.waitPed(inp); return inp; }
      if (this.hornBefore(inp, rev)) return inp;
      // cible de la poursuite : sur le dernier segment, un point 4 m plus loin dans son prolongement (ligne droite
      // jusqu'à la cible, sans coup de volant à l'arrivée)
      if (!this.from) this.from = [px, pz];
      const [fx, fz] = this.idx > 0 ? pts[this.idx - 1] : this.from, sl = Math.hypot(tx - fx, tz - fz) || 1;
      const al = last ? this.pursue(inp, tx + (tx - fx) / sl * 4, tz + (tz - fz) / sl * 4, rev) : this.pursue(inp, tx, tz, rev);
      let vt = (a.v || 1) * clamp(last ? d / 2 + 0.2 : 1, 0.25, 1) * (Math.abs(al) > 0.5 ? 0.7 : 1);
      // godet levé : très lentement
      if (S.carryHeight() > 1) vt = Math.min(vt, 0.5);
      this.speed(inp, rev ? -vt : vt);
      return inp;
    }
    this.next();
    return inp;
  }
}
// respiration entre une phrase et le geste qu'elle annonce (s)
Pilot.LEAD = 0.5;
