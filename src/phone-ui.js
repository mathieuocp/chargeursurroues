// Interface du téléphone, copiée du simulateur de chariot élévateur (v1.86) : même allure, mêmes gestes.
// - barre d'application en haut : « Section n sur N », section affichée, fine barre de progression,
//   bouton du narrateur (un toucher), commande de la narration, bouton ⋯ (feuille d'options) ;
// - grand titre de la page d'abord, puis titre compact dans la barre au défilement ; toucher le titre = haut de page ;
// - barre d'onglets en bas : Accueil, Cours (feuille « Parcours de formation »), la machine, Pratique, Plus ;
// - feuilles fermées par le fond, Échap ou un glissement vers le bas ; fiches glissées au doigt ;
// - commande de la narration toujours au même endroit (barre du haut ; ailleurs sur ordinateur : coin supérieur droit) ;
// - icônes au trait (symboles i-… ajoutés à la page).
// Le style est dans app/style-chariot.css (copie du chariot). Le module lit l'état de la page (classes, textes)
// et se met à jour seul (MutationObserver) : l'application n'a qu'à appeler installPhoneUI() au démarrage.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const icon = (n, c = '') => `<svg class="i${c ? ' ' + c : ''}" aria-hidden="true"><use href="#i-${n}"/></svg>`;

const SPRITE = {
  play: '<path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10.3-6.5a.8.8 0 0 0 0-1.4L9.2 4.8A.8.8 0 0 0 8 5.5z"/>',
  pause: '<rect x="6.5" y="5" width="3.5" height="14" rx="1"/><rect x="14" y="5" width="3.5" height="14" rx="1"/>',
  prev: '<path d="M6 5v14"/><path d="M18.5 5.8v12.4a.8.8 0 0 1-1.2.7L9.4 12.7a.8.8 0 0 1 0-1.4l7.9-6.2a.8.8 0 0 1 1.2.7z"/>',
  next: '<path d="M18 5v14"/><path d="M5.5 5.8v12.4a.8.8 0 0 0 1.2.7l7.9-6.2a.8.8 0 0 0 0-1.4L6.7 5.1a.8.8 0 0 0-1.2.7z"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
  volume: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
  mute: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="m16 9.5 5 5M21 9.5l-5 5"/>',
  text: '<path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3v5h5M8.5 12.5h7M8.5 16h7M8.5 9h3"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  overview: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/><path d="m12 7.5 4 2.2v4.6L12 16.5l-4-2.2V9.7z"/><path d="M8 9.7l4 2.3 4-2.3M12 12v4.5"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  back: '<path d="m15 5-7 7 7 7"/>',
  forward: '<path d="m9 5 7 7-7 7"/>',
  camera: '<rect x="2.5" y="7" width="13" height="10" rx="2"/><path d="m15.5 10.5 6-3.5v10l-6-3.5z"/>',
  ensemble: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/><rect x="8" y="9" width="8" height="6" rx="1"/>',
  fullscreen: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  more: '<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  x: '<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6"/><path d="M12 17h.01"/>',
  replay: '<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4.5v4h4"/>',
  target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
  search: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>',
  gamepad: '<path d="M7 7h10a5 5 0 0 1 4.8 6.3l-.9 3.5a2.2 2.2 0 0 1-3.8.9L15.5 16h-7l-1.6 1.7a2.2 2.2 0 0 1-3.8-.9l-.9-3.5A5 5 0 0 1 7 7z"/><path d="M7.5 10v4M5.5 12h4"/><path d="M15.5 11h.01M17.5 13h.01"/>',
  warning: '<path d="M10.3 4.2 2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0z"/><path d="M12 9.5v4.5M12 17h.01"/>',
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  book: '<path d="M12 6.5C10.2 5 7.6 4.3 4 4.3v13.5c3.6 0 6.2.7 8 2.2 1.8-1.5 4.4-2.2 8-2.2V4.3c-3.6 0-6.2.7-8 2.2z"/><path d="M12 6.5V20"/>',
  grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><circle cx="17" cy="17" r="3.5"/>',
  group: '<circle cx="12" cy="7.5" r="3"/><circle cx="5" cy="10" r="2.3"/><circle cx="19" cy="10" r="2.3"/><path d="M7 20c0-3.3 2.2-5.6 5-5.6s5 2.3 5 5.6M1.5 19c0-2.6 1.5-4.4 3.5-4.4 1 0 1.8.3 2.5.9M22.5 19c0-2.6-1.5-4.4-3.5-4.4-1 0-1.8.3-2.5.9"/>',
  size: '<path d="M3 19 8 5l5 14M4.8 14.5h6.4M14 19l3.5-9 3.5 9M15.2 16h4.6"/>',
};
const VOICE = '<svg class="talk-ico i" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10.3v3.4c0 .6.4 1 1 1h2.2l7.8 4.3V5L6.2 9.3H4c-.6 0-1 .4-1 1z"/><path d="M6.6 14.7 8 19.2h2.1l-1-4.5"/><path class="talk-w1" d="M17 9.6a3.2 3.2 0 0 1 0 4.8"/><path class="talk-w2" d="M19.6 7a6.6 6.6 0 0 1 0 10"/></svg>';   // porte-voix (même dessin que le bouton du menu)
// porte-voix au trait de la barre du bas (comme le chariot : trait clair, sans remplissage)
const TB_VOICE = '<svg class="sec-ico talk-ico" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.3v3.4c0 .6.4 1 1 1h2.2l7.8 4.3V5L6.2 9.3H4c-.6 0-1 .4-1 1z"/><path d="M6.6 14.7 8 19.2h2.1l-1-4.5"/><path class="talk-w1" d="M17 9.6a3.2 3.2 0 0 1 0 4.8"/><path class="talk-w2" d="M19.6 7a6.6 6.6 0 0 1 0 10"/></g></svg>';

function injectSprite() {
  // la page a déjà les icônes du chariot : on ajoute seulement celles qui manquent
  const miss = Object.entries(SPRITE).filter(([k]) => !document.getElementById('i-' + k));
  if (!miss.length) return;
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('width', '0'); svg.setAttribute('height', '0'); svg.setAttribute('aria-hidden', 'true');
  svg.style.position = 'absolute';
  svg.innerHTML = miss.map(([k, d]) => `<symbol id="i-${k}" viewBox="0 0 24 24">${d}</symbol>`).join('');
  document.body.prepend(svg);
}

// Barre d'outils du menu (ordinateur) : mêmes icônes au trait que le chariot
function restyleToolbar() {
  const set = (sel, n) => $$(sel).forEach((b) => { const s = b.querySelector('svg'); if (s) s.outerHTML = icon(n); });
  $$('svg.talk-ico:not(.i)').forEach((s) => { if (!s.closest('#m-tabbar')) s.outerHTML = VOICE; });
  set('.nci-prev, #nc-prev', 'prev'); set('.nci-next, #nc-next', 'next'); set('.nci-stop, #nc-stop', 'stop');
  set('.narr-text-btn', 'text'); set('.gear-btn', 'gear');
  $$('.nci-toggle, #nc-toggle').forEach((b) => { $$('svg', b).forEach((s) => s.remove()); b.insertAdjacentHTML('afterbegin', icon('pause', 'i-pause') + icon('play', 'i-play')); });
  $$('svg.nci-vol-ico').forEach((s) => { s.outerHTML = '<svg class="nci-vol-ico i" aria-hidden="true"><use href="#i-volume"/></svg>'; });
}

// Boutons : les symboles typographiques (◀ ▶ ⏸ ↺ 🎥 🔊…) deviennent les icônes au trait de la page,
// aussi quand l'application réécrit le texte d'un bouton (observateur)
const LEAD = { '◀': 'back', '▶': 'play', '⏸': 'pause', '↺': 'replay', '↻': 'replay', '🎥': 'camera', '🔊': 'volume', '🔇': 'mute', '📢': 'volume', '✔': 'check', '✖': 'x', '🎮': 'gamepad', '🔍': 'search' };
function iconizeButton(btn) {
  for (const n of [...btn.childNodes]) {
    if (n.nodeType !== 3) continue;
    let t = n.nodeValue, pre = '', post = '';
    const m = t.match(/^(\s*)(◀|▶|⏸|↺|↻|🎥|🔊|🔇|📢|✔|✖|🎮|🔍)\uFE0F?\s*/u);
    if (m) { pre = LEAD[m[2]]; t = t.slice(m[0].length); }
    const e = t.match(/\s*▶\s*$/);
    if (e) { post = 'forward'; t = t.slice(0, e.index); }
    if (!pre && !post) continue;
    const frag = document.createElement('span');
    frag.innerHTML = (pre ? icon(pre) : '') + (pre && t ? ' ' : '');
    const nodes = [...frag.childNodes];
    if (t) nodes.push(document.createTextNode(t));
    if (post) { const f2 = document.createElement('span'); f2.innerHTML = (t ? ' ' : '') + icon(post); nodes.push(...f2.childNodes); }
    n.replaceWith(...nodes);
  }
}
function iconizeAll(root) {
  if (root.nodeType !== 1) root = root.parentElement;
  if (!root) return;
  const b = root.closest('button');
  if (b) iconizeButton(b);
  if (root.querySelectorAll) root.querySelectorAll('button').forEach(iconizeButton);
}

/**
 * @param {object} app  l'application (selectTab, currentTab, mode)
 * @param {object} o    kicker : nom court de la formation ; machine : onglet de la machine (« discover ») et son libellé ;
 *                      practice : onglet de la pratique ; slide(d) : fiche suivante (+1) / précédente (−1)
 */
export function installPhoneUI(app, o) {
  injectSprite();
  restyleToolbar();
  iconizeAll(document.body);
  new MutationObserver((recs) => { for (const r of recs) { if (r.type === 'characterData') iconizeAll(r.target); else r.addedNodes.forEach((x) => { if (x.nodeType === 1 || (x.parentElement && x.parentElement.closest('button'))) iconizeAll(x); }); } })
    .observe(document.body, { subtree: true, childList: true, characterData: true });
  const body = document.body;
  const nav = $('#side-nav'), tabs = $('#nav-tabs');
  // barre d'application
  const tg = $('#nav-toggle');
  tg.insertAdjacentHTML('afterend', `<button type="button" class="ab-title" title="Revenir en haut de la page"><small class="ab-kicker">${o.kicker}</small><b class="ab-sec"></b></button>
    <div class="ab-prog" role="progressbar" aria-label="Progression dans la formation" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div>
    <div class="ab-actions"><button type="button" class="ab-btn ab-voice off" data-act="voice" aria-pressed="false" aria-label="Narration" title="Narration : activer ou couper la voix">${VOICE}</button><button type="button" class="ab-btn ab-more" id="ab-more" aria-haspopup="dialog" aria-controls="m-sheet" aria-expanded="false" aria-label="Options : narration, taille du texte, mode" title="Options : narration, taille du texte, mode">${icon('more')}</button></div>`);
  // feuille « Parcours de formation »
  tabs.setAttribute('aria-label', 'Sections de la formation');
  tabs.insertAdjacentHTML('afterbegin', `<div class="nd-grip" aria-hidden="true"></div><div class="nd-head"><h2 class="nd-h">Parcours de formation</h2><button type="button" class="nd-close" data-nav-close aria-label="Fermer le parcours">${icon('close')}</button></div><p class="nd-title">${o.title || ''}</p>`);
  tabs.insertAdjacentHTML('beforeend', '<div class="nd-foot"><small>Formation offerte par</small><img src="assets/logo-sae.webp" width="540" height="106" loading="lazy" decoding="async" alt="Service aux entreprises Kamouraska–Rivière-du-Loup (SAE)"></div>');
  // feuille d'options, fond, barre d'onglets, coin de la narration
  const practiceIco = (() => { const b = $(`.tabs button[data-tab="${o.practice}"] .ico`); return b ? b.innerHTML : icon('gamepad'); })();
  const tbIco = (n) => `<svg class="sec-ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${SPRITE[n]}</svg>`;
  if (!$('#narr-dock')) body.insertAdjacentHTML('beforeend', '<div id="narr-dock" class="narr-dock" role="toolbar" aria-label="Narration"></div>');
  body.insertAdjacentHTML('beforeend', `<div id="m-scrim" class="m-scrim" aria-hidden="true"></div>
<div id="m-sheet" class="m-sheet" role="dialog" aria-modal="true" aria-labelledby="ms-title" hidden>
  <div class="ms-grip" aria-hidden="true"></div>
  <header class="ms-head"><h2 id="ms-title">Options</h2><button type="button" class="ms-close" data-sheet-close>OK</button></header>
  <div class="ms-group">
    <button type="button" class="ms-row ms-voice" data-act="voice" role="switch" aria-checked="false"><span class="ms-ico ms-ico-talk">${VOICE}</span><span class="ms-lab">Narration<small>Une voix lit les pages et les vignettes.</small></span><i class="ms-switch" aria-hidden="true"></i></button>
    <button type="button" class="ms-row" data-act="narr-text" data-sheet-close><span class="ms-ico">${icon('text')}</span><span class="ms-lab">Texte de la narration<small>Lisez le texte à votre rythme.</small></span>${icon('forward', 'ms-chev')}</button>
  </div>
  <div class="ms-group">
    <div class="ms-row ms-font"><span class="ms-ico">${icon('size')}</span><span class="ms-lab">Taille du texte</span><span class="ms-step" role="group" aria-label="Taille du texte"><button type="button" class="ms-a ms-a-down" data-act="font-down" aria-label="Texte plus petit">A−</button><button type="button" class="ms-pct" data-act="font-reset" aria-label="Taille du texte : revenir à la taille automatique">100&nbsp;%</button><button type="button" class="ms-a ms-a-up" data-act="font-up" aria-label="Texte plus gros">A+</button></span></div>
    <button type="button" class="ms-row ms-mode" data-act="mode-toggle"><span class="ms-ico">${icon('group')}</span><span class="ms-lab">Mode d'utilisation<small class="ms-mode-sub"></small></span><b class="ms-val"></b></button>
  </div>
  <div class="ms-group">
    <button type="button" class="ms-row" data-goto="help" data-sheet-close><span class="ms-ico">${icon('gear')}</span><span class="ms-lab">Réglages<small>Séance, narration et son, affichage, aides, commandes.</small></span>${icon('forward', 'ms-chev')}</button>
  </div>
  <p class="ms-ver">Version <span class="app-version">${($('.app-version') || {}).textContent || ''}</span></p>
</div>
<nav id="m-tabbar" class="m-tabbar" aria-label="Navigation principale">
  <button type="button" data-tb="cours" aria-haspopup="dialog" aria-controls="nav-tabs">${tbIco('book')}<span>Cours</span></button>
  <button type="button" data-tb="${o.practice}">${practiceIco}<span>Simulateur</span></button>
  <button type="button" data-tb="voice" class="tb-voice off" aria-pressed="false">${TB_VOICE}<span>Narration</span></button>
  <button type="button" data-tb="more" aria-haspopup="dialog" aria-controls="m-sheet" aria-expanded="false"><svg class="sec-ico" viewBox="0 0 32 32" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 9h22M5 16h22M5 23h22"/><circle cx="11" cy="9" r="2.6" fill="var(--tb-bg, #fafbfc)"/><circle cx="21" cy="16" r="2.6" fill="var(--tb-bg, #fafbfc)"/><circle cx="14" cy="23" r="2.6" fill="var(--tb-bg, #fafbfc)"/></g></svg><span>Options</span></button>
</nav>`);
  const sheet = $('#m-sheet'), more = $('#ab-more'), dock = $('#narr-dock'), inl = $('#nc-inline');
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const toTop = () => { const m = $('.menu-main'); if (m && app.mode === 'menu') m.scrollTo({ top: 0, behavior: still() ? 'auto' : 'smooth' }); };

  const setNav = (on) => {
    body.classList.toggle('nav-open', on);
    tg.setAttribute('aria-expanded', String(on));
    if (on) { tabs.tabIndex = -1; tabs.focus({ preventScroll: true }); }
  };
  const setSheet = (on) => {
    const was = body.classList.contains('sheet-open');
    body.classList.toggle('sheet-open', on);
    sheet.hidden = !on;
    more.setAttribute('aria-expanded', String(on));
    const tbm = $('#m-tabbar [data-tb="more"]'); if (tbm) { tbm.setAttribute('aria-expanded', String(on)); tbm.classList.toggle('open', on); }
    if (on) { sync(); sheet.tabIndex = -1; sheet.focus({ preventScroll: true }); } else if (was && sheet.contains(document.activeElement)) more.focus({ preventScroll: true });
  };
  if (app.setNavOpen) { const orig = app.setNavOpen.bind(app); app.setNavOpen = (on) => { orig(on); setNav(on); }; }

  // ---- état de la page → barre d'application, onglets, feuille, narration
  function sync() {
    const phone = innerWidth <= 800 || body.classList.contains('mobile');
    if (body.classList.contains('phone-ui') !== phone) body.classList.toggle('phone-ui', phone);
    const act = $('.tabs button[data-tab].active');
    const sec = $('.ab-sec', nav), kick = $('.ab-kicker', nav);
    if (act) {
      const n = ($('.step-n', act) || {}).textContent || '';
      const name = [...act.childNodes].filter((x) => x.nodeType === 3).map((x) => x.textContent).join('').trim();
      const total = $$('.tabs button[data-tab] .step-n').filter((x) => /\d/.test(x.textContent)).length;
      if (sec.textContent !== name) sec.textContent = name;
      const k = n ? `Section ${n} sur ${total}` : o.kicker;
      if (kick.textContent !== k) kick.textContent = k;
    } else if (app.currentTab === 'help' && sec.textContent !== 'Réglages') { sec.textContent = 'Réglages'; kick.textContent = o.kicker; }
    const all = $$('.tabs button[data-tab]').filter((b) => b.dataset.tab !== 'home');
    const pct = all.length ? Math.round(100 * all.filter((b) => b.classList.contains('visited')).length / all.length) : 0;
    const pg = $('.ab-prog', nav);
    if (pg.getAttribute('aria-valuenow') !== String(pct)) { pg.setAttribute('aria-valuenow', String(pct)); pg.firstElementChild.style.width = `${pct}%`; }
    const t = act ? act.dataset.tab : app.currentTab;
    const tb = t === 'help' ? 'more' : o.practiceTabs.includes(t) ? o.practice : 'cours';
    $$('#m-tabbar [data-tb]').forEach((b) => { const on = b.dataset.tb === tb; if (b.classList.contains('on') !== on) { b.classList.toggle('on', on); if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); } });
    // narrateur
    const vb = $('#voice-btn'), von = vb ? !vb.classList.contains('off') : false;
    $$('.ab-voice').forEach((b) => { if (b.classList.contains('off') === von) { b.classList.toggle('off', !von); b.setAttribute('aria-pressed', String(von)); } });
    $$('#m-tabbar .tb-voice').forEach((b) => { if (b.classList.contains('off') === von) { b.classList.toggle('off', !von); b.setAttribute('aria-pressed', String(von)); } });
    $$('.ms-voice').forEach((b) => { if (b.getAttribute('aria-checked') !== String(von)) b.setAttribute('aria-checked', String(von)); });
    const mb = $('#mode-badge'), student = mb ? /Individuel/.test(mb.textContent) : false;
    const mv = student ? 'Individuel' : 'En classe', ms = student ? 'Le participant ouvre les sections dans l\'ordre.' : 'Toutes les sections sont ouvertes.';
    $$('.ms-mode .ms-val').forEach((e) => { if (e.textContent !== mv) e.textContent = mv; });
    $$('.ms-mode .ms-mode-sub').forEach((e) => { if (e.textContent !== ms) e.textContent = ms; });
    const tp = $('#nav-tools .tt-pct');
    if (tp) $$('.ms-pct').forEach((e) => { if (e.innerHTML !== tp.innerHTML) e.innerHTML = tp.innerHTML; });
    const dn = $('#nav-tools .tt-a-down'), up = $('#nav-tools .tt-a-up');
    $$('.ms-a-down').forEach((e) => { if (dn && e.disabled !== dn.disabled) e.disabled = dn.disabled; });
    $$('.ms-a-up').forEach((e) => { if (up && e.disabled !== up.disabled) e.disabled = up.disabled; });
    // grand titre : visible = barre du haut transparente
    let top = false;
    const main = $('.menu-main'), menu = $('#menu');
    if (phone && app.mode === 'menu' && menu && !menu.classList.contains('hidden') && main) {
      const h = $('.menu-main > .tab.active .tab-title, .menu-main > .tab.active h2');
      if (h && h.offsetParent !== null) top = h.getBoundingClientRect().bottom > main.getBoundingClientRect().top + 2;
    }
    if (body.classList.contains('ab-top') !== top) body.classList.toggle('ab-top', top);
    placeNarr(phone);
  }
  function placeNarr(phone) {
    if (!inl) return;
    // téléphone : barre d'application ; menu de gauche affiché : bloc d'outils en bas du menu (ou coin supérieur
    // droit quand le menu est rentré en rail) ; sinon (conduite) : coin supérieur droit (#narr-dock)
    const nt = $('#nav-tools .nt-narr');
    const host = phone ? $('.ab-actions', nav) : body.classList.contains('with-nav') && !body.classList.contains('nav-rail') && nt ? nt : dock;
    const on = !inl.classList.contains('hidden');
    if (dock.classList.contains('on') !== (host === dock && on)) dock.classList.toggle('on', host === dock && on);
    if (inl.parentNode !== host) host.insertBefore(inl, host.firstChild);
    const pl = inl.classList.contains('paused');
    $$('.voice-btn, .ab-voice, #m-tabbar .tb-voice').forEach((b) => { const sp = on && !pl; if (b.classList.contains('speaking') !== sp) b.classList.toggle('speaking', sp); });
    if (host === dock && on) {
      let right = '';
      const xp = $('#xp-right');
      if (app.mode === 'explore' && xp && xp.offsetParent !== null) {
        const r = xp.getBoundingClientRect(), d = dock.getBoundingClientRect();
        if (r.width > 0 && r.top < d.bottom + 6 && r.left < d.right + 6 && r.right > d.left - 6) right = `${Math.round(innerWidth - r.left + 12)}px`;
      }
      if (dock.style.right !== right) dock.style.right = right;
    }
  }
  let raf = 0;
  const later = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; sync(); }); };
  const mo = new MutationObserver(later);
  mo.observe(body, { subtree: true, attributes: true, attributeFilter: ['class', 'hidden', 'disabled'] });
  const tt = $('#nav-tools');
  if (tt) mo.observe(tt, { subtree: true, childList: true, characterData: true });
  addEventListener('resize', later);
  const mm = $('.menu-main');
  if (mm) mm.addEventListener('scroll', later, { passive: true });

  // ---- gestes et boutons
  $$('[data-nav-close]').forEach((b) => b.addEventListener('click', () => (app.setNavOpen ? app.setNavOpen(false) : setNav(false))));
  more.addEventListener('click', (e) => { e.stopPropagation(); setNav(false); setSheet(!body.classList.contains('sheet-open')); });
  $('#m-scrim').addEventListener('click', () => { (app.setNavOpen ? app.setNavOpen(false) : setNav(false)); setSheet(false); });
  $$('[data-sheet-close]', sheet).forEach((b) => b.addEventListener('click', () => setSheet(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && body.classList.contains('sheet-open')) { e.stopPropagation(); setSheet(false); } }, true);
  $('.ab-title', nav).addEventListener('click', toTop);
  $$('#m-tabbar [data-tb]').forEach((b) => b.addEventListener('click', (e) => {
    e.stopPropagation();
    const t = b.dataset.tb;
    if (t === 'voice') { const v = $('#voice-btn'); if (v) v.click(); return; }
    if (t === 'more') { if (app.setNavOpen) app.setNavOpen(false); else setNav(false); setSheet(!body.classList.contains('sheet-open')); return; }
    setSheet(false);
    if (t === 'cours') { const on = !body.classList.contains('nav-open'); if (app.setNavOpen) app.setNavOpen(on); else setNav(on); return; }
    if (app.setNavOpen) app.setNavOpen(false); else setNav(false);
    if (t === app.currentTab && app.mode === 'menu') { toTop(); return; }
    app.selectTab(t);
  }));
  // les feuilles se ferment en les glissant vers le bas
  const drag = (el, handle, close) => {
    let y0 = null, dy = 0;
    handle.style.touchAction = 'none';
    handle.addEventListener('pointerdown', (e) => { if (e.target.closest('button') || e.button > 0) return; y0 = e.clientY; dy = 0; el.style.transition = 'none'; handle.setPointerCapture(e.pointerId); });
    handle.addEventListener('pointermove', (e) => { if (y0 == null) return; dy = Math.max(0, e.clientY - y0); el.style.transform = `translateY(${dy}px)`; });
    const end = () => { if (y0 == null) return; y0 = null; el.style.transition = ''; el.style.transform = ''; if (dy > 70) close(); };
    handle.addEventListener('pointerup', end); handle.addEventListener('pointercancel', end);
  };
  const closeNav = () => (app.setNavOpen ? app.setNavOpen(false) : setNav(false));
  drag(sheet, $('.ms-grip', sheet), () => setSheet(false)); drag(sheet, $('.ms-head', sheet), () => setSheet(false));
  drag(tabs, $('.nd-grip', tabs), closeNav); drag(tabs, $('.nd-head', tabs), closeNav);
  // fiches : glisser au doigt (la fiche suit le doigt, ressort si le geste est court ; bords de l'écran laissés à Safari)
  if (mm && o.slide) {
    let t0 = null, el = null;
    mm.addEventListener('touchstart', (e) => {
      el = e.target.closest('.sec-slide');
      const x = e.touches.length === 1 ? e.touches[0].clientX : -1;
      t0 = el && x > 24 && x < innerWidth - 24 && !e.target.closest('button, a, input, select') ? { x, y: e.touches[0].clientY, dir: null } : null;
    }, { passive: true });
    mm.addEventListener('touchmove', (e) => {
      if (!t0 || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - t0.x, dy = e.touches[0].clientY - t0.y;
      if (!t0.dir && Math.hypot(dx, dy) > 8) t0.dir = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
      if (t0.dir !== 'x' || still()) return;
      el.style.transition = 'none'; el.style.transform = `translateX(${dx}px)`;
    }, { passive: true });
    const done = (e) => {
      if (!t0) return;
      const t = e.changedTouches && e.changedTouches[0];
      const dx = t ? t.clientX - t0.x : 0, dy = t ? t.clientY - t0.y : 0;
      t0 = null;
      el.style.transition = still() ? '' : 'transform .22s cubic-bezier(.2, .8, .2, 1)';
      el.style.transform = '';
      if (Math.abs(dx) >= 50 && Math.abs(dx) >= 1.5 * Math.abs(dy)) o.slide(dx < 0 ? 1 : -1);
    };
    mm.addEventListener('touchend', done, { passive: true });
    mm.addEventListener('touchcancel', done, { passive: true });
  }
  sync();
  return { sync, setSheet };
}
