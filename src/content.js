// Resuelve un elemento del temario con los datos del usuario y el idioma actual.
import { ITEM, UNITS, COUNTRIES, JOBS } from './content/units.js';
import { KANA } from './content/kana.js';
import { S, known } from './store.js';
import { L, getLang } from './i18n.js';

function vars() {
  const p = S.profile;
  const c = COUNTRIES.find((x) => x.id === p.country) || COUNTRIES[0];
  const j = JOBS.find((x) => x.id === p.job) || JOBS[0];
  return {
    name: p.nameJp || 'フアン', nameRo: p.nameRo || 'fuan', nameLat: p.name || 'Juan',
    country: c.jp, countryRo: c.ro, countryEs: c.es, countryEn: c.en,
    job: j.jp, jobRo: j.ro, jobEs: j.es, jobEn: j.en, jobC: j.c[0], jobCRo: j.c[1],
  };
}
const fill = (s, v) => (s == null ? s : s.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? ''));

export function get(id) {
  if (KANA[id]) {
    const k = KANA[id];
    return { id, kind: 'kana', jp: k.char, ro: k.romaji, mean: k.romaji, tip: L(k.tip), script: k.script };
  }
  let it = ITEM[id];
  if (!it) return null;
  if (it.byJob?.[S.profile.job]) it = it.byJob[S.profile.job]; // frases que cambian según el trabajo
  const v = vars();
  const r = { id, kind: it.kind, jp: fill(it.jp, v), ro: fill(it.ro, v), mean: fill(getLang() === 'en' ? it.en : it.es, v), note: it.n ? L(it.n) : '' };
  if (it.kind === 'kanji') r.char = it.char;
  if (it.c) r.c = { jp: fill(it.c.jp, v), ro: fill(it.c.ro, v) };
  return r;
}

// ¿Se muestra el romaji? Solo mientras no domines todos los kana de la frase.
export function showRomaji(jp) {
  const chars = Array.from(jp.replace(/[\s？！、。]/g, '')).filter((ch) => KANA[ch]);
  return chars.some((ch) => !known(ch));
}

// Unidad a la que pertenece cada elemento (para elegir distractores cercanos).
export const UNIT_OF = {};
UNITS.forEach((u) => u.lessons.forEach((l) => { l.n.forEach((id) => (UNIT_OF[id] = u.id)); l.k.forEach((ch) => (UNIT_OF[ch] = u.id)); }));
export const allLessonItems = (u) => u.lessons.flatMap((l) => [...l.k, ...l.n]);

// Diálogo con la versión del trabajo del usuario, si la tiene.
export const forJob = (d) => (d.byJob?.[S.profile.job] ? { ...d, ...d.byJob[S.profile.job] } : d);
