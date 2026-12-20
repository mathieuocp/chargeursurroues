// Durées estimées des sections (demande 290, les quatre formations) : calcul des valeurs de DUREES (src/data.js).
// Méthode commune : mots narrés de la section ÷ 130 mots par minute, plus la durée des films (temps des scènes),
// Les valeurs calculées ici sont celles de DUREES_BASE ; DUREES les multiplie par 1,5 (langue seconde), sauf le simulateur.
// plus 30 s par question de quiz ; Simulateur : somme des durées des défis. Arrondi à 5 min.
// Usage : node tools/durees.mjs  (puis recopier les valeurs dans DUREES si elles changent).
import { STEPS, slideVoiceParts, SIGNALS, QUIZ_INVITE, GOLDEN_RULES, PARTS, SYMBOLS, symVoice, SAFETY, DASH_VOICE, SLIDE_NEXT, QUIZ } from '../src/data.js';
import { partVoice } from '../src/explore.js';
import { clean, forVoice } from '../src/voice-text.js';
import { FILMS, filmTexts } from '../src/films.js';
import { EXERCISES } from '../src/sim-exercises.js';
let PROCEDURES = [];
try { ({ PROCEDURES } = await import('../src/procedures.js')); } catch (e) { /* pas encore d'activité « étapes en ordre » */ }

const words = (list) => list.filter(Boolean).reduce((n, t) => n + forVoice(clean(t)).split(/\s+/).filter(Boolean).length, 0);
const voice = (tab) => STEPS.find((s) => s.tab === tab).voice;
const QZ = 0.5;   // 30 s par question
const of = (s) => QUIZ.filter((q) => q.s === s).length;

const theoryWords = words([voice('theory'), ...SAFETY.flatMap(slideVoiceParts), ...SAFETY.slice(1).map(() => SLIDE_NEXT), ...SIGNALS.map((g) => `${g.t}. ${g.d}`), QUIZ_INVITE]);
const partsWords = words([voice('discover'), ...PARTS.map(partVoice), DASH_VOICE, ...SYMBOLS.map(symVoice)]);
const filmScenes = FILMS.reduce((n, f) => n + f.phases.reduce((m, ph) => m + ph.segments.reduce((k, sg) => k + (sg.d || 0), 0), 0), 0) / 60;
const filmWords = words([voice('demo'), ...filmTexts()]);
const synthWords = words([voice('synth'), ...GOLDEN_RULES.map((g) => g.v)]);
const procSteps = PROCEDURES.reduce((n, p) => n + p.steps.length, 0);   // une étape à placer = une question (les pièges sont les mauvaises réponses)
const defis = EXERCISES.reduce((n, e) => n + parseFloat(e.dur), 0);

const r5 = (m) => Math.max(5, Math.round(m / 5) * 5);
const rows = {
  // fiches + signaux ; quiz de la section : 12 questions
  theory: theoryWords / 130 + 12 * QZ,
  // pièces et poste de conduite ; quiz des pièces (10) et quiz du poste (12)
  discover: partsWords / 130 + (10 + 12) * QZ,
  // films (scènes + phrases dites) ; quiz des films
  demo: filmScenes + filmWords / 130 + Math.min(12, of('demo')) * QZ,
  // règles d'or ; quiz de révision (12) ; étapes en ordre : 30 s par étape à placer, comme une question
  synth: synthWords / 130 + 12 * QZ + procSteps * QZ,
  drive: defis,
};
for (const [k, v] of Object.entries(rows)) console.log(k.padEnd(9), v.toFixed(1).padStart(6), 'min →', r5(v));
console.log('mots', { theoryWords, partsWords, filmWords, synthWords }, 'scènes', filmScenes.toFixed(1), 'étapes', procSteps, 'défis', defis);
console.log('total', Object.values(rows).reduce((a, v) => a + r5(v), 0));
