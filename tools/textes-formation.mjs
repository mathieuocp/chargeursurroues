// Tous les textes de la formation en un document (docs/textes-formation.md), pour la relecture (guide de la
// signature, F12 ; même document que le pont roulant et le chariot). Les règles d'écriture sont rappelées en tête,
// puis la liste des mots à surveiller trouvés dans les textes.
// Usage : npm run textes   (à relancer après tout changement de texte)
import { writeFileSync } from 'node:fs';
import * as D from '../src/data.js';
import { FILMS, filmSource } from '../src/films.js';
import { EXERCISES } from '../src/sim-exercises.js';
import { PROCEDURES } from '../src/procedures.js';

// champs de texte des données (les autres champs : identifiants, nombres, réglages)
const KEYS = new Set(['t', 'h', 'n', 'd', 'p', 'r', 'v', 's', 'img', 'voice', 'lead', 'goal', 'head', 'title', 'q', 'a', 'e',
  'say', 'cap', 'risk', 'retenir', 'lesson', 'ok', 'bad', 'path', 'brief', 'text', 'hint', 'safety', 'role', 'f', 'what', 'do', 'steps', 'tip']);
const out = [];
const h = (n, t) => out.push('', `${'#'.repeat(n)} ${t}`, '');
const li = (t) => { if (t && typeof t === 'string') out.push(`- ${t.replace(/\s+/g, ' ').trim()}`); };
// textes d'un objet, dans l'ordre des champs ; tableaux et sous-objets parcourus
function texts(o, depth = 0) {
  if (o == null || depth > 4) return [];
  if (typeof o === 'string') return [o];
  if (Array.isArray(o)) return o.flatMap((x) => texts(x, depth + 1));
  if (typeof o !== 'object') return [];
  return Object.entries(o).flatMap(([k, v]) => (KEYS.has(k) ? texts(v, depth + 1) : (Array.isArray(v) || (v && typeof v === 'object' && !(v instanceof Function))) && depth < 2 ? texts(v, depth + 1) : []));
}
const list = (arr, title = (x) => x.h || x.t || x.n || x.title || x.q) => (Array.isArray(arr) ? arr : arr && typeof arr === 'object' ? Object.values(arr) : arr ? [arr] : []).forEach((x) => {
  if (typeof x === 'string') { li(x); return; }
  const all = texts(x); const t = title(x);
  li(t ? `**${t}** : ${all.filter((s) => s !== t).join(' ')}` : all.join(' '));
});

out.push(`# Textes de la formation « ${D.COURSE_TITLE || 'Conduite sécuritaire du chargeur sur roues'} »`, '',
  'Document généré par `npm run textes` (tools/textes-formation.mjs). Corriger les textes dans `src/`, pas ici.', '',
  '## Règles d\'écriture (guide de la signature, partie F)', '',
  '- Mandat : l\'utilisation sécuritaire, pas l\'apprentissage de la conduite.',
  '- Vouvoiement, français du Québec ; « formateur » et « participant ».',
  '- Ton de la CNESST : chaque consigne est suivie de sa raison technique ; le risque se nomme avec le mot exact, sans dramatiser.',
  '- Aucun mot alarmiste (accident, mort, décès, écraser) ; « blessure grave » seulement dans les définitions officielles des mots-indicateurs.',
  '- Formulation positive : dire quoi faire ; « Ne… jamais » pour une interdiction absolue seulement.',
  '- Titres = le bon geste ; le risque en sous-titre (« Risque : … »).',
  '- Phrases courtes (20 mots au plus pour une consigne, 25 pour une description) ; le geste à l\'impératif.',
  '- Touches : seulement dans la voix. Un texte affiché montre le dessin du bouton, jamais le nom de la touche.',
  '- Chaque fait vient d\'une source consultée (docs/sources/, ou le texte officiel).');

h(2, 'Accueil');
li(D.WELCOME_VOICE);
list((D.LEVELS || []).filter((l) => !l.hidden));
h(2, 'Sections');
(D.STEPS || []).forEach((s) => { li(`**${s.head || s.title}** : ${s.lead || ''}`); li(`Voix : ${s.voice || ''}`); });
h(2, 'Section 1 : sécurité');
h(3, 'Fiches');
list(D.THEORY);
h(3, 'Stabilité');
list(D.STAB_SLIDES); li(D.STAB_TEXT); li(D.WEIGHT_TEXT); list(D.STAB_NOTES);
h(3, 'Techniques de travail');
list(D.TECH);
h(3, 'Signaux');
list(D.SIGNALS);
h(2, 'Section 2 : le chargeur');
h(3, 'Pièces');
list(D.PARTS);
h(3, 'Poste de conduite');
list(D.SYMBOLS);
h(2, 'Section 3 : prévention (films)');
FILMS.forEach((f, i) => {
  h(3, `${i + 1}. ${f.title}`);
  li(`Risque : ${f.risk}`);
  if (filmSource(f)) li(filmSource(f));
  (f.stops || []).forEach((s) => li(`Moment clé (arrêt sur image) : ${s.say}`));
  (f.phases || []).forEach((ph) => (ph.segments || []).forEach((sg) => sg.cap && li(`${ph.kind === 'good' ? 'Bonne pratique' : 'Pratique à risque'} : ${sg.cap}`)));
  li(`À retenir : ${f.retenir || ''} ${(f.lesson || []).join(' ')}`);
});
h(2, 'Section 4 : révision');
list(D.GOLDEN_RULES, (g) => null);
list(D.READY, (r) => null);
list(D.NEXT_PATH);
h(3, 'Remettre les étapes en ordre');
PROCEDURES.forEach((pr) => {
  li(`**${pr.title}** : ${pr.intro}`);
  pr.steps.forEach((st, i) => li(`Étape ${i + 1} (rang ${st.r}) : ${st.t}. ${st.why}`));
  pr.traps.forEach((tr) => li(`Piège : ${tr.t}. ${tr.why}`));
});
h(2, 'Quiz');
(D.QUIZ || []).forEach((q) => li(`${q.q} → ${q.a[q.c]}. ${q.e || ''}`));
h(2, 'Simulateur');
h(3, 'Inspection avant utilisation');
list(D.INSPECTION);
h(3, 'Défis');
list(EXERCISES);
h(3, 'Missions de la conduite libre');
list(D.DRIVE_MISSIONS);

// mots à surveiller (partie F)
const body = out.slice(out.indexOf('## Accueil')).join('\n');
const watch = ['accident', 'mort', 'décès', 'écraser', 'écrasé', 'blessure grave', 'conséquence', 'jamais', 'instructeur', 'élève', 'apprenant', 'enseignant', 'étudiant'];
// termes justes à ne pas compter : point mort, angle mort, terrain accidenté
const clean = body.replace(/(point|angles?) morts?/gi, '').replace(/accidenté/gi, '');
const found = watch.map((w) => [w, (clean.match(new RegExp(`(^|[^\\p{L}])${w}`, 'giu')) || []).length]).filter(([, n]) => n);
out.splice(out.indexOf('## Accueil') - 1, 0, '', '## Mots à surveiller', '', found.length ? found.map(([w, n]) => `- « ${w} » : ${n}`).join('\n') : '- Aucun.');
writeFileSync(new URL('../docs/textes-formation.md', import.meta.url), out.join('\n') + '\n');
console.log(`docs/textes-formation.md écrit (${out.length} lignes). Mots à surveiller : ${found.map(([w, n]) => `${w} (${n})`).join(', ') || 'aucun'}.`);
