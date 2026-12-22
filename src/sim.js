// Pratique · Conduite libre : simulateur du chargeur sur roues dans une cour de gravier.
// - sim-yard.js : la cour (tas qui se creuse, aire de dépôt, camion, cônes) ;
// - sim-physics.js : direction articulée, traction, bras et godet, remplissage, stabilité ;
// - sim-input.js : clavier, manette, commandes à l'écran (boutons et manche du godet).
// - sim-site.js : le chantier (autres tas, trémie, rampe, roulotte, zone piétonne, piéton, panneaux, cibles) ;
// - sim-camera.js : caméras (Caméraman, arrière, cabine, godet, dessus) ;
// - sim-exercises.js : exercices notés, plan de la cour (minicarte).
// Ce module relie le tout : pas fixe de 1/120 s, tableau de bord, tableau Équilibre, missions de la conduite
// libre, étapes des exercices, règles notées, messages, pause, bilan, niveaux (Initiation, Normal), renversement.
//
// Messages : un seul emplacement, un message à la fois. Un conseil (faute mineure) s'affiche une seule fois
// par parcours ; ensuite il est compté en silence (« ×n » dans le bilan de la pause). Les dangers du moment
// (virage trop rapide, basculement, contact) s'affichent chaque fois. Sur écran tactile, pas de nom de touche.
import * as THREE from 'three';
import { Yard } from './sim-yard.js';
import { DataPanel, wheelLoads } from './sim-donnees.js';
import { BucketView, bucketState, loadColor, frontScan } from './sim-godet-view.js';
import { PedZone, ZONE_R } from './sim-zone.js';
import { Approach } from './sim-approche.js';
import { Mirrors } from './sim-retro.js';
import { LoaderSim, BALANCE, AXLE_STOP } from './sim-physics.js';
import { SimInput } from './sim-input.js';
import { DRIVE_KEYS, DRIVE_TOUCH, DRIVE_MISSIONS, STAB_EXAMPLE, TOOL_RATIO } from './data.js';
import { SimCamera } from './sim-camera.js';
import { SITE } from './sim-site.js';
import { EngineSound } from './sim-son.js';
import { EXERCISES, Minimap } from './sim-exercises.js';
import { guideText, guideHTML, plainText, tokensOf, commandsHTML, exerciseTokens } from './sim-guide.js';
import { GuidedTour } from './tour.js';
import { Pilot, hasDemo, END_SAY } from './pilote.js';

const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const nf = (n, d = 1) => n.toLocaleString('fr-CA', { minimumFractionDigits: d, maximumFractionDigits: d });
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s) % 60).padStart(2, '0')}`;
const STEP = 1 / 120;
const LEVEL_NAME = { initiation: 'Initiation', normal: 'Normal' };
// conduite sur ordinateur (point C3 du guide de la signature, demandes 82 et 121 du chariot) : deux colonnes de même
// largeur, 342 px au plus, 27 % de la largeur de l'écran (comme COL_MAX et COL_PCT du chariot et du pont roulant)
const COL_MAX = 342, COL_PCT = 0.27;
const CHECK = '<svg class="i" aria-hidden="true"><use href="#i-check"/></svg>';
// noms des commandes selon l'appareil : jetons {B}, {P}, {E}… (src/sim-guide.js). Sur écran tactile : aucun nom de touche.
// dangers du moment : affichés chaque fois (avec un délai), comptés dans le bilan
// vitesse au-dessus de laquelle le simulateur refuse un changement de sens (m/s, environ 5 km/h)
const REVERSE_VMAX = 1.4;
const DANGER = /^(turn-fast|front|wheel-lift|rear-lift|hit-|bucket-|park-moving|reverse-moving|pedestrian|ped-cross|blind|speed)/;
// fautes graves (bilan) : contacts avec le camion ou les blocs, cônes renversés ; le renversement arrête le parcours
const GRAVE = /^(hit-|bucket-|cone|pedestrian|ped-cross|blind)/;
// points retirés par faute (au plus 3 fois par sujet) : faute grave, conseil
const COST = { grave: 12, tip: 4 };
const PRIO = { bad: 3, warn: 2, good: 2, info: 1 };
// pictogrammes des messages (dessin, jamais un nom de touche) : cible = prochaine destination (demande 281)
const ICO = { target: '<svg class="i m-ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="none" stroke="#f2c200" stroke-width="2.4"/><circle cx="12" cy="12" r="5" fill="none" stroke="#f2c200" stroke-width="2.4"/><circle cx="12" cy="12" r="1.8" fill="#f2c200"/></svg>' };
// balance du godet : charge nominale (godet, braquage maximal) et nom affiché de chaque matériau
const RATED = STAB_EXAMPLE.baseBraq * TOOL_RATIO[0].pct / 100;
const GAUGE_MAX = 1.2;   // jauge de charge du godet : 0 à 120 % de la charge nominale
const MAT_NAME = { gravier: 'gravier', sable: 'sable sec', pierre: 'pierre concassée' };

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
    this.engine = new EngineSound();   // son du moteur et de la pompe hydraulique
    this.muted = !!(app.settings && app.settings.sound === false);   // Réglages : bruits du simulateur
    this.cams = new SimCamera(this);
    this.ex = null;
    this.msgT = {};
    this.acc = 0;
    this.time = 0;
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
    $('#dr-mis-of').textContent = String(DRIVE_MISSIONS.length);
    this.map = new Minimap($('#dr-map-c'));
    { let m = 'heading'; try { if (localStorage.getItem('chargeur-plan') === 'north') m = 'north'; } catch (e) { /* stockage indisponible */ } this.setMapMode(m); }
    this.tour = new GuidedTour(this);   // visite guidée de l'écran de conduite (src/tour.js)
  }

  // ------------------------------------------------------------- entrer / sortir
  // ex : exercice noté (src/sim-exercises.js) ; sans exercice : conduite libre
  // insp : résultat de l'inspection en pages faite avant la conduite (main.js) : { done, missed, falsePos } ou null
  // opts.demo : démonstration de l'exercice (pilote automatique, src/pilote.js) ; opts.tour : visite guidée forcée
  start(ex = null, insp = null, opts = {}) {
    this.preInsp = insp;
    this.demo = !!(opts && opts.demo) && hasDemo(ex);
    // conduite : la simulation déplace la machine elle-même (pas d'articulation « sur place »)
    this.app.machine.showcase = false; this.app.machine.inPlace = 0;
    for (const w of this.app.machine.wheels) w.userData.prev = null;
    { let on = true; try { on = localStorage.getItem('chargeur-zone-pietons') !== '0'; } catch (e) { /* stockage indisponible */ } this.setBlind(on); }
    const app = this.app;
    this.ex = ex;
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
    this.cmdDev = null; this.nowKey = null;
    { let f = false; try { f = localStorage.getItem('chargeur-commandes-plie') === '1'; } catch (e) { /* stockage indisponible */ } this.setCmdFold(f); }
    this.setMuted(this.app.settings && this.app.settings.sound === false);
    this.restart();
    this.syncNow();
    // visite guidée de l'écran (sauf « Ne plus afficher ») : après la première image de la conduite
    // opts.tour : carte « 1 · Découvrir » de la page Simulateur : la visite démarre toujours
    if (!this.demo) requestAnimationFrame(() => requestAnimationFrame(() => { if (this.app.mode !== 'drive') return; if (opts && opts.tour) this.tour.start(); else this.tour.maybeStart(); }));
  }
  // bouton Son (#mute-btn, touche M) : coupe ou remet les bruits ; même réglage que « Bruits du simulateur » (Réglages)
  setMuted(m) {
    this.muted = !!m;
    const S = this.app.settings;
    if (S) { S.sound = !this.muted; this.app.store.set('settings', S); }
    const o = $('#opt-sound'); if (o) o.checked = !this.muted;
    const b = $('#mute-btn');
    if (b) { b.classList.toggle('off', this.muted); b.querySelector('use').setAttribute('href', this.muted ? '#i-mute' : '#i-volume'); b.title = this.muted ? 'Son coupé : remettre les bruits et la voix du chargeur (M)' : 'Son : couper les bruits et la voix du chargeur (M)'; }
    // la voix de la conduite (visite, démonstration) se tait avec les bruits
    if (this.muted && (this.auto || (this.tour && this.tour.on)) && this.app.narrator) this.app.narrator.stop();
    if (this.tour && this.tour.on) this.tour.syncVoice();
  }
  // plan : tourne avec le chargeur (GPS) ou fixe ; choix mémorisé
  setMapMode(mode) {
    this.map.mode = mode;
    document.querySelectorAll('#dr-map .map-ori').forEach((b) => { const on = b.dataset.dact === 'map-' + mode; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
    try { localStorage.setItem('chargeur-plan', mode); } catch (e) { /* stockage indisponible */ }
    this.mapT = 0;
  }
  // zone interdite aux piétons, au sol : choix mémorisé (affichée par défaut)
  setBlind(on) {
    this.blind = this.blind || new PedZone(this.app.machine);
    this.blind.setOn(on);
    const b = $('#dr-top [data-dact="blind"]'); if (b) b.setAttribute('aria-pressed', String(on));
    $('#dr-bs-leg').classList.toggle('hidden', !on);
    try { localStorage.setItem('chargeur-zone-pietons', on ? '1' : '0'); } catch (e) { /* stockage indisponible */ }
  }

  exit() {
    const app = this.app, m = app.machine;
    if (this.tour) this.tour.close();
    this.stopDemo();
    if (this.mirrors) this.mirrors.setOn(false);
    if (this.apr) this.apr.update(0, false);
    this.app.afterRender = null;
    if (this.blind) this.blind.mesh.visible = false;
    m.showcase = true; m.inPlace = 0;
    this.engine.stop();
    this.input.active = false;
    this.paused = false;
    $('#drive').classList.add('hidden');
    $('#dr-pause').classList.add('hidden');
    $('#dr-help').classList.add('hidden');
    $('#dr-cmd').classList.add('hidden');
    $('#dr-msgs').innerHTML = '';
    this.yard.g.visible = false;
    app.site.visible = true;
    m.root.position.set(0, 0, 0); m.root.rotation.set(0, 0, 0); m.setFill(0);
    if (m.driverHead) m.driverHead.visible = true;
    this.sunFollow(false);
    this.yard.targets.set([]);
    m.update({ lift: 0.08, curl: 0.25, steer: 0 }, 0);
    app.camera.up.set(0, 1, 0); app.camera.fov = 45; app.camera.near = 0.05; app.camera.updateProjectionMatrix();
    this.clearGrains();
    if (app.buildDrive) app.buildDrive();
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
    // exercice : position de départ, préparation, première étape
    const st = this.ex && this.ex.start;
    if (st) { this.sim.x = st.x; this.sim.z = st.z; this.sim.psi = st.psi; this.sim.joint(); this.sim.groundPose(); }
    this.hornT = -99; this.revStart = false; this.lastV = 0;
    // inspection avant usage (cartes, avant la conduite) : défectuosité manquée ou point signalé à tort, notés au bilan
    const pi = this.preInsp;
    if (pi && pi.done) {
      if (pi.missed) this.faults['insp-missed'] = { n: 1, text: `Inspection avant usage : défectuosité non détectée (${pi.missed}).`, grave: true };
      if (pi.falsePos) this.faults['insp-false'] = { n: Math.min(3, pi.falsePos), text: 'Inspection avant usage : point conforme signalé comme non conforme.', grave: false };
    }
    this.step = 0; this.base = { ...this.sim.delivered }; this.done = false; this.demoWait = false;
    if (this.ex && this.ex.setup) this.ex.setup(this);
    $('#drive').classList.toggle('dr-ex', !!this.ex);
    // démonstration : le pilote automatique conduit (mêmes entrées et mêmes actions qu'un joueur)
    if (this.auto) this.auto.capHide();
    this.auto = this.demo ? new Pilot(this) : null;
    document.body.classList.toggle('auto-demo', !!this.auto);
    $('#dr-over').classList.toggle('demo', !!this.auto);
    $$('#dr-pause [data-dact="demo"]').forEach((b) => b.classList.toggle('hidden', !hasDemo(this.ex) || !!this.auto));
    $$('#dr-pause [data-dact="tour"]').forEach((b) => b.classList.toggle('hidden', !!this.auto));
    this.cams.reset();
    this.syncMissions();
    this.syncLevel();
    this.sync(0);
    this.objKey = null;
    this.destLast = this.destSig(); this.destCue = 0;
    // plan « Objectif » : une seule fois, au départ du défi (demande 281)
    this.objective();
    // la consigne de départ est dans le panneau Communication (« À faire maintenant »)
  }
  // appareil utilisé : clavier, manette ou écran tactile (pour nommer les commandes)
  dev() {
    const d = this.input.lastDevice;
    if (d === 'manette') return 'pad';
    if (d === 'tactile' || (d !== 'clavier' && document.body.classList.contains('touch'))) return 'touch';
    return 'kb';
  }
  keys(text) { return guideText(text, this.dev()); }

  // ------------------------------------------------------------- Communication : à faire maintenant
  // Consigne de l'étape (exercice) ou de la mission (conduite libre), avec seulement ce qui reste à faire
  // pour le départ et l'arrêt, et le rappel du frein, de la ceinture ou du sélecteur de marche s'il le faut.
  readyTodo(fwd) {
    const S = this.sim;
    if (this.dev() === 'touch' && this.level === 'initiation') return 'Touchez « Prêt à rouler » pour boucler la ceinture, desserrer le frein et choisir la marche avant.';
    return [!S.belt && 'Bouclez la ceinture {B}.', S.park && 'Desserrez le frein de stationnement {P}.', (fwd ? S.gear !== 'AV' : S.gear === 'N') && 'Choisissez la marche avant {E}.'].filter(Boolean).join(' ');
  }
  nowText() {
    const S = this.sim, ex = this.ex;
    if (!ex) {
      const m = DRIVE_MISSIONS[this.mission];
      // missions réussies (demande 230) : la suite possible, selon le camion
      if (!m) return this.yard.truck.away
        ? 'Attendez le camion vide : il recule à la place du camion plein. Ensuite, continuez à charger pour vous exercer, ou ouvrez le bilan dans la pause {Esc}.'
        : 'Continuez à charger le camion pour vous exercer, ou ouvrez le bilan dans la pause {Esc}.';
      if (m.id === 'ready') return this.readyTodo(true) || m.d;
      return this.prereq() + m.d;
    }
    if (this.done) return 'Lisez le bilan de l\'exercice.';
    const st = ex.steps[this.step];
    if (st.ready) return this.readyTodo(false) || st.text;
    const t = (st.todo && st.todo(this)) || st.text;
    const iReady = ex.steps.findIndex((x) => x.ready);
    if (st.park || st.wait || iReady < 0 || this.step < iReady) return t;
    let pre = this.prereq();
    if (!pre && st.gear && S.gear !== st.gear && Math.abs(S.v) < 0.3) pre = st.gear === 'AR' ? 'Choisissez la marche arrière {Q}. ' : 'Choisissez la marche avant {E}. ';
    return pre + t;
  }
  // rappel avant de rouler : ceinture, frein de stationnement, point mort
  prereq() {
    const S = this.sim;
    return [!S.belt && 'Bouclez la ceinture {B}.', S.park && 'Desserrez le frein de stationnement {P}.', S.gear === 'N' && 'Choisissez la marche avant {E} ou arrière {Q}.'].filter(Boolean).map((x) => x + ' ').join('');
  }
  syncNow() {
    const dev = this.dev();
    if (dev !== this.cmdDev) this.buildCmd(dev);
    // démonstration (demande 282) : le panneau montre la phrase dite par le pilote, à la place de la consigne
    const said = this.auto && this.auto.text;
    if (said) {
      const key = 'auto|' + said;
      if (key !== this.nowKey) { this.nowKey = key; $('#dr-now-t').textContent = said; }
      return;
    }
    const raw = this.nowText(), key = dev + '|' + raw;
    if (key === this.nowKey) return;
    this.nowKey = key;
    $('#dr-now-t').innerHTML = guideHTML(raw, dev);
    // panneau Commandes : la ligne et la touche (ou le bouton) demandées sont mises en évidence
    const toks = tokensOf(raw);
    $$('#dr-cmd-body .crow').forEach((r) => {
      const rt = (r.dataset.tok || '').split(' ');
      r.classList.toggle('hl', toks.some((k) => rt.includes(k)));
      r.querySelectorAll('[data-tok]').forEach((k) => k.classList.toggle('hl', k.dataset.tok.split(' ').some((x) => toks.includes(x))));
    });
    this.cmdFitKey = null;
    this.cmdShowHl();
  }

  // ------------------------------------------------------------- panneau Commandes (toujours affiché)
  // Clavier ou manette selon l'appareil utilisé ; caché sur écran tactile (les boutons à l'écran sont les commandes).
  // Exercice : seulement ses commandes (exerciseTokens, src/sim-guide.js) ; conduite libre : toutes.
  buildCmd(dev) {
    this.cmdDev = dev;
    const box = $('#dr-cmd');
    box.classList.toggle('hidden', dev === 'touch');
    $('#drive').classList.toggle('with-cmd', dev !== 'touch');
    if (dev === 'touch') return;
    $('#dr-cmd-mode').textContent = dev === 'pad' ? 'Manette' : 'Clavier';
    $('#dr-cmd-body').innerHTML = commandsHTML(dev, exerciseTokens(this.ex));
    this.cmdRows = $$('#dr-cmd-body .crow[data-codes]').map((el) => ({ el, codes: el.dataset.codes.split(' ') }));
    this.nowKey = null; this.cmdFitKey = null;
  }
  setCmdFold(on, user = false) {
    const box = $('#dr-cmd'), b = box.querySelector('.dr-cmd-fold');
    // la personne déplie le panneau replié faute de place : il reste ouvert (le Godet et l'Équilibre se réduisent)
    if (user) this.cmdPref = !on && box.classList.contains('auto-fold');
    box.classList.remove('auto-fold');
    box.classList.toggle('collapsed', on);
    b.textContent = on ? '▸' : '▾'; b.setAttribute('aria-expanded', String(!on));
    try { localStorage.setItem('chargeur-commandes-plie', on ? '1' : '0'); } catch (e) { /* stockage indisponible */ }
    this.cmdFitKey = null; this.deskKey = null;
  }
  // repli automatique (layoutDesk) : n'est pas mémorisé ; le bouton montre l'état
  autoFoldCmd(on) {
    const box = $('#dr-cmd'), b = box.querySelector('.dr-cmd-fold');
    box.classList.toggle('collapsed', on); box.classList.toggle('auto-fold', on);
    b.textContent = on ? '▸' : '▾'; b.setAttribute('aria-expanded', String(!on));
  }
  // haut d'une zone : le plus haut des éléments du bas (console, boutons d'articulation, pédales) qui sont sous
  // la bande horizontale [l, r] ; sinon le bas de l'écran
  floorUnder(l, r) {
    let y = innerHeight - 12;
    for (const el of $$('#hud-dash, #dr-pad .dp-drive, #dr-pad .dp-tool, #dr-ready')) {
      if (el.offsetParent === null) continue;
      const b = el.getBoundingClientRect();
      if (b.width > 0 && b.right > l + 2 && b.left < r - 2) y = Math.min(y, b.top - 10);
    }
    return y;
  }
  // écran tactile : la console se centre entre les boutons d'articulation (coin gauche) et les pédales (coin
  // droit) ; si elle manque de place, elle passe sur deux lignes
  fitDash() {
    const d = $('#hud-dash'), pad = $('#dr-pad');
    if (!document.body.classList.contains('touch')) { if (d.style.left) { d.style.left = ''; d.style.maxWidth = ''; } return; }
    const a = $('#dr-pad .dp-drive').getBoundingClientRect(), t = $('#dr-pad .dp-tool').getBoundingClientRect(), P = pad.getBoundingClientRect();
    const l = a.right + 8, r = t.left - 8, css = Math.round((l + r) / 2 - P.left) + 'px', mw = Math.max(160, Math.round(r - l)) + 'px';
    if (d.style.left !== css) d.style.left = css;
    if (d.style.maxWidth !== mw) d.style.maxWidth = mw;
  }
  // place des panneaux : ordinateur (layoutDesk : deux colonnes) ; écran tactile et téléphone : fitLeft et fitCmd
  fitPanels() {
    if (this.layoutDesk()) return;
    this.fitLeft();
    this.fitCmd();
  }
  deskOn() {
    const B = document.body.classList;
    return !B.contains('mobile') && !B.contains('touch');
  }
  // Conduite sur ordinateur (point C3 du guide de la signature ; modèle : layoutDesk du chariot et du pont roulant) :
  // deux colonnes de même largeur (COL_MAX, COL_PCT), la console au centre, en bas, entre les deux.
  //  - colonne de gauche : « À faire maintenant » (#dr-goal) en haut, les Commandes de l'exercice (#dr-cmd) dessous,
  //    le Godet et l'Équilibre (#dr-col, indicateur de stabilité) ancrés en bas ;
  //  - colonne de droite : les boutons (#dr-top), le plan (#dr-map), puis l'aide à l'approche (#dr-apr) quand elle
  //    sert (Approach.place, src/sim-approche.js). Le chargeur n'a pas de panneau d'évaluation (aucun score affiché,
  //    demande 271) : les messages restent en haut, entre les deux colonnes.
  //  À gauche, s'il manque de hauteur (la colonne s'arrête au-dessus de la console si elle passe dessous) : d'abord la
  //  liste des étapes faites rapetisse (elle défile), puis la liste des Commandes défile (texte de même taille), puis
  //  l'Équilibre se cache (il reste dans l'aide), puis les Commandes se replient d'elles-mêmes (bouton ▸), puis la
  //  ligne du matériau se cache. Si la personne déplie les Commandes repliées faute de place (ou pendant la visite
  //  guidée, à l'étape Commandes), elles restent ouvertes et le Godet se réduit.
  //  Renvoie false hors ordinateur (la mise en page d'origine s'applique).
  layoutDesk() {
    const drv = $('#drive'), left = $('#dr-left'), cmd = $('#dr-cmd'), col = $('#dr-col'), goal = $('#dr-goal');
    const on = this.deskOn() && left && left.offsetParent !== null;
    if (on !== !!this.deskWas) {
      this.deskWas = on; this.deskKey = null; this.leftKey = null; this.cmdFitKey = null;
      drv.classList.toggle('desk', on);
      // le panneau Commandes passe dans la colonne de gauche, entre la consigne et le Godet ; sinon, à sa place d'origine
      if (on) left.insertBefore(cmd, col); else $('#dr-map').before(cmd);
      for (const e of [left, cmd, $('#dr-cmd-body')]) for (const k of ['top', 'height', 'maxHeight', 'zoom']) e.style[k] = '';
      $('#dr-cmd-body').classList.remove('tight');
      goal.classList.remove('tight'); col.classList.remove('tight1', 'tight2');
      if (cmd.classList.contains('auto-fold')) this.autoFoldCmd(false);
      if (!on) drv.style.removeProperty('--col-w');
    }
    if (!on) return false;
    const W = Math.round(Math.min(COL_MAX, innerWidth * COL_PCT)), css = W + 'px';
    if (drv.style.getPropertyValue('--col-w') !== css) drv.style.setProperty('--col-w', css);
    const lb = left.getBoundingClientRect(), lim = this.floorUnder(lb.left, lb.left + W), room = Math.max(120, Math.round(lim - lb.top));
    if (left.style.height !== room + 'px') left.style.height = room + 'px';
    // visite guidée : le panneau présenté reste entier (src/tour.js, panel)
    const tp = this.tour && this.tour.on ? this.tourPanel : null;
    const userFold = cmd.classList.contains('collapsed') && !cmd.classList.contains('auto-fold');
    const pref = tp === 'ctrl' ? 'cmd' : tp === 'eq' ? 'eq' : this.cmdPref ? 'cmd' : null;
    const key = [W, room, innerHeight, this.nowKey, this.logKey, cmd.classList.contains('hidden'), userFold, pref, $('#dr-cmd-body').innerHTML.length].join('|');
    if (key === this.deskKey) return true;
    this.deskKey = key;
    const gap = 8, body = $('#dr-cmd-body'), title = cmd.querySelector('.ptitle');
    const cmdOn = !cmd.classList.contains('hidden');
    // hauteurs naturelles : rien de réduit
    goal.classList.remove('tight'); col.classList.remove('tight1', 'tight2');
    if (cmdOn && !userFold) this.autoFoldCmd(false);
    const cmdH = (mode) => {
      if (!cmdOn) return 0;
      if (mode === 'fold' || userFold) { const t = title ? title.offsetHeight : 24; return t + 14; }
      const nat = (title ? title.offsetHeight : 24) + body.scrollHeight + 18;
      return mode === 'min' ? Math.min(nat, (title ? title.offsetHeight : 24) + 18 + Math.min(body.scrollHeight, 4.5 * 22)) : nat;
    };
    const need = (mode) => goal.offsetHeight + col.offsetHeight + (cmdOn ? cmdH(mode) + gap : 0) + gap;
    // essais, du plus complet au plus réduit : [liste des étapes réduite, Équilibre caché, matériau caché, Commandes]
    const tries = [[0, 0, 0, 'nat'], [1, 0, 0, 'nat'], [1, 0, 0, 'min']];
    if (pref === 'cmd') tries.push([1, 1, 0, 'min'], [1, 1, 1, 'min']);
    else if (pref === 'eq') tries.push([1, 0, 0, 'fold'], [1, 1, 0, 'fold'], [1, 1, 1, 'fold']);
    else tries.push([1, 1, 0, 'min'], [1, 0, 0, 'fold'], [1, 1, 0, 'fold'], [1, 1, 1, 'fold']);
    let pick = tries[tries.length - 1];
    for (const t of tries) {
      goal.classList.toggle('tight', !!t[0]); col.classList.toggle('tight1', !!t[1]); col.classList.toggle('tight2', !!t[2]);
      if (need(t[3]) <= room) { pick = t; break; }
    }
    goal.classList.toggle('tight', !!pick[0]); col.classList.toggle('tight1', !!pick[1]); col.classList.toggle('tight2', !!pick[2]);
    if (cmdOn && !userFold) this.autoFoldCmd(pick[3] === 'fold');
    this.logBottom();
    if (!body.moreOn) { body.moreOn = true; body.addEventListener('scroll', () => this.cmdMore(), { passive: true }); }
    this.cmdShowHl();
    return true;
  }
  // liste des Commandes qui défile : la ligne demandée reste visible ; une ombre en bas indique la suite
  cmdShowHl() {
    const body = $('#dr-cmd-body');
    if (!body || !this.deskWas) return;
    const r = body.querySelector('.crow.hl');
    if (r && body.scrollHeight > body.clientHeight + 2) {
      const t = r.offsetTop - body.offsetTop, b = t + r.offsetHeight;
      if (t < body.scrollTop) body.scrollTop = t;
      else if (b > body.scrollTop + body.clientHeight) body.scrollTop = b - body.clientHeight;
    }
    this.cmdMore();
  }
  cmdMore() {
    const body = $('#dr-cmd-body');
    if (body) body.classList.toggle('more', !!this.deskWas && body.scrollHeight > body.clientHeight + body.scrollTop + 2);
  }

  // colonne de gauche (Communication, Godet, Équilibre) : jamais d'ascenseur. Si la place manque au-dessus des
  // commandes du bas, l'équilibre se cache d'abord (il reste dans l'aide), puis la ligne du matériau.
  fitLeft() {
    const box = $('#dr-left');
    if (!box || box.offsetParent === null) return;
    const b = box.getBoundingClientRect(), lim = this.floorUnder(b.left, b.right);
    const css = Math.max(120, Math.round(lim - b.top)) + 'px';
    if (box.style.maxHeight !== css) box.style.maxHeight = css;
    const col = $('#dr-col');
    const over = () => col.scrollHeight > col.clientHeight + 2 || box.scrollHeight > box.clientHeight + 2;
    const key = css + '|' + innerWidth + '|' + $('#dr-goal').offsetHeight;
    if (key === this.leftKey) return;
    this.leftKey = key;
    col.classList.remove('tight1', 'tight2');
    if (over()) col.classList.add('tight1');
    if (over()) col.classList.add('tight2');
  }
  // place le panneau sous le plan (et sous l'aide à l'approche), au-dessus des boutons de conduite, et réduit son
  // contenu (85 % au plus) ; s'il reste trop peu de place, seules les commandes demandées restent, et la liste défile
  fitCmd() {
    const box = $('#dr-cmd');
    if (box.classList.contains('hidden') || box.offsetParent === null) return;
    const mp = $('#dr-map'), apr = $('#dr-apr'), bb = box.getBoundingClientRect();
    const drv = $('#drive').getBoundingClientRect();
    let top = mp.getBoundingClientRect().bottom + 8;
    let lim = this.floorUnder(bb.left, bb.right);
    if (apr && !apr.classList.contains('hidden')) { const a = apr.getBoundingClientRect(); if (a.top - top > 90) lim = Math.min(lim, a.top - 8); else top = a.bottom + 8; }
    const css = Math.round(top - drv.top) + 'px'; if (box.style.top !== css) box.style.top = css;
    const room = Math.max(40, lim - top), body = $('#dr-cmd-body'), title = box.querySelector('.ptitle');
    const key = Math.round(room) + '|' + this.nowKey + '|' + box.classList.contains('collapsed');
    if (key === this.cmdFitKey) return;
    this.cmdFitKey = key;
    box.style.maxHeight = room + 'px';
    if (box.classList.contains('collapsed')) return;
    const avail = room - (title ? title.offsetHeight : 24) - 14;
    body.classList.remove('tight'); body.style.zoom = 1;
    let nat = body.scrollHeight;
    if (nat * 0.72 > avail && body.querySelector('.crow.hl')) { body.classList.add('tight'); nat = body.scrollHeight; }
    body.style.zoom = nat > avail ? Math.max(0.85, avail / nat).toFixed(3) : 1;   // en deçà : la liste défile
  }

  action(a) {
    const S = this.sim;
    if (this.app.mode !== 'drive') return;
    // visite guidée : la conduite attend ; seul le son se règle (bouton de la carte, touche M)
    if (this.tour && this.tour.on && a !== 'mute') { if (a === 'pad-on') this.padLate = true; return; }
    // démonstration : le pilote conduit seul ; la personne garde la vue, le son, la pause et l'aide
    if (this.auto && !this.autoActing && !['camera', 'mute', 'pause', 'resume', 'esc', 'help', 'help-pause', 'quit', 'restart', 'map-heading', 'map-north', 'blind', 'cmd-fold', 'pad-on', 'pad-off', 'demo-go', 'demo-stop', 'demo-again', 'demo-drive'].includes(a)) return;
    // pause : la manette navigue dans le menu (pavé directionnel ↑ ↓, bouton du bas (A) pour choisir)
    if (this.paused && !['pause', 'resume', 'esc', 'help', 'help-pause', 'restart', 'quit', 'pad-on', 'pad-off', 'mute'].includes(a) && !a.startsWith('level-')) {
      const btns = $$('#dr-pause button'), i = btns.indexOf(document.activeElement);
      if (a === 'range-2') btns[(i - 1 + btns.length) % btns.length].focus();
      else if (a === 'range-1') btns[(i + 1) % btns.length].focus();
      else if (a === 'horn' && i >= 0) btns[i].click();
      return;
    }
    // commande de conduite (marche, frein, ceinture, klaxon…) : le plan « Objectif » laisse la place à la conduite
    if (!['camera', 'mute', 'pause', 'resume', 'esc', 'help', 'help-pause', 'quit', 'restart', 'map-heading', 'map-north', 'blind', 'cmd-fold', 'pad-on', 'pad-off', 'demo-go', 'demo-stop', 'tour'].includes(a) && !this.autoActing) this.cams.stopObjective();
    switch (a) {
      case 'gear-AV': case 'gear-N': case 'gear-AR': this.setGear(a.slice(5)); break;
      case 'gear-up': this.setGear(S.gear === 'AR' ? 'N' : 'AV'); break;
      case 'gear-down': this.setGear(S.gear === 'AV' ? 'N' : 'AR'); break;
      case 'range-1': case 'range-2':
        if (this.level === 'initiation' && a === 'range-2') { this.say('range-ini', 'Au niveau Initiation, seul le rapport 1 est permis. Choisissez le niveau Normal dans la pause.', 'info', 4); break; }
        S.range = +a.slice(6); this.say('range', `Rapport ${S.range} : ${S.range === 1 ? (this.level === 'initiation' ? 6 : 7) : (S.maxKmh || 13)} km/h au plus.`, 'info', 1); break;
      case 'park': S.park = !S.park; if (S.park && Math.abs(S.v) > 1) this.say('park-moving', 'En marche, freinez avec le frein de service {S}. Le frein de stationnement sert à l\'arrêt.', 'bad'); break;
      case 'belt': S.belt = !S.belt; break;
      case 'ready': S.belt = true; S.park = false; this.setGear('AV'); break;
      case 'camera': this.cams.next(); break;
      case 'horn': this.beep(330, 0.35, 0.18); this.hornT = this.time; break;
      case 'map-heading': case 'map-north': this.setMapMode(a === 'map-north' ? 'north' : 'heading'); break;
      case 'blind': this.setBlind(!(this.blind && this.blind.on)); break;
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
      case 'cmd-fold': this.setCmdFold(!$('#dr-cmd').classList.contains('collapsed'), true); break;
      case 'mute': this.setMuted(!this.muted); this.say('mute', this.muted ? 'Son coupé.' : 'Son remis.', 'info', 0); break;
      case 'tour': this.setPause(false); this.tour.start(); break;
      case 'demo': if (hasDemo(this.ex)) { this.setPause(false); this.demo = true; this.restart(); } break;
      case 'demo-go': if (this.auto) this.auto.release(); break;
      case 'demo-stop': if (this.auto) this.demoEnd(true); break;
      case 'demo-again': this.demo = true; this.restart(); break;
      case 'demo-drive': { const ex = this.ex; this.demo = false; this.exit(); this.app.openDrive(ex); break; }
      case 'pad-on': this.say('pad', 'Manette connectée.', 'info', 0); break;
      case 'pad-off': this.input.reset(); this.setPause(true); this.say('pad', 'Manette débranchée : la conduite est en pause.', 'warn', 0); break;
      default: break;
    }
  }
  setGear(g) {
    const S = this.sim;
    // AV ↔ AR (demande 225, puis consigne du propriétaire du 14 déc.) : le sélecteur passe par le point mort au passage,
    // en un seul geste. Le changement de sens se fait à basse vitesse, sans arrêt complet (« Lors des changements de sens
    // de marche, il convient de réduire la vitesse de marche et le régime moteur. » : 24Formation Chargeur sur pneus, p. 30) ;
    // la transmission freine la machine, puis la fait repartir dans l'autre sens.
    if (g !== 'N' && S.gear !== 'N' && g !== S.gear && Math.abs(S.v) > REVERSE_VMAX) {
      this.say('reverse-moving', 'Ralentissez avant de changer de sens de marche {S}.', 'bad');
      return;
    }
    S.gear = g;
    if (g === 'AR') this.say('reverse', 'En marche arrière, regardez derrière vous et dans les rétroviseurs.', 'info');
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
    if (on && this.auto && this.app.narrator) this.app.narrator.stop();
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
    const mis = DRIVE_MISSIONS.map((m) => `<li class="${this.missionsDone[m.id] ? 'ok' : ''}">${esc(m.t)}</li>`).join('');
    const F = Object.values(this.faults);
    const grave = F.filter((f) => f.grave), tips = F.filter((f) => !f.grave);
    const li = (f) => `<li>${esc(f.text)}${f.n > 1 ? ` <b>×${f.n}</b>` : ''}</li>`;
    // pas de score (demande 271) : l'étape où l'on est, puis les écarts
    const ex = this.ex ? `<p class="dr-sum"><b>${esc(this.ex.t)}</b> · étape ${Math.min(this.step + 1, this.ex.steps.length)} sur ${this.ex.steps.length}</p>` : '';
    return `${ex}<p class="dr-sum">Temps ${mmss(this.time)} · Camion ${nf(D.truck)} t · Aire ${nf(D.zone)} t${D.hopper ? ` · Trémie ${nf(D.hopper)} t` : ''} · Échappé ${nf(D.spilt)} t</p>
      ${this.ex ? '' : `<ol class="dr-mis dr-mis-sum">${mis}</ol>`}
      ${F.length ? `<h3>À améliorer</h3>${grave.length ? `<ul class="dr-faults bad">${grave.map(li).join('')}</ul>` : ''}${tips.length ? `<ul class="dr-faults">${tips.map(li).join('')}</ul>` : ''}` : '<p class="dr-sum">Aucun écart jusqu\'ici.</p>'}`;
  }

  // ------------------------------------------------------------- démonstration (src/pilote.js)
  // fin : revoir, ou conduire soi-même (inspection d'abord, comme pour tout exercice)
  demoEnd(stopped = false) {
    this.demoWait = false;
    if (this.auto) this.auto.capHide();
    if (stopped && this.app.narrator) this.app.narrator.stop();
    $('#dr-over').classList.add('win', 'demo');
    $('#dr-over-t').textContent = stopped ? 'Démonstration arrêtée' : 'Démonstration terminée';
    $('#dr-over-p').textContent = stopped ? 'Revoyez la démonstration depuis le début, ou conduisez à votre tour.' : 'Toutes les étapes sont faites. Revoyez la démonstration, ou conduisez à votre tour.';
    $('#dr-over-b').innerHTML = '';
    $('#dr-over').classList.remove('hidden');
    $('#dr-msgs').innerHTML = '';
    const go = $('#dr-over [data-dact="demo-drive"]'); if (go) go.focus({ preventScroll: true });
    // la phrase finale ne coupe rien : une voix encore en cours (garde-fou dépassé) la fait attendre
    if (!stopped && this.auto && this.auto.voiceOK()) { const N = this.app.narrator; if (N.speaking) N.say(END_SAY); else N.sayAll([END_SAY]); }
  }
  // arrêter la démonstration : la personne reprend l'exercice depuis le début, à son tour
  stopDemo(restart = false) {
    if (!this.auto && !this.demo) return;
    if (this.auto) this.auto.capHide();
    if (this.app.narrator) this.app.narrator.stop();
    this.auto = null; this.demo = false; this.demoWait = false;
    document.body.classList.remove('auto-demo');
    $('#dr-over').classList.remove('demo');
    if (restart) this.restart();
  }

  // ------------------------------------------------------------- missions courtes
  // note interne de l'exercice : 100 points, moins les fautes (au plus 3 fois par sujet). Jamais affichée (pas de
  // score au simulateur, demande 271) ; pas de seuil (demande 275) : elle donne seulement les étoiles du mode Individuel.
  score() {
    let p = 100;
    for (const f of Object.values(this.faults)) p -= (f.grave ? COST.grave : COST.tip) * Math.min(3, f.n);
    return Math.max(0, p);
  }
  // étape en cours d'un exercice : texte, cibles au sol (seulement les deux prochaines)
  syncStep() {
    const ex = this.ex, N = ex.steps.length, st = ex.steps[Math.min(this.step, N - 1)];
    $('#dr-goal-k').textContent = 'Étape';
    $('#dr-mis-n').textContent = String(Math.min(this.step + 1, N));
    $('#dr-mis-of').textContent = String(N);
    $('#dr-mis-t').textContent = ex.t + '.';
    // objectif : le titre seulement (une ligne, jamais coupée) ; la description complète reste dans l'infobulle,
    // et « À faire maintenant », juste dessous, donne chaque geste (demande 237 : pas de consigne en double)
    $('#dr-mis-d').textContent = this.done ? 'Toutes les étapes sont faites.' : '';
    this.setGoalTitle(this.done ? '' : ex.d);
    $('#dr-prog').style.width = `${Math.round((this.done ? N : this.step) / N * 100)}%`;
    this.nowKey = null;
    this.setLog(ex.steps.slice(0, this.done ? N : this.step).map((x) => plainText(x.text)));
    const T = [];
    for (let k = this.step; k < N && T.length < 2 && !this.done; k++) { const d = ex.steps[k].dest && ex.steps[k].dest(this); if (d) T.push(d); }
    this.targetList = T;
    this.yard.targets.set(T);
  }
  exercise() {
    const ex = this.ex;
    if (!ex || this.done) return;
    const st = ex.steps[this.step];
    if (!st.check(this)) return;
    this.step++;
    this.base = { ...this.sim.delivered };
    if (this.step >= ex.steps.length) { this.finish(); return; }
    this.beep(880, 0.12, 0.06);
    this.syncStep();
    // nouvelle destination (demande 281) : la caméra ne bouge pas ; message, plan et consigne la signalent
    const sig = this.destSig();
    if (sig && sig !== this.destLast) { this.destLast = sig; if (!this.auto) this.cueDest(); }
  }
  // prochaine destination (première étape à venir qui en a une) et sa signature (position arrondie)
  nextDest() {
    const ex = this.ex;
    if (!ex || this.done) return null;
    for (let k = this.step; k < ex.steps.length; k++) if (ex.steps[k].dest) return ex.steps[k].dest(this);
    return null;
  }
  destSig() { const d = this.nextDest(), r = (v) => Math.round(v * 2) / 2; return d ? `${r(d.x)},${r(d.z)},${r(d.y || 0)}` : null; }
  // Nouvelle destination (demande 281, les quatre formations) : le plan « Objectif » se joue seulement au départ.
  // À la place : un court message avec le pictogramme de la cible ; sur le plan, la cible pulse plus fort pendant 3 s
  // (destCue, Minimap) ; la consigne « À faire maintenant » s'allume une fois (.dr-now.dest-new ; .dest-still sans
  // mouvement, avec « Réduire les animations », « Figer les animations » ou la préférence du système).
  cueDest() {
    const d = this.nextDest();
    const name = !d ? 'la cible du plan' : d.label === 'P' ? 'le stationnement' : d.label !== undefined ? `la cible ${d.label}` : 'la cible du plan';
    this.say('dest', `Prochaine destination : ${name}.`, 'info', 0, true, 'target');
    this.destCue = performance.now() + 3000;
    const el = $('#drive .dr-now');
    if (!el) return;
    el.classList.remove('dest-new', 'dest-still');
    void el.offsetWidth;   // rejoue l'animation si deux destinations se suivent
    el.classList.add('dest-new');
    el.classList.toggle('dest-still', this.motionStill());
    clearTimeout(this.destCueT);
    this.destCueT = setTimeout(() => el.classList.remove('dest-new', 'dest-still'), 3000);
  }
  // animations réduites : réglage « Réduire les animations », « Figer les animations » ou préférence du système
  motionStill() {
    const S = this.app.settings || {};
    return !!(S.reduceMotion || S.stillIllus || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches));
  }
  // Plan « Objectif » (demande 277) : le chargeur, ce qu'il doit déplacer et la destination de l'étape.
  // Étape de remplissage (destination au tas) : le tas, puis la destination suivante (où va le matériau) ;
  // godet chargé : le godet (sur le chargeur) et la destination (benne, trémie, aire de dépôt).
  objective() {
    const ex = this.ex;
    if (!ex || this.done) return;
    const V = THREE.Vector3, Y = this.yard, S = this.sim, pts = [];
    const spot = (d) => {
      const y = d.y || 0;
      pts.push(new V(d.x, y, d.z), new V(d.x, y + 2.2, d.z), new V(d.x + 2.3, y, d.z), new V(d.x - 2.3, y, d.z), new V(d.x, y, d.z + 2.3), new V(d.x, y, d.z - 2.3));
      const T = Y.truck, b = T && !T.away && T.bed;
      if (b && Math.hypot(d.x - b.cx, d.z - b.cz) < 8) for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) pts.push(new V(b.cx + i * b.hx, 2.45, b.cz + j * b.hz));
      const H = SITE.hopper;
      if (Math.hypot(d.x - H.x, d.z - H.z) < 8) pts.push(new V(H.x, H.top + 0.4, H.z), new V(H.x, 0, H.z));
      for (const p of Y.piles) if (Math.hypot(d.x - p.cx, d.z - p.cz) < 9 && p.height(p.cx, p.cz) > 0.4) return p;
      return null;
    };
    // première étape à venir qui a une destination (les premières étapes préparent le départ, sur place)
    let k = this.step;
    while (k < ex.steps.length && !ex.steps[k].dest) k++;
    const d = ex.steps[k] && ex.steps[k].dest(this);
    // même destination que le plan précédent (étape de préparation franchie) : pas de nouveau plan
    if (!d || this.objKey === k) return;
    this.objKey = k;
    const pile = spot(d);
    if (pile) {
      pts.push(new V(pile.cx, pile.height(pile.cx, pile.cz), pile.cz));
      const nx = ex.steps[k + 1], d2 = nx && nx.dest && nx.dest(this);
      if (d2 && S.load < 0.4) spot(d2);
    }
    // le chargeur (et le godet, chargé ou non)
    const [fx, fz] = S.frontPt(2.6, 0), [rx, rz] = S.rearPt(-3.4, 0), y0 = S.y || 0;
    pts.push(new V(fx, y0, fz), new V(fx, y0 + 2, fz), new V(rx, y0, rz), new V(rx, y0 + 3.3, rz));
    this.cams.showObjective(pts);
  }
  finish() {
    this.done = true;
    this.syncStep();
    // démonstration : la fenêtre de fin attend la fin de la phrase dite (demande 282) ; voir update()
    if (this.auto) { this.demoWait = true; if (!this.auto.voiceBusy()) { this.demoWait = false; this.demoEnd(); } return; }
    // évaluation formative (demande 275) : pas de seuil ni de verdict ; défi fait, puis « À améliorer ».
    // Mode Individuel seulement (demande 276) : la meilleure note interne donne les étoiles du défi.
    const student = !!this.app.settings.student, done = this.app.store.get('driveDone', {}) || {};
    done[this.ex.id] = true; this.app.store.set('driveDone', done);
    if (student) {
      const sc = this.score(), best = this.app.store.get('driveEx', {}) || {};
      const prev = best[this.ex.id];
      if (prev === undefined || sc > prev) { best[this.ex.id] = sc; this.app.store.set('driveEx', best); }
    }
    this.app.progressSet('drive');
    const clean = !Object.keys(this.faults).length;
    $('#dr-over').classList.add('win');
    $('#dr-over-t').textContent = 'Défi terminé';
    $('#dr-over-p').textContent = clean ? 'Félicitations. Toutes les étapes sont faites, sans écart.' : 'Toutes les étapes sont faites. Lisez les points à améliorer ci-dessous.';
    $('#dr-over-b').innerHTML = this.summaryHTML();
    $('#dr-over').classList.remove('hidden');
    $('#dr-msgs').innerHTML = '';
  }

  syncMissions() {
    if (this.ex) { this.syncStep(); return; }
    this.targetList = []; this.yard.targets.set([]);
    $('#dr-goal-k').textContent = 'Mission';
    $('#dr-mis-of').textContent = String(DRIVE_MISSIONS.length);
    const N = DRIVE_MISSIONS.length, end = this.mission >= N, m = DRIVE_MISSIONS[Math.min(this.mission, N - 1)];
    $('#dr-mis-n').textContent = String(Math.min(this.mission + 1, N));
    $('#dr-mis-t').textContent = end ? `Les ${N} missions sont faites.` : m.t + '.';
    $('#dr-mis-d').textContent = '';
    this.setGoalTitle();
    $('#dr-prog').style.width = `${Math.round(Math.min(this.mission, N) / N * 100)}%`;
    this.nowKey = null;
    this.setLog(DRIVE_MISSIONS.slice(0, Math.min(this.mission, N)).map((x) => x.t + '.'));
  }
  // « À faire maintenant » (comme le chariot, demande 74) : sous l'objectif, les étapes faites, cochées, de la plus
  // ancienne à la plus récente ; la liste défile (hauteur limitée) et la plus récente reste visible
  setLog(items) {
    const key = items.join('|');
    if (key === this.logKey) return;
    this.logKey = key;
    const ol = $('#dr-log');
    if (!ol) return;
    [...ol.querySelectorAll('li.cl-done')].forEach((li) => li.parentNode.removeChild(li));
    ol.insertAdjacentHTML('beforeend', items.map((t) => `<li class="cl-done">${CHECK} ${esc(t.replace(/\s+/g, ' ').trim())}</li>`).join(''));
    this.logBottom();
  }
  logBottom() {
    const ol = $('#dr-log');
    if (!ol) return;
    ol.scrollTop = ol.scrollHeight;
    ol.classList.toggle('cut', ol.scrollTop > 1);   // ligne coupée en haut : elle s'estompe
  }
  // objectif sur une ligne : le texte complet reste dans l'infobulle
  setGoalTitle(more = '') {
    const g = $('#drive .dr-goal-t'); if (g) g.title = `${$('#dr-mis-t').textContent} ${more || $('#dr-mis-d').textContent}`.trim();
  }
  missions() {
    if (this.ex) { this.exercise(); return; }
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
  say(id, text, level = 'warn', cd = 5, force = false, ico = null) {
    const now = this.time;
    const danger = DANGER.test(id), tip = !danger && (level === 'bad' || level === 'warn') && id !== 'pad';
    const raw = text;
    text = plainText(text);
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
    el.innerHTML = (ico ? ICO[ico] || '' : level === 'good' ? '<svg class="i" aria-hidden="true"><use href="#i-check"/></svg>' : '') + `<span>${guideHTML(raw, this.dev())}</span>`;
    box.appendChild(el);
    const ms = level === 'info' || level === 'good' ? 3200 : 4500;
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
    const over = !$('#dr-over').classList.contains('hidden');
    const touring = this.tour && this.tour.on;
    // visite guidée : la conduite attend, mais la caméra garde le chargeur et la destination dans la zone libre,
    // à côté de la bulle de la visite (demande 277)
    if (this.paused || help || over || touring || (hidden && this.portraitPause !== false)) {
      const cmd = this.input.get(); this.sync(0);
      // aide-mémoire ouvert : manches et pédales relâchés, puis une commande de conduite le ferme (la conduite repart)
      if (help && !this.paused && !over && !touring) {
        const on = ['throttle', 'brake', 'steer', 'lift', 'curl'].some((k) => Math.abs(cmd[k]) > 0.3);
        if (!on) this.helpFree = true;
        else if (this.helpFree) { this.helpFree = false; $('#dr-help').classList.add('hidden'); }
      } else this.helpFree = false;
      // aide ou pause ouverte : le panneau Commandes et la consigne suivent quand même l'appareil utilisé (clavier ou manette)
      if ((help || this.paused) && !touring && this.dev() !== this.cmdDev) { this.syncNow(); this.fitPanels(); }
      this.camera(touring ? Math.min(dt, 0.1) : 0); this.engine.stop(); return;
    }
    this.helpFree = false;
    // manette branchée pendant la visite guidée : message à la fin de la visite
    if (this.padLate) { this.padLate = false; this.action('pad-on'); }
    this.acc += dt;
    let n = 0;
    // démonstration : le pilote écrit dans les mêmes entrées qu'un joueur (src/pilote.js)
    const raw = this.input.get();
    this.lastRaw = raw;
    // plan « Objectif » : toute commande de conduite de la personne l'interrompt (demande 277)
    if (this.cams.objectiveOn && Object.values(raw).some((v) => Math.abs(v) > 0.05)) this.cams.stopObjective();
    // fin de la démonstration : le chargeur reste arrêté jusqu'à la fin de la phrase, puis la fenêtre de fin s'ouvre
    if (this.demoWait && this.auto && !this.auto.voiceBusy()) { this.demoWait = false; this.demoEnd(); }
    const inp = this.auto ? (this.demoWait ? this.auto.hold(Math.min(dt, 0.1)) : this.auto.input(Math.min(dt, 0.1))) : raw;
    this.lastInp = inp;
    while (this.acc >= STEP && n < 12) {
      S.step(STEP, inp);
      this.acc -= STEP; n++;
    }
    if (n >= 12) this.acc = 0;
    if (!S.tip) this.time += dt;
    this.yard.update(dt, () => [...S.bodyPts(), [S.jx, S.jz]], S.pourInto === 'truck' && S.pouring > 0 && S.pourAt ? { at: S.pourAt, rho: S.density() * 1000 } : null);
    if (this.yard.truck.away && this.yard.truck.away.waiting) this.say('truck-blocked', 'Le camion vide attend : dégagez sa place pour qu\'il puisse reculer.', 'info');
    this.yard.walker.update(dt, S);
    this.yard.targets.pulse(this.time, S, Math.max(S.y, 0));
    this.mapT = (this.mapT || 0) - dt;
    if (this.mapT <= 0) {
      this.mapT = 0.1; this.map.draw(this);
      // prochaine cible : numéro et distance (comme le plan du chariot)
      { const T = this.targetList && this.targetList[0], el = $('#dr-map-next'), S = this.sim;
        const t = T ? `→ ${T.label ?? ''} · ${Math.round(Math.hypot(T.x - S.jx, T.z - S.jz))} m` : '';
        if (el && el.textContent !== t) el.textContent = t; }
      // plan sous la barre de boutons (elle peut passer sur deux lignes)
      const tb = $('#dr-top').getBoundingClientRect(), mp = $('#dr-map');
      const top = Math.round(tb.bottom + 8) + 'px'; if (mp.style.top !== top) mp.style.top = top;
      this.fitDash();
      this.fitPanels();
    }
    if (this.yard.truck.away && !this.truckFullT) this.truckFullT = this.time;
    if (this.yard.truckBack) { this.yard.truckBack = false; this.say('truck-back', 'Le camion vide est en place.', 'info', 0); }
    for (const e of S.events.splice(0)) this.say(e.id, e.text, e.level);
    this.missions();
    this.syncNow();
    // touches enfoncées : leur ligne s'allume dans le panneau Commandes
    if (this.cmdDev === 'kb') for (const r of this.cmdRows || []) r.el.classList.toggle('on', r.codes.some((c) => this.input.keys.has(c)));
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
    // surcharge : plus que la charge nominale dans le godet (godet comble de gravier : environ 105 %).
    // Le chargeur fonctionne encore, mais la marge de stabilité prévue par le fabricant n'y est plus.
    const pcL = S.loadMass() / RATED;
    if (pcL > 1.005 && !S.inPile && !S.tip) {
      const pct = Math.round(pcL * 100);
      if (kmh > 1) {
        this.overT = (this.overT || 0) + dt;
        if (this.overT > 1) this.say('overload', `Le godet porte ${pct} % de la charge nominale pendant le déplacement. Arrêtez-vous {S} et déversez un peu de matériau {G}.`, 'bad');
      } else {
        this.overT = 0;
        this.say('overload-info', `Le godet porte ${pct} % de la charge nominale. Déversez un peu de matériau avant de rouler {G}.`, 'info', 10);
      }
    } else this.overT = 0;
    if (this.raisedT > 1.2) this.say('raised', 'Le godet est levé pendant le déplacement. Abaissez-le à environ 40 cm du sol {F}.', 'warn');
    if (S.stab.side > (ini ? 0.5 : 0.6) && Math.abs(S.aLat) > 0.6) this.say('turn-fast', 'Le virage est trop rapide : ralentissez avant de tourner {S}.', 'bad');
    if (S.stab.front > (ini ? 0.7 : 0.75)) this.say('front', 'Le chargeur est près de basculer vers l\'avant. Abaissez le godet {F} et freinez doucement {S}.', 'bad');
    this.siteRules(dt);
  }

  // règles du chantier : vitesse, piéton, passage pour piétons, angle mort, klaxon, pente
  siteRules(dt) {
    const S = this.sim, W = this.yard.walker, kmh = Math.abs(S.kmh()), moving = Math.abs(S.v) > 0.3;
    if (kmh > 10.5) this.say('speed', 'La vitesse dépasse 10 km/h, la limite du chantier. Ralentissez {S}.', 'bad');
    // piéton : distance au contour de la machine
    let dmin = 99;
    for (const [x, z] of S.bodyPts()) dmin = Math.min(dmin, Math.hypot(x - W.x, z - W.z));
    { const b = S.bucket(1.75, -0.52), [bx, bz] = S.frontPt(b.x, 0); dmin = Math.min(dmin, Math.hypot(bx - W.x, bz - W.z) - 1.4); }
    this.pedIn = dmin < ZONE_R;
    if (dmin < 0.45 && !S.tip && moving) { S.v = 0; this.over('pedestrian'); return; }
    // en marche arrière : piéton derrière le chargeur (angle mort)
    const [rx, rz] = S.rearPt(-3.5, 0), c = Math.cos(S.psi), sn = Math.sin(S.psi);
    const du = (W.x - rx) * c - (W.z - rz) * sn, dw = (W.x - rx) * sn + (W.z - rz) * c;
    if (S.v < -0.2 && du < 0 && du > -10 && Math.abs(dw) < 3) this.say('blind', 'Un piéton est derrière le chargeur, dans l\'angle mort. Arrêtez-vous {S} et attendez qu\'il s\'éloigne.', 'bad', 4);
    else if (W.crossing() && moving && dmin < 6) this.say('ped-cross', 'Un piéton traverse : arrêtez-vous {S} et laissez-le passer.', 'bad', 4);
    else if (moving && this.pedIn) this.say('pedestrian', 'Un piéton est à moins de 3,5 m du chargeur. Arrêtez-vous {S} et attendez qu\'il sorte de la zone.', 'bad', 4);
    // chargeur arrêté sur le chemin du piéton : le piéton attend (src/sim-site.js, Walker.blocked)
    else if (!moving && W.blocked) this.say('ped-wait', 'Le piéton attend : dégagez le passage pour piétons pour qu\'il puisse traverser.', 'info', 15);
    // départ : klaxonner avant de rouler (exercices) ; marche arrière : regarder derrière et klaxonner
    const startMove = Math.abs(this.lastV) < 0.05 && Math.abs(S.v) >= 0.05;
    if (startMove && this.ex && S.v < 0 && this.time - this.hornT > 8) this.say('reverse-horn', 'Avant de reculer, regardez derrière vous et klaxonnez {H}.', 'warn');
    this.lastV = S.v;
    // pente : godet chargé du côté haut de la pente ; pas de virage dans la pente
    if (S.onSlope && moving) {
      const downhill = S.pitch * Math.sign(S.v) < 0;   // l'avant descend
      if (S.load > 0.5 && downhill && S.v > 0) this.say('slope-load', 'Le godet est chargé : descendez la pente en marche arrière {Q}, pour garder le godet du côté du haut.', 'warn');
      if (Math.abs(S.gamma) > 0.14) this.say('slope-turn', 'Dans la pente, roulez en ligne droite et tournez seulement sur le plat.', 'warn');
    }
  }

  // ------------------------------------------------------------- affichage : machine et tableau de bord
  sync(dt) {
    const S = this.sim, m = this.app.machine;
    m.update({ lift: S.lift, curl: S.curl, steer: S.gamma }, this.app.clock.elapsedTime);
    if (this.blind) this.blind.update({ lift: S.lift, curl: S.curl, steer: S.gamma }, !!this.pedIn);
    m.setFill(S.load / 3.1, S.mat ? S.mat.color : undefined);
    this.pose(dt);
    m.rollFromWorld();
    // tableau de bord
    const kmh = S.kmh();
    this.dash(S, kmh);
    // godet : vue de côté, hauteur, état (cavé, à plat, lame vers le bas)
    const h = S.carryHeight(), bs = bucketState(S);
    $('#dr-h').textContent = `${nf(h)} m`;
    const cu = $('#dr-curl'); cu.textContent = bs.txt; cu.className = 'bk-state k-' + bs.kind;
    const full = STAB_EXAMPLE.godet * 1.1;   // godet comble (m³)
    if (!this.bucketView) this.bucketView = new BucketView($('#bk-view'));
    const mn = MAT_NAME[S.mat && S.mat.name] || '';
    // devant le godet : obstacle et distance horizontale depuis la lame (lue à la même échelle que le godet)
    this.front = frontScan(S, this.yard);
    this.bucketView.draw(S, full, mn ? mn[0].toUpperCase() + mn.slice(1) : '', this.front);
    { const f = this.front, el = $('#dr-front'), v = f ? `${f.name}, ${f.gap < 0.05 ? (f.over ? 'sous le godet' : 'contact') : nf(f.gap) + ' m'}` : 'rien à moins de 10 m';
      if (el.textContent !== v) el.textContent = v; }
    const t = S.loadMass() / 1000;
    // godet vide : le dessin du godet et la balance (0 %) le montrent ; la ligne volume · matériau se masque (demande 230)
    { const empty = S.load < 0.05, row = $('#dr-load').parentNode;
      if (row.classList.contains('empty') !== empty) row.classList.toggle('empty', empty);
      if (!empty) $('#dr-load').textContent = `${nf(S.load)} m³ · ${nf(t)} t`; }
    // aide (niveau Initiation) : le godet est au-dessus de la benne
    // (sauf si l'aide à l'approche est affichée : sa pastille « Hauteur » le dit déjà, demande 237)
    $('#dr-bed').classList.toggle('hidden', !(this.level === 'initiation' && S.overBed && S.load > 0.05 && !(this.apr && this.apr.on)));
    // balance : poids dans le godet, en % de la charge nominale (vert vide, jaune, rouge plein ; au-delà : surcharge)
    {
      const kg = S.loadMass(), pc = kg / RATED, el = $('#eq-load');
      el.style.height = `${Math.min(100, pc / GAUGE_MAX * 100)}%`;
      $('#bk-full').style.bottom = `${Math.min(100, full * S.density() * 1000 / RATED / GAUGE_MAX * 100)}%`;
      const over = pc > 1.005;
      el.style.background = loadColor(pc); el.className = over ? 'over' : '';
      $('#bk-gauge-l').textContent = over ? 'Surcharge' : pc > 0.97 ? 'Plein' : 'Charge';
      $('#bk-gauge').classList.toggle('over', over);
      $('#eq-load-t').textContent = `${Math.round(pc * 100)} %`;
      if (S.load >= 0.05) $('#eq-mat').textContent = `${MAT_NAME[S.mat && S.mat.name] || 'matériau'} · ${nf(S.density())} t/m³`;
    }
    if (!this.dataPanel) {
      // références des couleurs de pneu : roue avant à la charge nominale, godet en transport ; roue arrière à vide
      const full = wheelLoads(BALANCE.compute({ lift: 0.06, curl: 0.2, gamma: 0, loadKg: RATED }));
      const empty = wheelLoads(BALANCE.compute({ lift: 0.06, curl: 0.2, gamma: 0, loadKg: 0 }));
      this.dataPanel = new DataPanel($('#dr-col'), { front: full.w.avG, rear: empty.w.arG, rated: RATED });
    }
    this.dataPanel.draw(S);
    // pas de chronomètre pendant la conduite (demande 244) : le temps reste au bilan
    { const cl = this.cams.label, el = $('#dr-cam'); if (el.textContent !== cl) el.textContent = cl; }
  }

  // console du bas (comme la bande du bas du chariot) : voyants ronds, vitesse, marche, rapport, articulation.
  // Démarrage : les commandes encore à faire (ceinture, frein P, marche) sont encadrées et s'allument à tour de rôle.
  dash(S, kmh) {
    const set = (el, cls) => { if (el && el.className !== cls) el.className = cls; };
    const notReady = !(S.belt && !S.park && S.gear !== 'N') && !S.tip;
    const todo = notReady ? [!S.belt && 'dv-belt', S.park && 'dv-park', S.gear === 'N' && 'gear'].filter(Boolean) : [];
    const turn = todo.length ? todo[Math.floor(performance.now() / 900) % todo.length] : null;
    const dv = (id, cls) => set($('#' + id), 'dv ' + (id === 'dv-belt' || id === 'dv-park' ? 'dv-btn ' : 'dv-eng ') + cls + (todo.includes(id) ? ' todo' : '') + (id === turn ? ' todo-on' : ''));
    dv('dv-belt', S.belt ? 'ok' : 'bad');
    dv('dv-engine', 'ok');
    dv('dv-beacon', 'amber blink');
    dv('dv-park', S.park ? 'amber' : '');
    const v = nf(Math.abs(kmh), 0); if ($('#dr-v').textContent !== v) $('#dr-v').textContent = v;
    $('#hud-dash').classList.toggle('over', Math.abs(kmh) > 10.5);
    for (const b of $$('#hud-dash [data-dact^="gear-"]')) { const g = b.dataset.dact.slice(5); set(b, (g === S.gear ? 'on g-' + g : '') + (turn === 'gear' && g === 'AV' ? ' todo-on' : '')); }
    for (const b of $$('#hud-dash [data-dact^="range-"]')) set(b, b.dataset.dact === 'range-' + S.range ? 'on' : '');
    // articulation : châssis avant tourné (vue de dessus), angle et côté ; ψ + = à gauche
    const deg = S.gamma * 180 / Math.PI, a = Math.round(Math.abs(deg));
    const f = $('#dd-art-f'), tr = `rotate(${(-deg).toFixed(1)})`; if (f.getAttribute('transform') !== tr) f.setAttribute('transform', tr);
    const st = a < 2 ? 'Droit' : `${deg > 0 ? '← ' : ''}${a}°${deg < 0 ? ' →' : ''}`;
    if ($('#dd-steer').textContent !== st) $('#dd-steer').textContent = st;
    const sr = Math.max(-1, Math.min(1, S.gamma / 0.7)), sb = $('#dd-sbar');
    sb.style.left = `${50 - Math.max(0, sr) * 50}%`; sb.style.width = `${Math.abs(sr) * 50}%`;
    // « Prêt à rouler » (Initiation) : seulement tant que le chargeur n'est pas prêt
    $('#dr-ready').classList.toggle('hidden', !(this.level === 'initiation' && notReady));
  }

  // position du modèle ; renversement : rotation autour de la ligne des roues (côté) ou de l'essieu avant
  pose(dt) {
    const S = this.sim, root = this.app.machine.root;
    root.rotation.order = 'YXZ';
    // pneus : la machine s'écrase, tangue et roule un peu sur ses pneus (sim-pneus.js)
    const T = S.tires;
    root.rotation.set(T.r, S.psi, T.p);
    root.position.set(S.jx, T.y, S.jz);
    // basculement (repère du châssis arrière) : rotation autour de la ligne d'appui au sol
    if (S.roll > 0 || S.pitchTip > 0) {
      const B = S.bal && S.bal.tri, g = S.gamma, M = new THREE.Matrix4();
      const about = (a, b, ang) => {
        // axe a → b au sol ; sens : le côté intérieur (articulation) monte
        const P = new THREE.Vector3(a[0], 0, a[1]), ax = new THREE.Vector3(b[0] - a[0], 0, b[1] - a[1]).normalize();
        const R = new THREE.Matrix4().makeRotationAxis(ax, ang), q = new THREE.Vector3(0, 0, 0).sub(P).applyMatrix4(R);
        const sgn = q.y >= 0 ? 1 : -1;
        R.makeRotationAxis(ax, sgn * ang);
        return new THREE.Matrix4().makeTranslation(P.x, 0, P.z).multiply(R).multiply(new THREE.Matrix4().makeTranslation(-P.x, 0, -P.z));
      };
      if (S.roll > 0 && B) {
        const d = S.rollDir, fw = d > 0 ? B.fr : B.fl, st = AXLE_STOP;
        M.multiply(about(fw, [-1.65, d * 1.4], Math.max(0, S.roll - st)));
        M.multiply(about(B.p, fw, Math.min(S.roll, st)));
      } else if (S.pitchTip > 0) {
        const c = Math.cos(g), s2 = Math.sin(g);
        M.multiply(about([1.65 * c - 1.4 * s2, -1.65 * s2 - 1.4 * c], [1.65 * c + 1.4 * s2, -1.65 * s2 + 1.4 * c], S.pitchTip));
      }
      root.updateMatrix();
      root.matrix.multiply(M);
      root.matrix.decompose(root.position, root.quaternion, root.scale);
    }
    if (S.tip && S.tip.down > 0.8 && $('#dr-over').classList.contains('hidden')) this.over(S.tip.kind);
  }

  // règle d'arrêt (demande 275) : le titre dit le fait, le texte donne le bon geste
  over(kind) {
    $('#dr-over-b').innerHTML = '';
    $('#dr-over').classList.remove('win');
    const T = {
      pedestrian: ['Exercice arrêté : piéton heurté', "Le chargeur a touché un piéton. Le piéton était dans la zone de travail du chargeur. Ralentissez près des zones piétonnes et arrêtez-vous au passage pour piétons. Si une personne approche, arrêtez le chargeur et attendez qu'elle s'éloigne. En marche arrière, regardez derrière vous."], side: ['Exercice arrêté : renversement sur le côté', "Le chargeur s'est renversé sur le côté. La vitesse en virage était trop grande pour la hauteur de la charge. Avec le godet levé et chargé, le centre de gravité monte, et le chargeur se renverse plus facilement. Ralentissez avant le virage et transportez la charge avec le godet bas. Si le chargeur se renverse, restez dans la cabine, ceinture bouclée."],
      front: ['Exercice arrêté : basculement vers l\'avant', "Le chargeur a basculé vers l'avant. Les roues arrière ont quitté le sol. La charge était trop loin devant, ou le freinage trop brusque avec le godet levé. Gardez la charge basse et près de la machine, et freinez en douceur."] }[kind];
    $('#dr-over-t').textContent = T[0];
    $('#dr-over-p').textContent = T[1] + (this.sim.belt || kind === 'pedestrian' ? '' : ' La ceinture n\'était pas bouclée. Bouclez-la avant de rouler : elle vous garde dans l\'espace protégé de la cabine.');
    $('#dr-over').classList.remove('hidden');
    $('#dr-msgs').innerHTML = '';
  }

  // ------------------------------------------------------------- matériau qui tombe du godet
  updateGrains(dt) {
    const S = this.sim, scene = this.app.scene;
    if (S.pouring > 0.05 && S.pourAt && !S.tip) {
      this.grainMat = this.grainMat || new THREE.MeshStandardMaterial({ color: 0x7a6f5f, roughness: 1 });
      if (S.mat) this.grainMat.color.setHex(S.mat.color);
      this.grainGeo = this.grainGeo || new THREE.DodecahedronGeometry(0.09, 0);
      const k = Math.min(6, Math.ceil(S.pouring * 3));
      for (let i = 0; i < k && this.grains.length < 160; i++) {
        const g = new THREE.Mesh(this.grainGeo, this.grainMat);
        // départ : bord avant de la lame, entre les dents ; vitesse dans le sens du fond du godet (le matériau glisse)
        const [x, y, z] = S.pourAt, a = S.psi + S.gamma, w = (Math.random() - 0.5) * 2.5, [du, dy] = S.pourDir || [0, -1];
        const sp = 0.5 + Math.random() * 0.6, f = (Math.random() - 0.2) * 0.12;
        g.position.set(x + Math.cos(a) * f + Math.sin(a) * w, y, z - Math.sin(a) * f + Math.cos(a) * w);
        g.userData.v = Math.min(0, dy * sp) - Math.random() * 0.3;
        g.userData.vx = Math.cos(a) * Math.max(0, du) * sp; g.userData.vz = -Math.sin(a) * Math.max(0, du) * sp;
        g.scale.setScalar(0.6 + Math.random() * 0.9);
        scene.add(g); this.grains.push(g);
      }
    }
    const T = this.yard.truck;
    for (let i = this.grains.length - 1; i >= 0; i--) {
      const g = this.grains[i];
      g.userData.v -= 9.81 * dt;
      g.position.y += g.userData.v * dt;
      g.position.x += (g.userData.vx || 0) * dt; g.position.z += (g.userData.vz || 0) * dt;
      const Hb = this.yard.hopper.bed;
      const floor = T.bed.contains(g.position.x, g.position.z) ? 1.4 + T.load.scale.y : Hb.contains(g.position.x, g.position.z) ? 2.1 : Math.max(this.yard.pileHeight(g.position.x, g.position.z), this.yard.zone.height(g.position.x, g.position.z), this.yard.ground(g.position.x, g.position.z));
      if (g.position.y < floor) { scene.remove(g); this.grains.splice(i, 1); }
    }
  }
  clearGrains() { for (const g of this.grains) this.app.scene.remove(g); this.grains = []; }

  // ------------------------------------------------------------- sons : klaxon et alarme de recul
  beep(f, d, vol = 0.12) {
    if (this.muted) return;
    try {
      this.ac = this.ac || this.engine.ctx || new (window.AudioContext || window.webkitAudioContext)();
      const o = this.ac.createOscillator(), g = this.ac.createGain(), t = this.ac.currentTime;
      o.type = 'square'; o.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + d);
      o.connect(g).connect(this.ac.destination); o.start(t); o.stop(t + d + 0.02);
    } catch (e) { /* son indisponible */ }
  }
  sound(dt) {
    const S = this.sim, inp = this.lastInp || {};
    this.engine.init(this.ac);
    this.ac = this.ac || this.engine.ctx;
    // chocs : un son à chaque contact (camion, blocs, trémie, cônes…)
    for (const im of S.impacts.splice(0)) this.engine.impact(im.kind, im.v, this.muted);
    const hyd = Math.min(1, Math.abs(inp.lift || 0) + 0.6 * Math.abs(inp.curl || 0));
    this.engine.update({ on: !S.tip, muted: this.muted, throttle: S.park ? 0.15 * (inp.throttle || 0) : inp.throttle || 0, v: S.v, hyd, load: S.inPile ? Math.min(1, S.pileDepth * 2) : 0 }, dt);
    if (S.gear === 'AR' && !S.park && !S.tip) {
      this.bk = (this.bk || 0) + dt;
      if (this.bk > 0.9) { this.bk = 0; this.beep(1250, 0.45, 0.05); }
    } else this.bk = 0.8;
  }

  // ------------------------------------------------------------- caméras (src/sim-camera.js)
  camera(dt) {
    this.cams.update(dt); this.sunFollow();
    // rétroviseurs : image réfléchie en vue Cabine
    (this.mirrors || (this.mirrors = new Mirrors(this.app))).setOn(this.cams.mode === 'cab' && !this.cams.tour && !((this.cams.back || 0) > 0.5));
    // aide à l'approche (tas, benne, trémie) : panneau à droite avec une vue de côté du godet
    if (!this.apr) this.apr = new Approach(this);
    this.apr.update(dt, this.app.mode === 'drive' && !this.paused && !this.cams.tour);
    // dessins après l'image principale : rétroviseurs, vue d'approche
    this.app.afterRender = (r) => { if (this.mirrors && this.mirrors.on) this.mirrors.draw(r); if (this.apr && this.apr.on) this.apr.draw(r); };
  }
  // soleil (et ombres) centré sur le chargeur, par pas de 2 m (ombres stables) ; zone d'ombre large comme au chariot
  sunFollow(on = true) {
    const sun = this.app.sun; if (!sun) return;
    const sc = sun.shadow.camera;
    if (!on) {
      sun.position.set(9, 18, 7); sun.target.position.set(0, 0, 0);
      Object.assign(sc, { left: -12, right: 12, top: 10, bottom: -10, near: 1, far: 50 }); sc.updateProjectionMatrix();
      this.sunWide = false; return;
    }
    if (!this.sunWide) { Object.assign(sc, { left: -34, right: 34, top: 24, bottom: -24, near: 1, far: 80 }); sc.updateProjectionMatrix(); this.sunWide = true; }
    const x = Math.round(this.sim.jx / 2) * 2, z = Math.round(this.sim.jz / 2) * 2;
    sun.position.set(x + 14, 30, z + 8); sun.target.position.set(x, 0, z);
  }
}
