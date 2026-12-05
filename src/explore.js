// Étape 2 : le chargeur sur roues en 3D, pièce par pièce. Liste des pièces regroupées par partie, filtre
// « ★ Essentielles / Toutes », pièce mise en évidence (teinte lumineuse) et nommée, caméra qui s'y place,
// fiche (à quoi elle sert + règle de sécurité). Sur grand écran : catalogue (index | fiche | vue encadrée).
// Quiz en classe : « nommer la pièce » (4 choix).
import * as THREE from 'three';
import { PARTS, PART_GROUPS, stepOf } from './data.js';
import { direction, zoneVisible, decaler, distanceCadre, masquage, pointsDe } from './cadrage.js';

const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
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
const FIXE = new Set(['chassisAv', 'chassisAr']);
const VIEWS = { iso: [0.9, 0.3], cote: [0, 0.08], gauche: [Math.PI, 0.08], face: [Math.PI / 2, 0.1], arriere: [-Math.PI / 2, 0.15], dessus: [0.0001, 1.3] };
const shuffle = (a) => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
const INTRO = [
  "Le chargeur sur roues creuse, ramasse, transporte et charge des matériaux : gravier, sable, terre, neige, pierre concassée.",
  "Le modèle présenté est un **chargeur articulé d'environ 18 t**, avec un godet de **3,1 m³**. Le **châssis avant** porte le bras et le godet. Le **châssis arrière** porte la cabine, le moteur et le contrepoids.",
  "Le chargeur fait **3 mouvements de travail** : le **levage** du bras, le **cavage** du godet (vers l'arrière ou vers l'avant) et l'**articulation** pour tourner.",
  "Les boutons sous la vue font bouger le bras, le godet et l'articulation. Observez les vérins pendant le mouvement.",
];
export const partVoice = (p) => `${p.n}. ${p.d} ${p.r}`;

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
    });
    $('#xp-foot').addEventListener('click', (e) => {
      const a = e.target.closest('[data-act]');
      if (a && a.dataset.act === 'xp-prev') this.step(-1);
      if (a && a.dataset.act === 'xp-next') this.step(1);
    });
    $$('#xp-view [data-view]').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); this.setView(b.dataset.view); }));
    // commandes de mouvement : maintenir le bouton
    $$('#xp-moves [data-mv]').forEach((b) => {
      const stop = () => { this.hold = null; b.classList.remove('on'); };
      b.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); this.anim = null; this.hold = b.dataset.mv; b.classList.add('on'); try { b.setPointerCapture(e.pointerId); } catch (x) { /* */ } });
      for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(ev, stop);
    });
    $$('[data-act="xp-all"]').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); this.overview(); }));
    const rs = $('#xp-moves [data-act="xp-pose"]');
    if (rs) rs.addEventListener('click', (e) => { e.stopPropagation(); this.anim = null; this.pose = { lift: 0.08, curl: 0.25, steer: 0 }; });
  }

  // numéro de référence et ordre de la liste (par partie)
  buildList() {
    const nKey = PARTS.filter((p) => p.s).length;
    this.ref = new Map();
    let rn = 0;
    PART_GROUPS.forEach((g, gi) => PARTS.forEach((p, i) => { if (p.g === gi) this.ref.set(i, String(++rn).padStart(2, '0')); }));
    let html = `<div class="xp-guide">
      <p class="xp-goal"><b>Objectif :</b> ${esc(stepOf('discover').lead.replace(/^Objectif : /, ''))}</p>
      <ol class="xp-steps"><li>Commencez par les pièces <span class="star">★</span> <b>essentielles</b>.</li><li>Choisissez une pièce : elle <b>s'allume</b> sur le chargeur.</li><li>Lisez <b>à quoi elle sert</b> et sa <b>règle de sécurité</b>.</li></ol></div>
      <div class="xp-filter" role="group" aria-label="Pièces affichées"><button data-filter="key"><span class="star">★</span> Essentielles <small>${nKey}</small></button><button data-filter="all">Toutes <small>${PARTS.length}</small></button></div>`;
    PART_GROUPS.forEach((cat, gi) => {
      const items = PARTS.map((p, i) => [p, i]).filter(([p]) => p.g === gi);
      html += `<section class="xp-sec${items.some(([p]) => p.s) ? ' has-key' : ''}" data-cat="${gi}"><div class="xp-cat"><span>${esc(cat)}</span><span class="xp-cat-n"></span></div>`;
      for (const [p, i] of items) html += `<button class="xp-item${p.s ? ' key' : ''}${this.seen.has(p.id) ? ' seen' : ''}" data-part="${i}"><span class="xp-star">${p.s ? '<span class="star" title="Pièce essentielle">★</span>' : ''}</span><span class="xp-nm"><span class="xp-ref">${this.ref.get(i)}</span>${esc(p.n)}</span><span class="xp-ck" aria-label="vue">✔</span></button>`;
      html += '</section>';
    });
    $('#xp-list').innerHTML = html;
    $('#xp-list').addEventListener('click', (e) => {
      const f = e.target.closest('[data-filter]');
      if (f) { this.setFilter(f.dataset.filter); return; }
      const b = e.target.closest('[data-part]');
      if (b) { this.select(+b.dataset.part); this.say(); }
    });
    this.setFilter(this.filter, true);
  }

  setFilter(f, silent = false) {
    this.filter = f;
    if (!silent) this.app.store.set('partsFilter', f);
    $('#xp-list').classList.toggle('only-key', f === 'key');
    $$('.xp-filter [data-filter]').forEach((b) => { const on = b.dataset.filter === f; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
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
    this.say();
  }
  syncProgress() {
    const key = PARTS.filter((p) => p.s), seenKey = key.filter((p) => this.seen.has(p.id)).length;
    $('#xp-prog-txt').innerHTML = `<span class="star">★</span> <b>${seenKey} / ${key.length}</b> essentielles vues · ${this.seen.size} / ${PARTS.length} en tout`;
    $('#xp-bar').style.width = `${(seenKey / key.length) * 100}%`;
    $$('.xp-sec').forEach((sec) => {
      const items = PARTS.filter((p) => p.g === +sec.dataset.cat && (this.filter !== 'key' || p.s));
      const n = items.filter((p) => this.seen.has(p.id)).length;
      const el = sec.querySelector('.xp-cat-n');
      el.textContent = `${n} / ${items.length}`; el.classList.toggle('done', n === items.length && n > 0);
    });
    const o = this.order(), k = o.indexOf(this.idx);
    $('#xp-count').textContent = k >= 0 ? `${k + 1} / ${o.length}` : `– / ${o.length}`;
  }
  allKeySeen() { return PARTS.every((p) => !p.s || this.seen.has(p.id)); }

  start(partId = null) {
    const app = this.app;
    this.quiz = null;
    document.body.classList.remove('xp-quiz');
    app.mode = 'explore';
    app.showScreen(null);
    $('#explore').classList.remove('hidden');
    this.snap = true;
    this.layoutKey = null;
    if (partId === null) { this.overview(); return; }
    this.select(Math.max(0, PARTS.findIndex((p) => p.id === partId)));
  }
  exit(tab) {
    const app = this.app;
    app.closeQuizInvite();
    $('#explore').classList.add('hidden');
    document.body.classList.remove('xp-catalog', 'xp-quiz');
    $('#xp-label').style.display = 'none';
    app.machine.highlight(null);
    this.idx = -1;
    this.tw = null;
    this.unghost();
    app.camera.clearViewOffset();
    app.mode = 'menu';
    app.showScreen('#menu');
    if (tab) app.selectTab(tab);
  }
  catalog() { return !document.body.classList.contains('xp-quiz') && !document.body.classList.contains('mobile') && window.innerWidth > 1000; }

  overview() {
    this.idx = -1;
    this.userZoom = false;
    this.app.machine.highlight(null);
    this.viewMode = 'iso';
    this.refit(true);
    $('#xp-label').style.display = 'none';
    $$('.xp-detail').forEach((d) => d.remove());
    $$('.xp-item').forEach((b) => b.classList.remove('active'));
    this.syncProgress();
    if (this.catalog()) { this.viewMode = 'iso'; this.syncViewBtns(); this.fillSheet(); }
  }

  select(i) {
    this.hideLabel = false;
    this.userZoom = false;
    const n = PARTS.length;
    this.idx = (i + n) % n;
    const p = PARTS[this.idx], crane = this.app.machine;
    this.anim = p.anim ? { kind: p.anim, t: 0 } : null;
    this.pose = p.anim === 'curl' ? { lift: 0.45, curl: 0.55, steer: 0 } : { lift: 0.08, curl: 0.25, steer: 0 };   // début du mouvement montré
    crane.update(this.pose, 0);
    crane.highlight(p.id);
    // vue « à hauteur de personne » sur la pièce (vue d'ensemble pour le chargeur entier)
    this.viewMode = p.id === 'chargeur' ? 'iso' : 'proche';
    this.layoutCatalog();
    this.refit(true);
    $('#xp-label').textContent = p.n;
    $$('.xp-detail').forEach((d) => d.remove());
    $$('.xp-item').forEach((b) => b.classList.toggle('active', +b.dataset.part === this.idx));
    if (!document.body.classList.contains('xp-quiz')) this.markSeen(p);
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
      d.innerHTML = `<h4>À quoi ça sert</h4><p>${md(p.d)}</p><div class="xp-safe"><h4>⚠ Sécurité</h4><p>${md(p.r)}</p></div>`;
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
    const meshes = [], own = new Set();
    m.root.traverse((x) => { if (x.isMesh && x.visible && !x.userData.ghost) meshes.push(x); });
    (m.parts[id] || []).forEach((x) => x.traverse((y) => own.add(y)));
    return { id, zone: Z, x: (p.x * 0.5 + 0.5) * Z.W, y: (-p.y * 0.5 + 0.5) * Z.H, vis: id === 'chargeur' ? 1 : masquage(cam.position, pointsDe(m.parts[id] || []), meshes, own) };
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
    const poses = { lift: [{ lift: 0.08, curl: 0.25, steer: 0 }, { lift: 0.93, curl: 0.45, steer: 0 }], curl: [{ lift: 0.45, curl: 0.55, steer: 0 }, { lift: 0.45, curl: -0.75, steer: 0 }], steer: [{ lift: 0.08, curl: 0.25, steer: 0.68 }, { lift: 0.08, curl: 0.25, steer: -0.68 }] }[p && p.anim] || [];
    const box = poses.length ? new THREE.Box3() : m.bounds(id).clone();
    if (poses.length) {
      for (const q of poses) { m.update(q, 0); m.root.updateMatrixWorld(true); box.union(m.bounds(id)); }
      m.update(this.pose, 0); m.root.updateMatrixWorld(true);
    }
    return box;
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
    const app = this.app, m = app.machine, cam = app.camera;
    if (!m) return;
    this.unghost();
    m.root.updateMatrixWorld(true);
    const id = this.idx < 0 ? 'chargeur' : PARTS[this.idx].id;
    const Z = this.zone(), box = this.partBox(id), c = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3()).length();
    const whole = id === 'chargeur';
    const fill = whole ? 0.78 : clamp(0.36 + 0.05 * size, 0.38, 0.6);
    const minD = whole ? 4 : 1.8;   // 1,8 m au moins : la pièce garde son contexte
    const o = this.orbit;
    let yaw, pitch, d;
    if (this.viewMode !== 'proche' || whole) {
      [yaw, pitch] = VIEWS[this.viewMode] || VIEWS.iso;
      d = Math.max(minD, distanceCadre(cam, box, c, direction(yaw, pitch), Z, fill));
    } else {
      const meshes = [], own = new Set();
      m.root.traverse((x) => { if (x.isMesh && x.visible) meshes.push(x); });
      (m.parts[id] || []).forEach((x) => x.traverse((y) => own.add(y)));
      const pts = pointsDe(m.parts[id] || []);
      const base = PREF_YAW[id] ?? (c.x > 1 ? 1.1 : c.x < -2 ? -1.9 : c.z < -0.4 ? 2.5 : 0.7);
      let best = null;
      // hauteur des yeux debout, puis accroupi (pièce basse cachée sous la machine), puis plus haut (pièce cachée par le dessus)
      search: for (const pf of FIXE.has(id) ? [null] : [null, 0.03, 0.6, 0.95]) {
        for (const off of FIXE.has(id) ? [0] : [0, 0.45, -0.45, 0.9, -0.9, 1.4, -1.4, 2.1, -2.1, Math.PI]) {
          const y = base + off;
          let p = pf === null ? 0.25 : pf, dd = minD;
          for (let it = 0; it < 3; it++) {
            dd = Math.max(minD, distanceCadre(cam, box, c, direction(y, p), Z, fill));
            if (pf === null) p = clamp(Math.asin(clamp((Math.max(1.6, c.y + 0.25 * dd) - c.y) / dd, -1, 1)), -0.15, 0.9);
          }
          const pos = c.clone().addScaledVector(direction(y, p), dd);
          if (pos.y < 0.3) continue;
          const vis = masquage(pos, pts, meshes, own);
          const score = vis - (pf === null ? 0 : 0.12) - 0.04 * Math.abs(off);   // préférées : hauteur des yeux, angle prévu
          if (!best || score > best.score + 1e-6) best = { y, p, dd, vis, score };
          if (vis >= 0.75) break search;
        }
      }
      ({ y: yaw, p: pitch, dd: d } = best);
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

  // Catalogue : index | fiche + vue encadrée ; sécurité en bas, sur toute la largeur
  layoutCatalog() {
    const on = this.app.mode === 'explore' && this.catalog();
    document.body.classList.toggle('xp-catalog', on);
    if (!on) { if (this.layoutKey) { $('#xp-moves').removeAttribute('style'); this.layoutKey = null; } return; }
    const W = window.innerWidth, H = window.innerHeight, g = 12;
    const navR = this.app.navWidth();
    const key = `${W}x${H}x${navR}`;
    if (key === this.layoutKey) return;
    this.layoutKey = key;
    const x0 = navR + g, listW = clamp(W * 0.19, 290, 380), x1 = x0 + listW + g, rest = W - x1 - g;
    const viewW = Math.round(rest * 0.6), sheetW = rest - viewW - g, topH = Math.round((H - 3 * g) * 0.74);
    const put = (sel, l, t, w, h) => Object.assign($(sel).style, { left: `${l}px`, top: `${t}px`, width: `${w}px`, height: `${h}px` });
    put('#xp-right', x0, g, listW, H - 2 * g);
    put('#xp-sheet', x1, g, sheetW, topH);
    put('#xp-view', x1 + sheetW + g, g, viewW, topH);
    put('#xp-foot', x1, 2 * g + topH, rest, H - 3 * g - topH);
    Object.assign($('#xp-moves').style, { left: `${x1 + sheetW + g + viewW / 2}px`, top: `${g + topH - 10}px`, bottom: 'auto', transform: 'translate(-50%, -100%)', maxWidth: `${viewW - 20}px` });
  }

  fillSheet() {
    const sh = $('#xp-sheet'), ft = $('#xp-foot');
    const p = PARTS[this.idx];
    const nav = `<div class="xs-nav"><button data-act="xp-prev">◀ Précédente</button><span>${esc($('#xp-count').textContent)}</span><button data-act="xp-next" class="primary">Suivante ▶</button></div>`;
    if (!p) {
      sh.innerHTML = `<div class="xs-ref">Catalogue des pièces</div><h2>Le chargeur sur roues articulé</h2>${INTRO.slice(0, 2).map((t) => `<p>${md(t)}</p>`).join('')}`;
      ft.innerHTML = `<div class="xs-row"><div class="xs-text"><h4>Présentation</h4>${INTRO.slice(2).map((t) => `<p>${md(t)}</p>`).join('')}<p>Choisissez une pièce dans l'index. La pièce s'éclaire sur le chargeur.</p></div>${nav}</div>`;
      return;
    }
    sh.innerHTML = `<div class="xs-ref">Réf. ${this.ref.get(this.idx)} · ${esc(PART_GROUPS[p.g])}${p.s ? ' · <span class="star">★</span> Pièce essentielle' : ''}</div>
      <h2>${esc(p.n)}</h2><h4>Fonction</h4><p>${md(p.d)}</p>`;
    ft.innerHTML = `<div class="xs-row"><div class="xs-text xs-safe"><h4>⚠ Sécurité</h4><p>${md(p.r)}</p></div>${nav}</div>`;
  }

  // ---------------------------------------------------------- quiz « nommer la pièce »
  startQuiz() {
    const app = this.app;
    app.closeQuizInvite();
    document.body.classList.add('xp-quiz');
    document.body.classList.remove('xp-catalog');
    this.layoutKey = null;
    const pool = shuffle(PARTS.filter((p) => p.s && p.id !== 'chargeur')).slice(0, 10);
    this.quiz = { pool, k: 0, good: 0 };
    this.askQuiz();
  }
  askQuiz() {
    const Q = this.quiz;
    if (Q.k >= Q.pool.length) {
      const pct = Math.round((Q.good / Q.pool.length) * 100);
      if (pct >= 80) this.app.progressSet('partsQuiz');
      $('#xq-body').innerHTML = `<div class="xq-head">Quiz en classe · Identification des pièces</div>
        <h2>Résultat de la classe</h2><div class="rep-score">${Q.good}<small> / ${Q.pool.length}</small></div>
        <p class="quiz-verdict ${pct >= 80 ? 'good' : 'bad'}">${pct >= 80 ? '✔ Objectif atteint' : '↺ Objectif pas encore atteint'} (${pct} %).</p>
        <div class="modal-actions"><button id="xq-again">Recommencer</button><button id="xq-end" class="primary">Terminer</button></div>`;
      $('#xq-again').onclick = () => this.startQuiz();
      $('#xq-end').onclick = () => { this.quiz = null; document.body.classList.remove('xp-quiz'); this.layoutKey = null; this.overview(); };
      return;
    }
    const p = Q.pool[Q.k];
    this.select(PARTS.indexOf(p));
    $('#xp-label').style.display = 'none';
    this.hideLabel = true;
    const opts = shuffle([p, ...shuffle(PARTS.filter((x) => x !== p && x.id !== 'chargeur')).slice(0, 3)]);
    $('#xq-body').innerHTML = `<div class="xq-head">Quiz en classe · Question ${Q.k + 1} / ${Q.pool.length} · Score : ${Q.good}</div>
      <p class="xq-q">Quelle est la pièce allumée en bleu&nbsp;?</p>
      <div class="xq-opts quiz-a">${opts.map((o) => `<button data-xq="${PARTS.indexOf(o)}">${esc(o.n)}</button>`).join('')}</div><div id="xq-fb"></div>`;
    $$('#xq-body [data-xq]').forEach((b) => b.addEventListener('click', () => {
      if (Q.answered === Q.k) return;
      Q.answered = Q.k;
      const ok = +b.dataset.xq === PARTS.indexOf(p);
      if (ok) Q.good++;
      $$('#xq-body [data-xq]').forEach((x) => { if (+x.dataset.xq === PARTS.indexOf(p)) x.classList.add('right'); });
      if (!ok) b.classList.add('wrong');
      $('#xq-body .xq-opts').classList.add('answered');
      this.hideLabel = false;
      $('#xq-fb').innerHTML = `<div class="quiz-e">${ok ? '<b class="good">Bonne réponse.</b>' : `<b class="bad">C'est : ${esc(p.n)}.</b>`} ${md(p.d)}</div>
        <div class="modal-actions"><button class="primary" id="xq-next">Suivante ▶</button></div>`;
      $('#xq-next').onclick = () => { Q.k++; this.askQuiz(); };
    }));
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
      if (drag && drag.moved < 6 && this.app.mode === 'explore' && !this.quiz && e.type === 'pointerup') this.pick(e);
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
    const hit = rc.intersectObjects(meshes, false)[0];
    if (!hit) return;
    const id = owner.get(hit.object);
    const i = PARTS.findIndex((p) => p.id === id);
    if (i >= 0) { if (this.filter === 'key' && !PARTS[i].s) this.setFilter('all'); this.select(i); this.say(); }
  }

  // mouvements du chargeur : animation de la pièce choisie, ou boutons maintenus
  animate(dt) {
    const P = this.pose, R = { lift: [0, 1], curl: [-0.85, 0.7], steer: [-0.7, 0.7] };
    if (this.hold) {
      const [k, sg] = { up: ['lift', 1], down: ['lift', -1], curlIn: ['curl', 1], curlOut: ['curl', -1], left: ['steer', 1], right: ['steer', -1] }[this.hold];
      const v = { lift: 0.28, curl: 0.7, steer: 0.45 }[k];
      P[k] = clamp(P[k] + sg * v * dt, R[k][0], R[k][1]);
    } else if (this.anim) {
      const A = this.anim; A.t += dt;
      const w = (Math.sin(A.t * 0.9 - Math.PI / 2) + 1) / 2;   // 0, puis 1, puis 0 : lentement
      if (A.kind === 'lift') { P.lift = 0.08 + 0.85 * w; P.curl = 0.25 + 0.2 * w; }
      if (A.kind === 'curl') { P.lift = 0.45; P.curl = 0.55 - 1.3 * w; }
      if (A.kind === 'steer') P.steer = Math.sin(A.t * 0.7) * 0.68;
    }
    this.app.machine.update(P, this.app.clock.elapsedTime);
  }

  update(dt) {
    this.animate(dt);
    const c = this.cam, o = this.orbit, cam = this.app.camera;
    this.layoutCatalog();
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
