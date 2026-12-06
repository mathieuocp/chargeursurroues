// Pratique · Conduite libre : simulateur du chargeur sur roues dans une cour de gravier.
// - sim-yard.js : la cour (tas qui se creuse, aire de dépôt, camion, cônes) ;
// - sim-physics.js : direction articulée, traction, bras et godet, remplissage, stabilité ;
// - sim-input.js : clavier, manette, commandes à l'écran (boutons et manche du godet).
// Ce module relie le tout : pas fixe de 1/120 s, caméras (arrière, cabine, dessus), tableau de bord,
// tableau Équilibre, missions, messages, pause, niveaux (Initiation, Normal), renversement.
//
// Messages : un seul emplacement, un message à la fois. Un conseil (faute mineure) s'affiche une seule fois
// par parcours ; ensuite il est compté en silence (« ×n » dans le bilan de la pause). Les dangers du moment
// (virage trop rapide, basculement, contact) s'affichent chaque fois. Sur écran tactile, pas de nom de touche.
import * as THREE from 'three';
import { Yard, DENSITY } from './sim-yard.js';
import { LoaderSim } from './sim-physics.js';
import { SimInput } from './sim-input.js';
import { DRIVE_KEYS, DRIVE_TOUCH, DRIVE_MISSIONS } from './data.js';

const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const nf = (n, d = 1) => n.toLocaleString('fr-CA', { minimumFractionDigits: d, maximumFractionDigits: d });
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s) % 60).padStart(2, '0')}`;
const STEP = 1 / 120;
const CAMS = [['chase', 'Arrière'], ['cab', 'Cabine'], ['top', 'Dessus']];
const GEAR_NAME = { AV: 'Marche avant', N: 'Point mort', AR: 'Marche arrière' };
const LEVEL_NAME = { initiation: 'Initiation', normal: 'Normal' };
// noms des commandes selon l'appareil : {B} ceinture, {P} frein de stationnement, {E} marche avant,
// {Q} marche arrière, {R} lever le bras, {T} caver, {Esc} pause. Sur écran tactile : aucun nom de touche.
const KEYS = {
  kb: { B: '(B)', P: '(P)', E: '(E)', Q: '(Q)', R: '(R)', T: '(T)', Esc: '(Échap)' },
  pad: { B: '(bouton droit, B)', P: '(bouton gauche, X)', E: '(bouton supérieur droit, RB)', Q: '(bouton supérieur gauche, LB)', R: '(manche droit tiré)', T: '(manche droit à gauche)', Esc: '(bouton Menu ☰)' },
  touch: {},
};
// dangers du moment : affichés chaque fois (avec un délai), comptés dans le bilan
const DANGER = /^(turn-fast|front|hit-|bucket-|park-moving|reverse-moving)/;
// fautes graves (bilan) : contacts avec le camion ou les blocs, cônes renversés ; le renversement arrête le parcours
const GRAVE = /^(hit-truck|hit-block|bucket-|cone)/;
const PRIO = { bad: 3, warn: 2, good: 2, info: 1 };

// tableau des commandes (clavier et manette) : aide-mémoire de la conduite et page Pratique
export function driveKeysHTML() {
  const rows = DRIVE_KEYS.map(([k, p, a]) => `<tr><td>${k.split(/(, | ou | · )/).map((x) => (/^(, | ou | · )$/.test(x) ? esc(x) : `<kbd>${esc(x)}</kbd>`)).join('')}</td><td>${esc(p)}</td><td>${esc(a)}</td></tr>`).join('');
  return '<tr><th>Clavier</th><th>Manette</th><th>Action</th></tr>' + rows;
}
export function driveTouchHTML() {
  return '<tr><th>À l\'écran</th><th>Action</th></tr>' + DRIVE_TOUCH.map(([k, a]) => `<tr><td><b>${esc(k)}</b></td><td>${esc(a)}</td></tr>`).join('');
}

export class Drive {
  constructor(app) {
    this.app = app;
    this.yard = new Yard(app.scene);
    this.sim = new LoaderSim(this.yard);
    this.sim.maxKmh = +(app.settings && app.settings.maxKmh) || 13;   // vitesse maximale du rapport 2 (Outils)
    this.input = new SimInput();
    this.cam = 0;
    this.msgT = {};
    this.acc = 0;
    this.time = 0;
    this.camState = null;
    this.grains = [];
    this.faults = {}; this.shown = {}; this.missionsDone = {}; this.mission = 0;
    this.level = app.store.get('driveLevel', 'initiation') === 'normal' ? 'normal' : 'initiation';
    this.sim.setLevel(this.level);
    this.input.onAction((a) => this.action(a));
    $('#drive').addEventListener('click', (e) => {
      const b = e.target.closest('[data-dact]');
      if (!b) return;
      this.action(b.dataset.dact);
      b.blur();   // Entrée ne relance pas l'action du dernier bouton touché
    });
    const rh = $('#rotate-hint [data-rh="quit"]'); if (rh) rh.addEventListener('click', () => { if (this.app.mode === 'drive') this.exit(); });
    this.input.bindHolds($('#dr-pad'));
    this.input.bindStick($('#dp-stick'));
    $('#dr-help-t').innerHTML = driveKeysHTML();
    $('#dr-help-touch').innerHTML = driveTouchHTML();
    $('#dr-mis').innerHTML = DRIVE_MISSIONS.map((m) => `<li data-m="${m.id}">${esc(m.t)}</li>`).join('');
    $('#dr-mis-of').textContent = String(DRIVE_MISSIONS.length);
  }

  // ------------------------------------------------------------- entrer / sortir
  start() {
    const app = this.app;
    app.closeQuizInvite && app.closeQuizInvite();
    if (app.mode === 'explore') app.explorer.exit(null);
    app.narrator.stop();
    app.mode = 'drive';
    app.showScreen(null);
    $('#drive').classList.remove('hidden');
    app.site.visible = false;
    this.yard.g.visible = true;
    this.input.active = true;
    this.input.reset();
    if (document.body.classList.contains('touch')) this.input.lastDevice = 'tactile';
    this.restart();
    this.camState = null;
  }
  exit() {
    const app = this.app, m = app.machine;
    this.input.active = false;
    this.paused = false;
    $('#drive').classList.add('hidden');
    $('#dr-pause').classList.add('hidden');
    $('#dr-help').classList.add('hidden');
    $('#dr-msgs').innerHTML = '';
    this.yard.g.visible = false;
    app.site.visible = true;
    m.root.position.set(0, 0, 0); m.root.rotation.set(0, 0, 0); m.setFill(0);
    m.update({ lift: 0.08, curl: 0.25, steer: 0 }, 0);
    app.camera.up.set(0, 1, 0); app.camera.fov = 45; app.camera.near = 0.05; app.camera.updateProjectionMatrix();
    this.clearGrains();
    app.backToMenu('drive');
  }
  restart() {
    this.sim.reset();
    this.sim.setLevel(this.level);
    this.yard.reset();
    this.time = 0; this.acc = 0;
    this.msgT = {};
    this.faults = {};        // id → { n, text, grave }
    this.shown = {};         // conseils déjà affichés pendant ce parcours
    this.msg = null;
    this.mission = 0;
    this.missionsDone = {};
    this.truckFullT = null;
    this.dumpDist = undefined;
    this.paused = false;
    $('#dr-pause').classList.add('hidden');
    $('#dr-over').classList.add('hidden');
    $('#dr-msgs').innerHTML = '';
    this.app.machine.root.rotation.set(0, 0, 0);
    this.app.machine.root.rotation.order = 'YXZ';
    this.clearGrains();
    this.camState = null;
    this.syncMissions();
    this.syncLevel();
    this.sync(0);
    this.say('start', this.startText(), 'info', 0);
  }
  startText() {
    if (this.dev() === 'touch' && this.level === 'initiation') return 'Touchez « Prêt à rouler » : ceinture, frein de stationnement desserré, marche avant.';
    if (this.dev() === 'touch') return 'Bouclez la ceinture. Desserrez le frein de stationnement (P). Choisissez la marche avant (AV).';
    return 'Bouclez la ceinture {B}. Desserrez le frein de stationnement {P}. Choisissez la marche avant {E}.';
  }

  // appareil utilisé : clavier, manette ou écran tactile (pour nommer les commandes)
  dev() {
    const d = this.input.lastDevice;
    if (d === 'manette') return 'pad';
    if (d === 'tactile' || (d !== 'clavier' && document.body.classList.contains('touch'))) return 'touch';
    return 'kb';
  }
  keys(text) {
    const K = KEYS[this.dev()];
    return text.replace(/ ?\{(\w+)\}/g, (m, k) => (K[k] ? ' ' + K[k] : ''));
  }

  action(a) {
    const S = this.sim;
    if (this.app.mode !== 'drive') return;
    // pause : la manette navigue dans le menu (pavé directionnel ↑ ↓, bouton du bas (A) pour choisir)
    if (this.paused && !['pause', 'resume', 'esc', 'help', 'help-pause', 'restart', 'quit', 'pad-on', 'pad-off', 'mute'].includes(a) && !a.startsWith('level-')) {
      const btns = $$('#dr-pause button'), i = btns.indexOf(document.activeElement);
      if (a === 'range-2') btns[(i - 1 + btns.length) % btns.length].focus();
      else if (a === 'range-1') btns[(i + 1) % btns.length].focus();
      else if (a === 'horn' && i >= 0) btns[i].click();
      return;
    }
    switch (a) {
      case 'gear-AV': case 'gear-N': case 'gear-AR': this.setGear(a.slice(5)); break;
      case 'gear-up': this.setGear(S.gear === 'AR' ? 'N' : 'AV'); break;
      case 'gear-down': this.setGear(S.gear === 'AV' ? 'N' : 'AR'); break;
      case 'range-1': case 'range-2':
        if (this.level === 'initiation' && a === 'range-2') { this.say('range-ini', 'Niveau Initiation : rapport 1 seulement. Le niveau Normal se choisit dans la pause.', 'info', 4); break; }
        S.range = +a.slice(6); this.say('range', `Rapport ${S.range} : ${S.range === 1 ? 7 : (S.maxKmh || 13)} km/h au plus.`, 'info', 1); break;
      case 'park': S.park = !S.park; if (S.park && Math.abs(S.v) > 1) this.say('park-moving', 'Le frein de stationnement ne sert pas à freiner en marche. Utilisez le frein de service.', 'bad'); break;
      case 'belt': S.belt = !S.belt; break;
      case 'ready': S.belt = true; S.park = false; this.setGear('AV'); break;
      case 'camera': this.cam = (this.cam + 1) % CAMS.length; this.camState = null; break;
      case 'horn': this.beep(330, 0.35, 0.18); break;
      case 'help': $('#dr-help').classList.toggle('hidden'); break;
      case 'help-pause': this.setPause(false); $('#dr-help').classList.remove('hidden'); break;
      case 'pause': this.setPause(!this.paused); break;
      case 'resume': this.setPause(false); break;
      case 'esc':
        if (!$('#dr-help').classList.contains('hidden')) $('#dr-help').classList.add('hidden');
        else if (!$('#dr-over').classList.contains('hidden')) this.exit();
        else this.setPause(!this.paused);
        break;
      case 'level-initiation': case 'level-normal': this.setLevel(a.slice(6)); break;
      case 'restart': this.restart(); break;
      case 'quit': this.exit(); break;
      case 'mute': this.muted = !this.muted; this.say('mute', this.muted ? 'Son coupé.' : 'Son remis.', 'info', 0); break;
      case 'pad-on': this.say('pad', 'Manette connectée.', 'info', 0); break;
      case 'pad-off': this.input.reset(); this.setPause(true); this.say('pad', 'Manette débranchée : la conduite est en pause.', 'warn', 0); break;
      default: break;
    }
  }
  setGear(g) {
    const S = this.sim;
    if (g !== S.gear && g !== 'N' && S.gear !== 'N' && Math.abs(S.v) > 0.3) this.say('reverse-moving', 'Arrêtez le chargeur avant de changer de sens de marche.', 'bad');
    S.gear = g;
    if (g === 'AR') this.say('reverse', 'Marche arrière : regardez derrière vous et dans les rétroviseurs.', 'info');
  }
  setLevel(lv) {
    if (lv === this.level) return;
    this.level = lv;
    this.app.store.set('driveLevel', lv);
    this.sim.setLevel(lv);
    this.syncLevel();
    this.say('level', `Niveau ${LEVEL_NAME[lv]}.`, 'info', 0);
  }
  syncLevel() {
    $('#dr-level-chip').textContent = LEVEL_NAME[this.level];
    $$('#dr-pause [data-dact^="level-"]').forEach((b) => { const on = b.dataset.dact === 'level-' + this.level; b.classList.toggle('on', on); b.setAttribute('aria-checked', String(on)); });
    $('#drive').classList.toggle('lv-initiation', this.level === 'initiation');
  }

  // ------------------------------------------------------------- pause et bilan
  setPause(on) {
    if (on && this.sim.tip) return;
    this.paused = on;
    // pause : aucun son (le klaxon ou l'alarme de recul en cours se tait)
    if (this.ac) { try { if (on) this.ac.suspend(); else this.ac.resume(); } catch (e) { /* son indisponible */ } }
    $('#dr-pause').classList.toggle('hidden', !on);
    this.input.reset();
    if (on) {
      $('#dr-help').classList.add('hidden');
      $('#dr-pause-body').innerHTML = this.summaryHTML();
      this.syncLevel();
      const r = $('#dr-pause [data-dact="resume"]'); if (r) r.focus();
    }
  }
  summaryHTML() {
    const D = this.sim.delivered;
    const best = this.app.store.get('driveBest', null);
    const mis = DRIVE_MISSIONS.map((m) => `<li class="${this.missionsDone[m.id] ? 'ok' : ''}">${esc(m.t)}</li>`).join('');
    const F = Object.values(this.faults);
    const grave = F.filter((f) => f.grave), tips = F.filter((f) => !f.grave);
    const li = (f) => `<li>${esc(f.text)}${f.n > 1 ? ` <b>×${f.n}</b>` : ''}</li>`;
    return `<p class="dr-sum">Temps ${mmss(this.time)} · Camion ${nf(D.truck)} t · Aire ${nf(D.zone)} t · Échappé ${nf(D.spilt)} t${best ? ` · Meilleur temps pour remplir la benne : ${mmss(best)}` : ''}</p>
      <ol class="dr-mis dr-mis-sum">${mis}</ol>
      ${grave.length ? `<h3>Fautes graves</h3><ul class="dr-faults bad">${grave.map(li).join('')}</ul>` : ''}
      ${tips.length ? `<h3>Conseils</h3><ul class="dr-faults">${tips.map(li).join('')}</ul>` : (grave.length ? '' : '<p class="dr-sum">Aucune faute jusqu\'ici.</p>')}`;
  }

  // ------------------------------------------------------------- missions courtes
  syncMissions() {
    const N = DRIVE_MISSIONS.length, end = this.mission >= N, m = DRIVE_MISSIONS[Math.min(this.mission, N - 1)];
    $('#dr-mis-n').textContent = String(Math.min(this.mission + 1, N));
    $('#dr-mis-t').textContent = end ? 'Missions terminées.' : m.t + '.';
    $('#dr-mis-d').textContent = end ? 'Continuez à charger les camions, ou ouvrez la pause pour voir le bilan.' : m.d;
    $$('#dr-mis li').forEach((li) => li.classList.toggle('ok', !!this.missionsDone[li.dataset.m]));
  }
  missions() {
    const S = this.sim, D = S.delivered, m = DRIVE_MISSIONS[this.mission];
    if (!m) return;
    const done = {
      ready: S.belt && !S.park && S.gear === 'AV',
      fill: S.load >= 2,
      truck: D.truck >= 2.5,
      five: D.truck >= 5,
      full: !!this.truckFullT,
    }[m.id];
    if (!done) return;
    this.missionsDone[m.id] = true;
    this.mission++;
    if (m.id === 'five') this.app.progressSet('drive');
    if (m.id === 'full') {
      const best = this.app.store.get('driveBest', null);
      if (!best || this.truckFullT < best) this.app.store.set('driveBest', this.truckFullT);
    }
    this.say('mis-' + m.id, m.ok, 'good', 0, true);
    this.syncMissions();
  }

  // ------------------------------------------------------------- messages : un seul emplacement
  // id : un message par sujet ; cd : délai (s) avant de répéter un danger
  say(id, text, level = 'warn', cd = 5, force = false) {
    const now = this.time;
    const danger = DANGER.test(id), tip = !danger && (level === 'bad' || level === 'warn') && id !== 'pad';
    text = this.keys(text);
    const recent = this.msgT[id] !== undefined && now - this.msgT[id] < cd;
    // bilan : fautes et conseils comptés
    if ((danger || tip) && !recent) {
      const f = this.faults[id] || (this.faults[id] = { n: 0, text, grave: GRAVE.test(id) });
      f.n++;
    }
    if (recent && !force) return;
    this.msgT[id] = now;
    if (tip && this.shown[id]) return;           // un conseil : une seule fois par parcours
    // l'emplacement est pris par un message plus important et récent : celui-ci est abandonné
    const cur = this.msg;
    if (cur && !force && performance.now() < cur.until && PRIO[cur.level] > PRIO[level]) return;
    if (tip) this.shown[id] = true;
    const box = $('#dr-msgs');
    box.innerHTML = '';
    const el = document.createElement('div');
    el.className = `dr-msg m-${level}`;
    el.innerHTML = (level === 'good' ? '<svg class="i" aria-hidden="true"><use href="#i-check"/></svg>' : '') + `<span>${esc(text)}</span>`;
    box.appendChild(el);
    const ms = id === 'start' ? 8000 : level === 'info' || level === 'good' ? 3200 : 4500;
    this.msg = { id, level, until: performance.now() + Math.min(ms, 2500) };
    clearTimeout(this.msgTimer);
    this.msgTimer = setTimeout(() => { el.classList.add('out'); setTimeout(() => { if (el.parentNode) el.parentNode.removeChild(el); }, 500); this.msg = null; }, ms);
  }

  // ------------------------------------------------------------- boucle
  update(dt) {
    const S = this.sim;
    // téléphone en portrait : la conduite est cachée (invitation à tourner l'appareil) et en pause
    const hidden = innerWidth <= 800 && innerHeight > innerWidth;
    // aide-mémoire ouvert : la conduite attend aussi
    const help = !$('#dr-help').classList.contains('hidden');
    if (this.paused || help || (hidden && this.portraitPause !== false)) { this.input.get(); this.sync(0); this.camera(0); return; }
    this.acc += dt;
    let n = 0;
    const inp = this.input.get();
    while (this.acc >= STEP && n < 12) {
      const d0 = S.dist;
      S.step(STEP, inp);
      this.app.machine.roll(S.dist - d0);
      this.acc -= STEP; n++;
    }
    if (n >= 12) this.acc = 0;
    if (!S.tip) this.time += dt;
    this.yard.update(dt);
    if (this.yard.truck.away && !this.truckFullT) this.truckFullT = this.time;
    if (this.yard.truckBack) { this.yard.truckBack = false; this.say('truck-back', 'Le camion vide est en place.', 'info', 0); }
    for (const e of S.events.splice(0)) this.say(e.id, e.text, e.level);
    this.missions();
    this.rules(inp, dt);
    this.sync(dt);
    this.updateGrains(dt);
    this.sound(dt);
    this.camera(dt);
  }

  // conseils de sécurité selon la conduite
  rules(inp, dt) {
    const S = this.sim, kmh = Math.abs(S.kmh()), ini = this.level === 'initiation';
    if (S.tip) return;
    if (inp.throttle > 0.2) {
      if (S.park) this.say('park', 'Le frein de stationnement est serré. Desserrez-le {P}.', 'info');
      else if (S.gear === 'N') this.say('neutral', 'Le sélecteur de marche est au point mort. Choisissez la marche avant {E} ou la marche arrière {Q}.', 'info');
    }
    if (kmh > 1 && !S.belt) this.say('belt', 'Bouclez la ceinture {B}. En cas de renversement, elle vous garde dans la cabine.', 'bad');
    // godet levé pendant le déplacement (pas juste après un déversement : on recule godet haut quelques mètres)
    if (S.pouring > 0.05) this.dumpDist = S.dist;
    const nearDump = this.dumpDist !== undefined && Math.abs(S.dist - this.dumpDist) < 4;
    this.raisedT = kmh > 3.5 && S.carryHeight() > 1.0 && !nearDump ? (this.raisedT || 0) + dt : 0;
    if (this.raisedT > 1.2) this.say('raised', 'Godet levé pendant le déplacement. Abaissez le godet à environ 40 cm du sol.', 'warn');
    if (S.stab.side > (ini ? 0.5 : 0.6)) this.say('turn-fast', 'Virage trop rapide : ralentissez avant de tourner.', 'bad');
    if (S.stab.front > (ini ? 0.7 : 0.75)) this.say('front', 'Le chargeur est près de basculer vers l\'avant. Abaissez le godet et freinez doucement.', 'bad');
  }

  // ------------------------------------------------------------- affichage : machine et tableau de bord
  sync(dt) {
    const S = this.sim, m = this.app.machine;
    m.update({ lift: S.lift, curl: S.curl, steer: S.gamma }, this.app.clock.elapsedTime);
    m.setFill(S.load / 3.1);
    this.pose(dt);
    // tableau de bord
    const kmh = S.kmh();
    $('#dr-v').textContent = nf(Math.abs(kmh), 0);
    const g = $('#dr-gear'); g.textContent = S.gear; g.title = GEAR_NAME[S.gear]; g.className = 'dr-gear g-' + S.gear;
    $('#dr-range').textContent = String(S.range);
    $('#dr-park').classList.toggle('lit', S.park);
    $('#dr-belt').classList.toggle('on', S.belt); $('#dr-belt').classList.toggle('bad', !S.belt);
    const deg = S.articulationDeg();
    $('#dr-art').textContent = Math.abs(deg) < 1 ? 'droit' : `${nf(Math.abs(deg), 0)}° ${deg > 0 ? 'à gauche' : 'à droite'}`;
    $('#dr-art-front').setAttribute('transform', `rotate(${(-deg).toFixed(1)})`);
    const h = S.carryHeight();
    $('#dr-h').textContent = `${nf(h)} m`;
    const hb = $('#dr-hbar'); hb.style.height = `${Math.min(100, h / 4.3 * 100)}%`; hb.classList.toggle('warn', h > 1.0);
    $('#dr-curl').textContent = S.curl > 0.35 ? 'cavé' : S.curl > -0.15 ? 'à plat' : 'déversé';
    const t = S.load * DENSITY;
    $('#dr-load').textContent = S.load < 0.05 ? 'vide' : `${nf(S.load)} m³ · ${nf(t)} t`;
    $('#dr-load-c').textContent = S.load < 0.05 ? 'vide' : `${nf(t)} t`;
    // aide (niveau Initiation) : le godet est au-dessus de la benne
    $('#dr-bed').classList.toggle('hidden', !(this.level === 'initiation' && S.overBed && S.load > 0.05));
    // équilibre
    const bar = (id, v) => {
      const p = Math.max(0, Math.min(1.2, v));
      const el = $('#' + id); el.style.width = `${Math.min(100, p * 100)}%`;
      el.className = p >= 0.85 ? 'bad' : p >= 0.6 ? 'warn' : 'good';
      $(`#${id}-t`).textContent = `${Math.round(p * 100)} %`;
    };
    bar('eq-front', S.stab.front); bar('eq-side', S.stab.side);
    const D = S.delivered;
    $('#dr-truck').textContent = `${nf(D.truck)} t`; $('#dr-truck-c').textContent = `${nf(D.truck)} t`;
    $('#dr-zone').textContent = `${nf(D.zone)} t`; $('#dr-spilt').textContent = `${nf(D.spilt)} t`;
    $('#dr-time').textContent = mmss(this.time);
    $('#dr-cam').textContent = CAMS[this.cam][1];
    $$('#dr-pad [data-dact^="gear-"]').forEach((b) => b.classList.toggle('on', b.dataset.dact === 'gear-' + S.gear));
    $$('#dr-pad [data-dact^="range-"]').forEach((b) => b.classList.toggle('on', b.dataset.dact === 'range-' + S.range));
    $('#dr-pad .dp-park').classList.toggle('on', S.park);
    $('#dr-pad .dp-belt').classList.toggle('on', S.belt);
    // « Prêt à rouler » (Initiation) : seulement tant que le chargeur n'est pas prêt
    $('#dr-ready').classList.toggle('hidden', !(this.level === 'initiation' && !(S.belt && !S.park && S.gear !== 'N') && !S.tip));
  }

  // position du modèle ; renversement : rotation autour de la ligne des roues (côté) ou de l'essieu avant
  pose(dt) {
    const S = this.sim, root = this.app.machine.root;
    root.rotation.order = 'YXZ';
    let roll = 0, pitch = 0, piv = null;
    if (S.tip) {
      const k = Math.min(1, S.tip.t / 1.4), e = k * k;
      if (S.tip.kind === 'side') { roll = S.tip.dir * e * 1.45; piv = new THREE.Vector3(0, 0, S.tip.dir * 1.4); } else { pitch = -e * 0.32; piv = new THREE.Vector3(1.65, 0, 0); }
      if (S.tip.t > 1.6 && $('#dr-over').classList.contains('hidden')) this.over(S.tip.kind);
    }
    const yaw = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), S.psi);
    root.rotation.set(roll, S.psi, pitch);
    root.position.set(S.jx, 0, S.jz);
    if (piv) {
      // garder le point d'appui (roues du côté bas ou essieu avant) immobile
      const q = new THREE.Quaternion().setFromEuler(root.rotation);
      const a = piv.clone().applyQuaternion(yaw), b = piv.clone().applyQuaternion(q);
      root.position.add(a.sub(b));
    }
  }

  over(kind) {
    const T = { side: ['Le chargeur se renverse sur le côté', "La vitesse en virage était trop grande pour la hauteur de la charge. Avec le godet levé et chargé, le centre de gravité monte : le chargeur se renverse plus facilement. Ralentissez avant le virage. Transportez la charge avec le godet bas. Si le chargeur se renverse, restez dans la cabine, ceinture bouclée."],
      front: ['Le chargeur bascule vers l\'avant', "Les roues arrière quittent le sol. La charge était trop loin devant, ou le freinage trop brusque avec le godet levé. Gardez la charge près de la machine et basse. Freinez doucement."] }[kind];
    $('#dr-over-t').textContent = T[0];
    $('#dr-over-p').textContent = T[1] + (this.sim.belt ? '' : ' Votre ceinture n\'était pas bouclée : l\'opérateur peut être éjecté et écrasé par la cabine.');
    $('#dr-over').classList.remove('hidden');
    $('#dr-msgs').innerHTML = '';
  }

  // ------------------------------------------------------------- matériau qui tombe du godet
  updateGrains(dt) {
    const S = this.sim, scene = this.app.scene;
    if (S.pouring > 0.05 && S.pourAt && !S.tip) {
      this.grainMat = this.grainMat || new THREE.MeshStandardMaterial({ color: 0x8f8574, roughness: 1 });
      this.grainGeo = this.grainGeo || new THREE.DodecahedronGeometry(0.09, 0);
      const k = Math.min(6, Math.ceil(S.pouring * 3));
      for (let i = 0; i < k && this.grains.length < 160; i++) {
        const g = new THREE.Mesh(this.grainGeo, this.grainMat);
        const [x, y, z] = S.pourAt, a = S.psi + S.gamma, w = (Math.random() - 0.5) * 2.6;
        g.position.set(x + Math.sin(a) * w + (Math.random() - 0.5) * 0.3, y, z + Math.cos(a) * w + (Math.random() - 0.5) * 0.3);
        g.userData.v = -Math.random() * 0.5;
        g.scale.setScalar(0.6 + Math.random() * 0.9);
        scene.add(g); this.grains.push(g);
      }
    }
    const T = this.yard.truck;
    for (let i = this.grains.length - 1; i >= 0; i--) {
      const g = this.grains[i];
      g.userData.v -= 9.81 * dt;
      g.position.y += g.userData.v * dt;
      const floor = T.bed.contains(g.position.x, g.position.z) ? 1.4 + T.load.scale.y : Math.max(this.yard.pile.height(g.position.x, g.position.z), this.yard.zone.height(g.position.x, g.position.z));
      if (g.position.y < floor) { scene.remove(g); this.grains.splice(i, 1); }
    }
  }
  clearGrains() { for (const g of this.grains) this.app.scene.remove(g); this.grains = []; }

  // ------------------------------------------------------------- sons : klaxon et alarme de recul
  beep(f, d, vol = 0.12) {
    if (this.muted) return;
    try {
      this.ac = this.ac || new (window.AudioContext || window.webkitAudioContext)();
      const o = this.ac.createOscillator(), g = this.ac.createGain(), t = this.ac.currentTime;
      o.type = 'square'; o.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + d);
      o.connect(g).connect(this.ac.destination); o.start(t); o.stop(t + d + 0.02);
    } catch (e) { /* son indisponible */ }
  }
  sound(dt) {
    const S = this.sim;
    if (S.gear === 'AR' && !S.park && !S.tip) {
      this.bk = (this.bk || 0) + dt;
      if (this.bk > 0.9) { this.bk = 0; this.beep(1250, 0.45, 0.05); }
    } else this.bk = 0.8;
  }

  // ------------------------------------------------------------- caméras
  camera(dt) {
    const S = this.sim, cam = this.app.camera, mode = CAMS[this.cam][0];
    const fwd = (a) => new THREE.Vector3(Math.cos(a), 0, -Math.sin(a));
    if (cam.aspect !== innerWidth / innerHeight) { cam.aspect = innerWidth / innerHeight; }
    if (mode === 'cab') {
      // œil de l'opérateur : sur le châssis arrière, regard dans l'axe du châssis arrière
      const root = this.app.machine.root;
      root.updateMatrixWorld();
      const eye = new THREE.Vector3(-1.12, 3.02, 0).applyMatrix4(root.matrixWorld);
      const look = new THREE.Vector3(8, 0.9, 0).applyMatrix4(root.matrixWorld);
      cam.up.set(0, 1, 0); cam.fov = 70; cam.near = 0.05;
      cam.position.copy(eye); cam.lookAt(look);
    } else if (mode === 'chase') {
      // derrière le chargeur, dans l'axe moyen des deux châssis (lissé) : en braquant à l'arrêt, la vue reste
      // fixe et l'on voit l'avant et l'arrière pivoter en sens inverse autour de l'articulation
      const H = S.psi + S.gamma / 2;
      const c = this.camState || (this.camState = { psi: H });
      let d = H - c.psi; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
      c.psi += d * Math.min(1, dt * 2.5);
      // cadrage de l'action : plus de recul à vitesse élevée ; le regard monte avec le godet levé (benne visible)
      const k = Math.min(1, dt * 1.5);
      const back = 12.5 + 3 * Math.min(1, Math.abs(S.v) / (13 / 3.6)), up = Math.max(0, S.carryHeight() - 1.5) * 0.45;
      c.back = c.back === undefined ? back : c.back + (back - c.back) * k;
      c.up = c.up === undefined ? up : c.up + (up - c.up) * k;
      const f = fwd(c.psi), tgt = new THREE.Vector3(S.jx, 1.6 + c.up, S.jz).addScaledVector(f, 2.5);
      cam.up.set(0, 1, 0); cam.fov = 55; cam.near = 0.1;
      cam.position.set(S.jx, 6.2 + c.up * 0.5, S.jz).addScaledVector(f, -c.back);
      cam.lookAt(tgt);
    } else {
      // vue de dessus : l'avant du chargeur vers le haut de l'écran (la gauche reste à gauche)
      const H = S.psi + S.gamma / 2;   // axe moyen des deux châssis
      const c = this.camState || (this.camState = { psi: H });
      let d = H - c.psi; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
      c.psi += d * Math.min(1, dt * 2);
      const f = fwd(c.psi);
      cam.fov = 50; cam.near = 0.5;
      cam.position.set(S.jx, 40, S.jz).addScaledVector(f, 7);
      cam.up.copy(f);
      cam.lookAt(S.jx + f.x * 7, 0, S.jz + f.z * 7);
    }
    cam.updateProjectionMatrix();
  }
}
