// Formation : conduite sécuritaire du chargeur sur roues (Pavillon de l'Avenir, Service aux entreprises
// Kamouraska–Rivière-du-Loup).
// Application : menus et étapes, vignettes de sécurité et de techniques de travail, signaux à bras,
// chargeur en 3D (explore.js), module de stabilité, poste de conduite (symboles), quiz, révision,
// vérification journalière. Même interface que la formation chariot élévateur (app/style-chariot.css).
import * as THREE from 'three';
import { installPhoneUI } from './phone-ui.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { VERSION } from './version.js';
import { Loader } from './loader.js';
import { Explorer } from './explore.js';
import { Drive, driveKeysHTML, driveTouchHTML } from './sim.js';
import { HomeTurntable } from './home3d.js';
import { Narrator } from './narrator.js';
import { startTypo } from './typo.js';
import { ILLUS, signalSVG, symbolSVG, stabSide, stabRear } from './illustrations.js';
import {
  STEPS, THEORY_STEPS, stepOf, THEORY, TECH, SIGNALS, QUIZ, QUIZ_INVITE, GOLDEN_RULES, READY, NEXT_PATH, INSPECTION,
  WELCOME_VOICE, DASH_GROUPS, SYMBOLS, symVoice, STAB_EXAMPLE, TOOL_RATIO, STAB_TEXT, STAB_VOICE, DENSITY, WEIGHT_TEXT,
  LEVELS, levelOf, DRIVE_RULES, PARTS,
} from './data.js';

const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const strong = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const shuffle = (a) => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const kg = (n) => `${Math.round(n).toLocaleString('fr-CA')} kg`;
const store = {
  get(k, d) { try { const v = localStorage.getItem('chargeur-' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('chargeur-' + k, JSON.stringify(v)); } catch (e) { /* stockage indisponible */ } },
};
export const slideVoice = (s) => [s.t + '.', s.d, ...s.p].join(' ');
// texte lu à l'ouverture d'une étape (narration des pages)
export const pageVoice = (t) => (t === 'home' ? WELCOME_VOICE : t === 'stab' ? `${stepOf(t).voice} ${STAB_VOICE}` : (stepOf(t) || {}).voice);
// paliers de la taille du texte (boutons A− / A+ de la barre du haut)
const UI_STEPS = [0.8, 0.9, 1, 1.15, 1.3, 1.5, 1.75];
const COLOR_NAME = { rouge: 'Rouge', jaune: 'Jaune', vert: 'Vert', bleu: 'Bleu', cmd: 'Commande' };

// les deux séries de vignettes : étape 1 (sécurité) et étape 3 (techniques de travail)
const DECKS = {
  theory: { slides: THEORY, quiz: 'quiz-theory', key: 'theoryRead' },
  tech: { slides: TECH, quiz: 'quiz-tech', key: 'techRead' },
};

// ----------------------------------------------------------------- application
class App {
  constructor() {
    this.settings = Object.assign({ quality: 'high', scale: 'auto', narrSlides: false, student: false }, store.get('settings', {}));
    this.store = store;
    this.mode = 'menu';
    this.progress = store.get('progress', {}) || {};
    this.read = { theory: store.get('theoryRead', {}) || {}, tech: store.get('techRead', {}) || {} };
    this.deckIdx = { theory: 0, tech: 0 };
    this.clock = new THREE.Clock();
    this.narrator = new Narrator();
    this.narrator.setEnabled(true);
    this.bindUI();
    this.applyLook();
    this.applyTouch();
    this.buildMenu();
    // téléphone : barre d'application, onglets en bas, feuilles, commande de la narration au même endroit (comme le chariot)
    this.phone = installPhoneUI(this, { kicker: "Chargeur sur roues", title: "Conduite sécuritaire du chargeur sur roues", machine: 'discover', machineLabel: 'Le chargeur', practice: 'ex', practiceTabs: ['ex', 'drive'],
      slide: (d) => { const k = this.currentTab; if (this.mode === 'menu' && DECKS[k]) { this.deckUser = true; this.showSlide(k, this.deckIdx[k] + d); } } });
    this.applyLook();
    $('#loading').classList.add('hidden');
    this.syncNav();
    // la 3D se prépare après le premier affichage de l'accueil (page visible plus tôt) ; une action de
    // l'utilisateur (toucher, clic, touche) termine la préparation d'un coup avant d'être traitée
    const early = () => this.ensure3D();
    for (const ev of ['pointerdown', 'mousedown', 'touchstart', 'keydown', 'click', 'wheel']) addEventListener(ev, early, { capture: true, passive: true });
    this.dropEarly = () => { for (const ev of ['pointerdown', 'mousedown', 'touchstart', 'keydown', 'click', 'wheel']) removeEventListener(ev, early, { capture: true }); };
    requestAnimationFrame(() => setTimeout(() => this.ensure3D(), 0));
    setTimeout(() => this.ensure3D(), 250);   // filet : onglet en arrière-plan (pas d'image affichée)
  }

  // moteur 3D, cour, chargeur, catalogue des pièces, accueil 3D et simulateur : une seule fois
  ensure3D() {
    if (this.ready3D) return;
    this.ready3D = true;
    if (this.dropEarly) this.dropEarly();
    try {
      this.initRenderer();
    } catch (e) {
      const l = $('#loading'); l.textContent = "La 3D n'est pas disponible dans ce navigateur (WebGL). Mettez le navigateur à jour ou essayez un autre navigateur."; l.classList.remove('hidden');
      throw e;
    }
    this.buildSite();
    this.machine = new Loader(this.scene);
    this.explorer = new Explorer(this);
    this.home3d = new HomeTurntable(this);
    this.drive = new Drive(this);
    this.syncSteps();
    this.loop();
  }

  // ------------------------------------------------------------- rendu 3D
  initRenderer() {
    const r = this.renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: /[?&]capture/.test(location.search) });
    r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    r.setSize(innerWidth, innerHeight);
    r.shadowMap.enabled = this.settings.quality !== 'low';
    r.shadowMap.type = THREE.PCFSoftShadowMap;
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.05;
    $('#app').appendChild(r.domElement);
    const s = this.scene = new THREE.Scene();
    s.background = new THREE.Color(0xcfd9e2);
    s.fog = new THREE.Fog(0xcfd9e2, 40, 110);
    const pm = new THREE.PMREMGenerator(r);
    s.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    s.environmentIntensity = 0.6;
    s.add(new THREE.HemisphereLight(0xffffff, 0x8a8478, 1.0));
    const sun = new THREE.DirectionalLight(0xffffff, 1.7);
    sun.position.set(9, 18, 7); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -12, right: 12, top: 10, bottom: -10, near: 1, far: 50 });
    sun.shadow.bias = -0.0006;
    s.add(sun);
    this.camera = new THREE.PerspectiveCamera(45, innerWidth / innerHeight, 0.05, 200);
    this.camera.position.set(9, 4, 9);
    this.camera.lookAt(0, 1.6, 0);
    addEventListener('resize', () => {
      r.setSize(innerWidth, innerHeight);
      this.camera.aspect = innerWidth / innerHeight; this.camera.updateProjectionMatrix();
      if (this.settings.scale === 'auto') this.applyLook();
      this.fitSlideText();
    });
  }

  // cour de gravier : sol, tas de gravier, cônes
  buildSite() {
    const s = this.site = new THREE.Group();
    this.scene.add(s);
    const ground = new THREE.Mesh(new THREE.CircleGeometry(60, 48), new THREE.MeshStandardMaterial({ color: 0xa9a294, roughness: 0.95 }));
    ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; s.add(ground);
    const pad = new THREE.Mesh(new THREE.CircleGeometry(9, 40), new THREE.MeshStandardMaterial({ color: 0x9b9384, roughness: 1 }));
    pad.rotation.x = -Math.PI / 2; pad.position.y = 0.005; pad.receiveShadow = true; s.add(pad);
    const pile = new THREE.Mesh(new THREE.ConeGeometry(4.2, 2.6, 28, 1, false), new THREE.MeshStandardMaterial({ color: 0x8c8577, roughness: 1, flatShading: true }));
    pile.position.set(10.5, 1.3, -6); pile.scale.set(1, 1, 0.8); pile.castShadow = true; pile.receiveShadow = true; s.add(pile);
    const cone = (x, z) => {
      const c = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.5, 14), new THREE.MeshStandardMaterial({ color: 0xff6a13, roughness: 0.6 }));
      c.position.set(x, 0.25, z); c.castShadow = true; s.add(c);
    };
    cone(-6.5, 4); cone(-6.5, -4); cone(6.5, 5);
  }

  // ------------------------------------------------------------- boucle
  loop() {
    requestAnimationFrame(() => this.loop());
    const dt = Math.min(0.05, this.clock.getDelta());
    const t = this.clock.elapsedTime;
    if (this.mode !== 'explore' && this.camera.view && this.camera.view.enabled) this.camera.clearViewOffset();
    if (this.mode === 'explore') this.explorer.update(dt);
    else if (this.mode === 'drive') this.drive.update(dt);
    else if (this.mode !== 'shot') { if (!this.home3d.update(dt)) this.machine.update(this.machine.state, t); this.idleCamera(t); }
    this.render();
  }

  render() {
    const r = this.renderer;
    if (this.mode === 'explore' && document.body.classList.contains('xp-catalog')) {
      const el = $('#xp-view').getBoundingClientRect();
      const H = innerHeight;
      r.setScissorTest(false); r.setViewport(0, 0, innerWidth, H);
      r.setClearColor(0xdfe6ec, 1); r.clear();
      this.camera.aspect = el.width / el.height; this.camera.updateProjectionMatrix();
      r.setViewport(el.left, H - el.bottom, el.width, el.height); r.setScissor(el.left, H - el.bottom, el.width, el.height); r.setScissorTest(true);
      r.render(this.scene, this.camera);
      r.setScissorTest(false); r.setViewport(0, 0, innerWidth, H);
      return;
    }
    if (this.camera.aspect !== innerWidth / innerHeight) { this.camera.aspect = innerWidth / innerHeight; this.camera.updateProjectionMatrix(); }
    r.render(this.scene, this.camera);
  }

  // menu : la caméra tourne lentement autour du chargeur (arrière-plan des pages)
  idleCamera(t) {
    const a = 0.8 + t * 0.05;
    this.camera.position.set(Math.sin(a) * 11, 4.2, Math.cos(a) * 11);
    this.camera.lookAt(0.4, 1.6, 0);
  }

  // ------------------------------------------------------------- interface : écrans, navigation
  showScreen(sel) {
    $$('.screen').forEach((s) => s.classList.add('hidden'));
    if (sel) $(sel).classList.remove('hidden');
    this.syncNav();
  }
  syncNav() {
    const drv = this.mode === 'drive';
    document.body.classList.toggle('with-nav', !drv);
    document.body.classList.toggle('in-play', drv);
    document.body.classList.toggle('driving', drv);
    document.body.classList.remove('demo');
  }
  navWidth() {
    if (!document.body.classList.contains('with-nav') || document.body.classList.contains('phone-ui')) return 0;
    return $('#side-nav').getBoundingClientRect().right;
  }

  selectTab(t) {
    if (t === 'discover') this.ensure3D();
    if (!this.unlocked(t)) {
      const i = STEPS.findIndex((s) => s.tab === t);
      const prev = STEPS.slice(1, i).find((s) => !this.stepReq(s.tab).done);
      if (prev) { this.flash(`Étape verrouillée. Terminez d'abord l'étape ${prev.n}, ${prev.title} : ${this.stepReq(prev.tab).text}.`); return; }
    }
    this.setNavOpen(false);
    this.closeQuizInvite();
    if (t === 'discover') {
      $$('.tabs button[data-tab]').forEach((b) => b.classList.toggle('active', b.dataset.tab === t));
      this.syncNavToggle();
      this.currentTab = t;
      if (this.mode !== 'explore') this.explorer.start(null);
      this.enterStep(t);
      return;
    }
    if (this.mode === 'explore') this.explorer.exit(null);
    this.mode = 'menu';
    this.showScreen('#menu');
    this.currentTab = t;
    $$('.tabs button[data-tab]').forEach((b) => b.classList.toggle('active', b.dataset.tab === t));
    this.syncNavToggle();
    $$('.tab').forEach((s) => s.classList.toggle('active', s.id === 'tab-' + t));
    const main = $('.menu-main');
    if (main) main.scrollTop = 0;
    this.enterStep(t);
    if (DECKS[t]) requestAnimationFrame(() => this.fitSlideText());
  }
  enterStep(t) {
    const st = stepOf(t);
    this.stepsSeen = this.stepsSeen || store.get('stepsSeen', {});
    if (st && st.n) { this.stepsSeen[t] = true; store.set('stepsSeen', this.stepsSeen); }
    this.syncSteps();
    if (st) this.speakPage(pageVoice(t));
  }
  setNavOpen(on) {
    document.body.classList.toggle('nav-open', on);
    const tg = $('#nav-toggle'); if (tg) tg.setAttribute('aria-expanded', String(on));
  }
  syncNavToggle() { const cur = $('#nav-toggle .nt-cur'), act = $('.tabs button.active'); if (cur && act) cur.innerHTML = act.innerHTML; }

  // Mode individuel : chaque étape s'ouvre quand la précédente est terminée
  stepReq(tab) {
    const p = this.progress;
    const allRead = (k) => DECKS[k].slides.every((s) => this.read[k][s.t]);
    if (tab === 'theory') return { done: allRead('theory') && !!p.theoryQuiz, text: 'voir toutes les vignettes et réussir le quiz de sécurité' };
    if (tab === 'discover') return { done: this.explorer && this.explorer.allKeySeen() && !!p.partsQuiz, text: 'voir les pièces essentielles et réussir le quiz des pièces' };
    if (tab === 'tech') return { done: allRead('tech') && !!p.techQuiz, text: 'voir toutes les vignettes et réussir le quiz des techniques' };
    if (tab === 'stab') return { done: !!p.stabQuiz, text: 'réussir le quiz de stabilité' };
    if (tab === 'dash') return { done: !!p.dashQuiz, text: 'réussir le quiz du poste de conduite' };
    if (tab === 'synth') return { done: !!p.review, text: 'réussir le quiz de révision' };
    if (tab === 'ex') return { done: !!p.inspection, text: 'réussir la vérification journalière' };
    if (tab === 'drive') return { done: !!p.drive, text: 'charger le camion au simulateur' };
    return { done: true, text: '' };
  }
  unlocked(tab) {
    if (!this.settings.student) return true;
    const i = STEPS.findIndex((s) => s.tab === tab);
    if (i < 0) return true;
    return STEPS.slice(1, i).every((s) => this.stepReq(s.tab).done);
  }
  progressSet(k) { if (!k) return; this.progress[k] = true; store.set('progress', this.progress); this.syncSteps(); }
  syncSteps() {
    for (const st of STEPS) {
      const b = $(`.tabs button[data-tab="${st.tab}"]`);
      if (!b) continue;
      const done = st.n && st.tab !== 'home' && (this.settings.student ? this.stepReq(st.tab).done : (this.stepsSeen || {})[st.tab]);
      b.classList.toggle('done', !!done);
      b.classList.toggle('visited', !!done);
      b.classList.toggle('locked', !this.unlocked(st.tab));
      const li = $(`#course-path li[data-step="${st.tab}"]`);
      if (li) { li.classList.toggle('done', !!done); li.classList.toggle('visited', !!done); li.classList.toggle('locked', !this.unlocked(st.tab)); }
    }
    document.body.classList.toggle('student', !!this.settings.student);
  }

  flash(t) {
    let el = $('#flash');
    if (!el) { el = document.createElement('div'); el.id = 'flash'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
    el.textContent = t; el.classList.add('on');
    clearTimeout(this.flashT); this.flashT = setTimeout(() => el.classList.remove('on'), 4200);
  }

  // narration des pages (option) : la voix lit la page affichée
  speakPage(text) {
    if (!this.settings.narrSlides || !text) return;
    this.narrator.sayAll([text]);
  }
  syncVoiceBtn() {
    const b = $('#voice-btn');
    if (!b) return;
    b.classList.toggle('off', !this.settings.narrSlides);
    b.setAttribute('aria-pressed', String(!!this.settings.narrSlides));
  }

  // ------------------------------------------------------------- construction du menu
  buildMenu() {
    $$('.app-version').forEach((e) => { e.textContent = `v${VERSION}`; });
    const ico = (id) => `<svg class="sec-ico" aria-hidden="true"><use href="#ic-${id}"/></svg>`;
    $('#level-row').innerHTML = LEVELS.map((l) => `<button type="button" class="level-btn" role="radio" aria-checked="false" data-level="${l.id}"><b>${esc(l.t)}</b><span>${esc(l.d)}</span></button>`).join('');
    document.querySelectorAll('#level-row [data-level]').forEach((b) => b.addEventListener('click', () => this.setLevel(b.dataset.level)));
    this.syncLevel();
    $('#home-fig').innerHTML = `<div class="home-stage"><img src="assets/chargeur.webp?v=${VERSION}" width="1200" height="750" decoding="async" alt="Le chargeur sur roues articulé de la formation, godet au sol"><canvas id="home-3d" aria-hidden="true"></canvas></div><figcaption>Le chargeur de la formation : châssis avant et arrière reliés par l'articulation centrale.</figcaption>`;
    const total = STEPS.reduce((a, s) => a + (s.min || 0), 0);
    $('#home-dur').textContent = `Durée : environ ${Math.floor(total / 60)} h ${String(total % 60).padStart(2, '0')} en classe`;
    $('#course-path').innerHTML = STEPS.filter((s) => s.tab !== 'home').map((st) => `<li data-step="${st.tab}"${st.practice ? ' class="practice"' : ''}><button data-goto="${st.tab}">${ico(st.icon)}${st.practice ? '<span class="p-tag">Pratique</span>' : ''}<span class="p-step">${st.practice ? '' : st.n + '. '}${st.title}</span><span class="p-goal">${st.goal} · ${st.min} min</span></button></li>`).join('');
    for (const st of STEPS) {
      const head = $(`#tab-${st.tab} .sec-head`);
      if (!head) continue;
      const num = st.practice ? '' : `<span class="step-num" aria-hidden="true">${String(st.n).padStart(2, '0')}</span>`;
      const kicker = st.practice ? '' : `Étape ${st.n} sur ${THEORY_STEPS}`;
      const extra = DECKS[st.tab] ? `<div class="sec-tools"><button class="sec-reset" data-reset="${st.tab}" title="Pour un nouveau groupe, remettre toutes les vignettes à « non consultée »"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M3 4v5h5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>Tout décocher</button></div>` : '';
      head.classList.toggle('teal', !!st.n && st.n % 2 === 0);
      head.classList.toggle('slim', !!st.practice);
      head.innerHTML = `${ico(st.icon)}${num}<div>${kicker ? `<span class="kicker">${kicker}</span>` : ''}<h2 class="tab-title">${st.title}</h2><p class="lead">${st.lead}</p></div>${extra}`;
    }
    $$('[data-reset]').forEach((b) => b.addEventListener('click', () => this.resetDeck(b.dataset.reset)));
    for (const k of Object.keys(DECKS)) this.buildDeck(k);
    this.buildStab();
    this.buildDash();
    this.buildEx();
    this.buildDrive();
    this.buildSynth();
    this.syncSteps();
    this.syncVoiceBtn();
    this.selectTab('home');
  }

  // ------------------------------------------------------------- vignettes (étapes 1 et 3)
  buildDeck(k) {
    const D = DECKS[k], R = this.read[k];
    $('#' + k).innerHTML = `<div class="sec-deck">
      <div class="sec-strip" role="tablist">${D.slides.map((s, i) => `<button class="sec-thumb${R[s.t] ? ' read' : ''}" role="tab" data-slide="${i}" title="${esc(s.t)}">
        <span class="th-mini">${ILLUS[s.ill] ? ILLUS[s.ill]() : ''}</span><span class="th-word">${esc(s.w)}</span><i class="seen">✔</i></button>`).join('')}
        <button class="sec-thumb sec-quiz" data-act="${D.quiz}" data-from="${k}" title="Quiz de l'étape"><span class="th-mini"><svg class="sec-ico" aria-hidden="true"><use href="#ic-quiz"/></svg></span><span class="th-word">Quiz</span><i class="seen">✔</i></button></div>
      <div class="sec-slide"></div>
      <div class="deck-nav"><button data-deck-step="-1" aria-label="Vignette précédente">◀ Précédente</button><span class="deck-count"></span><button data-deck-step="1" class="primary" aria-label="Vignette suivante">Suivante ▶</button></div>
    </div>`;
    $$(`#${k} .sec-thumb[data-slide]`).forEach((b) => b.addEventListener('click', () => { this.deckUser = true; this.showSlide(k, +b.dataset.slide); }));
    $$(`#${k} [data-deck-step]`).forEach((b) => b.addEventListener('click', () => { this.deckUser = true; this.showSlide(k, this.deckIdx[k] + +b.dataset.deckStep); }));
    this.showSlide(k, 0, true);
  }
  resetDeck(k) {
    this.read[k] = {}; store.set(DECKS[k].key, {});
    $$(`#${k} .sec-thumb[data-slide]`).forEach((x) => x.classList.remove('read'));
    this.showSlide(k, this.deckIdx[k]);
  }
  showSlide(k, i, silent = false) {
    const slides = DECKS[k].slides, n = slides.length;
    i = (i + n) % n;
    this.deckIdx[k] = i;
    const s = slides[i], box = $(`#${k} .sec-slide`);
    const sig = s.ill === 'signaux';
    box.classList.toggle('sig-slide', sig);
    box.innerHTML = `${sig ? this.signalsHTML() : `<figure class="th-fig">${ILLUS[s.ill] ? ILLUS[s.ill]() : ''}${s.img ? `<figcaption>${esc(s.img)}</figcaption>` : ''}</figure>`}
      <div class="sec-text"><h3>${esc(s.t)}</h3><p class="th-danger"><span class="th-warn" aria-label="Important">⚠</span> <span>${strong(s.d)}</span></p><ul>${s.p.map((p) => `<li>${strong(p)}</li>`).join('')}</ul></div>`;
    $$(`#${k} .sec-thumb[data-slide]`).forEach((b) => { const on = +b.dataset.slide === i; b.classList.toggle('on', on); b.setAttribute('aria-selected', String(on)); });
    const cnt = $(`#${k} .deck-count`); if (cnt) cnt.textContent = `${i + 1} / ${n}`;
    if (sig) this.bindSignals(box);
    if (!silent) this.markRead(k, s);
    requestAnimationFrame(() => this.fitSlideText());
    if (this.deckUser && !silent) this.speakPage(slideVoice(s));
  }
  fitSlideText() {
    for (const t of $$('.sec-slide .sec-text')) {
      if (t.offsetParent === null) continue;
      if (innerWidth <= 1000) { t.style.fontSize = ''; continue; }
      let size = 1.25;
      t.style.fontSize = size + 'em';
      while (t.scrollHeight > t.clientHeight + 1 && size > 0.68) { size -= 0.03; t.style.fontSize = size.toFixed(2) + 'em'; }
    }
  }
  markRead(k, s) {
    const D = DECKS[k], R = this.read[k];
    const before = D.slides.every((x) => R[x.t]);
    R[s.t] = true;
    store.set(D.key, R);
    const th = $(`#${k} .sec-thumb[data-slide="${D.slides.indexOf(s)}"]`);
    if (th) th.classList.add('read');
    if (this.settings.student) this.syncSteps();
    if (!before && D.slides.every((x) => R[x.t])) this.inviteQuiz($(`#${k} .sec-slide .th-fig`) || $(`#${k} .sec-slide`), D.quiz, k);
  }
  inviteQuiz(host, act, from) {
    if (!host) return;
    this.closeQuizInvite();
    const el = document.createElement('div');
    el.className = 'quiz-invite';
    el.setAttribute('role', 'dialog');
    el.innerHTML = `<div class="qi-card"><p class="qi-t">✔ Vous avez tout consulté.</p><p class="qi-q">${esc(QUIZ_INVITE)}</p>
      <div class="qi-acts"><button class="primary" data-act="${act}" data-from="${from}">Commencer le quiz</button><button class="qi-later">Plus tard</button></div></div>`;
    el.addEventListener('click', (e) => {
      const a = e.target.closest('[data-act]');
      if (a && a.dataset.act === 'xq-start') { this.closeQuizInvite(); this.explorer.startQuiz(); return; }
      if (a || e.target.closest('.qi-later')) this.closeQuizInvite();
    });
    host.appendChild(el);
    this.speakPage(QUIZ_INVITE);
  }
  closeQuizInvite() { $$('.quiz-invite').forEach((e) => e.parentNode.removeChild(e)); }

  // Signaux à bras : cartes (illustration, nom, description) dans la vignette « Signaux »
  signalsHTML() {
    return `<div class="th-fig sig-fig"><div class="sig-grid">${SIGNALS.map((g) => `<button class="gold sig" data-sig="${g.id}" title="${esc(g.d)}"><span class="gold-pic">${signalSVG(g.id)}</span><span class="gold-r">${esc(g.t)}</span></button>`).join('')}
      <button class="gold sig sig-quiz" data-act="quiz-signals" data-from="tech"><span class="gold-pic"><svg class="sec-ico big" aria-hidden="true"><use href="#ic-quiz"/></svg></span><span class="gold-r">Quiz des signaux</span></button></div><p class="sig-desc">Touchez un signal pour lire sa description.</p></div>`;
  }
  bindSignals(box) {
    box.querySelectorAll('[data-sig]').forEach((b) => b.addEventListener('click', () => {
      box.querySelectorAll('[data-sig]').forEach((x) => x.classList.toggle('on', x === b));
      const g = SIGNALS.find((x) => x.id === b.dataset.sig);
      box.querySelector('.sig-desc').innerHTML = `<b>${esc(g.t)} :</b> ${esc(g.d)}`;
      this.speakPage(`${g.t}. ${g.d}`);
    }));
  }

  // ------------------------------------------------------------- étape 4 : stabilité et charge nominale
  buildStab() {
    const E = STAB_EXAMPLE;
    $('#stab').innerHTML = `<div class="stab-text">${STAB_TEXT.map((b) => `<div class="stab-card"><h3>${esc(b.t)}</h3><p>${strong(b.d)}</p></div>`).join('')}</div>
      <div class="stab-lab">
        <div class="stab-panel">
          <h3>1. Charge nominale : vue de côté</h3>
          <p class="note">Exemple : chargeur de ${kg(E.masse)} avec un godet de ${String(E.godet).replace('.', ',')} m³ (fiche technique type). Choisissez l'outil et l'articulation, puis augmentez la charge.</p>
          <div class="stab-ctl">
            <label>Outil <select id="st-tool">${TOOL_RATIO.map((t) => `<option value="${t.id}">${esc(t.n)}</option>`).join('')}</select></label>
            <label>Articulation <select id="st-art"><option value="ligne">Machine droite</option><option value="braq" selected>Complète (40°)</option></select></label>
            <label class="st-range">Charge dans l'outil <span><input type="range" id="st-load" min="0" max="${Math.round(E.baseLigne * 1.15 / 100) * 100}" step="100" value="4000"><b id="st-load-t"></b></span></label>
          </div>
          <div class="stab-fig" id="st-side"></div>
          <div class="stab-out" id="st-side-out"></div>
        </div>
        <div class="stab-panel">
          <h3>2. Stabilité sur le côté : vue arrière</h3>
          <p class="note">Schéma de principe. L'essieu arrière oscille : la machine bascule sur une ligne entre la roue avant du côté bas et l'axe de l'essieu arrière. Levez le godet et augmentez la pente transversale.</p>
          <div class="stab-ctl">
            <label class="st-range">Hauteur du godet <span><input type="range" id="st-h" min="0" max="1" step="0.05" value="0.1"><b id="st-h-t"></b></span></label>
            <label class="st-range">Pente transversale <span><input type="range" id="st-sl" min="0" max="35" step="1" value="5"><b id="st-sl-t"></b></span></label>
          </div>
          <div class="stab-fig" id="st-rear"></div>
          <div class="stab-out" id="st-rear-out"></div>
        </div>
      </div>
      ${this.weightHTML()}
      <div class="stab-foot"><button class="primary" data-act="quiz-stab" data-from="stab">Quiz de stabilité ▶</button><p class="note">Les valeurs réelles de charge de basculement et de charge nominale sont sur la fiche technique et dans le manuel de votre machine. Elles changent avec l'outil, les pneus, le lest et les options.</p></div>`;
    const side = () => {
      const tool = TOOL_RATIO.find((t) => t.id === $('#st-tool').value), art = $('#st-art').value;
      const tip = art === 'ligne' ? E.baseLigne : E.baseBraq, rated = tip * tool.pct / 100, load = +$('#st-load').value;
      $('#st-load-t').textContent = kg(load);
      $('#st-side').innerHTML = stabSide({ load, tip, rated });
      const lvl = load > tip ? 'bad' : load > rated ? 'warn' : 'good';
      const msg = { good: '✔ Charge permise : elle respecte la charge nominale.', warn: '⚠ Charge trop lourde : elle dépasse la charge nominale. La marge de sécurité est perdue.', bad: '✖ Les roues arrière quittent le sol : la machine bascule vers l\'avant.' }[lvl];
      $('#st-side-out').innerHTML = `<div class="calc-key"><span>Charge de basculement (${art === 'ligne' ? 'machine droite' : 'articulation complète'})</span><b>${kg(tip)}</b></div>
        <div class="calc-key"><span>Charge nominale : ${tool.pct} % (${esc(tool.n.toLowerCase())})</span><b>${kg(rated)}</b></div>
        <p class="${lvl === 'good' ? 'good' : lvl === 'warn' ? 'warn-t' : 'bad'}"><b>${msg}</b></p><p class="note">${esc(tool.d)}</p>`;
    };
    const rear = () => {
      const h = +$('#st-h').value, sl = +$('#st-sl').value;
      $('#st-h-t').textContent = h < 0.2 ? 'bas' : h < 0.6 ? 'mi-hauteur' : 'haut';
      $('#st-sl-t').textContent = `${sl}°`;
      const r = stabRear({ height: h, slope: sl });
      $('#st-rear').innerHTML = r.svg;
      $('#st-rear-out').innerHTML = r.tips ? '<p class="bad"><b>✖ Le centre de gravité passe au-delà de la ligne de basculement : la machine se renverse.</b></p>'
        : r.margin < 0.35 ? '<p class="warn-t"><b>⚠ Marge très faible : abaissez le godet et sortez de la pente.</b></p>'
          : `<p class="good"><b>✔ Le centre de gravité reste en deçà de la ligne de basculement.</b> ${h >= 0.6 ? 'Le godet haut monte le centre de gravité : la marge diminue vite dans une pente.' : ''}</p>`;
    };
    $('#stab').addEventListener('input', (e) => { if (e.target.closest('.stab-panel')) { side(); rear(); } });
    $('#stab').addEventListener('change', () => { side(); rear(); });
    side(); rear();
  }

  // Poids du godet plein : volume × densité, comparé à la charge nominale (godet, articulation complète)
  weightHTML() {
    const E = STAB_EXAMPLE, rated = E.baseBraq * TOOL_RATIO[0].pct / 100, vol = String(E.godet).replace('.', ',');
    const rows = DENSITY.map((m) => {
      const w = Math.round(E.godet * m.v * 10) * 100, okW = w <= rated;
      return `<div class="calc-key"><span>${esc(m.n)} : ${vol} m³ × ${String(m.v).replace('.', ',')} t/m³</span><b class="${okW ? 'good' : 'bad'}">${kg(w)} ${okW ? '✔ permis' : '✖ trop lourd'}</b></div>`;
    }).join('');
    return `<div class="stab-panel stab-weight" style="margin-top:14px"><h3>3. Poids du godet plein</h3>${WEIGHT_TEXT.map((t) => `<p>${strong(t)}</p>`).join('')}
      <p class="note">Exemple : godet de ${vol} m³. Charge nominale du godet, articulation complète : ${kg(rated)}. Densités moyennes : la densité réelle change avec l'humidité.</p>
      <div class="stab-out">${rows}</div></div>`;
  }

  // ------------------------------------------------------------- étape 5 : poste de conduite
  buildDash() {
    $('#dash').innerHTML = `<div class="dash-wrap">
      <div class="dash-left">
        <div class="dash-legend"><span class="lg rouge">Rouge : arrêtez la machine en lieu sûr</span><span class="lg jaune">Jaune : attention, corrigez bientôt</span><span class="lg vert">Vert ou bleu : fonction en marche</span></div>
        ${DASH_GROUPS.map((g, gi) => `<h3 class="dash-h">${esc(g)}</h3><div class="sym-grid">${SYMBOLS.filter((s) => s.g === gi).map((s) => `<button class="sym-btn c-${s.c}" data-sym="${s.id}" title="${esc(s.n)}">${symbolSVG(s.id)}<span>${esc(s.n)}</span></button>`).join('')}</div>`).join('')}
      </div>
      <aside class="dash-detail" id="dash-detail" aria-live="polite"></aside>
    </div>
    <div class="stab-foot"><button class="primary" data-act="quiz-dash" data-from="dash">Quiz du poste de conduite ▶</button><p class="note">Les symboles dessinés ici s'inspirent de la norme ISO 6405. Leur forme, leur couleur et leur place changent selon le fabricant : vérifiez dans le manuel de votre machine.</p></div>`;
    const show = (id) => {
      const s = SYMBOLS.find((x) => x.id === id);
      $$('#dash [data-sym]').forEach((b) => b.classList.toggle('on', b.dataset.sym === id));
      $('#dash-detail').innerHTML = `<div class="dd-pic c-${s.c}">${symbolSVG(s.id)}</div><span class="dd-col c-${s.c}">${COLOR_NAME[s.c]}</span><h3>${esc(s.n)}</h3><p>${strong(s.d)}</p><p class="dd-act"><b>Quoi faire :</b> ${strong(s.act)}</p>`;
      return s;
    };
    $('#dash').addEventListener('click', (e) => { const b = e.target.closest('[data-sym]'); if (b) this.speakPage(symVoice(show(b.dataset.sym))); });
    show(SYMBOLS[0].id);
  }

  // ------------------------------------------------------------- pratique : vérification journalière
  buildEx() {
    $('#ex-body').innerHTML = `<div class="ex-intro">
      <figure class="th-fig ex-fig">${ILLUS.manuel()}</figure>
      <div><h3>Le tour du chargeur</h3>
      <p>Avant chaque quart, faites le tour du chargeur, moteur arrêté, godet au sol. Ensuite, vérifiez les instruments et les commandes, moteur en marche. Notez les défectuosités dans le registre et avisez votre superviseur.</p>
      <p>L'exercice présente ${INSPECTION.length} points. Une défectuosité peut être cachée dans un point, ou aucune. Lisez chaque constat et décidez.</p>
      <p class="note">La liste du fabricant (manuel de l'opérateur) reste la référence. Elle peut contenir d'autres points.</p>
      <button class="primary big" data-act="inspection">Commencer la vérification ▶</button></div></div>
      <h3 class="synth-h">Les points de la vérification</h3>
      <ol class="insp-points">${INSPECTION.map((p) => `<li><b>${esc(p.t)}</b> <span>${esc(p.ok)}</span></li>`).join('')}</ol>`;
  }
  startInspection() {
    this.mode = 'inspection';
    this.showScreen('#inspection');
    const defect = Math.random() < 0.75 ? Math.floor(Math.random() * INSPECTION.length) : -1;
    this.insp = { defect, ans: {} };
    $('#insp-result').classList.add('hidden');
    $('#insp-submit').textContent = 'Valider la vérification ▶';
    $('#insp-submit').onclick = () => this.submitInspection();
    $('#insp-list').innerHTML = `<div class="insp-grid">${INSPECTION.map((p, i) => `<div class="insp-card" data-i="${i}"><b>${i + 1}. ${esc(p.t)}</b><p>${esc(i === defect ? p.bad : p.ok)}</p>
      <div class="insp-btns"><button data-v="ok">✔ Conforme</button><button data-v="bad">✖ Défectueux</button></div></div>`).join('')}</div>`;
    $$('#insp-list .insp-card').forEach((c) => c.addEventListener('click', (e) => {
      const b = e.target.closest('[data-v]'); if (!b) return;
      this.insp.ans[c.dataset.i] = b.dataset.v;
      c.querySelectorAll('[data-v]').forEach((x) => x.classList.toggle('on', x === b));
      c.classList.toggle('marked-bad', b.dataset.v === 'bad');
    }));
  }
  submitInspection() {
    const I = this.insp, missing = INSPECTION.filter((_, i) => !I.ans[i]).length;
    const res = $('#insp-result');
    res.classList.remove('hidden');
    if (missing) { res.innerHTML = `<b class="bad">Vérification incomplète :</b> ${missing} point(s) à vérifier.`; return; }
    const falsePos = INSPECTION.filter((_, i) => i !== I.defect && I.ans[i] === 'bad').length;
    const found = I.defect >= 0 && I.ans[I.defect] === 'bad';
    $$('#insp-list .insp-card').forEach((c) => { const i = +c.dataset.i; c.classList.toggle('truth-bad', i === I.defect); c.classList.toggle('truth-ok', i !== I.defect); });
    let html;
    if (I.defect < 0) html = falsePos ? `<b class="warn-t">Le chargeur était conforme.</b> ${falsePos} point(s) signalé(s) à tort. Relisez les constats encadrés.` : '<b class="good">✔ Vérification juste : le chargeur est conforme.</b>';
    else if (found) html = `<b class="good">✔ Défectuosité détectée : ${esc(INSPECTION[I.defect].t)}.</b> Notez-la dans le registre et avisez votre superviseur. Le chargeur reste arrêté jusqu'à la réparation.${falsePos ? ` (${falsePos} autre(s) point(s) signalé(s) à tort.)` : ''}`;
    else html = `<b class="bad">✖ Défectuosité non détectée : ${esc(INSPECTION[I.defect].t)}.</b> ${esc(INSPECTION[I.defect].bad)} Ce chargeur ne devait pas être utilisé.`;
    res.innerHTML = html;
    if (I.defect < 0 ? !falsePos : found) this.progressSet('inspection');
    $('#insp-submit').textContent = 'Recommencer ▶';
    $('#insp-submit').onclick = () => this.startInspection();
    res.scrollIntoView({ block: 'nearest' });
  }

  // ------------------------------------------------------------- pratique : conduite libre (simulateur)
  buildDrive() {
    const dk = $('#drive-keys'); if (dk) dk.innerHTML = driveKeysHTML();
    $('#drive-body').innerHTML = `<div class="ex-top">
      <div id="ex-free"><button class="card vcard free-card" data-act="drive-start">
        <span class="vcard-pic"><img class="vcard-img" src="assets/conduite.jpg?v=${VERSION}" alt="Le chargeur dans la cour : le tas de gravier devant, le camion à droite, l'aire de dépôt à gauche" loading="lazy"></span>
        <span class="free-txt"><span class="free-kick">Simulateur</span><h3>Conduite libre</h3>
        <span class="free-d">Dans la cour : un tas de gravier, un camion à benne, une aire de dépôt et des cônes. Remplissez le godet au tas. Videz-le dans la benne ou dans l'aire de dépôt. Le tableau Équilibre montre la stabilité du chargeur.</span>
        <span class="free-go">Prendre les commandes ▶</span></span></button></div>
      <div class="ex-welcome"><h3>Avant de prendre les commandes</h3>
        <ul class="rules-list drive-rules">${DRIVE_RULES.map((r) => `<li>${strong(r)}</li>`).join('')}</ul>
        <p class="note">Le simulateur montre les principes. Il ne remplace pas la pratique sur un vrai chargeur, avec votre formateur. Les commandes de votre machine peuvent être différentes : lisez son manuel.</p></div>
    </div>
    <h3 class="synth-h">Commandes</h3>
    <div class="drive-keys-wrap"><table class="keys drive-keys">${driveKeysHTML()}</table>
    <p class="note">Manette : disposition Xbox standard. Le bouton Menu ☰ met la conduite en pause.</p>
    <table class="keys drive-keys">${driveTouchHTML()}</table>
    <p class="note">Téléphone et tablette : pouce gauche pour la direction, pouce droit pour les pédales et le godet. Sur téléphone, tournez l'appareil à l'horizontale.</p></div>`;
  }

  buildSynth() {
    $('#gold-grid').innerHTML = GOLDEN_RULES.map((g, i) => `<button class="gold" data-gold="${i}"><span class="gold-pic">${ILLUS[g.art] ? ILLUS[g.art]() : ''}</span><span class="gold-n">${i + 1}</span><span class="gold-r">${esc(g.r)}</span></button>`).join('');
    $$('#gold-grid .gold').forEach((b) => b.addEventListener('click', () => {
      $$('#gold-grid .gold').forEach((x) => x.classList.toggle('on', x === b));
      this.speakPage(GOLDEN_RULES[+b.dataset.gold].v);
    }));
    const ready = store.get('ready', {}) || {};
    $('#ready-list').innerHTML = READY.map((r, i) => `<li><button class="ready${ready[i] ? ' yes' : ''}" data-ready="${i}" aria-pressed="${!!ready[i]}"><span class="box"></span>${esc(r.s)}</button><button class="ready-back" data-goto-step="${r.tab}">Revoir</button></li>`).join('');
    $$('#ready-list .ready').forEach((b) => b.addEventListener('click', () => {
      const i = +b.dataset.ready; ready[i] = !ready[i];
      b.classList.toggle('yes', ready[i]); b.setAttribute('aria-pressed', String(ready[i])); store.set('ready', ready);
    }));
    $$('#ready-list [data-goto-step]').forEach((b) => b.addEventListener('click', () => this.selectTab(b.dataset.gotoStep)));
    $('#next-path').innerHTML = NEXT_PATH.map((n) => `<li><b>${esc(n.t)}</b><span>${esc(n.d)}</span></li>`).join('');
  }

  // ------------------------------------------------------------- liaisons
  bindUI() {
    document.addEventListener('click', (e) => {
      const g = e.target.closest('[data-goto]');
      if (g) { this.selectTab(g.dataset.goto); return; }
      const t = e.target.closest('.tabs button[data-tab]');
      if (t) { this.selectTab(t.dataset.tab); return; }
      const a = e.target.closest('[data-act]');
      if (a && !a.closest('#xp-side') && !a.closest('#xp-foot') && !a.closest('#xp-moves')) this.uiAct(a.dataset.act, a);
    });
    addEventListener('keydown', (e) => {
      if (e.target.closest && e.target.closest('input, select, textarea')) return;
      if (e.key === 'Escape') { this.setNavOpen(false); this.closeNarrSheet(); return; }
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      const d = e.key === 'ArrowLeft' ? -1 : 1;
      if (this.mode === 'explore' && !this.explorer.quiz) { this.explorer.step(d); return; }
      if (this.mode === 'menu' && DECKS[this.currentTab]) { this.deckUser = true; this.showSlide(this.currentTab, this.deckIdx[this.currentTab] + d); }
    });
    $('#nav-toggle').addEventListener('click', () => this.setNavOpen(!document.body.classList.contains('nav-open')));
    this.narrator.onchange = () => this.syncNarrCtl();
    $('#nc-toggle').addEventListener('click', () => { if (this.narrator.paused) this.narrator.resume(); else this.narrator.pause(); });
    $('#nc-stop').addEventListener('click', () => this.narrator.stop());
    const nci = $('#nc-inline');
    if (nci) {
      nci.querySelector('.nci-toggle').addEventListener('click', () => { if (this.narrator.paused) this.narrator.resume(); else this.narrator.pause(); });
      nci.querySelector('.nci-stop').addEventListener('click', () => this.narrator.stop());
      const rate = nci.querySelector('.nci-rate'); if (rate) rate.style.display = 'none';
    }
    const S = this.settings, save = () => store.set('settings', S);
    $('#opt-scale').value = S.scale; $('#opt-scale').onchange = (e) => { S.scale = e.target.value; this.applyLook(); save(); };
    $('#opt-quality').value = S.quality; $('#opt-quality').onchange = (e) => { S.quality = e.target.value; this.renderer.shadowMap.enabled = S.quality !== 'low'; save(); };
    $('#opt-narr-slides').checked = S.narrSlides; $('#opt-narr-slides').onchange = (e) => { S.narrSlides = e.target.checked; this.syncVoiceBtn(); save(); };
    $$('input[name="opt-mode"]').forEach((r) => { r.checked = (r.value === 'student') === !!S.student; r.onchange = () => { S.student = r.value === 'student'; save(); this.syncMode(); }; });
    $('#voice-info').textContent = this.narrator.recordedCount ? `${this.narrator.recordedCount} phrases préenregistrées (voix fr-CA). Les autres phrases sont lues par la voix de l'ordinateur.` : "Les phrases sont lues par la voix de l'ordinateur. Les enregistrements fr-CA sont générés à la publication.";
    this.syncMode();
    $('#insp-cancel').onclick = () => this.backToMenu('ex');
    $('#narr-sheet').addEventListener('click', (e) => { if (e.target.id === 'narr-sheet') this.closeNarrSheet(); });
    this.syncFullscreenBtn();
    document.addEventListener('fullscreenchange', () => this.syncFullscreenBtn());
  }
  syncMode() {
    const b = $('#mode-badge');
    if (b) b.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/>${this.settings.student ? '' : '<circle cx="17" cy="9" r="2.4"/><path d="M15.5 14.2c3 .2 5.5 2.6 5.5 5.8"/>'}</svg><span>${this.settings.student ? 'Individuel' : 'En classe'}</span>`;
    this.syncSteps();
  }
  syncNarrCtl() {
    const n = this.narrator, on = n.speaking;
    const inMenu = this.mode === 'menu';
    $('#narr-ctl').classList.toggle('hidden', !on || inMenu);
    $('#narr-ctl').classList.toggle('paused', !!n.paused);
    const inl = $('#nc-inline');
    if (inl) { inl.classList.toggle('hidden', !on); inl.classList.toggle('paused', !!n.paused); }
  }
  syncFullscreenBtn() {
    const on = !!document.fullscreenElement;
    const svg = (paths) => `<svg class="fs-ico" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square">${paths.map((d, i) => `<path class="c${i}" d="${d}"/>`).join('')}</svg>`;
    $$('.fs-btn').forEach((b) => {
      b.innerHTML = on ? svg(['M9 4v5H4', 'M20 9h-5V4', 'M15 20v-5h5', 'M4 15h5v5']) : svg(['M4 9V4h5', 'M15 4h5v5', 'M20 15v5h-5', 'M9 20H4v-5']);
      b.title = on ? 'Quitter le plein écran' : 'Plein écran (F11)';
    });
  }
  applyLook() {
    document.body.classList.add('theme-cahier', 'theme-sae');
    let k = parseFloat(this.settings.scale);
    const coarse = matchMedia && matchMedia('(pointer: coarse)').matches;
    if (!(k > 0) && document.body.classList.contains('phone-ui')) k = 1;
    if (!(k > 0)) k = innerWidth >= 2400 ? 1.3 : innerWidth >= 1800 ? 1 : (innerWidth < 1300 || coarse) ? 0.85 : 0.9;
    document.body.classList.toggle('compact', innerWidth < 1300 || coarse);
    document.documentElement.style.setProperty('--ui-scale', k);
    document.body.classList.toggle('big-ui', k > 1.01);
    this.uiScale = k;
    const pct = $('#menu .tt-pct');
    if (pct) {
      pct.innerHTML = `${Math.round(k * 100)}&nbsp;%`;
      pct.classList.toggle('manual', parseFloat(this.settings.scale) > 0);
      $('#menu .tt-a-down').disabled = k <= UI_STEPS[0] + 0.001;
      $('#menu .tt-a-up').disabled = k >= UI_STEPS[UI_STEPS.length - 1] - 0.001;
    }
  }

  // Boutons A− / A+ : taille du texte de toute l'interface, par paliers ; dir = 0 : taille automatique
  stepScale(dir) {
    const k = this.uiScale || 1;
    let v = 'auto';
    if (dir > 0) v = String(UI_STEPS.find((x) => x > k + 0.001) ?? UI_STEPS[UI_STEPS.length - 1]);
    else if (dir < 0) v = String([...UI_STEPS].reverse().find((x) => x < k - 0.001) ?? UI_STEPS[0]);
    this.settings.scale = v;
    store.set('settings', this.settings);
    const sel = $('#opt-scale');
    if (sel) {
      if (![...sel.options].some((o) => o.value === v)) sel.add(new Option(`${Math.round(parseFloat(v) * 100)} %`, v));
      sel.value = v;
    }
    this.applyLook();
    this.fitSlideText();
  }

  // ------------------------------------------------------------- niveaux d'expérience (accueil)
  // Même contenu pour tous ; le niveau change le chemin (ordre, déverrouillage, quiz d'abord).
  setLevel(id) {
    const l = levelOf(id);
    if (!l) return;
    this.settings.level = id;
    this.settings.student = !!l.student;
    store.set('settings', this.settings);
    document.querySelectorAll('input[name="opt-mode"]').forEach((r) => { r.checked = (r.value === 'student') === this.settings.student; });
    this.syncMode();
    this.syncLevel();
  }
  syncLevel() {
    const lv = this.settings.level, l = levelOf(lv);
    document.querySelectorAll('#level-row [data-level]').forEach((b) => { const on = b.dataset.level === lv; b.classList.toggle('on', on); b.setAttribute('aria-checked', String(on)); });
    $('#level-path').textContent = l ? l.path : "Choisissez votre niveau. Le parcours s'adapte à votre choix. Le contenu reste complet pour tous.";
    $('#level-go').textContent = l ? l.start : "Commencer l'étape 1";
  }
  levelGo() {
    if (!this.settings.level) this.setLevel('decouvre');
    const lv = this.settings.level;
    if (lv === 'connais') this.startQuiz('theory', 'theory');
    else if (lv === 'experimente') this.startQuiz('review', 'synth');
    else this.selectTab('theory');
  }

  // ------------------------------------------------------------- texte de la narration
  narrSheet() {
    const t = this.mode === 'explore' ? 'discover' : this.currentTab || 'home', st = stepOf(t) || {};
    const sec = [];
    const pv = pageVoice(t);
    if (pv) sec.push({ h: st.title || 'Accueil', p: [pv] });
    if (DECKS[t]) DECKS[t].slides.forEach((x) => sec.push({ h: x.t, p: [x.d, ...x.p] }));
    if (t === 'discover') PARTS.forEach((x) => sec.push({ h: x.n, p: [x.d, x.r] }));
    if (t === 'stab') STAB_TEXT.forEach((x) => sec.push({ h: x.t, p: [x.d] }));
    if (t === 'dash') SYMBOLS.forEach((x) => sec.push({ h: x.n, p: [x.d, x.act] }));
    if (t === 'synth') sec.push({ h: "Les 10 règles d'or", p: GOLDEN_RULES.map((g) => g.v) });
    if (t === 'drive') sec.push({ h: 'Avant de prendre les commandes', p: DRIVE_RULES });
    return { title: st.n && !st.practice ? `${st.n}. ${st.title}` : (st.title || 'Accueil'), sections: sec };
  }
  openNarrSheet() {
    const { title, sections } = this.narrSheet();
    $('#ns-sub').textContent = title;
    const html = sections.length ? sections.map((sc) => `<section class="ns-sec"><h3>${esc(sc.h)}</h3>${sc.p.map((x) => `<p>${strong(x)}</p>`).join('')}</section>`).join('') : "<p>Cette page n'a pas de narration.</p>";
    const body = $('#ns-body'), len = html.replace(/<[^>]+>/g, '').length, wide = innerWidth > 800;
    body.className = 'ns-body';
    body.innerHTML = `<div class="ns-flow">${html}</div>`;
    body.querySelector('.ns-flow').style.columnCount = !wide ? '1' : len > 2600 ? '3' : len > 900 ? '2' : '1';
    $('#narr-sheet').classList.remove('hidden');
    body.scrollTop = 0;
    $('#narr-sheet .ns-close').focus();
  }
  closeNarrSheet() { $('#narr-sheet').classList.add('hidden'); }
  applyTouch() {
    const coarse = matchMedia && matchMedia('(pointer: coarse)').matches;
    document.body.classList.toggle('touch', coarse);
    const ua = navigator.userAgent || '';
    document.body.classList.toggle('mobile', /Android.+Mobile|iPhone|iPod|Windows Phone|Mobile Safari|Opera Mini/i.test(ua) || (coarse && Math.min(screen.width, screen.height) <= 600));
  }

  uiAct(act, el) {
    const from = el.dataset.from;
    switch (act) {
      case 'quiz-theory': case 'quiz-tech': case 'quiz-stab': case 'quiz-dash': case 'quiz-review': case 'quiz-signals':
        this.startQuiz(act.slice(5), from); break;
      case 'inspection': this.startInspection(); break;
      case 'drive-start': this.ensure3D(); this.drive.start(); break;
      case 'level-go': this.levelGo(); break;
      case 'font-up': this.stepScale(1); break;
      case 'font-down': this.stepScale(-1); break;
      case 'font-reset': this.stepScale(0); break;
      case 'narr-text': this.openNarrSheet(); break;
      case 'narr-text-close': this.closeNarrSheet(); break;
      case 'voice': this.settings.narrSlides = !this.settings.narrSlides; store.set('settings', this.settings); $('#opt-narr-slides').checked = this.settings.narrSlides; this.syncVoiceBtn(); if (!this.settings.narrSlides) this.narrator.stop(); else this.speakPage(pageVoice(this.currentTab || 'home')); break;
      case 'fullscreen': if (document.fullscreenElement) document.exitFullscreen(); else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {}); break;
      case 'mode-toggle': this.settings.student = !this.settings.student; store.set('settings', this.settings); $$('input[name="opt-mode"]').forEach((r) => { r.checked = (r.value === 'student') === this.settings.student; }); this.syncMode(); break;
      case 'reset-progress': this.progress = {}; store.set('progress', {}); this.stepsSeen = {}; store.set('stepsSeen', {}); for (const k of Object.keys(DECKS)) this.resetDeck(k); store.set('partsSeen', []); if (this.explorer) this.explorer.seen = new Set(); this.syncSteps(); this.flash('Progression effacée.'); break;
      default: break;
    }
  }

  // ------------------------------------------------------------- quiz en classe
  quizBase(kind) {
    const sigQ = () => SIGNALS.map((g) => ({ q: 'Quel est ce signal ?', svg: signalSVG(g.id), a: [g.t, ...shuffle(SIGNALS.filter((x) => x !== g)).slice(0, 3).map((x) => x.t)], c: 0, e: g.d }));
    const symQ = () => SYMBOLS.filter((s) => s.c !== 'cmd').map((s) => ({ q: 'Que signale ce symbole ?', svg: symbolSVG(s.id, 'quiz-sym c-' + s.c), a: [s.n, ...shuffle(SYMBOLS.filter((x) => x !== s && x.c !== 'cmd')).slice(0, 3).map((x) => x.n)], c: 0, e: `${s.d} ${s.act}` }));
    const of = (s) => QUIZ.filter((q) => q.s === s);
    if (kind === 'theory') return shuffle(of('theory')).slice(0, 10);
    if (kind === 'tech') return [...shuffle(of('tech')), ...shuffle(sigQ()).slice(0, 3)];
    if (kind === 'signals') return sigQ();
    if (kind === 'stab') return of('stab');
    if (kind === 'dash') return [...of('dash'), ...shuffle(symQ()).slice(0, 5)];
    return [...shuffle(of('theory')).slice(0, 3), ...shuffle(of('discover')).slice(0, 2), ...shuffle(of('tech')).slice(0, 2), ...shuffle(of('stab')).slice(0, 2), ...shuffle(of('dash')).slice(0, 1), ...shuffle(symQ()).slice(0, 1), ...shuffle(sigQ()).slice(0, 1)];
  }
  startQuiz(kind, from) {
    this.closeQuizInvite();
    this.quizFrom = from || this.currentTab; this.quizKind = kind;
    const qs = shuffle(this.quizBase(kind)).slice(0, 12).map((q) => ({ ...q, order: shuffle(q.a.map((_, i) => i)) }));
    this.quiz = { qs, i: 0, good: 0 };
    if (this.mode === 'explore') this.explorer.exit(null);
    this.mode = 'quiz';
    this.showScreen('#quiz');
    this.renderQuiz();
  }
  renderQuiz() {
    const Q = this.quiz, body = $('#quiz-body');
    if (Q.i >= Q.qs.length) {
      const pct = Math.round((Q.good / Q.qs.length) * 100), ok = pct >= 80;
      if (ok) this.progressSet({ theory: 'theoryQuiz', tech: 'techQuiz', stab: 'stabQuiz', dash: 'dashQuiz', review: 'review', signals: 'signalsQuiz' }[this.quizKind]);
      body.innerHTML = `<h2>Résultat de la classe</h2><div class="rep-score">${Q.good}<small> / ${Q.qs.length}</small></div>
        <p class="quiz-verdict ${ok ? 'good' : 'bad'}">${ok ? '✔ Objectif atteint' : '↺ Objectif pas encore atteint'} (${pct} %).</p>
        <p>${ok ? "Objectif atteint. Passez à l'étape suivante dans le menu de gauche." : 'Revoyez ensemble les points manqués. Ensuite, refaites le quiz.'}</p>
        <div class="modal-actions"><button id="qz-again">Recommencer</button><button id="qz-close" class="primary">Terminer</button></div>`;
      $('#qz-again').onclick = () => this.startQuiz(this.quizKind, this.quizFrom);
      $('#qz-close').onclick = () => this.backToMenu(this.quizFrom || 'synth');
      return;
    }
    const q = Q.qs[Q.i];
    body.innerHTML = `<div class="note">Question ${Q.i + 1} sur ${Q.qs.length}</div>${q.svg ? `<div class="quiz-sig">${q.svg}</div>` : ''}<div class="quiz-q">${esc(q.q)}</div>
      <div class="quiz-a">${q.order.map((k) => `<button data-k="${k}">${esc(q.a[k])}</button>`).join('')}</div>
      <div id="qz-e"></div>
      <div class="modal-actions"><button id="qz-quit">Quitter</button><button id="qz-next" class="primary hidden">Suivante ▶</button></div>`;
    $('#qz-quit').onclick = () => this.backToMenu(this.quizFrom || 'synth');
    body.querySelectorAll('.quiz-a button').forEach((b) => b.addEventListener('click', () => {
      if (Q.answered === Q.i) return;
      Q.answered = Q.i;
      const k = +b.dataset.k, ok = k === q.c;
      if (ok) Q.good++;
      body.querySelectorAll('.quiz-a button').forEach((x) => { if (+x.dataset.k === q.c) x.classList.add('right'); });
      if (!ok) b.classList.add('wrong');
      body.querySelector('.quiz-a').classList.add('answered');
      $('#qz-e').innerHTML = `<div class="quiz-e">${ok ? '<b class="good">Bonne réponse.</b> ' : '<b class="bad">Réponse inexacte.</b> '}${strong(q.e)}</div>`;
      $('#qz-next').classList.remove('hidden');
    }));
    $('#qz-next').onclick = () => { Q.i++; this.renderQuiz(); };
  }
  backToMenu(tab) {
    this.mode = 'menu';
    this.showScreen('#menu');
    this.selectTab(tab);
  }
}

addEventListener('DOMContentLoaded', () => {
  try {
    window.app = new App();
    startTypo();
  } catch (e) {
    console.error(e);
    document.getElementById('loading').textContent = 'Erreur : impossible de démarrer la formation. La formation exige WebGL. ' + e.message;
  }
});
