// Desbloqueos por nivel y logros.
import { S, level, liveStreak, stamps } from './store.js';
import { ITEMS } from './content/units.js';
import { KANA, toKata } from './content/kana.js';

export const COLORS = [
  { id: 'sky', hex: '#1cb0f6', dark: '#1899d6', lt: '#49c0f8', es: 'Azul Fuji', en: 'Fuji Blue' },
  { id: 'torii', hex: '#e8412c', dark: '#c4321f', lt: '#ff6b57', es: 'Rojo torii', en: 'Torii Red' },
  { id: 'matcha', hex: '#58b947', dark: '#46a035', lt: '#79d266', es: 'Verde matcha', en: 'Matcha Green' },
  { id: 'sakura', hex: '#f07ca8', dark: '#d9628f', lt: '#f59cbe', es: 'Rosa sakura', en: 'Sakura Pink' },
  { id: 'grana', hex: '#8e1b2e', dark: '#6f1222', lt: '#e0566e', es: 'Grana de Julia', en: 'Julia\'s Crimson' },
];

export const SKINS = [
  { id: 'classic', lv: 1, es: 'Clásico', en: 'Classic' },
  { id: 'sunset', lv: 4, es: 'Atardecer', en: 'Sunset' },
  { id: 'night', lv: 8, es: 'Noche estrellada', en: 'Starry night' },
  { id: 'autumn', lv: 12, es: 'Otoño', en: 'Autumn' },
  { id: 'sakura', lv: 18, es: 'Sakura', en: 'Sakura' },
];
export const ACCS = [
  { id: 'none', lv: 1, es: 'Ninguno', en: 'None' },
  { id: 'hachimaki', lv: 2, es: 'Hachimaki', en: 'Hachimaki' },
  { id: 'shades', lv: 5, es: 'Gafas de sol', en: 'Sunglasses' },
  { id: 'winter', lv: 9, es: 'Bufanda y gorro', en: 'Scarf & hat' },
  { id: 'crown', lv: 16, es: 'Corona', en: 'Crown' },
  // Premios de los retos finales: st = sellos necesarios.
  { id: 'flower', st: 1, es: 'Flor de sakura', en: 'Sakura flower' },
  { id: 'phones', st: 3, es: 'Cascos', en: 'Headphones' },
  { id: 'kasa', st: 6, es: 'Sombrero de paja', en: 'Straw hat' },
  { id: 'kabuto', st: 10, es: 'Casco samurái', en: 'Samurai helmet' },
];
export const COMPS = [
  { id: 'none', lv: 1, es: 'Ninguno', en: 'None' },
  { id: 'shiba', lv: 3, es: 'Shiba inu', en: 'Shiba inu' },
  { id: 'llama', lv: 6, es: 'Llama de Julia', en: 'Julia\'s llama' },
  { id: 'crane', lv: 10, es: 'Grulla de papel', en: 'Paper crane' },
  { id: 'maneki', lv: 13, es: 'Maneki-neko', en: 'Maneki-neko' },
  { id: 'tanuki', lv: 15, es: 'Tanuki', en: 'Tanuki' },
];
export const FACES = [
  { id: 'happy', lv: 1, es: 'Feliz', en: 'Happy' },
  { id: 'wink', lv: 7, es: 'Guiño', en: 'Wink' },
  { id: 'cool', lv: 11, es: 'Chulo', en: 'Cool' },
  { id: 'kawaii', lv: 14, es: 'Kawaii', en: 'Kawaii' },
];
// Lo que aparece en el paisaje según el nivel.
export const DECOR = [
  { id: 'torii', lv: 3 }, { id: 'sakuraTree', lv: 5 }, { id: 'house', lv: 7 }, { id: 'pagoda', lv: 10 },
  { id: 'lanterns', lv: 13 }, { id: 'bridge', lv: 16 }, { id: 'shinkansen', lv: 20 },
];

export const unlocked = (x) => (x.st ? stamps() >= x.st : level() >= x.lv);
export const stampPrize = (n) => ACCS.find((x) => x.st === n);
// Todo lo que se desbloquea exactamente en el nivel L (para la celebración).
export function unlocksAt(L) {
  const out = [];
  for (const [kind, list] of [['skin', SKINS], ['acc', ACCS], ['comp', COMPS], ['face', FACES]]) for (const x of list) if (x.lv === L && x.id !== 'none') out.push({ kind, ...x });
  for (const d of DECOR) if (d.lv === L) out.push({ kind: 'decor', ...d, es: 'Nuevo detalle en tu paisaje', en: 'New detail in your landscape' });
  return out;
}

const hiraBasic = Object.values(KANA).filter((k) => k.script === 'h' && /^[ぁ-ん]$/.test(k.char) && !/[がぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽ]/.test(k.char)).map((k) => k.char);
const knownCount = (pred) => Object.entries(S.items).filter(([id, v]) => v.lv >= 1 && pred(id)).length;
const phraseIds = new Set(ITEMS.filter((i) => i.kind !== 'kanji').map((i) => i.id));

export const ACH = [
  // Constancia
  { id: 'streak3', icon: '🔥', es: 'Encendido', en: 'Warming up', d: { es: '3 días seguidos', en: '3 days in a row' }, test: () => S.bestStreak >= 3 },
  { id: 'streak7', icon: '🔥', es: 'Una semana', en: 'One week', d: { es: '7 días seguidos', en: '7 days in a row' }, test: () => S.bestStreak >= 7 },
  { id: 'streak30', icon: '🌋', es: 'Volcán activo', en: 'Active volcano', d: { es: '30 días seguidos', en: '30 days in a row' }, test: () => S.bestStreak >= 30 },
  { id: 'streak100', icon: '🗻', es: 'Cima del Fuji', en: 'Fuji summit', d: { es: '100 días seguidos', en: '100 days in a row' }, test: () => S.bestStreak >= 100 },
  // Aprendizaje
  { id: 'first', icon: '✈️', es: 'Aterrizaje', en: 'Touchdown', d: { es: 'Primera lección', en: 'First lesson' }, test: () => S.stats.lessons >= 1 },
  { id: 'unit1', icon: '🛬', es: 'Recién llegado', en: 'Just landed', d: { es: 'Unidad 1 completa', en: 'Unit 1 complete' }, test: () => (S.units[1]?.done >= 4 || S.units[1]?.passed) },
  { id: 'kana20', icon: 'あ', es: 'Lector novato', en: 'Rookie reader', d: { es: '20 kana aprendidos', en: '20 kana learned' }, test: () => knownCount((id) => KANA[id]) >= 20 },
  { id: 'hiragana', icon: 'ん', es: 'Hiragana completo', en: 'Hiragana master', d: { es: 'Los 46 hiragana básicos', en: 'All 46 basic hiragana' }, test: () => hiraBasic.every((c) => (S.items[c]?.lv || 0) >= 1) },
  { id: 'phrases50', icon: '💬', es: 'Charlatán', en: 'Chatterbox', d: { es: '50 frases y palabras', en: '50 phrases and words' }, test: () => knownCount((id) => phraseIds.has(id)) >= 50 },
  { id: 'unit6', icon: '🎮', es: 'Otaku certificado', en: 'Certified otaku', d: { es: 'Llegar al final de Akihabara', en: 'Finish Akihabara' }, test: () => (S.units[6]?.done >= 4 || S.units[6]?.passed) },
  { id: 'unit7', icon: '🗼', es: 'Puntual como un tren', en: 'Punctual as a train', d: { es: 'Terminar la Torre de Tokio', en: 'Finish Tokyo Tower' }, test: () => (S.units[7]?.done >= 5 || S.units[7]?.passed) },
  { id: 'unit8', icon: '🏘️', es: 'Buen vecino', en: 'Good neighbour', d: { es: 'Terminar Tu barrio', en: 'Finish Your neighbourhood' }, test: () => (S.units[8]?.done >= 5 || S.units[8]?.passed) },
  { id: 'unit9', icon: '💼', es: 'おつかれさま', en: 'おつかれさま', d: { es: 'Terminar Oficina o colegio', en: 'Finish Office or school' }, test: () => (S.units[9]?.done >= 5 || S.units[9]?.passed) },
  { id: 'unit10', icon: '☔', es: 'Pronóstico: éxito', en: 'Outlook: bright', d: { es: 'Terminar Kamakura', en: 'Finish Kamakura' }, test: () => (S.units[10]?.done >= 5 || S.units[10]?.passed) },
  { id: 'katakana', icon: 'ン', es: 'Katakana completo', en: 'Katakana master', d: { es: 'Los 45 katakana básicos', en: 'All 45 basic katakana' }, test: () => hiraBasic.filter((c) => c !== 'を').every((c) => (S.items[toKata(c)]?.lv || 0) >= 1) },
  { id: 'reto1', icon: '🏮', es: 'Primer reto', en: 'First challenge', d: { es: 'Supera un reto final', en: 'Pass a final challenge' }, test: () => stamps() >= 1 },
  { id: 'reto5', icon: '📮', es: 'Coleccionista', en: 'Collector', d: { es: '5 sellos de reto', en: '5 challenge stamps' }, test: () => stamps() >= 5 },
  // Habilidad
  { id: 'perfect1', icon: '⭐', es: 'Sin fallos', en: 'Flawless', d: { es: 'Una lección perfecta', en: 'A perfect lesson' }, test: () => S.stats.perfect >= 1 },
  { id: 'perfect10', icon: '🌟', es: 'Perfeccionista', en: 'Perfectionist', d: { es: '10 lecciones perfectas', en: '10 perfect lessons' }, test: () => S.stats.perfect >= 10 },
  { id: 'spoken25', icon: '🎤', es: 'Buena pronunciación', en: 'Good pronunciation', d: { es: '25 frases dichas en voz alta', en: '25 phrases said out loud' }, test: () => S.stats.spoken >= 25 },
  { id: 'spoken100', icon: '🎙️', es: 'Locutor', en: 'Broadcaster', d: { es: '100 frases dichas en voz alta', en: '100 phrases said out loud' }, test: () => S.stats.spoken >= 100 },
  { id: 'typed25', icon: '⌨️', es: 'Teclas rápidas', en: 'Quick fingers', d: { es: '25 respuestas escritas', en: '25 typed answers' }, test: () => S.stats.typed >= 25 },
];

// Comprueba logros nuevos; los marca y los devuelve.
export function checkAch() {
  const fresh = [];
  for (const a of ACH) if (!S.ach[a.id] && a.test()) { S.ach[a.id] = Date.now(); fresh.push(a); }
  return fresh;
}
export { liveStreak };
