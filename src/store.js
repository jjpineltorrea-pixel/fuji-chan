// Estado de la app, guardado en el móvil, y reglas de juego (XP, niveles, racha, repaso espaciado).
import { Preferences } from '@capacitor/preferences';

const KEY = 'fujichan_state_v1';

export const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const dayNum = (s) => { const [y, m, d] = s.split('-').map(Number); return Math.round(new Date(y, m - 1, d).getTime() / 86400000); };

export const fresh = () => ({
  v: 1, onboarded: false,
  profile: { lang: 'es', name: '', nameJp: '', nameRo: '', country: 'es', job: 'it', fujiName: 'Fuji-chan' },
  settings: { color: 'sky', theme: 'auto', season: 'auto', goalMin: 10, sound: true, vibration: true, voice: -1, voiceRate: 0.9, speak: true, speakOffUntil: 0, photo: true },
  look: { skin: 'classic', acc: 'none', comp: 'none', face: 'happy' },
  xp: 0, streak: 0, bestStreak: 0, lastDay: null, dayXp: {},
  units: {}, // id -> { done: nº de lecciones hechas, passed: bool }
  items: {}, // id -> { lv, due, ok, ko }
  stats: { lessons: 0, perfect: 0, spoken: 0, typed: 0 },
  ach: {}, // id -> fecha
  seenLevel: 1,
});

export let S = fresh();
let saveTimer = null;

export async function load() {
  try {
    const { value } = await Preferences.get({ key: KEY });
    if (value) S = merge(fresh(), JSON.parse(value));
  } catch (e) { console.warn('load', e); }
  return S;
}
function merge(base, data) {
  for (const k of Object.keys(data)) {
    if (base[k] && typeof base[k] === 'object' && !Array.isArray(base[k]) && data[k] && typeof data[k] === 'object') base[k] = { ...base[k], ...data[k] };
    else base[k] = data[k];
  }
  return base;
}
export function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => Preferences.set({ key: KEY, value: JSON.stringify(S) }).catch(() => {}), 150);
}
export function replaceState(data) { S = merge(fresh(), data); save(); }
export function resetAll() { const lang = S.profile.lang; S = fresh(); S.profile.lang = lang; save(); }

// ---------- Niveles ----------
// Rápido al principio: nivel 2 con 20 XP, luego cada nivel pide 5 XP más que el anterior.
export const xpForLevel = (L) => { let t = 0; for (let i = 1; i < L; i++) t += 15 + 5 * i; return t; };
export const levelOf = (xp) => { let L = 1; while (xp >= xpForLevel(L + 1)) L++; return L; };
export const level = () => levelOf(S.xp);

// ---------- Racha y objetivo ----------
export const goalXp = () => ({ 5: 15, 10: 30, 15: 45 }[S.settings.goalMin] || 30);
export const todayXp = () => S.dayXp[today()] || 0;
export function liveStreak() {
  if (!S.lastDay) return 0;
  const gap = dayNum(today()) - dayNum(S.lastDay);
  return gap <= 1 ? S.streak : 0;
}
// Suma XP de una lección y actualiza la racha. Devuelve el bonus de racha.
export function addXp(base) {
  const t = today();
  if (S.lastDay !== t) {
    const gap = S.lastDay ? dayNum(t) - dayNum(S.lastDay) : 99;
    S.streak = gap === 1 ? S.streak + 1 : 1;
    S.lastDay = t;
    S.bestStreak = Math.max(S.bestStreak, S.streak);
  }
  const bonus = Math.min(S.streak, 7);
  S.xp += base + bonus;
  S.dayXp[t] = (S.dayXp[t] || 0) + base + bonus;
  // Solo guardamos los últimos 60 días.
  const keys = Object.keys(S.dayXp).sort();
  while (keys.length > 60) delete S.dayXp[keys.shift()];
  save();
  return bonus;
}

// ---------- Repaso espaciado ----------
const GAPS = [0, 1, 2, 4, 7, 15, 30, 60]; // días hasta el siguiente repaso por nivel
export const itemState = (id) => S.items[id];
export function seen(id) { if (!S.items[id]) S.items[id] = { lv: 0, due: today(), ok: 0, ko: 0 }; }
export function grade(id, ok) {
  seen(id);
  const it = S.items[id];
  if (ok) { it.ok++; it.lv = Math.min(it.lv + 1, GAPS.length - 1); } else { it.ko++; it.lv = Math.max(it.lv - 2, 0); }
  const d = new Date(); d.setDate(d.getDate() + GAPS[it.lv]);
  it.due = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
export const dueItems = () => Object.entries(S.items).filter(([, v]) => v.due <= today()).sort((a, b) => a[1].lv - b[1].lv).map(([k]) => k);
export const known = (id) => (S.items[id]?.lv || 0) >= 3;

// ---------- Unidades ----------
export const stamps = () => Object.values(S.units).filter((u) => u.reto).length; // sellos de los retos finales
export const unitState = (id) => S.units[id] || { done: 0, passed: false };
export function unitDone(u) { const s = unitState(u.id); return s.passed || s.done >= u.lessons.length; }
export function unitUnlocked(units, idx) { return idx === 0 || unitDone(units[idx - 1]); }
