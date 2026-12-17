// Simulateur de conduite : exercices notés (adaptés des défis du simulateur de chariot élévateur).
// Chaque exercice : position de départ, puis une suite d'étapes validées automatiquement (check).
// Fiche de départ (main.js, showBrief) : t, level, dur, d (consigne), plan de la cour, notes (rappels propres à l'exercice).
// dest(D) : cible au sol de l'étape (anneau, colonne de lumière, numéro) ; seules les deux prochaines sont affichées.
// D = Drive (src/sim.js) : D.sim (physique), D.yard (cour), D.base (valeurs au début de l'étape).
// Le plan (minicarte) montre la cour, le chargeur, le piéton et le chemin vers les deux prochaines cibles.
import { SITE } from './sim-site.js';

const near = (D, x, z, r = 2.4) => Math.hypot(D.sim.jx - x, D.sim.jz - z) < r;
const stopped = (D) => Math.abs(D.sim.v) < 0.15;
const at = (x, z, label, r) => () => ({ x, z, label, r });

// Consignes : chaque commande à utiliser est nommée par un jeton ({B}, {P}, {E}…), remplacé dans le panneau
// Communication par la touche ou le bouton de l'appareil utilisé (src/sim-guide.js).
// ready : préparation du départ (la consigne montre seulement ce qui reste à faire) ; park : arrêt en fin
// d'exercice ; wait : rester arrêté ; gear : sélecteur de marche demandé ('AV' ou 'AR'), rappelé s'il n'y est pas.
// étapes communes
const READY = { ready: true, text: 'Bouclez la ceinture {B}. Desserrez le frein de stationnement {P}. Choisissez la marche avant {E}.', check: (D) => D.sim.belt && !D.sim.park && D.sim.gear !== 'N' };
const PARK = [
  { park: true, text: 'Arrêtez le chargeur {S}. Abaissez le godet à plat au sol {F}.', check: (D) => D.sim.carryHeight() < 0.08 && stopped(D) },
  { park: true, text: 'Serrez le frein de stationnement {P}. Mettez le sélecteur au point mort {X}.',
    todo: (D) => [!D.sim.park && 'Serrez le frein de stationnement {P}.', D.sim.gear !== 'N' && 'Mettez le sélecteur au point mort {X}.'].filter(Boolean).join(' '), check: (D) => D.sim.park && D.sim.gear === 'N' },
];
const PARK_BOX = { x: -2.85, z: 0 };   // articulation du chargeur bien placé dans la case « P »

const filled = (name, min = 2) => (D) => D.sim.load >= min && D.sim.mat && D.sim.mat.name === name;
const delivered = (k, t) => (D) => (D.sim.delivered[k] || 0) - (D.base[k] || 0) >= t;

export const EXERCISES = [
  {
    id: 'depart', t: 'Départ et stationnement', dur: '3 min', level: 'Débutant',
    d: 'Préparez le départ, roulez jusqu\'au point 1, puis reculez dans la case « P ». Stationnez ensuite : godet au sol, frein serré, sélecteur au point mort.',
    steps: [
      READY,
      { gear: 'AV', text: 'Klaxonnez {H}, puis roulez jusqu\'au point 1 {W}, godet à environ 40 cm du sol {R}. Arrêtez-vous au point 1 {S}.', dest: at(12, 0, 1), check: (D) => near(D, 12, 0) && stopped(D) },
      { gear: 'AR', text: 'Regardez derrière vous. Reculez en ligne droite jusqu\'à la case « P » {W}. Arrêtez-vous dans la case {S}.', dest: at(PARK_BOX.x, PARK_BOX.z, 'P', 1.8), check: (D) => near(D, PARK_BOX.x, PARK_BOX.z, 1.8) && stopped(D) },
      ...PARK,
    ],
  },
  {
    id: 'cones', t: 'Parcours de cônes', dur: '3 min', level: 'Débutant',
    d: 'Passez entre les cônes de chaque porte, faites demi-tour au bout de la cour et revenez sans toucher les cônes.',
    start: { x: -8.6, z: 0, psi: Math.PI },
    steps: [
      READY,
      { gear: 'AV', text: 'Avancez {W}. Passez la porte 1, entre les deux cônes.', dest: at(-18, -1, 1), check: (D) => near(D, -18, -1, 2.3) },
      { text: 'Passez la porte 2.', dest: at(-25, 1, 2), check: (D) => near(D, -25, 1, 2.3) },
      { text: 'Passez la porte 3.', dest: at(-32, -1, 3), check: (D) => near(D, -32, -1, 2.3) },
      { text: 'Faites demi-tour par le point 4. Ralentissez avant de tourner {S}.', dest: at(-39, 5, 4, 2.8), check: (D) => near(D, -39, 5, 2.8) },
      { text: 'Revenez par la porte 5.', dest: at(-27, 9, 5), check: (D) => near(D, -27, 9, 2.3) },
      { text: 'Arrêtez-vous au point 6 {S}.', dest: at(-16, 9, 6), check: (D) => near(D, -16, 9) && stopped(D) },
      ...PARK,
    ],
  },
  {
    id: 'truck', t: 'Charger le camion', dur: '5 min', level: 'Intermédiaire',
    notes: ['Godet levé, freinez **en douceur** : le chargeur peut basculer vers l\'avant.'],
    d: 'Remplissez le godet au tas de gravier, puis videz-le dans la benne du camion. Faites-le deux fois, en gardant le godet bas pendant le transport.',
    steps: [
      READY,
      { gear: 'AV', text: 'Remplissez le godet au tas de gravier : entrez en ligne droite, godet à plat au sol {F}, puis cavez {T}.', dest: at(15, 0, 1), check: filled('gravier') },
      { text: 'Reculez {Q}, godet bas. Approchez le camion de côté {E}. Levez le godet plus haut que la benne {R}, puis videz-le {G}.', dest: at(9.6, 9.8, 2), check: delivered('truck', 2.5) },
      { gear: 'AV', text: 'Remplissez de nouveau le godet au tas de gravier {T}.', dest: at(15, 0, 3), check: filled('gravier') },
      { text: 'Videz le godet dans la benne : levez-le {R}, puis déversez {G}.', dest: at(9.6, 9.8, 4), check: delivered('truck', 5) },
      { gear: 'AR', text: 'Retournez au stationnement : reculez dans la case « P » {W}. Arrêtez-vous dans la case {S}.', dest: at(PARK_BOX.x, PARK_BOX.z, 'P', 1.8), check: (D) => near(D, PARK_BOX.x, PARK_BOX.z, 1.8) && stopped(D) },
      ...PARK,
    ],
  },
  {
    id: 'hopper', t: 'Alimenter la trémie', dur: '5 min', level: 'Intermédiaire',
    notes: ['Godet levé, freinez **en douceur** : le chargeur peut basculer vers l\'avant.'],
    d: 'Prenez du sable au tas, traversez la cour et videz le godet dans la trémie. Cédez le passage au piéton.',
    start: { x: 12, z: -5, psi: 0 },
    steps: [
      READY,
      { gear: 'AV', text: 'Remplissez le godet au tas de sable : godet à plat au sol {F}, puis cavez {T}.', dest: at(24.5, -17, 1), check: filled('sable') },
      { text: 'Roulez vers la trémie par le point 2, godet bas. Au passage pour piétons, arrêtez-vous {S} si une personne traverse.', dest: at(12, 0, 2), check: (D) => near(D, 12, 0, 3) },
      { text: 'Arrêtez les roues avant à la ligne jaune de la trémie. Levez le godet plus haut que le bord {R}, puis videz-le {G}.', dest: at(SITE.hopper.x, SITE.hopper.z + 5.2, 3), check: delivered('hopper', 2.5) },
      { text: 'Reculez {Q}, abaissez le godet {F}, puis arrêtez-vous au point 4 {S}.', dest: at(-24, -6.5, 4), check: (D) => near(D, -24, -6.5) && stopped(D) && D.sim.carryHeight() < 0.8 },
      ...PARK,
    ],
  },
  {
    id: 'ramp', t: 'Rampe avec le godet chargé', dur: '5 min', level: 'Avancé',
    d: 'Avec le godet plein, montez la rampe en marche avant, puis descendez-la en marche arrière. Le godet reste ainsi du côté du haut.',
    start: { x: 20.5, z: 17, psi: 0 },
    steps: [
      READY,
      { gear: 'AV', text: 'Remplissez le godet au tas de pierre concassée : godet à plat au sol {F}, puis cavez {T}.', dest: at(26.2, 17, 1), check: filled('pierre', 1.5) },
      { text: 'Allez au bas de la rampe, godet bas, et entrez en ligne droite.', dest: at(-8.5, 20, 2), check: (D) => near(D, -8.5, 20, 2.6) },
      { gear: 'AV', text: 'Montez la rampe en marche avant, lentement, godet bas. Arrêtez-vous sur le palier {S}.', dest: () => ({ x: -25, z: 20, y: SITE.ramp.H, label: 3 }), check: (D) => near(D, -25, 20, 2.4) && stopped(D) },
      { gear: 'AR', text: 'Descendez en marche arrière {Q}, lentement. Le godet chargé reste du côté du haut de la pente.', dest: at(-8, 20, 4), check: (D) => near(D, -8, 20, 2.6) && D.yard.ground(D.sim.jx, D.sim.jz) < 0.05 },
      { gear: 'AV', text: 'Videz le godet dans l\'aire de dépôt, entre les blocs de béton : levez-le {R}, puis déversez {G}.', dest: at(8, -11, 5), check: delivered('zone', 1.5) },
      ...PARK,
    ],
  },
  {
    id: 'pedestrian', t: 'Piéton et marche arrière', dur: '4 min', level: 'Avancé',
    d: 'Arrêtez-vous au passage pour piétons et laissez passer le piéton. Ensuite, reculez dans la case « P » : regardez derrière vous et klaxonnez.',
    start: { x: 15.6, z: -1.5, psi: Math.PI },
    setup: (D) => { const W = D.yard.walker; W.i = 1; W.dir = 1; W.x = W.path[1][0]; W.z = W.path[1][1]; W.wait = 0; },
    steps: [
      READY,
      { text: 'Roulez vers le passage pour piétons. Arrêtez-vous au point 1 {S}, avant les bandes blanches.', dest: at(10.4, -1.5, 1), check: (D) => near(D, 10.4, -1.5, 2.4) && stopped(D) },
      { wait: true, text: 'Le piéton traverse. Restez arrêté {S} jusqu\'à ce qu\'il soit de l\'autre côté.', check: (D) => D.yard.walker.i >= 3 && !D.yard.walker.crossing() },
      { gear: 'AV', text: 'Traversez lentement {W}, puis arrêtez-vous au point 2 {S}.', dest: at(-11.5, 0, 2), check: (D) => near(D, -11.5, 0) && stopped(D) },
      { gear: 'AR', text: 'Regardez derrière vous et klaxonnez {H}. Reculez en ligne droite dans la case « P » {W}.', dest: at(-5.6, 0, 'P', 1.8), check: (D) => near(D, -5.6, 0, 1.8) && stopped(D) },
      ...PARK,
    ],
  },
];

// ---------------------------------------------------------------- plan de la cour (minicarte)
// Nord en haut = +x (direction de départ du chargeur) ; gauche = −z.
export class Minimap {
  constructor(canvas) { this.c = canvas; this.x = canvas.getContext('2d'); this.mode = 'heading'; }
  // Plan rapproché autour du chargeur (environ 36 m de large), comme le plan du chariot élévateur :
  //  - mode « heading » : le plan tourne avec le chargeur, l'avant vers le haut (comme un GPS) ;
  //  - mode « north » : plan fixe, x (le fond de la cour, les tas) vers le haut.
  draw(D) {
    const c = this.c, x = this.x, S = D.sim, Y = D.yard, F = SITE.fence;
    const W = c.clientWidth || 240, H = c.clientHeight || 150, dpr = Math.min(2, devicePixelRatio || 1);
    if (c.width !== Math.round(W * dpr)) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); }
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
    const sc = W / 36, head = this.mode === 'heading';
    const a = S.psi + S.gamma / 2;
    const th = head ? -Math.PI / 2 - Math.atan2(-Math.cos(a), -Math.sin(a)) : 0;
    const ct = Math.cos(th), st = Math.sin(th), cx0 = W / 2, cy0 = head ? H * 0.62 : H / 2;
    const P = (wx, wz) => { const u = wz - S.jz, v = -(wx - S.jx); return [cx0 + (u * ct - v * st) * sc, cy0 + (u * st + v * ct) * sc]; };
    x.clearRect(0, 0, W, H);
    x.fillStyle = '#1e252d'; x.fillRect(0, 0, W, H);
    const poly = (pts, fill, stroke, lw = 1) => { x.beginPath(); pts.forEach(([wx, wz], i) => { const [u, v] = P(wx, wz); if (i) x.lineTo(u, v); else x.moveTo(u, v); }); x.closePath(); if (fill) { x.fillStyle = fill; x.fill(); } if (stroke) { x.strokeStyle = stroke; x.lineWidth = lw; x.stroke(); } };
    const rect = (cx, cz, hx, hz, fill, stroke) => poly([[cx - hx, cz - hz], [cx + hx, cz - hz], [cx + hx, cz + hz], [cx - hx, cz + hz]], fill, stroke);
    rect((F.x0 + F.x1) / 2, (F.z0 + F.z1) / 2, (F.x1 - F.x0) / 2, (F.z1 - F.z0) / 2, '#b3ab9c', '#5a6068');
    // tas
    for (const p of Y.piles) { const [u, v] = P(p.cx, p.cz); x.fillStyle = '#' + p.color.toString(16).padStart(6, '0'); x.beginPath(); x.arc(u, v, 5.4 * sc, 0, 7); x.fill(); x.strokeStyle = 'rgba(0,0,0,.35)'; x.lineWidth = 1; x.stroke(); }
    // rampe, trémie, roulotte, camion, aire de dépôt, stationnement, zone piétonne
    const R = SITE.ramp; rect((R.x0 + R.x1) / 2, (R.z0 + R.z1) / 2, (R.x1 - R.x0) / 2, (R.z1 - R.z0) / 2, '#9c958a');
    rect((R.up + R.top) / 2, (R.z0 + R.z1) / 2, (R.up - R.top) / 2, (R.z1 - R.z0) / 2, '#857e72');
    rect(SITE.hopper.x, SITE.hopper.z, 1.7, 1.7, '#2b7399', '#1d1f22');
    rect(SITE.trailer.x, SITE.trailer.z, SITE.trailer.hx, SITE.trailer.hz, '#e9e6df', '#5a6068');
    if (!Y.truck.away) {   // le camion parti (benne pleine) ou qui revient n'est pas dessiné sur le plan
      rect(Y.truck.X + 0.9, Y.truck.Z, 4.6, 1.3, '#b5322c', '#1d1f22');
      rect(Y.truck.X - 0.9, Y.truck.Z, 2.7, 1.15, '#d0574f');
    }
    rect(8, -17.3, 4.4, 4.4, 'rgba(143,133,116,0.7)', 'rgba(255,255,255,.5)');
    rect(-5, 0, 5, 2.2, null, 'rgba(255,255,255,0.8)');
    rect(SITE.cross.x, (SITE.cross.z0 + SITE.cross.z1) / 2, 1, (SITE.cross.z1 - SITE.cross.z0) / 2, 'rgba(255,255,255,0.75)');
    rect(-1.4, -9.8, 5.6, 0.75, '#e8c547'); rect(1.4, 7.5, 3.2, 0.7, '#e8c547');
    x.font = '700 10px Arial'; x.textAlign = 'center'; x.textBaseline = 'middle';
    // chemin vers les deux prochaines cibles
    const T = D.targetList || [], marks = [];
    if (T.length) {
      x.setLineDash([5, 4]); x.strokeStyle = '#78b9d9'; x.lineWidth = 2.2;
      x.beginPath(); x.moveTo(...P(S.jx, S.jz)); for (const t of T) x.lineTo(...P(t.x, t.z)); x.stroke(); x.setLineDash([]);
      T.forEach((t, k) => {
        let [u, v] = P(t.x, t.z);
        // cible hors du plan : au bord, dans sa direction
        const m = 9, out = u < m || u > W - m || v < m || v > H - m;
        if (out) { const dx = u - cx0, dy = v - cy0, f = Math.min(Math.abs((W / 2 - m) / (dx || 1e-6)), Math.abs(((dy > 0 ? H - cy0 : cy0) - m) / (dy || 1e-6))); u = cx0 + dx * f; v = cy0 + dy * f; }
        x.fillStyle = k ? '#5a6068' : '#f2c200'; x.strokeStyle = '#1d1f22'; x.lineWidth = 1.2;
        x.beginPath(); x.arc(u, v, 8, 0, 7); x.fill(); x.stroke(); marks.push([u, v, 18]);
        // prochaine cible qui pulse, comme au chariot et au camion-grue
        if (!k) { const pulse = 0.5 + 0.5 * Math.sin(performance.now() / 220); x.strokeStyle = 'rgba(242,194,0,.9)'; x.lineWidth = 2; x.beginPath(); x.arc(u, v, 11 + 4 * pulse, 0, 7); x.stroke(); }
        // nouvelle destination (demande 281) : 3 s de pulsation plus ample (second anneau qui s'élargit et s'estompe,
        // période 0,75 s), puis la pulsation normale ; animations réduites : un second anneau fixe
        const boost = !k && D.destCue ? Math.max(0, (D.destCue - performance.now()) / 3000) : 0;
        if (boost > 0) {
          const still = D.motionStill ? D.motionStill() : false, wave = still ? 1 : (performance.now() % 750) / 750;
          x.globalAlpha = still ? 0.9 : Math.min(1, boost * 2) * (1 - wave * 0.8);
          x.strokeStyle = '#f2c200'; x.lineWidth = 3; x.beginPath(); x.arc(u, v, still ? 19 : 12 + 18 * wave, 0, 7); x.stroke();
          x.globalAlpha = 1;
        }
        x.fillStyle = k ? '#fff' : '#1d1f22'; x.font = '700 10px Arial'; x.fillText(String(t.label ?? ''), u, v + 0.5);
      });
    }
    // noms des tas et du camion (lisibles : toujours à l'endroit), écrits après les cibles
    x.font = '700 10px Arial';
    // étiquette sur fond sombre, gardée entière dans le plan (jamais coupée au bord, demande 237)
    // petit plan (téléphone) : une étiquette qui en chevaucherait une autre n'est pas écrite
    const done = marks.slice();   // jamais sous une cible numérotée
    const label = (t, u, v) => { const w = x.measureText(t).width + 8; u = Math.max(w / 2 + 1, Math.min(W - w / 2 - 1, u)); v = Math.max(8, Math.min(H - 8, v));
      if (done.some((r) => Math.abs(r[0] - u) < (r[2] + w) / 2 && Math.abs(r[1] - v) < 15)) return; done.push([u, v, w]); x.fillStyle = 'rgba(0,0,0,.55)'; x.fillRect(u - w / 2, v - 7, w, 14); x.fillStyle = '#fff'; x.fillText(t, u, v); };
    if (!Y.truck.away) { const [u, v] = P(Y.truck.X, Y.truck.Z); if (u > 0 && u < W && v > 0 && v < H) label('Camion', u, v - 2.6 * sc); }
    for (const p of Y.piles) { const [u, v] = P(p.cx, p.cz); if (u < -30 || u > W + 30 || v < -10 || v > H + 10) continue; label(PILE_LABEL[p.name] || p.name, u, v); }
    // piéton
    { const [u, v] = P(Y.walker.x, Y.walker.z); x.fillStyle = '#ff7a00'; x.strokeStyle = '#fff'; x.lineWidth = 1.5; x.beginPath(); x.arc(u, v, 4.5, 0, 7); x.fill(); x.stroke(); }
    // chargeur : les deux châssis, à l'échelle
    poly([[-3.5, -1.3], [0, -1.3], [0, 1.3], [-3.5, 1.3]].map(([u, w]) => S.rearPt(u, w)), '#e8b10c', '#1d1f22');
    poly([[0, -1.3], [3.2, -1.3], [4.2, -1.5], [4.2, 1.5], [3.2, 1.3], [0, 1.3]].map(([u, w]) => S.frontPt(u, w)), '#f2c200', '#1d1f22');
  }
}

const PILE_LABEL = { gravier: 'Gravier', sable: 'Sable', pierre: 'Pierre' };

// petit plan de l'exercice pour sa carte (SVG) : la cour, les cibles numérotées et le départ
export function exercisePlanSVG(ex) {
  const F = SITE.fence, sc = 2.2, W = (F.z1 - F.z0 + 2) * sc, H = (F.x1 - F.x0 + 2) * sc;
  const P = (wx, wz) => [(W / 2 + wz * sc).toFixed(1), (H / 2 - wx * sc).toFixed(1)];
  const r = (cx, cz, hx, hz, fill) => { const [u, v] = P(cx + hx, cz - hz); return `<rect x="${u}" y="${v}" width="${(2 * hz * sc).toFixed(1)}" height="${(2 * hx * sc).toFixed(1)}" fill="${fill}"/>`; };
  const circ = (cx, cz, rr, fill) => { const [u, v] = P(cx, cz); return `<circle cx="${u}" cy="${v}" r="${(rr * sc).toFixed(1)}" fill="${fill}"/>`; };
  const R = SITE.ramp;
  let g = r((F.x0 + F.x1) / 2, (F.z0 + F.z1) / 2, (F.x1 - F.x0) / 2, (F.z1 - F.z0) / 2, '#d8d2c6');
  g += circ(23, 0, 5.6, '#8f8574') + circ(32, -17, 5, '#d2b27a') + circ(33, 17, 5, '#767b81');
  g += r((R.x0 + R.x1) / 2, 20, 13, 3.25, '#9c958a') + r(SITE.hopper.x, SITE.hopper.z, 1.7, 1.7, '#2b7399') + r(SITE.trailer.x, SITE.trailer.z, SITE.trailer.hx, SITE.trailer.hz, '#f4f2ec');
  g += r(10.9, 15, 4.6, 1.3, '#b5322c') + r(8, -17.3, 4.4, 4.4, '#a39985') + r(-5, 0, 5, 2.2, '#e8e4da') + r(SITE.cross.x, -1.1, 1, 7.9, '#f4f2ec');
  const pts = ex.steps.map((s) => s.dest && s.dest({ sim: {}, yard: {} })).filter(Boolean);
  const st = ex.start || { x: -4.5, z: 0, psi: 0 };
  const sx = st.x + 1.65 * Math.cos(st.psi), sz = st.z - 1.65 * Math.sin(st.psi);
  let path = `M${P(sx, sz).join(' ')}` + pts.map((p) => ` L${P(p.x, p.z).join(' ')}`).join('');
  g += `<path d="${path}" fill="none" stroke="#1e516d" stroke-width="3" stroke-dasharray="6 4"/>`;
  const [u0, v0] = P(sx, sz);
  g += `<g transform="translate(${u0} ${v0}) rotate(${(-st.psi * 180 / Math.PI).toFixed(0)})"><path d="M0 -11 L8 8 L-8 8 Z" fill="#e8b10c" stroke="#1d1f22" stroke-width="1.4"/></g>`;
  pts.forEach((p) => { const [u, v] = P(p.x, p.z); g += `<circle cx="${u}" cy="${v}" r="9" fill="#f2c200" stroke="#1d1f22" stroke-width="1.4"/><text x="${u}" y="${(+v + 4).toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="700" font-family="Arial" fill="#1d1f22">${p.label}</text>`; });
  return `<svg class="ex-plan" viewBox="0 0 ${W} ${H}" aria-hidden="true">${g}</svg>`;
}
