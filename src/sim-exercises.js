// Simulateur de conduite : exercices notés (adaptés des défis du simulateur de chariot élévateur).
// Chaque exercice : position de départ, puis une suite d'étapes validées automatiquement (check).
// dest(D) : cible au sol de l'étape (anneau, colonne de lumière, numéro) ; seules les deux prochaines sont affichées.
// D = Drive (src/sim.js) : D.sim (physique), D.yard (cour), D.base (valeurs au début de l'étape).
// Le plan (minicarte) montre la cour, le chargeur, le piéton et le chemin vers les deux prochaines cibles.
import { SITE } from './sim-site.js';

const near = (D, x, z, r = 2.4) => Math.hypot(D.sim.jx - x, D.sim.jz - z) < r;
const stopped = (D) => Math.abs(D.sim.v) < 0.15;
const at = (x, z, label, r) => () => ({ x, z, label, r });

// étapes communes
const READY = { text: 'Bouclez la ceinture {B}. Desserrez le frein de stationnement {P}. Choisissez la marche avant {E}.', check: (D) => D.sim.belt && !D.sim.park && D.sim.gear !== 'N' };
const PARK = [
  { text: 'Abaissez le godet à plat au sol {F}.', check: (D) => D.sim.carryHeight() < 0.08 && stopped(D) },
  { text: 'Serrez le frein de stationnement {P}. Mettez le sélecteur au point mort {X}.', check: (D) => D.sim.park && D.sim.gear === 'N' },
];
const PARK_BOX = { x: -2.85, z: 0 };   // articulation du chargeur bien placé dans la case « P »

const filled = (name, min = 2) => (D) => D.sim.load >= min && D.sim.mat && D.sim.mat.name === name;
const delivered = (k, t) => (D) => (D.sim.delivered[k] || 0) - (D.base[k] || 0) >= t;

export const EXERCISES = [
  {
    id: 'inspect', t: 'Inspection et départ', dur: '3 min', level: 'Débutant',
    d: 'Faites le tour du chargeur avant de l\'utiliser. Préparez le départ, roulez jusqu\'au point 1, puis reculez dans la case « P ».',
    inspect: true,
    steps: [
      { text: 'Faites l\'inspection avant usage : touchez Inspection {I}. La caméra fait le tour du chargeur.', check: (D) => D.inspected },
      READY,
      { text: 'Klaxonnez {H}, puis roulez jusqu\'au point 1, godet à environ 40 cm du sol.', dest: at(12, 0, 1), check: (D) => near(D, 12, 0) && stopped(D) },
      { text: 'Reculez en ligne droite jusqu\'à la case « P ». Regardez derrière vous.', dest: at(PARK_BOX.x, PARK_BOX.z, 'P', 1.8), check: (D) => near(D, PARK_BOX.x, PARK_BOX.z, 1.8) && stopped(D) },
      ...PARK,
    ],
  },
  {
    id: 'cones', t: 'Parcours de cônes', dur: '3 min', level: 'Débutant',
    d: 'Passez entre les cônes de chaque porte, faites demi-tour au bout de la cour et revenez. Ne touchez aucun cône.',
    start: { x: -8.6, z: 0, psi: Math.PI },
    steps: [
      READY,
      { text: 'Passez la porte 1, entre les deux cônes.', dest: at(-18, -3, 1), check: (D) => near(D, -18, -3, 2.3) },
      { text: 'Passez la porte 2.', dest: at(-25, 3, 2), check: (D) => near(D, -25, 3, 2.3) },
      { text: 'Passez la porte 3.', dest: at(-32, -3, 3), check: (D) => near(D, -32, -3, 2.3) },
      { text: 'Faites demi-tour par le point 4. Ralentissez avant de tourner.', dest: at(-39, 5, 4, 2.8), check: (D) => near(D, -39, 5, 2.8) },
      { text: 'Revenez par la porte 5.', dest: at(-27, 9, 5), check: (D) => near(D, -27, 9, 2.3) },
      { text: 'Arrêtez-vous au point 6.', dest: at(-16, 9, 6), check: (D) => near(D, -16, 9) && stopped(D) },
      ...PARK,
    ],
  },
  {
    id: 'truck', t: 'Charger le camion', dur: '5 min', level: 'Intermédiaire',
    d: 'Remplissez le godet au tas de gravier. Videz-le dans la benne du camion, deux fois. Godet bas pendant le transport.',
    steps: [
      READY,
      { text: 'Remplissez le godet au tas de gravier : entrez en ligne droite, godet à plat au sol, puis cavez {T}.', dest: at(15, 0, 1), check: filled('gravier') },
      { text: 'Reculez, godet bas. Approchez le camion de côté. Levez le godet plus haut que la benne {R}, puis videz-le {G}.', dest: at(9.6, 9.8, 2), check: delivered('truck', 2.5) },
      { text: 'Remplissez encore le godet au tas de gravier.', dest: at(15, 0, 3), check: filled('gravier') },
      { text: 'Videz le godet dans la benne.', dest: at(9.6, 9.8, 4), check: delivered('truck', 5) },
      { text: 'Retournez au stationnement : reculez dans la case « P ».', dest: at(PARK_BOX.x, PARK_BOX.z, 'P', 1.8), check: (D) => near(D, PARK_BOX.x, PARK_BOX.z, 1.8) && stopped(D) },
      ...PARK,
    ],
  },
  {
    id: 'hopper', t: 'Alimenter la trémie', dur: '5 min', level: 'Intermédiaire',
    d: 'Prenez du sable au tas, traversez la cour et videz le godet dans la trémie. Cédez le passage au piéton.',
    start: { x: 12, z: -5, psi: 0 },
    steps: [
      READY,
      { text: 'Remplissez le godet au tas de sable.', dest: at(24.5, -17, 1), check: filled('sable') },
      { text: 'Roulez vers la trémie par le point 2, godet bas. Au passage pour piétons, arrêtez-vous si une personne traverse.', dest: at(4.2 + 9, -4, 2), check: (D) => near(D, 13.2, -4, 3) },
      { text: 'Arrêtez les roues avant à la ligne jaune de la trémie. Levez le godet plus haut que le bord {R}, puis videz-le {G}.', dest: at(SITE.hopper.x, SITE.hopper.z + 5.2, 3), check: delivered('hopper', 2.5) },
      { text: 'Reculez, abaissez le godet, puis arrêtez-vous au point 4.', dest: at(-24, -2, 4), check: (D) => near(D, -24, -2) && stopped(D) && D.sim.carryHeight() < 0.8 },
      ...PARK,
    ],
  },
  {
    id: 'ramp', t: 'Rampe avec le godet chargé', dur: '5 min', level: 'Avancé',
    d: 'Avec le godet plein, montez la rampe en marche avant et descendez-la en marche arrière : le godet reste du côté haut de la pente.',
    start: { x: 20.5, z: 17, psi: 0 },
    steps: [
      READY,
      { text: 'Remplissez le godet au tas de pierre concassée.', dest: at(26.2, 17, 1), check: filled('pierre', 1.5) },
      { text: 'Allez au bas de la rampe, godet bas. Entrez en ligne droite.', dest: at(-8.5, 20, 2), check: (D) => near(D, -8.5, 20, 2.6) },
      { text: 'Montez la rampe en marche avant, lentement, godet bas. Arrêtez-vous sur le palier.', dest: () => ({ x: -25, z: 20, y: SITE.ramp.H, label: 3 }), check: (D) => near(D, -25, 20, 2.4) && stopped(D) },
      { text: 'Descendez en marche arrière {Q}, lentement. Le godet chargé reste du côté haut de la pente.', dest: at(-8, 20, 4), check: (D) => near(D, -8, 20, 2.6) && D.yard.ground(D.sim.jx, D.sim.jz) < 0.05 },
      { text: 'Videz le godet dans l\'aire de dépôt, entre les blocs de béton.', dest: at(8, -11, 5), check: delivered('zone', 1.5) },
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
      { text: 'Roulez vers le passage pour piétons. Arrêtez-vous au point 1, avant les bandes blanches.', dest: at(10.4, -1.5, 1), check: (D) => near(D, 10.4, -1.5, 2.4) && stopped(D) },
      { text: 'Le piéton traverse. Restez arrêté jusqu\'à ce qu\'il soit de l\'autre côté.', check: (D) => D.yard.walker.i >= 3 && !D.yard.walker.crossing() },
      { text: 'Traversez lentement, puis arrêtez-vous au point 2.', dest: at(-19, 0, 2), check: (D) => near(D, -19, 0) && stopped(D) },
      { text: 'Regardez derrière vous et klaxonnez {H}. Reculez en ligne droite dans la case « P ».', dest: at(-5.6, 0, 'P', 1.8), check: (D) => near(D, -5.6, 0, 1.8) && stopped(D) },
      ...PARK,
    ],
  },
];

// ---------------------------------------------------------------- plan de la cour (minicarte)
// Nord en haut = +x (direction de départ du chargeur) ; gauche = −z.
export class Minimap {
  constructor(canvas) { this.c = canvas; this.x = canvas.getContext('2d'); }
  draw(D) {
    const c = this.c, x = this.x, S = D.sim, Y = D.yard, F = SITE.fence;
    const W = c.clientWidth || 160, H = c.clientHeight || 160, dpr = Math.min(2, devicePixelRatio || 1);
    if (c.width !== Math.round(W * dpr)) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); }
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
    // échelle : toute la cour (92 m × 64 m), x vers le haut
    const sc = Math.min(W / (F.z1 - F.z0 + 4), H / (F.x1 - F.x0 + 4));
    const P = (wx, wz) => [W / 2 + wz * sc, H / 2 - wx * sc];
    x.clearRect(0, 0, W, H);
    x.fillStyle = 'rgba(179,171,156,0.95)';
    const [a0, b0] = P(F.x1, F.z0), [a1, b1] = P(F.x0, F.z1);
    x.fillRect(a0, b0, a1 - a0, b1 - b0);
    x.strokeStyle = '#5a6068'; x.lineWidth = 1.5; x.strokeRect(a0, b0, a1 - a0, b1 - b0);
    const rect = (cx, cz, hx, hz, fill) => { const [u, v] = P(cx + hx, cz - hz); x.fillStyle = fill; x.fillRect(u, v, 2 * hz * sc, 2 * hx * sc); };
    // tas
    for (const p of Y.piles) { const [u, v] = P(p.cx, p.cz); x.fillStyle = '#' + p.color.toString(16).padStart(6, '0'); x.beginPath(); x.arc(u, v, 5.4 * sc, 0, 7); x.fill(); }
    // rampe, trémie, roulotte, camion, aire de dépôt, stationnement, zone piétonne
    const R = SITE.ramp; rect((R.x0 + R.x1) / 2, (R.z0 + R.z1) / 2, (R.x1 - R.x0) / 2, (R.z1 - R.z0) / 2, '#9c958a');
    rect((R.up + R.top) / 2, (R.z0 + R.z1) / 2, (R.up - R.top) / 2, (R.z1 - R.z0) / 2, '#857e72');
    rect(SITE.hopper.x, SITE.hopper.z, 1.7, 1.7, '#2b7399');
    rect(SITE.trailer.x, SITE.trailer.z, SITE.trailer.hx, SITE.trailer.hz, '#e9e6df');
    rect(Y.truck.X + 0.9 + Y.truck.off, Y.truck.Z, 4.6, 1.3, '#b5322c');
    rect(8, -17.3, 4.4, 4.4, 'rgba(143,133,116,0.7)');
    rect(-5, 0, 5, 2.2, 'rgba(255,255,255,0.35)');
    rect(SITE.cross.x, (SITE.cross.z0 + SITE.cross.z1) / 2, 1, (SITE.cross.z1 - SITE.cross.z0) / 2, 'rgba(255,255,255,0.75)');
    rect(-1.4, -9.8, 5.6, 0.75, '#e8c547'); rect(1.4, 7.5, 3.2, 0.7, '#e8c547');
    // chemin vers les deux prochaines cibles
    const T = D.targetList || [];
    if (T.length) {
      x.setLineDash([4, 3]); x.strokeStyle = '#1e516d'; x.lineWidth = 2;
      x.beginPath(); x.moveTo(...P(S.jx, S.jz)); for (const t of T) x.lineTo(...P(t.x, t.z)); x.stroke(); x.setLineDash([]);
      T.forEach((t, k) => {
        const [u, v] = P(t.x, t.z);
        x.fillStyle = k ? '#5a6068' : '#f2c200'; x.strokeStyle = '#1d1f22'; x.lineWidth = 1.2;
        x.beginPath(); x.arc(u, v, 6.5, 0, 7); x.fill(); x.stroke();
        x.fillStyle = k ? '#fff' : '#1d1f22'; x.font = '700 8px Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(t.label ?? ''), u, v + 0.5);
      });
    }
    // piéton
    { const [u, v] = P(Y.walker.x, Y.walker.z); x.fillStyle = '#ff7a00'; x.strokeStyle = '#fff'; x.lineWidth = 1.5; x.beginPath(); x.arc(u, v, 3.6, 0, 7); x.fill(); x.stroke(); }
    // chargeur : halo blanc (repère bien visible), puis les deux châssis
    { const [u, v] = P(S.jx, S.jz); x.fillStyle = 'rgba(255,255,255,0.75)'; x.beginPath(); x.arc(u, v, 6.5, 0, 7); x.fill(); }
    const quad = (pts, fill) => { x.fillStyle = fill; x.beginPath(); pts.forEach(([wx, wz], i) => { const [u, v] = P(wx, wz); if (i) x.lineTo(u, v); else x.moveTo(u, v); }); x.closePath(); x.fill(); x.strokeStyle = '#1d1f22'; x.lineWidth = 1; x.stroke(); };
    quad([[-3.5, -1.3], [0, -1.3], [0, 1.3], [-3.5, 1.3]].map(([u, w]) => S.rearPt(u, w)), '#e8b10c');
    quad([[0, -1.3], [3.2, -1.3], [4.2, -1.5], [4.2, 1.5], [3.2, 1.3], [0, 1.3]].map(([u, w]) => S.frontPt(u, w)), '#f2c200');
  }
}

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
