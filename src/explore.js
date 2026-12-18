// Étape 2 : le chargeur sur roues en 3D, pièce par pièce. Liste des pièces regroupées par partie, filtre
// « ★ Pièces clés / Toutes », pièce mise en évidence (teinte lumineuse) et nommée, caméra qui s'y place,
// fiche (à quoi elle sert + règle de sécurité). Sur grand écran : catalogue (index | fiche | vue encadrée).
// Quiz (Individuel) ou Quiz en classe (En classe) : « nommer la pièce » (4 choix).
import * as THREE from 'three';
import { PARTS, PART_GROUPS, stepOf, DASH_GROUPS, SYMBOLS, DASH_VOICE } from './data.js';
import { CAT_ILLUS as CAT_ART, symbolSVG } from './illustrations.js';   // dessins des catégories (style des vignettes Sécurité)
import { direction, zoneVisible, decaler, distanceCadre, masquage, pointsDe } from './cadrage.js';

const DASH_ART = () => `<span class="dash-art">${SYMBOLS.filter((x) => x.g === 0).slice(0, 4).map((x) => `<span class="c-${x.c}">${symbolSVG(x.id)}</span>`).join('')}</span>`;
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const icon = (n) => `<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const md = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const ease = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
const rectOf = (el) => {
  if (!el || !el.getClientRects().length) return null;
  const cs = getComputedStyle(el);
  return cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0 ? null : el.getBoundingClientRect();
};
// angle de vue préféré (yaw : 0 = côté droit +z, π/2 = avant +x, π = côté gauche −z) ; sinon selon la position de la pièce
const PREF_YAW = { chassisAv: 1.0, chassisAr: -2.0, essieuAr: 0.35, barreArt: 3.4, marchepied: 3.4, articulation: 2.6, verinsDir: 2.6, alarmeRecul: -1.9, contrepoids: -1.9, echappement: -1.9 };
// vues fixes du catalogue : [yaw, pitch]
// grands ensembles couverts par leurs propres pièces : angle prévu seulement, les pièces devant deviennent transparentes
const XP_BG = 0xf6f5f1;   // papier : le chargeur est présenté comme sur une page de manuel (comme le chariot)
const XP_BG_NUIT = 0x1a2029;   // apparence Nuit : fond foncé, comme le chariot (app/theme-nuit.css)
const FIXE = new Set(['chassisAv', 'chassisAr']);
const VIEWS = { iso: [0.9, 0.3], cote: [0, 0.08], gauche: [Math.PI, 0.08], face: [Math.PI / 2, 0.1], arriere: [-Math.PI / 2, 0.15], dessus: [0.0001, 1.3] };
// Vue de chaque pièce (le « caméraman » fait le tour du chargeur) : pose de la machine qui dégage la pièce
// (lift 0 à 1, curl en radians, steer en radians, + = à gauche), angle horizontal yaw (0 = côté droit, π/2 = avant,
// π = côté gauche, −π/2 = arrière), angle au-dessus de l'horizon pitch, part de la zone visible occupée (fill).
// La pièce est au centre ; un peu de la machine autour donne le contexte. Vérifié par tests/cadrage-pieces.js.
const TRANSPORT = { lift: 0.08, curl: 0.25, steer: 0 };
const SHOW = {
  chassisAv: { pose: { lift: 0.3, curl: 0.25, steer: 0.3 }, yaw: 2.0, pitch: 0.32, fill: 0.62 },
  chassisAr: { pose: TRANSPORT, yaw: -2.25, pitch: 0.3, fill: 0.5 },
  articulation: { pose: { lift: 0.55, curl: 0.25, steer: -0.45 }, yaw: 2.75, pitch: 0.42, fill: 0.4, min: 3.0 },
  verinsDir: { pose: { lift: 0.55, curl: 0.25, steer: -0.45 }, yaw: 2.85, pitch: 0.3, fill: 0.42, min: 3.0 },
  barreArt: { pose: { lift: 0.55, curl: 0.25, steer: 0 }, yaw: 3.0, pitch: 0.3, fill: 0.42, min: 1.3 },
  essieuAr: { pose: TRANSPORT, yaw: -2.0, pitch: 0.06, fill: 0.42 },
  roues: { pose: TRANSPORT, yaw: 2.45, pitch: 0.12, fill: 0.62 },
  contrepoids: { pose: TRANSPORT, yaw: -2.15, pitch: 0.25, fill: 0.48 },
  capot: { pose: TRANSPORT, yaw: -2.3, pitch: 0.5, fill: 0.55 },
  bras: { pose: { lift: 0.7, curl: 0.35, steer: 0 }, yaw: 2.6, pitch: 0.18, fill: 0.6 },
  verinLevage: { pose: { lift: 0.75, curl: 0.4, steer: 0 }, yaw: 2.55, pitch: 0.2, fill: 0.55 },
  verinCavage: { pose: { lift: 0.5, curl: 0.3, steer: 0 }, yaw: 2.2, pitch: 0.45, fill: 0.5 },
  timonerie: { pose: { lift: 0.5, curl: 0.3, steer: 0 }, yaw: 2.25, pitch: 0.4, fill: 0.5 },
  attache: { pose: { lift: 0.4, curl: -0.2, steer: 0 }, yaw: 2.6, pitch: 0.3, fill: 0.45 },
  godet: { pose: { lift: 0.22, curl: 0.15, steer: 0 }, yaw: 1.95, pitch: 0.35, fill: 0.58 },
  lame: { pose: { lift: 0.4, curl: -0.65, steer: 0 }, yaw: 1.85, pitch: 0.12, fill: 0.5 },
  dents: { pose: { lift: 0.4, curl: -0.65, steer: 0 }, yaw: 1.85, pitch: 0.12, fill: 0.5 },
  cabine: { pose: TRANSPORT, yaw: 2.45, pitch: 0.22, fill: 0.55 },
  marchepied: { pose: TRANSPORT, yaw: 2.85, pitch: 0.15, fill: 0.5 },
  retros: { pose: TRANSPORT, yaw: 2.1, pitch: 0.35, fill: 0.5, min: 2.0 },
  phares: { pose: TRANSPORT, yaw: 2.0, pitch: 0.3, fill: 0.6, min: 2.0 },
  gyrophare: { pose: TRANSPORT, yaw: 2.4, pitch: 0.5, fill: 0.4, min: 1.4 },
  alarmeRecul: { pose: TRANSPORT, yaw: -1.85, pitch: 0.2, fill: 0.4, min: 1.1 },
  echappement: { pose: TRANSPORT, yaw: -2.3, pitch: 0.45, fill: 0.5, min: 1.6 },
  // commande et son effet (point B10 du guide, comme les leviers du chariot) : vue de l'extérieur, derrière l'épaule
  // droite du conducteur, un peu en hauteur ; le cadre réunit la manette et ce qu'elle fait bouger (champ with)
  manette: { pose: TRANSPORT, yaw: -0.95, pitch: 0.15, fill: 0.78, with: ['bras', 'godet'] },
};
// mouvement montré à la sélection : l'articulation (la pièce reste en place pendant le mouvement) et la manette
// (le cadre couvre tout le mouvement du bras et du godet)
const ANIM_KEEP = new Set(['articulation', 'verinsDir', 'manette']);
// animation « cmd » de la manette : [durée (s), levée visée, cavage visé] ; la manette s'incline dans le sens du
// mouvement (tirée = lever, poussée = abaisser, à gauche = caver, à droite = déverser), puis revient au centre
const CMD_SEQ = [[0.8, 0.08, 0.25], [2.4, 0.6, 0.25], [0.5, 0.6, 0.25], [1.6, 0.6, 0.7], [0.5, 0.6, 0.7], [2.2, 0.6, -0.45], [0.5, 0.6, -0.45], [1.6, 0.6, 0.25], [0.5, 0.6, 0.25], [2.4, 0.08, 0.25]];
const CMD_POSES = CMD_SEQ.map(([, lift, curl]) => ({ lift, curl, steer: 0 }));
function cmdPose(t) {
  const tot = CMD_SEQ.reduce((a, s) => a + s[0], 0);
  let u = t % tot, prev = CMD_SEQ[CMD_SEQ.length - 1];
  for (const sg of CMD_SEQ) {
    if (u < sg[0]) {
      const k = u / sg[0], e = ease(k), sp = Math.min(1, 6 * k * (1 - k));   // vitesse : douce au départ et à l'arrivée
      const dl = Math.sign(sg[1] - prev[1]), dc = Math.sign(sg[2] - prev[2]);
      return { lift: prev[1] + (sg[1] - prev[1]) * e, curl: prev[2] + (sg[2] - prev[2]) * e, joy: { lift: dl * sp, curl: dc * sp } };
    }
    u -= sg[0]; prev = sg;
  }
  return { lift: prev[1], curl: prev[2], joy: { lift: 0, curl: 0 } };
}
const shuffle = (a) => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
const INTRO = [
  "Le chargeur sur roues creuse, ramasse, transporte et charge des matériaux : gravier, sable, terre, neige, pierre concassée.",
  "Le modèle présenté est un **chargeur articulé d'environ 18 tonnes**, avec un godet de **3,1 mètres cubes**. Le **châssis avant** porte le bras et le godet. Le **châssis arrière** porte la cabine, le moteur et le contrepoids.",
  "Le chargeur fait **trois mouvements de travail**. Le **levage** monte le bras, le **cavage** fait pivoter le godet et l'**articulation** fait tourner la machine.",
  "Les boutons sous la vue font bouger le bras, le godet et l'articulation. Observez les vérins pendant le mouvement.",
];
export const partVoice = (p) => `${p.n}. ${p.d} ${p.r}`;
export const touchVoice = (p) => `Touchez la pièce : ${p.n}.`;

export { SHOW };
// sommets de la pièce (repère du monde), au plus environ 60 par maillage : contour réel de la silhouette
function silPts(objs) {
  const out = [];
  objs.forEach((o) => o.traverse((x) => {
    if (!x.isMesh || !x.visible || !x.geometry || !x.geometry.attributes.position) return;
    const pos = x.geometry.attributes.position, step = Math.max(1, Math.floor(pos.count / 60));
    for (let i = 0; i < pos.count; i += step) out.push(new THREE.Vector3().fromBufferAttribute(pos, i).applyMatrix4(x.matrixWorld));
  }));
  return out;
}

export class Explorer {
  constructor(app) {
    this.app = app;
    this.idx = -1;
    this.seen = new Set(app.store.get('partsSeen', []));
    this.filter = app.store.get('partsFilter', 'key');
    this.orbit = { yaw: 0.9, pitch: 0.3, dist: 13, target: new THREE.Vector3(0.3, 1.7, 0) };
    this.cam = { yaw: 0.9, pitch: 0.3, dist: 13, target: new THREE.Vector3(0.3, 1.7, 0) };
    this.anim = null; this.pose = { lift: 0.08, curl: 0.25, steer: 0 }; this.hold = null;
    this.buildList();
    this.bindPointer();
    $('#xp-side').addEventListener('click', (e) => {
      const a = e.target.closest('[data-act]');
      if (!a) return;
      if (a.dataset.act === 'xp-prev') this.step(-1);
      if (a.dataset.act === 'xp-next') this.step(1);
      if (a.dataset.act === 'xq-start') this.startQuiz();
      if (a.dataset.act === 'xq-touch') this.startQuiz(true);
      if (a.dataset.act === 'xp-reset') { this.resetSeen(); if (this.app.flash) this.app.flash('Pièces remises à « non vue ».'); }
    });
    $('#xp-foot').addEventListener('click', (e) => {
      const a = e.target.closest('[data-act]');
      if (a && a.dataset.act === 'xp-prev') this.step(-1);
      if (a && a.dataset.act === 'xp-next') this.step(1);
    });
    this.buildTop();
    $$('#xp-view [data-view]').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); this.setView(b.dataset.view); }));
    // commandes de mouvement : maintenir le bouton
    $$('#xp-moves [data-mv]').forEach((b) => {
      const stop = () => { this.hold = null; b.classList.remove('on'); };
      b.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); this.anim = null; this.hold = b.dataset.mv; b.classList.add('on'); try { b.setPointerCapture(e.pointerId); } catch (x) { /* */ } });
      for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(ev, stop);
    });
    $$('[data-act="xp-all"]').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); this.overview(); }));
    const rs = $('#xp-moves [data-act="xp-pose"]');
    if (rs) rs.addEventListener('click', (e) => { e.stopPropagation(); this.anim = this.animNext = null; this.poseFrom = { ...this.pose }; this.poseGoal = { ...TRANSPORT }; this.poseT = 0; });
  }

  // numéro de référence et ordre de la liste (par partie)
  buildList() {
    const nKey = PARTS.filter((p) => p.s).length;
    this.ref = new Map();
    let rn = 0;
    PART_GROUPS.forEach((g, gi) => PARTS.forEach((p, i) => { if (p.g === gi) this.ref.set(i, String(++rn).padStart(2, '0')); }));
    let html = `<div class="xp-guide">
      <p class="xp-goal">${esc(stepOf('discover').lead)}</p>
      <ol class="xp-steps"><li>Commencez par les <b>pièces clés</b> <span class="star">★</span>.</li><li>Choisissez une pièce : elle <b>s'allume</b> sur le chargeur.</li><li>Lisez <b>à quoi elle sert</b> et sa <b>règle de sécurité</b>.</li></ol></div>
      <div class="xp-filter" role="group" aria-label="Pièces affichées"><button data-filter="key"><span class="star">★</span> Pièces clés <small>${nKey}</small></button><button data-filter="all">Toutes <small>${PARTS.length}</small></button></div>`;
    PART_GROUPS.forEach((cat, gi) => {
      const items = PARTS.map((p, i) => [p, i]).filter(([p]) => p.g === gi);
      html += `<section class="xp-sec${items.some(([p]) => p.s) ? ' has-key' : ''}" data-cat="${gi}"><div class="xp-cat"><span>${esc(cat)}</span><span class="xp-cat-n"></span></div>`;
      for (const [p, i] of items) html += `<button class="xp-item${p.s ? ' key' : ''}${this.seen.has(p.id) ? ' seen' : ''}" data-part="${i}"><span class="xp-star">${p.s ? '<span class="star" title="Pièce clé">★</span>' : ''}</span><span class="xp-nm"><span class="xp-ref">${this.ref.get(i)}</span>${esc(p.n)}</span><span class="xp-ck" aria-label="vue">✔</span></button>`;
      html += '</section>';
    });
    html += `<section class="xp-dash-sec"><div class="xp-cat"><span>Poste de conduite</span></div>${DASH_GROUPS.map((g, gi) => `<button class="xp-item xp-dash-item" data-dash="${gi}"><span class="xp-star"></span><span class="xp-nm">${esc(g)}</span></button>`).join('')}</section>`;
    $('#xp-list').innerHTML = html;
    $('#xp-list').addEventListener('click', (e) => {
      const f = e.target.closest('[data-filter]');
      if (f) { this.setFilter(f.dataset.filter); return; }
      const dsh = e.target.closest('[data-dash]');
      if (dsh) { this.openDash(+dsh.dataset.dash); return; }
      const b = e.target.closest('[data-part]');
      if (b) { this.select(+b.dataset.part); this.hush(); }
    });
    this.setFilter(this.filter, true);
  }

  // Catalogue (grand écran) : barre du haut, une vignette par catégorie (dessin, nom, pièces vues), la
  // catégorie choisie soulignée, puis la vignette Quiz. Bandeau du bas : « Afficher toutes les pièces ».
  buildTop() {
    const top = $('#xp-top');
    if (!top) return;
    const nKey = PARTS.filter((p) => p.s).length;
    // en-tête de la section (numéro, titre, objectif) au-dessus des catégories, comme le chariot (#xp-head)
    const st = stepOf('discover'), head = $('#xp-head');
    if (head) { head.classList.toggle('teal', st.n % 2 === 0); head.innerHTML = `<span class="step-num" aria-hidden="true">${String(st.n).padStart(2, '0')}</span><div><h2 class="tab-title">${esc(st.title)}</h2><p class="lead">${esc(st.lead)}</p></div>`; }
    top.querySelector('.xt-cats').innerHTML = PART_GROUPS.map((c, k) => `<button class="xt-cat" role="tab" data-cat="${k}"><span class="xt-pic">${CAT_ART[k] || ''}</span><span class="xt-word">${esc(c)}</span><span class="xt-n"></span></button>`).join('')
      + `<button class="xt-cat xt-dash" role="tab" data-dash-cat="1"><span class="xt-pic">${DASH_ART()}</span><span class="xt-word">Poste de conduite</span><span class="xt-n"></span></button>`
      + `<button class="xt-cat xt-qz" data-act="xq-start" title="Une pièce s'allume. Choisissez son nom parmi quatre noms."><span class="xt-pic"><svg class="sec-ico" aria-hidden="true"><use href="#ic-quiz"/></svg></span><span class="xt-word">Quiz : nommer la pièce</span></button>`
      + `<button class="xt-cat xt-qz" data-act="xq-touch" title="Le nom de la pièce s'affiche. Touchez la pièce sur le chargeur."><span class="xt-pic"><svg class="sec-ico" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><use href="#i-target"/></svg></span><span class="xt-word">Quiz 3D : trouver la pièce</span></button>`;
    const side = document.createElement('div');
    side.className = 'xt-side';
    side.innerHTML = `<label class="xt-all"><input type="checkbox" id="xt-all"${this.filter === 'all' ? ' checked' : ''}><span>Afficher toutes les pièces</span><small>(${PARTS.length} au lieu de ${nKey} pièces clés)</small></label>`;
    side.querySelector('input').addEventListener('change', (e) => this.setFilter(e.target.checked ? 'all' : 'key'));
    this.sideEl = side;
    top.addEventListener('click', (e) => {
      const q = e.target.closest('[data-act="xq-start"], [data-act="xq-touch"]');
      if (q) { this.startQuiz(q.dataset.act === 'xq-touch'); return; }
      if (e.target.closest('[data-dash-cat]')) { this.openDash(); return; }
      const dp = e.target.closest('[data-dash]');
      if (dp) { this.openDash(+dp.dataset.dash); return; }
      const c = e.target.closest('[data-cat]');
      if (c) { const o = this.order().filter((i) => PARTS[i].g === +c.dataset.cat); if (o.length) { this.select(o[0]); this.hush(); } return; }
      const b = e.target.closest('[data-part]');
      if (b) { this.select(+b.dataset.part); this.hush(); }
    });
    this.syncTop();
  }

  syncTop() {
    const top = $('#xp-top');
    if (!top) return;
    const cur = this.dashOn ? -1 : this.idx >= 0 ? PARTS[this.idx].g : 0;   // vue d'ensemble : 1re catégorie soulignée
    top.querySelectorAll('.xt-cat[data-cat]').forEach((b) => {
      const k = +b.dataset.cat, items = PARTS.filter((p) => p.g === k && (this.filter !== 'key' || p.s));
      const n = items.filter((p) => this.seen.has(p.id)).length;
      const on = k === cur;
      b.classList.toggle('on', on);
      b.setAttribute('aria-selected', String(on));
      b.classList.toggle('done', n === items.length && n > 0);
      b.querySelector('.xt-n').textContent = `${n} / ${items.length}`;
    });
    const dc = top.querySelector('.xt-dash');
    if (dc) {
      const seen = this.app.store.get('pagesSeen-dash', {}) || {}, n = DASH_GROUPS.filter((g, i) => seen[i]).length;
      dc.classList.toggle('on', !!this.dashOn); dc.setAttribute('aria-selected', String(!!this.dashOn));
      dc.classList.toggle('done', n === DASH_GROUPS.length);
      dc.querySelector('.xt-n').textContent = `${n} / ${DASH_GROUPS.length}`;
    }
    if (this.dashOn) {
      top.querySelector('.xt-parts').innerHTML = '';   // les vignettes du poste sont dans le panneau
      return;
    }
    const list = PARTS.map((p, i) => [p, i]).filter(([p]) => p.g === cur && (this.filter !== 'key' || p.s));
    top.querySelector('.xt-parts').innerHTML = list.map(([p, i]) => `<button class="xt-part${i === this.idx ? ' on' : ''}${this.seen.has(p.id) ? ' seen' : ''}" data-part="${i}" aria-pressed="${i === this.idx}">${p.s ? '<span class="star" title="Pièce clé">★</span>' : ''}<span class="xp-ref">${this.ref.get(i)}</span>${esc(p.n)}<span class="xp-ck" aria-hidden="true">${icon('check')}</span></button>`).join('');
  }

  // Nouvelle pièce choisie : la voix de la pièce précédente se tait, puis la voix lit la pièce affichée
  // (si la narration est active)
  hush() {
    if (this.quiz) return;
    if (this.app.narrator.current) this.app.narrator.stop();
    this.say();
  }

  setFilter(f, silent = false) {
    this.filter = f;
    if (!silent) this.app.store.set('partsFilter', f);
    $('#xp-list').classList.toggle('only-key', f === 'key');
    $$('.xp-filter [data-filter]').forEach((b) => { const on = b.dataset.filter === f; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
    const all = document.getElementById('xt-all');
    if (all) all.checked = f === 'all';
    if (!silent && this.idx >= 0 && this.order().indexOf(this.idx) < 0) this.select(this.order()[0]);
    this.syncProgress();
  }
  order() {
    const out = [];
    PART_GROUPS.forEach((g, gi) => PARTS.forEach((p, i) => { if (p.g === gi && (this.filter !== 'key' || p.s)) out.push(i); }));
    return out;
  }
  step(d) {
    const o = this.order(), k = o.indexOf(this.idx);
    this.select(k < 0 ? (d > 0 ? o[0] : o[o.length - 1]) : o[((k + d) % o.length + o.length) % o.length]);
    this.hush();
  }
  syncProgress() {
    const key = PARTS.filter((p) => p.s), seenKey = key.filter((p) => this.seen.has(p.id)).length;
    $('#xp-prog-txt').innerHTML = `<span class="star">★</span> <b>${seenKey} / ${key.length}</b> pièces clés vues · ${this.seen.size} / ${PARTS.length} en tout`;
    $('#xp-bar').style.width = `${(seenKey / key.length) * 100}%`;
    $$('.xp-sec').forEach((sec) => {
      const items = PARTS.filter((p) => p.g === +sec.dataset.cat && (this.filter !== 'key' || p.s));
      const n = items.filter((p) => this.seen.has(p.id)).length;
      const el = sec.querySelector('.xp-cat-n');
      el.textContent = `${n} / ${items.length}`; el.classList.toggle('done', n === items.length && n > 0);
    });
    const o = this.order(), k = o.indexOf(this.idx);
    $('#xp-count').textContent = k >= 0 ? `${k + 1} / ${o.length}` : `– / ${o.length}`;
    this.syncTop();
  }
  allKeySeen() { return PARTS.every((p) => !p.s || this.seen.has(p.id)); }

  start(partId = null) {
    const app = this.app;
    this.quiz = null;
    document.body.classList.remove('xp-quiz');
    app.mode = 'explore';
    app.showScreen(null);
    $('#explore').classList.remove('hidden');
    this.plainStage(true);
    this.snap = true;
    this.layoutKey = null;
    if (partId === null) { this.overview(); return; }
    this.select(Math.max(0, PARTS.findIndex((p) => p.id === partId)));
  }
  exit(tab) {
    const app = this.app;
    this.closeDash();
    app.closeQuizInvite();
    $('#explore').classList.add('hidden');
    document.body.classList.remove('xp-catalog', 'xp-quiz');
    $('#xp-label').style.display = 'none';
    app.machine.highlight(null);
    this.idx = -1;
    this.tw = null;
    this.unghost();
    this.plainStage(false);
    app.camera.clearViewOffset();
    app.mode = 'menu';
    app.showScreen('#menu');
    if (tab) app.selectTab(tab);
  }
  // Pièces du chargeur : machine seule sur un fond uni, comme une illustration de manuel (ni ciel, ni cour,
  // ni tas, ni camion) ; seulement une ombre légère au sol. La cour revient à la sortie (conduite, accueil).
  plainStage(on) {
    const app = this.app, sc = app.scene;
    if (on) {
      if (!this.savedBg) this.savedBg = { bg: sc.background, fog: sc.fog };
      sc.background = new THREE.Color(document.body.classList.contains('theme-nuit') ? XP_BG_NUIT : XP_BG);
      sc.fog = null;
      if (!this.hiddenWorld) this.hiddenWorld = [app.site, app.drive && app.drive.yard && app.drive.yard.g].filter((g) => g && g.visible);
      for (const g of this.hiddenWorld) g.visible = false;
      if (!this.stage) {
        const shadow = new THREE.Mesh(new THREE.PlaneGeometry(18, 18), new THREE.ShadowMaterial({ opacity: 0.14 }));
        shadow.rotation.x = -Math.PI / 2;
        shadow.receiveShadow = true;
        this.stage = new THREE.Group();
        this.stage.add(shadow);
        sc.add(this.stage);
      }
      const p = app.machine.root.position;
      this.stage.position.set(p.x, 0.001, p.z);
      this.stage.visible = true;
      return;
    }
    if (this.savedBg) { sc.background = this.savedBg.bg; sc.fog = this.savedBg.fog; this.savedBg = null; }
    for (const g of this.hiddenWorld || []) g.visible = true;
    this.hiddenWorld = null;
    if (this.stage) this.stage.visible = false;
  }
  // Poste de conduite (voyants, témoins et interrupteurs, commandes) : panneau de la section 2, à la place de la vue 3D
  openDash(gi) {
    if (this.quiz) this.endQuiz();
    const app = this.app, first = !this.dashOn;
    this.dashOn = true;
    this.idx = -1;
    app.machine.highlight(null);
    $('#xp-label').style.display = 'none';
    $$('.xp-detail').forEach((d) => d.remove());
    $$('.xp-item').forEach((b) => b.classList.toggle('active', b.dataset.dash !== undefined && +b.dataset.dash === (gi ?? 0)));
    document.body.classList.add('xp-dash');
    const host = $('#tab-dash');
    host.hidden = false; host.classList.add('active');
    this.layoutKey = null;
    this.layoutCatalog();
    if (app.narrator.current) app.narrator.stop();
    app.showPage('dash', gi ?? ((app.pageIdx && app.pageIdx.dash) || 0), true);
    if (first && gi === undefined) app.speakPage(DASH_VOICE);
    this.syncTop();
  }
  closeDash() {
    if (!this.dashOn) return;
    this.dashOn = false;
    document.body.classList.remove('xp-dash');
    const host = $('#tab-dash');
    host.hidden = true; host.classList.remove('active'); host.removeAttribute('style');
    $$('.xp-dash-item').forEach((b) => b.classList.remove('active'));
    this.layoutKey = null;
  }
  catalog() { return !document.body.classList.contains('xp-quiz') && !document.body.classList.contains('mobile') && window.innerWidth > 1000; }

  overview() {
    this.closeDash();
    this.idx = -1;
    this.userZoom = false;
    this.app.machine.highlight(null);
    this.viewMode = 'iso';
    this.layoutCatalog();
    this.refit(true);
    $('#xp-label').style.display = 'none';
    $$('.xp-detail').forEach((d) => d.remove());
    $$('.xp-item').forEach((b) => b.classList.remove('active'));
    this.syncProgress();
    if (this.catalog()) { this.viewMode = 'iso'; this.syncViewBtns(); this.fillSheet(); }
  }

  select(i) {
    this.closeDash();
    this.hideLabel = false;
    this.userZoom = false;
    const n = PARTS.length;
    this.idx = (i + n) % n;
    const p = PARTS[this.idx], crane = this.app.machine;
    // pose qui dégage la pièce : le cadrage est calculé sur cette pose, puis la machine y va en douceur
    const goal = { ...((SHOW[p.id] && SHOW[p.id].pose) || TRANSPORT) };
    this.anim = null;
    this.poseFrom = { ...this.pose }; this.poseGoal = goal; this.poseT = 0;
    crane.update(goal, 0);
    crane.highlight(p.id);
    // vue « à hauteur de personne » sur la pièce (vue d'ensemble pour le chargeur entier)
    this.viewMode = p.id === 'chargeur' ? 'iso' : 'proche';
    this.layoutCatalog();
    this.refit(true);
    crane.update(this.pose, 0);
    if (this.snap || !this.tw) { this.pose = { ...goal }; this.poseGoal = null; crane.update(this.pose, 0); }
    // l'articulation bouge lentement après l'arrivée de la caméra
    this.animNext = p.anim && ANIM_KEEP.has(p.id) ? { kind: p.anim, t: 0, base: goal.steer } : null;
    $('#xp-label').textContent = p.n;
    $$('.xp-detail').forEach((d) => d.remove());
    $$('.xp-item').forEach((b) => b.classList.toggle('active', +b.dataset.part === this.idx));
    if (!document.body.classList.contains('xp-quiz')) { this.markSeen(p); if (this.app.todoClear) this.app.todoClear('part:' + p.id); }
    const act = $('.xp-item.active');
    if (this.catalog()) {
      this.syncProgress();
      this.syncViewBtns();
      this.fillSheet();
      if (act) requestAnimationFrame(() => act.scrollIntoView({ block: 'nearest' }));
      return;
    }
    if (act) {
      const d = document.createElement('div');
      d.className = 'xp-detail';
      d.innerHTML = `<h4>À quoi sert cette pièce</h4><p>${md(p.d)}</p><div class="xp-safe"><h4>⚠ Sécurité</h4><p>${md(p.r)}</p></div>`;
      act.after(d);
      requestAnimationFrame(() => { act.scrollIntoView({ block: 'nearest' }); d.scrollIntoView({ block: 'nearest' }); });
    }
    this.syncProgress();
  }

  say() { if (this.idx >= 0) this.app.speakPage(partVoice(PARTS[this.idx])); }

  markSeen(p) {
    if (this.seen.has(p.id)) return;
    this.seen.add(p.id);
    this.app.store.set('partsSeen', [...this.seen]);
    const b = $(`.xp-item[data-part="${PARTS.indexOf(p)}"]`);
    if (b) b.classList.add('seen');
    this.syncProgress();
    if (this.app.settings.student) this.app.syncSteps();
    if (p.s && this.allKeySeen()) setTimeout(() => { if (this.app.mode === 'explore' && !this.quiz) this.app.inviteQuiz($('#explore'), 'xq-start', 'discover'); }, 1200);
  }

  setView(mode) { this.viewMode = mode; this.applyView(); }
  applyView() { this.userZoom = false; this.refit(true); this.syncViewBtns(); }
  syncViewBtns() { $$('#xp-view [data-view]').forEach((b) => b.classList.toggle('on', b.dataset.view === this.viewMode)); }

  // Pour les tests : où tombe le centre de la pièce choisie (pixels du canevas) et part de la pièce vue sans obstacle
  framing() {
    const m = this.app.machine, cam = this.app.camera, id = this.idx < 0 ? 'chargeur' : PARTS[this.idx].id;
    m.root.updateMatrixWorld(true); cam.updateMatrixWorld(true);
    const box = this.partBox(id), c = box.getCenter(new THREE.Vector3()), p = c.clone().project(cam), Z = this.zone();
    const meshes = [], own = new Set(), combo = !!(SHOW[id] && SHOW[id].with);
    m.root.traverse((x) => { if (x.isMesh && x.visible && !x.userData.ghost && !(combo && x.material && x.material.transparent && x.material.opacity < 0.5)) meshes.push(x); });
    (m.parts[id] || []).forEach((x) => x.traverse((y) => own.add(y)));
    // combo : vue combinée (commande et ce qu'elle fait bouger) ; le cadre englobe aussi le bras et le godet
    return { id, combo, with: combo ? SHOW[id].with : [], zone: Z, x: (p.x * 0.5 + 0.5) * Z.W, y: (-p.y * 0.5 + 0.5) * Z.H, vis: id === 'chargeur' ? 1 : masquage(cam.position, pointsDe(m.parts[id] || []), meshes, own) };
  }

  // Zone 3D visible : le canevas (ou le cadre du catalogue) moins les panneaux posés dessus.
  zone() {
    if (document.body.classList.contains('xp-catalog')) {
      const v = $('#xp-view'), r = v.getBoundingClientRect();
      return zoneVisible({ x: r.left, y: r.top, w: r.width, h: r.height }, [v.querySelector('.xv-views'), v.querySelector('.xv-hint'), $('#xp-moves')].map(rectOf));
    }
    return zoneVisible({ x: 0, y: 0, w: innerWidth, h: innerHeight }, ['#side-nav', '#m-tabbar', '#xp-right', '#xp-moves', '#xp-help'].map((q) => rectOf($(q))));
  }

  // Boîte de la pièce ; pièce animée : boîte de tout le mouvement (la pièce reste dans l'image)
  partBox(id) {
    const m = this.app.machine, p = PARTS[this.idx];
    if (id === 'chargeur') { const b = m.bounds('chargeur'); b.min.y = Math.max(0, b.min.y); return b; }
    const g = (p && SHOW[p.id] && SHOW[p.id].pose) || TRANSPORT;
    const ids = [id, ...((SHOW[id] && SHOW[id].with) || [])];   // commande : aussi ce qu'elle fait bouger
    const poses = this.motionPoses(p, g);
    const box = new THREE.Box3();
    if (!poses.length) { for (const k of ids) box.union(m.bounds(k)); return box; }
    for (const q of poses) { m.update(q, 0); m.root.updateMatrixWorld(true); for (const k of ids) box.union(m.bounds(k)); }
    m.update(g, 0); m.root.updateMatrixWorld(true);
    return box;
  }
  // poses parcourues par le mouvement montré à la sélection (le cadre couvre tout le mouvement)
  motionPoses(p, g) {
    if (!p || !ANIM_KEEP.has(p.id)) return [];
    if (p.anim === 'steer') return [{ ...g, steer: g.steer - 0.2 }, { ...g, steer: g.steer + 0.2 }];
    if (p.anim === 'cmd') return CMD_POSES;
    return [];
  }
  // silhouette de la pièce et de ce qu'elle fait bouger, sur tout le mouvement
  withPts(id, sp) {
    const m = this.app.machine, objs = () => [id, ...sp.with].flatMap((k) => m.parts[k] || []);
    const g = sp.pose || TRANSPORT, poses = this.motionPoses(PARTS[this.idx], g), out = [];
    for (const q of poses.length ? poses : [g]) { m.update(q, 0); m.root.updateMatrixWorld(true); out.push(...silPts(objs())); }
    m.update(g, 0); m.root.updateMatrixWorld(true);
    return out;
  }

  // Vue visée : cible = centre de la pièce (centre de rotation), distance d'après sa taille et la zone visible.
  // Gros plan : caméra à hauteur des yeux d'une personne debout (plus haut pour une pièce haute), du côté
  // où la pièce est visible (lancer de rayons : l'angle change si la pièce est cachée).
  // pièces transparentes devant la pièce choisie (rétablies au changement de pièce)
  ghost(pos, pts, meshes, own) {
    const rc = new THREE.Raycaster(), dir = new THREE.Vector3(), set = new Set();
    for (const p of pts) {
      const len = dir.copy(p).sub(pos).length();
      rc.set(pos, dir.normalize()); rc.far = len - 0.05;
      for (const h of rc.intersectObjects(meshes, false)) if (!own.has(h.object)) set.add(h.object);
    }
    this.ghosts = [];
    for (const o of set) {
      const mt = o.material;
      if (!mt || Array.isArray(mt)) continue;
      this.ghosts.push([mt, mt.transparent, mt.opacity, mt.depthWrite]);
      mt.transparent = true; mt.opacity = 0.22; mt.depthWrite = false; mt.needsUpdate = true;
      o.userData.ghost = true;
    }
  }
  unghost() {
    for (const [mt, t, op, dw] of this.ghosts || []) { mt.transparent = t; mt.opacity = op; mt.depthWrite = dw; mt.needsUpdate = true; }
    this.ghosts = [];
    if (this.app.machine) this.app.machine.root.traverse((x) => { if (x.userData.ghost) delete x.userData.ghost; });
  }

  refit(smooth) {
    const m = this.app.machine;
    if (!m) return;
    this.unghost();
    const id = this.idx < 0 ? 'chargeur' : PARTS[this.idx].id;
    // cadrage calculé sur la pose de la pièce (la machine peut être encore en mouvement vers cette pose)
    const goal = id === 'chargeur' ? this.pose : (SHOW[id] && SHOW[id].pose) || TRANSPORT;
    // la racine tourne de −steer/2 quand le chargeur s'articule sur place (articulateInPlace)
    const turn = (q) => { if (m.articulateInPlace) m.root.rotation.y = -(q.steer || 0) / 2; };
    m.update(goal, 0); turn(goal);
    m.root.updateMatrixWorld(true);
    try { this.fitTo(id, smooth); } finally { m.update(this.pose, 0); turn(this.pose); m.root.updateMatrixWorld(true); }
  }

  fitTo(id, smooth) {
    const app = this.app, m = app.machine, cam = app.camera;
    const Z = this.zone(), box = this.partBox(id), c = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3()).length();
    const whole = id === 'chargeur';
    const sp = whole ? null : SHOW[id];
    const fill = whole ? 0.78 : sp ? sp.fill : clamp(0.36 + 0.05 * size, 0.38, 0.6);
    const minD = whole ? 4 : (sp && sp.min) || 1.8;   // distance minimale : la pièce garde son contexte
    const o = this.orbit;
    let yaw, pitch, d;
    if (this.viewMode !== 'proche' || whole) {
      [yaw, pitch] = VIEWS[this.viewMode] || VIEWS.iso;
      d = Math.max(minD, distanceCadre(cam, box, c, direction(yaw, pitch), Z, fill));
      // silhouette réelle (la boîte est plus grande que la machine ou la pièce vue de biais)
      d = Math.max(minD, this.fitSilhouette(c, direction(yaw, pitch), d, Z, whole ? 0.86 : fill, silPts(whole ? [m.root] : m.parts[id] || [])));
    } else {
      const meshes = [], own = new Set();
      // commande vue à travers les vitres de la cabine : le verre ne cache pas la pièce
      const seeThrough = (x) => sp && sp.with && x.material && x.material.transparent && x.material.opacity < 0.5;
      m.root.traverse((x) => { if (x.isMesh && x.visible && !seeThrough(x)) meshes.push(x); });
      (m.parts[id] || []).forEach((x) => x.traverse((y) => own.add(y)));
      const pts = pointsDe(m.parts[id] || []);
      const base = sp ? sp.yaw : PREF_YAW[id] ?? (c.x > 1 ? 1.1 : c.x < -2 ? -1.9 : c.z < -0.4 ? 2.5 : 0.7);
      let best = null;
      // angle choisi (SHOW) ; si la pièce y est cachée : angles voisins, puis plus bas ou plus haut
      const sil = sp ? (sp.with ? this.withPts(id, sp) : silPts(m.parts[id] || [])) : null;
      const pitches = sp ? [sp.pitch, sp.pitch + 0.3, Math.max(0.03, sp.pitch - 0.2)] : FIXE.has(id) ? [null] : [null, 0.03, 0.6, 0.95];
      search: for (const pf of pitches) {
        for (const off of FIXE.has(id) && !sp ? [0] : sp ? [0, 0.25, -0.25, 0.5, -0.5, 0.9, -0.9] : [0, 0.45, -0.45, 0.9, -0.9, 1.4, -1.4, 2.1, -2.1, Math.PI]) {
          const y = base + off;
          let p = pf === null ? 0.25 : pf, dd = minD;
          for (let it = 0; it < 3; it++) {
            dd = Math.max(minD, distanceCadre(cam, box, c, direction(y, p), Z, fill));
            if (sp) dd = Math.max(minD, this.fitSilhouette(c, direction(y, p), dd, Z, fill, sil));
            if (pf === null) p = clamp(Math.asin(clamp((Math.max(1.6, c.y + 0.25 * dd) - c.y) / dd, -1, 1)), -0.15, 0.9);
          }
          const pos = c.clone().addScaledVector(direction(y, p), dd);
          if (pos.y < 0.3) continue;
          const vis = masquage(pos, pts, meshes, own);
          const score = vis - (pf === null || (sp && pf === sp.pitch) ? 0 : 0.12) - 0.04 * Math.abs(off);   // préférés : angle prévu
          if (!best || score > best.score + 1e-6) best = { y, p, dd, vis, score };
          if (vis >= (sp ? 0.6 : 0.75)) break search;
        }
      }
      ({ y: yaw, p: pitch, dd: d } = best);
      // vue choisie : distance ajustée sur la silhouette réelle de la pièce (la boîte est plus grande que la pièce)
      this.visible = best.vis;
      // pièce cachée sous d'autres pièces (essieu entre les roues, vérin de l'autre côté) : les pièces devant deviennent transparentes
      if (best.vis < 0.6 && !FIXE.has(id)) this.ghost(c.clone().addScaledVector(direction(yaw, pitch), d), pts, meshes, own);
    }
    o.target.copy(c); o.yaw = yaw; o.pitch = pitch; o.dist = d;
    this.fitDist = d;
    this.zoneKey = `${Math.round(Z.w)}x${Math.round(Z.h)}x${Math.round(Z.W)}x${Math.round(Z.H)}`;
    const still = app.settings.reduceMotion || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
    if (smooth && !this.snap && !still) {
      const C = this.cam;
      this.tw = { t: 0, dur: 0.8, from: { yaw: C.yaw, pitch: C.pitch, dist: C.dist, target: C.target.clone() } };
    } else this.tw = null;
  }

  // distance pour que la silhouette (points de la pièce) occupe la part fill de la zone visible
  fitSilhouette(c, dir, d, Z, fill, pts) {
    const cam = this.app.camera.clone();
    cam.aspect = Z.W / Z.H;
    for (let it = 0; it < 3; it++) {
      decaler(cam, Z);
      cam.position.copy(c).addScaledVector(dir, d); cam.lookAt(c); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
      let l = 1e9, r = -1e9, t = 1e9, b = -1e9;
      const q = new THREE.Vector3();
      for (const p of pts) {
        q.copy(p).project(cam); if (q.z > 1) continue;
        const x = (q.x * 0.5 + 0.5) * Z.W, y = (-q.y * 0.5 + 0.5) * Z.H;
        l = Math.min(l, x); r = Math.max(r, x); t = Math.min(t, y); b = Math.max(b, y);
      }
      const f = Math.max((r - l) / Z.w, (b - t) / Z.h);
      if (!(f > 0.01)) break;
      d *= clamp(f / fill, 0.5, 2);
    }
    return d;
  }

  // Hors catalogue (ordinateur étroit, texte agrandi) : la barre des mouvements se place en bas de la zone 3D,
  // entre le menu et le panneau de droite. Sans la place, elle se cache : le panneau de droite reste lisible.
  fitMoves() {
    const m = $('#xp-moves');
    if (!m) return;
    const B = document.body.classList;
    if (this.app.mode !== 'explore' || B.contains('xp-catalog') || B.contains('phone-ui') || B.contains('mobile')) {
      if (this.movesKey) { m.classList.remove('mv-off'); ['left', 'maxWidth'].forEach((k) => { m.style[k] = ''; }); this.movesKey = null; }
      return;
    }
    const nav = $('#side-nav'), side = $('#xp-right');
    const x0 = nav && nav.offsetParent !== null ? Math.round(nav.getBoundingClientRect().right) : 0;
    const x1 = side && side.offsetParent !== null ? Math.round(side.getBoundingClientRect().left) : innerWidth;
    const key = `${x0}x${x1}x${innerHeight}x${B.contains('xp-quiz')}`;
    if (key === this.movesKey) return;
    this.movesKey = key;
    m.classList.remove('mv-off');
    m.style.left = `${x0 + 10}px`;
    m.style.maxWidth = `${Math.max(0, x1 - x0 - 20)}px`;
    const r = m.getBoundingClientRect();
    if (x1 - x0 < 260 || r.height > innerHeight * 0.4) m.classList.add('mv-off');
  }
  // Ligne d'aide du bas (glisser = tourner…) : masquée si elle n'a pas la place entre le menu et le panneau de
  // droite, ou si elle touche la barre des mouvements (comme le chariot)
  fitHelp() {
    const h = $('#xp-help');
    if (!h) return;
    const key = `${innerWidth}x${innerHeight}x${this.app.uiScale}x${this.movesKey}x${document.body.className}`;
    if (key === this.helpKey) return;
    this.helpKey = key;
    h.style.visibility = '';
    const r = h.getBoundingClientRect();
    if (!r.width) return;
    const hit = (sel) => [...document.querySelectorAll(sel)].some((e) => { if (e.offsetParent === null && getComputedStyle(e).position !== 'fixed') return false; const q = e.getBoundingClientRect(); return q.width > 0 && r.left < q.right && r.right > q.left && r.top < q.bottom && r.bottom > q.top; });
    if (r.left < 0 || r.right > innerWidth || hit('#side-nav, #xp-right, #xp-sheet, #xp-foot, #xp-moves:not(.mv-off), #narr-ctl')) h.style.visibility = 'hidden';
  }

  // Catalogue (comme le chariot) : barre des catégories en haut ; fiche | chargeur encadré ; sécurité en bas,
  // sur toute la largeur. Mêmes marges que les autres pages (48 px à gauche et à droite, 22 px en haut).
  layoutCatalog() {
    const on = this.app.mode === 'explore' && this.catalog();
    document.body.classList.toggle('xp-catalog', on);
    if (!on) {
      if (this.layoutKey) {
        ['#xp-sheet', '#xp-view', '#xp-foot', '#xp-top', '#xp-head', '#xp-moves'].forEach((sel) => { const e = $(sel); if (e) e.removeAttribute('style'); });
        this.layoutKey = null;
      }
      return;
    }
    const W = window.innerWidth, H = window.innerHeight, g = 12;
    const navR = this.app.navWidth();
    const k = this.app.uiScale || 1;
    const key = `${W}x${H}x${navR}x${k}`;
    if (key === this.layoutKey) return;
    this.layoutKey = key;
    const mx = Math.round(48 * k), mt = Math.round(22 * k), mb = Math.round(18 * k);
    const x1 = navR + mx, rest = W - x1 - mx;
    const put = (sel, l, t, w, h) => Object.assign($(sel).style, { left: `${l}px`, top: `${t}px`, width: `${w}px`, height: `${h}px` });
    // en-tête de la section (numéro, titre, objectif), puis la barre des catégories (comme le chariot)
    const head = $('#xp-head');
    head.classList.toggle('one-line', H / k < 600);   // fenêtre basse : titre et objectif sur une ligne
    // même taille de titre et d'objectif que l'en-tête des autres sections (texte de la page, qui suit l'écran)
    const ref = $('#tab-theory .sec-head'), refLead = ref && ref.querySelector('.lead'), lead = head.querySelector('.lead');
    if (ref) head.style.fontSize = getComputedStyle(ref).fontSize;
    if (refLead && lead) lead.style.fontSize = getComputedStyle(refLead).fontSize;
    Object.assign(head.style, { left: `${x1 / k}px`, top: `${mt / k}px`, width: `${rest / k}px` });
    const headH = Math.round(head.getBoundingClientRect().height);
    const top = $('#xp-top');
    Object.assign(top.style, { left: `${x1 / k}px`, top: `${(mt + headH + g) / k}px`, width: `${rest / k}px`, height: 'auto' });
    const barH = Math.round(top.getBoundingClientRect().height);
    const y1 = mt + headH + g + g + barH, avail = H - y1 - mb;
    const viewW = Math.round(rest * 0.6), sheetW = rest - viewW - g, upH = Math.round((avail - g) * 0.7);
    put('#xp-sheet', x1, y1, sheetW, upH);
    put('#xp-view', x1 + sheetW + g, y1, viewW, upH);
    put('#xp-foot', x1, y1 + upH + g, rest, avail - upH - g);
    if (this.dashOn) Object.assign($('#tab-dash').style, { left: `${x1 / k}px`, top: `${y1 / k}px`, width: `${rest / k}px`, height: `${avail / k}px` });
    Object.assign($('#xp-moves').style, { left: `${x1 + sheetW + g + viewW / 2}px`, top: `${y1 + upH - Math.round(30 * k)}px`, bottom: 'auto', transform: 'translate(-50%, -100%)', maxWidth: `${viewW - 20}px` });
    requestAnimationFrame(() => this.fitSheet());
    if (document.fonts) document.fonts.ready.then(() => this.fitSheet());
  }

  // Fiche et bandeau du bas : tout le texte visible, sans ascenseur (le texte réduit juste assez, au plus
  // jusqu'à 65 % de sa taille de lecture)
  fitSheet() {
    if (!document.body.classList.contains('xp-catalog')) return;
    for (const el of [$('#xp-sheet'), $('#xp-foot')]) {
      if (!el) continue;
      el.style.fontSize = '';
      const nv0 = el.querySelector('.xs-nav');
      if (nv0) nv0.style.fontSize = '';
      const base = parseFloat(getComputedStyle(el).fontSize);
      const over = () => {
        if (el.scrollHeight > el.clientHeight + 1) return true;
        const lim = el.getBoundingClientRect().bottom - parseFloat(getComputedStyle(el).paddingBottom) * 0.5;
        return [...el.querySelectorAll('p, h2, h4, .xs-text')].some((x) => x.scrollHeight > x.clientHeight + 1 || x.getBoundingClientRect().bottom > lim + 1);
      };
      if (!over()) continue;
      let lo = base * 0.65, hi = base;
      for (let n = 0; n < 7; n++) { const m = (lo + hi) / 2; el.style.fontSize = m + 'px'; if (over()) hi = m; else lo = m; }
      el.style.fontSize = lo + 'px';
      const nv = el.querySelector('.xs-nav');
      if (nv) nv.style.fontSize = (base * 0.8) + 'px';
    }
  }

  // Résultats et option « toutes les pièces » : premier bloc du bandeau du bas
  placeSide() {
    const row = $('#xp-foot .xs-row');
    if (row && this.sideEl) row.prepend(this.sideEl);
  }

  fillSheet() {
    const sh = $('#xp-sheet'), ft = $('#xp-foot');
    const p = PARTS[this.idx];
    const nav = `<div class="xs-nav"><div class="xs-pn"><button data-act="xp-prev" aria-label="Pièce précédente">${icon('back')} Précédente</button><span>${esc($('#xp-count').textContent)}</span><button data-act="xp-next" class="primary" aria-label="Pièce suivante">Suivante ${icon('forward')}</button></div></div>`;
    if (!p) {
      sh.innerHTML = `<div class="xs-ref">Catalogue des pièces</div><h2>Le chargeur sur roues articulé</h2>${INTRO.slice(0, 3).map((t) => `<p>${md(t)}</p>`).join('')}`;
      ft.innerHTML = `<div class="xs-row"><div class="xs-text"><h4>Présentation</h4>${INTRO.slice(3).map((t) => `<p>${md(t)}</p>`).join('')}<p>Choisissez une catégorie en haut de l'écran, puis passez d'une pièce à l'autre avec <b>Suivante</b>. Vous pouvez aussi cliquer sur une pièce du chargeur : elle s'allume.</p></div>${nav}</div>`;
      this.placeSide();
      this.fitSheet();
      return;
    }
    sh.innerHTML = `<div class="xs-ref">Réf. ${this.ref.get(this.idx)} · ${esc(PART_GROUPS[p.g])}${p.s ? ' · <span class="star">★</span> Pièce clé' : ''}</div>
      <h2>${esc(p.n)}</h2><h4>Fonction</h4><p>${md(p.d)}</p>`;
    ft.innerHTML = `<div class="xs-row"><div class="xs-text xs-safe"><h4>⚠ Sécurité</h4><p>${md(p.r)}</p></div>${nav}</div>`;
    this.placeSide();
    this.fitSheet();
  }

  // remise à zéro pour un nouveau groupe : toutes les pièces redeviennent « non vue » (comme le chariot)
  resetSeen() {
    this.seen.clear();
    this.app.store.set('partsSeen', []);
    $$('.xp-item.seen, .xt-part.seen').forEach((b) => b.classList.remove('seen'));
    this.syncProgress();
    this.syncTop();
  }

  // ---------------------------------------------------------- quiz « nommer la pièce » ; touch : « Quiz 3D :
  // trouver la pièce » (le nom s'affiche, on touche la pièce sur le chargeur), comme le chariot
  startQuiz(touch = false) {
    const app = this.app;
    this.closeDash();
    app.narrator.stop();   // un quiz commence : la narration se tait
    app.closeQuizInvite();
    document.body.classList.add('xp-quiz');
    document.body.classList.remove('xp-catalog');
    this.layoutKey = null;
    const pool = shuffle(PARTS.filter((p) => p.s && p.id !== 'chargeur')).slice(0, 10);
    this.quiz = { pool, k: 0, good: 0, missed: [], touch: !!touch };
    this.askQuiz();
  }
  // fin du quiz (bouton Terminer, ou une notion à revoir ouverte depuis le résultat)
  endQuiz() { this.quiz = null; document.body.classList.remove('xp-quiz'); this.layoutKey = null; }
  askQuiz() {
    const Q = this.quiz;
    if (Q.k >= Q.pool.length) {
      const app = this.app, st = !!app.settings.student || !!app.placeParts;
      // un quiz ne bloque jamais (A4) : l'étape est franchie ; une pièce manquée va dans « À revoir »
      app.progressSet('partsQuiz');
      const keys = Q.missed.map((x) => 'part:' + x.id);
      app.todoAdd(keys);
      const place = !!app.placeParts;
      app.placeParts = false;
      // test de classement (J'utilise déjà) : ensuite, seulement les notions à revoir
      const todo = place ? app.todoList() : keys;
      const nx = !place && app.nextSection ? app.nextSection('discover') : null;
      const sim = place && !todo.length;
      $('#xq-body').innerHTML = `<div class="xq-head">${place ? 'Test de classement · Partie 2 : les pièces' : (app.settings.student ? 'Quiz' : 'Quiz en classe') + ' · Identification des pièces'}</div>
        <h2>${place || st ? 'Votre résultat' : 'Quiz terminé'}</h2>${place || st ? `<div class="rep-score">${Q.good}<small> / ${Q.pool.length}</small></div>` : ''}
        ${place ? '' : `<p>${keys.length ? 'Les pièces manquées sont marquées « À revoir ».' : 'Toutes les réponses sont bonnes.'}</p>`}
        ${place ? `<p>${todo.length ? `Notions à revoir : ${todo.length}. Ouvrez-les une à une : le simulateur s'ouvre quand elles sont revues.` : 'Toutes vos réponses sont bonnes. Le simulateur est ouvert.'}</p>` : ''}
        ${app.todoHTML(todo)}
        <div class="modal-actions">${place ? '' : '<button id="xq-again">Recommencer</button>'}<button id="xq-end"${nx || sim ? '' : ' class="primary"'}>Terminer</button>${nx ? `<button id="xq-next-sec" class="primary">Section suivante : ${esc(nx.title)} ▶</button>` : ''}${sim ? '<button id="xq-sim" class="primary">Simulateur ▶</button>' : ''}</div>`;
      app.bindTodo($('#xq-body'));
      if ($('#xq-again')) $('#xq-again').onclick = () => this.startQuiz(Q.touch);
      if (nx) $('#xq-next-sec').onclick = () => { this.endQuiz(); this.exit(nx.tab); };
      if (sim) $('#xq-sim').onclick = () => { this.endQuiz(); this.exit('drive'); };
      $('#xq-end').onclick = () => { this.endQuiz(); this.overview(); };
      return;
    }
    const p = Q.pool[Q.k];
    if (Q.touch) {
      // vue d'ensemble, rien d'allumé : la personne trouve la pièce sur le chargeur
      // consigne selon l'appareil : écran tactile (glisser, pincer) ou souris (glisser, molette)
      const tactile = document.body.classList.contains('touch') || document.body.classList.contains('mobile') || matchMedia('(pointer: coarse)').matches;
      this.overview();
      $('#xp-label').style.display = 'none';
      this.hideLabel = true;
      $('#xq-body').innerHTML = `<div class="xq-head">${this.app.settings.student ? 'Quiz' : 'Quiz en classe'} · Question ${Q.k + 1} / ${Q.pool.length}${this.app.settings.student ? ` · Score : ${Q.good}` : ''}</div>
        <h2>Touchez la pièce&nbsp;: <span class="xq-target">${esc(p.n)}</span></h2>
        <p class="note">Touchez-la directement sur le chargeur. ${tactile ? 'Glissez un doigt pour tourner autour du chargeur, et pincez avec deux doigts pour zoomer.' : 'Glissez pour tourner autour du chargeur, et utilisez la molette pour zoomer.'}</p>
        <div class="xp-nav"><button id="xq-skip">Je ne sais pas</button></div><div id="xq-fb"></div>`;
      $('#xq-skip').onclick = () => this.touchAnswer(-1);
      this.app.speakPage(touchVoice(p));
      return;
    }
    this.select(PARTS.indexOf(p));
    $('#xp-label').style.display = 'none';
    this.hideLabel = true;
    const opts = shuffle([p, ...shuffle(PARTS.filter((x) => x !== p && x.id !== 'chargeur')).slice(0, 3)]);
    $('#xq-body').innerHTML = `<div class="xq-head">${this.app.placeParts ? 'Test de classement' : this.app.settings.student ? 'Quiz' : 'Quiz en classe'} · Question ${Q.k + 1} / ${Q.pool.length}${this.app.settings.student || this.app.placeParts ? ` · Score : ${Q.good}` : ''}</div>
      <p class="xq-q">Quelle est la pièce allumée en bleu&nbsp;?</p>
      <div class="xq-opts quiz-a">${opts.map((o) => `<button data-xq="${PARTS.indexOf(o)}">${esc(o.n)}</button>`).join('')}</div><div id="xq-fb"></div>`;
    $$('#xq-body [data-xq]').forEach((b) => b.addEventListener('click', () => {
      if (Q.answered === Q.k) return;
      Q.answered = Q.k;
      const ok = +b.dataset.xq === PARTS.indexOf(p);
      if (ok) Q.good++; else Q.missed.push(p);
      $$('#xq-body [data-xq]').forEach((x) => { if (+x.dataset.xq === PARTS.indexOf(p)) x.classList.add('right'); });
      if (!ok) b.classList.add('wrong');
      $('#xq-body .xq-opts').classList.add('answered');
      this.hideLabel = false;
      $('#xq-fb').innerHTML = `<div class="quiz-e">${ok ? '<b class="good">Bonne réponse.</b>' : `<b class="bad">C'est : ${esc(p.n)}.</b>`} ${md(p.d)}</div>
        <div class="modal-actions"><button class="primary" id="xq-next">Suivante ▶</button></div>`;
      $('#xq-next').onclick = () => { Q.k++; this.askQuiz(); };
    }));
  }

  // Quiz 3D : réponse (pièce touchée, ou -1 pour « Je ne sais pas ») ; la bonne pièce s'allume ensuite
  touchAnswer(j) {
    const Q = this.quiz;
    if (!Q || Q.answered === Q.k) return;
    Q.answered = Q.k;
    const p = Q.pool[Q.k], i = PARTS.indexOf(p), ok = j === i;
    if (ok) Q.good++; else Q.missed.push(p);
    this.select(i);
    this.hideLabel = false;
    const sk = $('#xq-skip'); if (sk) sk.parentElement.remove();
    const miss = (j >= 0 ? `Vous avez touché : ${esc(PARTS[j].n)}. ` : '') + "Elle s'allume maintenant sur le chargeur.";
    $('#xq-fb').innerHTML = `<div class="quiz-e">${ok ? '<b class="good">Bonne réponse.</b>' : `<b class="bad">${miss}</b>`} ${md(p.d)}</div>
      <div class="modal-actions"><button class="primary" id="xq-next">Suivante ▶</button></div>`;
    $('#xq-next').onclick = () => { Q.k++; this.askQuiz(); };
  }

  // ---------------------------------------------------------- caméra en orbite, sélection à la souris
  bindPointer() {
    const el = this.app.renderer.domElement;
    let drag = null;
    const pts = new Map();   // doigts posés (pincement = zoom vers le centre de la pièce)
    const zoom = (f) => {
      const fd = this.fitDist || 10;
      this.orbit.dist = clamp(this.orbit.dist * f, Math.max(0.6, fd * 0.4), Math.max(30, fd * 3));
      this.userZoom = true; this.tw = null;
    };
    el.addEventListener('pointerdown', (e) => {
      if (this.app.mode !== 'explore') return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      drag = pts.size === 1 ? { x: e.clientX, y: e.clientY, moved: 0 } : null;
    });
    window.addEventListener('pointermove', (e) => {
      if (this.app.mode !== 'explore') return;
      if (pts.has(e.pointerId) && pts.size === 2) {
        const [a, b] = [...pts.values()], d0 = Math.hypot(a.x - b.x, a.y - b.y);
        pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
        const [c, d] = [...pts.values()], d1 = Math.hypot(c.x - d.x, c.y - d.y);
        if (d0 > 10 && d1 > 10) zoom(d0 / d1);
        return;
      }
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      drag.moved += Math.abs(dx) + Math.abs(dy);
      drag.x = e.clientX; drag.y = e.clientY;
      if (drag.moved > 3) this.tw = null;
      this.orbit.yaw -= dx * 0.006; this.orbit.pitch = clamp(this.orbit.pitch + dy * 0.005, -0.6, 1.35);
    });
    const up = (e) => {
      pts.delete(e.pointerId);
      const touchQ = this.quiz && this.quiz.touch && this.quiz.answered !== this.quiz.k;
      if (drag && drag.moved < 6 && this.app.mode === 'explore' && (!this.quiz || touchQ) && e.type === 'pointerup') this.pick(e);
      drag = null;
    };
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    el.addEventListener('wheel', (e) => { if (this.app.mode !== 'explore') return; zoom(e.deltaY > 0 ? 1.1 : 0.9); }, { passive: true });
  }
  pick(e) {
    const app = this.app;
    const fr = document.body.classList.contains('xp-catalog') ? $('#xp-view').getBoundingClientRect() : { left: 0, top: 0, width: innerWidth, height: innerHeight };
    const m = new THREE.Vector2(((e.clientX - fr.left) / fr.width) * 2 - 1, -((e.clientY - fr.top) / fr.height) * 2 + 1);
    if (Math.abs(m.x) > 1 || Math.abs(m.y) > 1) return;
    const rc = new THREE.Raycaster();
    rc.setFromCamera(m, app.camera);
    const meshes = []; const owner = new Map();
    for (const [id, list] of Object.entries(app.machine.parts)) for (const o of list) { meshes.push(o); owner.set(o, id); }
    // à travers une vitre : la pièce derrière le verre (la manette dans la cabine) ; sinon la vitre elle-même
    const hits = rc.intersectObjects(meshes, false), glass = (h) => h.object.material && h.object.material.transparent && h.object.material.opacity < 0.5;
    const inside = hits.find((h) => !glass(h));
    const hit = inside && (!hits[0] || inside.distance - hits[0].distance < 1.6) ? inside : hits[0];   // derrière la vitre : dans la cabine seulement
    if (!hit) return;
    const id = owner.get(hit.object);
    const i = PARTS.findIndex((p) => p.id === id);
    if (this.quiz && this.quiz.touch) { if (i >= 0) this.touchAnswer(i); return; }
    if (i >= 0) { if (this.filter === 'key' && !PARTS[i].s) this.setFilter('all'); this.select(i); this.say(); }
  }

  // mouvements du chargeur : animation de la pièce choisie, ou boutons maintenus
  animate(dt) {
    const P = this.pose, R = { lift: [0, 1], curl: [-0.85, 0.7], steer: [-0.7, 0.7] };
    let joy = null;   // inclinaison de la manette imposée par l'animation « cmd » (sinon : selon le mouvement)
    if (this.hold) this.poseGoal = this.animNext = null;
    if (this.poseGoal) {
      // vers la pose de la pièce, en même temps que la caméra (environ 0,8 s)
      this.poseT = Math.min(1, this.poseT + dt / 0.8);
      const e = ease(this.poseT);
      for (const k of ['lift', 'curl', 'steer']) P[k] = this.poseFrom[k] + (this.poseGoal[k] - this.poseFrom[k]) * e;
      if (this.poseT >= 1) { this.poseGoal = null; if (this.animNext) { this.anim = this.animNext; this.animNext = null; } }
    } else if (this.hold) {
      const [k, sg] = { up: ['lift', 1], down: ['lift', -1], curlIn: ['curl', 1], curlOut: ['curl', -1], left: ['steer', 1], right: ['steer', -1] }[this.hold];
      const v = { lift: 0.28, curl: 0.7, steer: 0.45 }[k];
      P[k] = clamp(P[k] + sg * v * dt, R[k][0], R[k][1]);
    } else if (this.anim) {
      const A = this.anim; A.t += dt;
      const w = (Math.sin(A.t * 0.9 - Math.PI / 2) + 1) / 2;   // 0, puis 1, puis 0 : lentement
      if (A.kind === 'lift') { P.lift = 0.08 + 0.85 * w; P.curl = 0.25 + 0.2 * w; }
      if (A.kind === 'curl') { P.lift = 0.45; P.curl = 0.55 - 1.3 * w; }
      if (A.kind === 'steer') P.steer = A.base !== undefined ? A.base + Math.sin(A.t * 0.7) * 0.2 : Math.sin(A.t * 0.7) * 0.68;
      if (A.kind === 'cmd') { const c = cmdPose(A.t); P.lift = c.lift; P.curl = c.curl; joy = c.joy; }
    }
    this.app.machine.joyCmd = joy;
    this.app.machine.update(P, this.app.clock.elapsedTime);
    if (this.app.machine.articulateInPlace) this.app.machine.articulateInPlace(P.steer);
    const warn = document.getElementById('mv-warn');
    if (warn) warn.classList.toggle('hidden', Math.abs(P.steer) < 0.05);
  }

  update(dt) {
    // saut immédiat (tests, captures) : la machine prend aussi la pose de la pièce
    if (this.snap && this.poseGoal) { this.pose = { ...this.poseGoal }; this.poseGoal = null; if (this.animNext) { this.anim = this.animNext; this.animNext = null; } }
    this.animate(dt);
    const c = this.cam, o = this.orbit, cam = this.app.camera;
    this.layoutCatalog();
    this.fitMoves();
    this.fitHelp();
    // zone visible (panneaux, cadre) : la vue est recalculée si sa taille change
    const Z = this.zone();
    const key = `${Math.round(Z.w)}x${Math.round(Z.h)}x${Math.round(Z.W)}x${Math.round(Z.H)}`;
    if (key !== this.zoneKey && !this.userZoom) this.refit(false);
    if (this.snap) { this.tw = null; c.yaw = o.yaw; c.pitch = o.pitch; c.dist = o.dist; c.target.copy(o.target); }
    this.snap = false;
    let dy = o.yaw - c.yaw;
    while (dy > Math.PI) dy -= 2 * Math.PI;
    while (dy < -Math.PI) dy += 2 * Math.PI;
    if (this.tw) {
      // déplacement en douceur vers la pièce choisie (environ 0,8 s)
      const T = this.tw, F = T.from;
      T.t = Math.min(1, T.t + dt / T.dur);
      const e = ease(T.t);
      let fy = o.yaw - F.yaw;
      while (fy > Math.PI) fy -= 2 * Math.PI;
      while (fy < -Math.PI) fy += 2 * Math.PI;
      c.yaw = F.yaw + fy * e; c.pitch = F.pitch + (o.pitch - F.pitch) * e;
      c.dist = Math.exp(Math.log(F.dist) + (Math.log(o.dist) - Math.log(F.dist)) * e);
      c.target.lerpVectors(F.target, o.target, e);
      if (T.t >= 1) this.tw = null;
    } else {
      const k = Math.min(1, dt * 10);
      c.yaw += dy * k; c.pitch += (o.pitch - c.pitch) * k; c.dist += (o.dist - c.dist) * k;
      c.target.lerp(o.target, k);
    }
    if (document.body.classList.contains('xp-catalog')) {
      const r = $('#xp-view').getBoundingClientRect();
      if (r.height > 0) cam.aspect = r.width / r.height;
    } else cam.aspect = innerWidth / innerHeight;
    decaler(cam, Z);   // le centre de rotation est au centre de la zone visible
    cam.updateProjectionMatrix();
    const t = c.target;
    cam.position.set(t.x + Math.sin(c.yaw) * Math.cos(c.pitch) * c.dist, Math.max(0.3, t.y + Math.sin(c.pitch) * c.dist), t.z + Math.cos(c.yaw) * Math.cos(c.pitch) * c.dist);
    cam.lookAt(t);
    cam.updateMatrixWorld();
    // étiquette flottante au-dessus de la pièce
    const lab = $('#xp-label');
    if (this.idx < 0 || this.hideLabel) { lab.style.display = 'none'; return; }
    const crane = this.app.machine, id = PARTS[this.idx].id;
    const box = crane.bounds(id);
    if (box.isEmpty()) return;
    const ctr = box.getCenter(new THREE.Vector3());
    const p = new THREE.Vector3(ctr.x, box.max.y, ctr.z).project(cam);
    const fr = document.body.classList.contains('xp-catalog') ? $('#xp-view').getBoundingClientRect() : { left: 0, top: 0, width: innerWidth, height: innerHeight };
    lab.style.left = `${fr.left + (p.x * 0.5 + 0.5) * fr.width}px`;
    lab.style.top = `${fr.top + (-p.y * 0.5 + 0.5) * fr.height}px`;
    lab.style.display = p.z < 1 && Math.abs(p.x) < 0.98 && Math.abs(p.y) < 0.98 ? 'block' : 'none';
  }
}
