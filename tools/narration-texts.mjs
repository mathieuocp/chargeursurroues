// Liste des phrases dites par la narration, avec leur clé d'enregistrement (assets/voix/<clé>.mp3).
// Sortie JSON : [{ key, text }]. Lu par tools/gen-voices.py (voir .github/workflows/narration.yml).
// Doit suivre les appels à speakPage() de src/main.js et src/explore.js.
import { STEPS, WELCOME_VOICE, THEORY, TECH, SIGNALS, QUIZ_INVITE, GOLDEN_RULES, PARTS, SYMBOLS, symVoice, STAB_VOICE } from '../src/data.js';
import { partVoice } from '../src/explore.js';
import { clean, forVoice, voiceKey } from '../src/voice-text.js';

const slideVoice = (s) => [s.t + '.', s.d, ...s.p].join(' ');   // comme dans src/main.js
const texts = [
  WELCOME_VOICE,
  ...STEPS.map((s) => (s.tab === 'stab' ? `${s.voice} ${STAB_VOICE}` : s.voice)),
  ...THEORY.map(slideVoice),
  ...TECH.map(slideVoice),
  ...SIGNALS.map((g) => `${g.t}. ${g.d}`),
  QUIZ_INVITE,
  ...GOLDEN_RULES.map((g) => g.v),
  ...PARTS.map(partVoice),
  ...SYMBOLS.map(symVoice),
].filter(Boolean);

const seen = new Map();
for (const t of texts) {
  const key = voiceKey(t);
  if (!seen.has(key)) seen.set(key, { key, text: forVoice(clean(t)) });
}
process.stdout.write(JSON.stringify([...seen.values()], null, 1));
