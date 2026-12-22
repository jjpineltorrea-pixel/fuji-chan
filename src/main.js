// Fuji-chan: arranque, navegación y pantallas.
import { App } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import { StatusBar, Style } from '@capacitor/status-bar';
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { Browser } from '@capacitor/browser';
import { S, load, save, level, xpForLevel, liveStreak, todayXp, goalXp, dueItems, unitState, unitDone, unitUnlocked, stamps, replaceState, resetAll, known } from './store.js';
import { t, L, setLang, getLang } from './i18n.js';
import { UNITS, PLACES, COUNTRIES, JOBS, TRIVIA, ITEMS } from './content/units.js';
import { KANA, GOJUON, toKata } from './content/kana.js';
import { COLORS, SKINS, ACCS, COMPS, FACES, ACH, unlocked, unlocksAt, stampPrize, checkAch } from './rewards.js';
import { fujiSVG, sceneSVG, seasonNow, PLACE_ICON, companionSVG, skyTop } from './art.js';
import { get } from './content.js';
import { PHOTOS } from './content/photos.js';
import { runLesson } from './lesson.js';
import { $, $$, esc, modal, toast, pick, closeModals } from './ui.js';
import { say, srAvailable, listVoices, hasJapaneseVoice, installVoice } from './speech.js';
import { romajiToKana } from './romaji.js';
import { sfx, buzz, confetti } from './fx.js';

const VERSION = typeof __VERSION__ !== 'undefined' ? __VERSION__ : 'dev';
const BUILD = typeof __BUILD__ !== 'undefined' ? __BUILD__ : 0;
const REPO = 'jjpineltorrea-pixel/fuji-chan';
const native = Capacitor.isNativePlatform();
const app = () => $('#app');
let tab = 'home';
let backHandler = null;

// ---------- Tema ----------
function applyTheme() {
  const c = COLORS.find((x) => x.id === S.settings.color) || COLORS[0];
  const root = document.documentElement;
  root.style.setProperty('--c', c.hex); root.style.setProperty('--cd', c.dark);
  const dark = S.settings.theme === 'dark' || (S.settings.theme === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
  root.dataset.theme = dark ? 'dark' : 'light';
  root.style.setProperty('--ct', dark ? c.lt : c.hex);
  if (native) { StatusBar.setBackgroundColor({ color: dark ? '#131f24' : '#ffffff' }).catch(() => {}); StatusBar.setStyle({ style: dark ? Style.Dark : Style.Light }).catch(() => {}); }
  return dark;
}
const isDark = () => document.documentElement.dataset.theme === 'dark';
const season = () => (S.settings.season === 'auto' ? seasonNow() : S.settings.season);
const look = () => ({ ...S.look });

// ---------- Arranque ----------
async function boot() {
  await load();
  setLang(S.profile.lang);
  applyTheme();
  matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', applyTheme);
  App.addListener('backButton', () => { if ($('.modal-bg')) return closeModals(); if (backHandler) return backHandler(); if (tab !== 'home') return go('home'); App.exitApp(); }).catch?.(() => {});
  App.addListener('resume', () => { if (tab === 'home' && $('.home')) renderHome(); });
  if (!S.onboarded) return onboarding();
  await splash();
  go('home');
  setTimeout(() => checkUpdate(true), 3000);
}

// Pantalla de carga con la dedicatoria y el Fuji del usuario de fondo.
function splash() {
  return new Promise((res) => {
    app().innerHTML = `<div class="splash" style="background:${skyTop(season(), isDark())}">${sceneSVG({ season: season(), lvl: level(), look: look(), dark: isDark(), mood: 'happy', fit: 'meet' })}
      <div class="ded"><h1>Fuji-chan</h1><p>${esc(t('dedication'))}</p></div></div>`;
    setTimeout(res, 2200);
  });
}

// ---------- Configuración inicial ----------
function onboarding() {
  const p = S.profile;
  let step = 0;
  const steps = [
    () => `<div class="ob-fuji">${fujiSVG({ ...look(), mood: 'cheer', size: 170, cls: 'bounce' })}</div>
      <h1>Fuji-chan</h1><p class="ded-small">${esc(t('dedication'))}</p>
      <h3>${esc(t('chooseLang'))}</h3><div class="row2"><button class="pick ${p.lang === 'es' ? 'on' : ''}" data-lang="es">🇪🇸 Español</button><button class="pick ${p.lang === 'en' ? 'on' : ''}" data-lang="en">🇬🇧 English</button></div>`,
    () => `<h2>${esc(t('welcome'))}</h2><p>${esc(t('welcomeSub'))}</p>
      <label>${esc(t('yourName'))}<input id="nm" value="${esc(p.name)}" autocomplete="off"></label>
      <label>${esc(t('yourNameJp'))}<input id="nro" value="${esc(p.nameRo)}" autocomplete="off" autocapitalize="off" spellcheck="false"></label>
      <div class="name-kata" id="nk">${esc(p.nameJp)}</div><p class="hint">${esc(t('yourNameJpHint'))}</p>`,
    () => `<h2>${esc(t('yourCountry'))}</h2><div class="list">${COUNTRIES.map((c) => `<button class="pick ${p.country === c.id ? 'on' : ''}" data-country="${c.id}">${esc(L(c.label))} <small>${esc(c.jp)}</small></button>`).join('')}</div>`,
    () => `<h2>${esc(t('yourJob'))}</h2><div class="list">${JOBS.map((j) => `<button class="pick ${p.job === j.id ? 'on' : ''}" data-job="${j.id}">${esc(L(j.label))}<small>${esc(j.jp)}</small></button>`).join('')}</div>`,
    () => `<div class="ob-fuji">${fujiSVG({ ...look(), mood: 'wink', size: 150 })}</div><h2>${esc(t('fujiName'))}</h2><input id="fn" value="${esc(p.fujiName)}">
      <h3>${esc(t('goal'))}</h3><div class="row3">${[5, 10, 15].map((m) => `<button class="pick ${S.settings.goalMin === m ? 'on' : ''}" data-goal="${m}">${m} ${esc(t('min'))}</button>`).join('')}</div>`,
  ];
  const guessName = (n) => ({ juan: 'fuan', julia: 'juria', carla: 'karura', maria: 'maria' }[n.trim().toLowerCase()] || n.trim().toLowerCase());
  const draw = () => {
    app().innerHTML = `<div class="ob"><div class="ob-dots">${steps.map((_, i) => `<i class="${i <= step ? 'on' : ''}"></i>`).join('')}</div><div class="ob-body">${steps[step]()}</div>
      <div class="ob-foot">${step ? `<button class="btn ghost" id="back">←</button>` : ''}<button class="btn big" id="nx">${esc(step === steps.length - 1 ? t('start') : t('next'))}</button></div></div>`;
    const body = $('.ob-body');
    body.onclick = (e) => {
      const b = e.target.closest('.pick'); if (!b) return;
      sfx('tap');
      if (b.dataset.lang) { p.lang = b.dataset.lang; setLang(p.lang); }
      if (b.dataset.country) p.country = b.dataset.country;
      if (b.dataset.job) p.job = b.dataset.job;
      if (b.dataset.goal) S.settings.goalMin = +b.dataset.goal;
      draw();
    };
    const nm = $('#nm'), nro = $('#nro');
    if (nm) {
      const upd = () => { p.nameJp = romajiToKana(nro.value, { kata: true }); $('#nk').textContent = p.nameJp; };
      nm.oninput = () => { p.name = nm.value; if (!nro.dataset.touched) { nro.value = guessName(nm.value); p.nameRo = nro.value; upd(); } };
      nro.oninput = () => { nro.dataset.touched = 1; p.nameRo = nro.value.toLowerCase(); upd(); };
    }
    const fn = $('#fn'); if (fn) fn.oninput = () => { p.fujiName = fn.value || 'Fuji-chan'; };
    $('#back') && ($('#back').onclick = () => { step--; draw(); });
    $('#nx').onclick = async () => {
      if (step === 1 && !p.name.trim()) { $('#nm').focus(); return; }
      if (step === 1 && !p.nameJp) { p.nameRo = guessName(p.name); p.nameJp = romajiToKana(p.nameRo, { kata: true }); }
      if (step < steps.length - 1) { step++; draw(); return; }
      S.onboarded = true; save();
      await splash();
      go('home');
      voiceCheck();
    };
  };
  draw();
}

async function voiceCheck() {
  if (!(await hasJapaneseVoice())) {
    const r = await modal(`<p>${esc(t('voiceMissing'))}</p>`, [{ label: t('close'), value: false, cls: 'btn ghost' }, { label: t('installVoice'), value: true }]);
    if (r) installVoice();
  }
}

// ---------- Navegación ----------
function go(to) {
  tab = to; backHandler = null;
  if (to === 'home') renderHome();
  else if (to === 'learn') renderLearn();
  else if (to === 'me') renderMe();
  else if (to === 'settings') renderSettings();
}
const nav = () => `<nav class="tabs">${[['home', '🗾', 'home'], ['learn', 'あ', 'learn'], ['me', '🗻', 'me'], ['settings', '⚙️', 'settings']]
  .map(([id, ic, k]) => `<button class="${tab === id ? 'on' : ''}" data-tab="${id}"><span class="ic">${ic}</span><span>${esc(t(k))}</span></button>`).join('')}</nav>`;
function shell(inner, cls = '') {
  app().innerHTML = `<div class="screen ${cls}">${inner}</div>${nav()}`;
  $$('.tabs [data-tab]').forEach((b) => b.onclick = () => { sfx('tap'); go(b.dataset.tab); });
}

// ---------- Inicio: paisaje + mapa ----------
function renderHome() {
  const lvl = level(), xp = S.xp, a = xpForLevel(lvl), b = xpForLevel(lvl + 1);
  const st = liveStreak(), tx = todayXp(), gx = goalXp();
  const due = dueItems().length;
  const trivia = pick(TRIVIA[getLang()] || TRIVIA.es);
  const nextIdx = UNITS.findIndex((u) => !unitDone(u));
  const here = PLACES[nextIdx < 0 ? UNITS.length - 1 : nextIdx]; // el sitio del mapa por el que vas
  const mood = tx >= gx ? 'cheer' : S.look.face;
  const photo = S.settings.photo && PHOTOS[here.id];
  shell(`
    <header class="stats">
      <div class="lvl"><b>${lvl}</b><span>${esc(t('level'))}</span><i style="--p:${Math.round(((xp - a) / (b - a)) * 100)}%"></i></div>
      <div class="streak ${st ? 'hot' : ''}">🔥 <b>${st}</b></div>
      <div class="goal"><span>${esc(t('todayGoal'))}</span><div class="gbar"><i style="width:${Math.min(100, Math.round((tx / gx) * 100))}%"></i></div><small>${tx}/${gx} XP</small></div>
    </header>
    <section class="hero ${photo ? 'photo' : ''}">${photo ? `<img class="ph" src="photos/${here.id}.jpg" alt=""><div class="ph-fuji">${fujiSVG({ ...look(), mood, size: 172 })}</div>`
      : sceneSVG({ season: season(), lvl, look: look(), dark: isDark(), mood })}
      <div class="bubble-fuji"><b>${esc(S.profile.fujiName)}<i>📍 ${esc(L(here))}</i></b><span>${esc(trivia)}</span></div></section>
    <div class="duo"><button class="review-btn ${due ? '' : 'off'}" id="rev"><span>🔁 ${esc(t('review'))}${due ? ` (${due})` : ''}</span><small>${esc(t(due ? 'reviewDesc' : 'noReview'))}</small></button>
    <button class="review-btn" id="talk"><span>🎤 ${esc(t('talk'))}</span><small>${esc(t('talkDesc'))}</small></button></div>
    <h2 class="map-title">${esc(t('mapTitle'))}</h2>
    <div class="map">${PLACES.map((pl, i) => {
      const u = UNITS[i];
      const playable = !!u;
      const open = playable && unitUnlocked(UNITS, i);
      const doneU = playable && unitDone(u);
      const st2 = u ? unitState(u.id) : null;
      const prog = u ? Math.min(st2.done, u.lessons.length) : 0;
      const cls = !playable ? 'soon' : doneU ? 'done' : open ? 'open' : 'locked';
      return `<button class="node ${cls} ${i === nextIdx ? 'next' : ''} ${i % 2 ? 'r' : 'l'}" data-u="${i}">
        <span class="disc">${PLACE_ICON[pl.id]}${i === nextIdx ? `<span class="me">${fujiSVG({ ...look(), mood: 'happy', size: 46 })}</span>` : ''}${st2?.reto ? '<span class="medal">🏅</span>' : ''}</span>
        <span class="nlabel"><b>${esc(L(pl))}</b><small>${esc(L(pl.tag))}${playable ? ` · ${prog}/${u.lessons.length}` : ` · ${esc(t('soon'))}`}</small></span></button>`;
    }).join('')}</div>`, 'home');
  $('#rev').onclick = () => { if (due) startLesson({ mode: 'review', unitId: 1 }); else toast(t('noReview')); };
  $('#talk').onclick = async () => {
    if (!(await srAvailable())) return toast(t('micMissing'));
    S.settings.speakOffUntil = 0; startLesson({ mode: 'talk', unitId: 1 });
  };
  $$('.node').forEach((n) => n.onclick = () => {
    const i = +n.dataset.u;
    if (!UNITS[i]) return toast(t('soon'));
    unitSheet(i);
  });
  const nx = $('.node.next'); if (nx && nextIdx > 1) setTimeout(() => nx.scrollIntoView({ block: 'center', behavior: 'smooth' }), 150);
}

function unitSheet(i) {
  const u = UNITS[i], pl = PLACES[i];
  const open = unitUnlocked(UNITS, i);
  const st = unitState(u.id);
  const m = document.createElement('div');
  m.className = 'modal-bg sheet-bg';
  m.innerHTML = `<div class="sheet"><div class="grab"></div>
    ${S.settings.photo && PHOTOS[pl.id] ? `<img class="sheet-ph" src="photos/${pl.id}.jpg" alt="">` : ''}
    <div class="sheet-head"><span class="disc big">${PLACE_ICON[pl.id]}</span><div><small>${esc(t('unit'))} ${u.id} · ${esc(L(pl))}</small><h2>${esc(L(u.title))}</h2></div></div>
    ${unitDone(u) ? `<button class="reto ${st.reto ? 'got' : ''}" id="reto"><span class="ri">${st.reto ? '🏅' : '🏮'}</span><span><b>${esc(t('retoT'))}</b><small>${esc(t(st.reto ? 'retoAgain' : 'retoDesc'))}</small></span></button>` : ''}
    <div class="lessons">${u.lessons.map((l, li) => {
      const can = open && li <= st.done || st.passed;
      const dn = li < st.done || st.passed;
      return `<button class="lrow ${dn ? 'done' : ''} ${can ? '' : 'locked'}" data-li="${li}"><span class="ln">${dn ? '✓' : li + 1}</span>
        <span>${esc(t('lesson'))} ${li + 1}<small>${esc(l.n.map((id) => get(id).jp).slice(0, 2).join(' · '))}${l.k.length ? ' · ' + esc(l.k.join('')) : ''}</small></span><span class="go">${can ? '▶' : '🔒'}</span></button>`;
    }).join('')}</div>
    ${!unitDone(u) ? `<button class="btn ghost wide" id="exam">🎓 ${esc(t('exam'))}<small>${esc(t('examDesc'))}</small></button>` : ''}
    <button class="btn ghost wide" id="cls">${esc(t('close'))}</button></div>`;
  document.body.appendChild(m);
  requestAnimationFrame(() => m.classList.add('show'));
  const close = () => { m.classList.remove('show'); setTimeout(() => m.remove(), 200); backHandler = null; };
  backHandler = close;
  m.onclick = (e) => {
    if (e.target === m || e.target.id === 'cls') return close();
    const r = e.target.closest('.lrow');
    if (r && !r.classList.contains('locked')) { close(); startLesson({ mode: 'lesson', unitId: u.id, li: +r.dataset.li }); }
    else if (r) toast(t('locked'));
    if (e.target.closest('#reto')) { close(); startLesson({ mode: 'reto', unitId: u.id }); }
    if (e.target.closest('#exam')) { if (!open) return toast(t('locked')); close(); startLesson({ mode: 'exam', unitId: u.id }); }
  };
}

// ---------- Lección y celebración ----------
function startLesson(opts) {
  tab = 'lesson';
  backHandler = () => $('.lhead .x')?.click();
  runLesson(opts, async (res) => {
    backHandler = null;
    if (!res) return go('home');
    await results(res);
    go('home');
  });
}

async function results(res) {
  const lvl = level();
  const ach = checkAch(); save();
  const title = res.mode === 'talk' ? t('talkDone') : res.mode === 'reto' ? (res.passed ? t('retoPass') : t('retoFail')) : res.mode === 'exam' ? (res.passed ? t('examPass') : t('examFail')) : res.perfect ? t('perfect') : t('lessonDone');
  const good = (res.mode !== 'exam' && res.mode !== 'reto') || res.passed;
  sfx(good ? 'win' : 'bad'); buzz(good ? 'win' : 'bad');
  app().innerHTML = `<div class="results">${fujiSVG({ ...look(), mood: good ? 'cheer' : 'sad', size: 200, cls: good ? 'dance' : '' })}
    <h1>${esc(title)}</h1>
    <div class="chips"><div class="chip xp"><small>${esc(t('xp'))}</small><b>+${res.xp}</b></div><div class="chip acc"><small>${esc(t('accuracy'))}</small><b>${Math.round(res.acc * 100)}%</b></div><div class="chip st"><small>${esc(t('streak'))}</small><b>🔥 ${liveStreak()}</b></div></div>
    ${todayXp() >= goalXp() ? `<p class="goal-ok">🎯 ${esc(t('goalDone'))}</p>` : ''}
    <button class="btn big wide" id="ok">${esc(t('cont'))}</button></div>`;
  if (good) confetti();
  await new Promise((r) => ($('#ok').onclick = r));
  if (res.first) await stampPopup(res.unitId);
  if (lvl > res.prevLevel) for (let L2 = res.prevLevel + 1; L2 <= lvl; L2++) await levelUp(L2);
  for (const a of ach) await achPopup(a);
}

async function levelUp(L2) {
  sfx('level'); buzz('win'); confetti(document.body, 140);
  const un = unlocksAt(L2);
  const items = un.map((u) => `<li>${u.kind === 'comp' ? `<svg viewBox="0 0 100 100" width="44">${companionSVG(u.id)}</svg>` : u.kind === 'decor' ? '🏞️' : u.kind === 'skin' ? '🎨' : u.kind === 'acc' ? '🎀' : '😊'} <span>${esc(L(u))}</span></li>`).join('');
  await modal(`<div class="celebrate">${fujiSVG({ ...look(), mood: 'cheer', size: 170, cls: 'dance' })}<h1>${esc(t('levelUp'))}</h1><div class="big-num">${L2}</div>
    ${items ? `<h3>${esc(t('unlocked'))}</h3><ul class="unl">${items}</ul>` : ''}</div>`, [{ label: t('cont'), value: true, cls: 'btn big' }], { cls: 'full' });
}
const stampHTML = (i, got = true) => `<div class="stamp ${got ? 'got' : ''}" style="--r:${[-8, 5, -3, 9, -6][i % 5]}deg"><span>${got ? PLACE_ICON[PLACES[i].id] : '?'}</span><small>${esc(L(PLACES[i]).split(' · ')[0])}</small></div>`;
// Sello nuevo al superar el reto final de una unidad (y premio para el Fuji cuando toca).
async function stampPopup(unitId) {
  sfx('win'); confetti(document.body, 90);
  const pz = stampPrize(stamps());
  await modal(`<div class="celebrate"><div class="stamp-big">${stampHTML(unitId - 1)}</div><h3>${esc(t('stampNew'))}</h3><h1>${esc(L(PLACES[unitId - 1]))}</h1>
    ${pz ? `<h3>${esc(t('prize'))} ${esc(L(pz))}</h3>${fujiSVG({ ...look(), acc: pz.id, mood: 'cheer', size: 150, cls: 'dance' })}` : ''}</div>`, [{ label: t('cont'), value: true, cls: 'btn big' }], { cls: 'full' });
}
async function achPopup(a) {
  sfx('win'); confetti(document.body, 60);
  await modal(`<div class="celebrate"><div class="ach-big">${a.icon}</div><h3>${esc(t('newAch'))}</h3><h1>${esc(L(a))}</h1><p>${esc(L(a.d))}</p></div>`, [{ label: t('cont'), value: true, cls: 'btn big' }], { cls: 'full' });
}

// ---------- Mi Fuji: personalizar + logros ----------
function renderMe() {
  const lvl = level();
  const needs = (x) => (x.st ? `${x.st} 🏮` : `${t('unlocksAt')} ${x.lv}`);
  const sec = (title, list, key, kind) => `<h3>${esc(title)}</h3><div class="swatches">${list.map((x) => {
    const ok = unlocked(x);
    const on = S.look[key] === x.id;
    const prev = kind === 'comp' ? (x.id === 'none' ? '—' : `<svg viewBox="0 0 100 100" width="46">${companionSVG(x.id)}</svg>`)
      : fujiSVG({ ...look(), [key]: x.id, size: 58 });
    return `<button class="sw ${on ? 'on' : ''} ${ok ? '' : 'locked'}" data-k="${key}" data-v="${x.id}">${prev}<small>${ok ? esc(L(x)) : `🔒 ${esc(needs(x))}`}</small></button>`;
  }).join('')}</div>`;
  shell(`<header class="page-h"><h1>${esc(t('me'))}</h1></header>
    <div class="me-fuji">${fujiSVG({ ...look(), mood: S.look.face, size: 190, cls: 'bounce' })}
      <div class="fname"><input id="fname" value="${esc(S.profile.fujiName)}"><small>${esc(t('level'))} ${lvl} · ${S.xp} XP</small></div></div>
    <h2>${esc(t('customize'))}</h2>
    ${sec(t('face'), FACES, 'face')}${sec(t('accessory'), ACCS, 'acc')}${sec(t('skin'), SKINS, 'skin')}${sec(t('companion'), COMPS, 'comp', 'comp')}
    <h2>${esc(t('stampBook'))}</h2><p class="muted">${stamps()}/${UNITS.length} ${esc(t('stampsN'))}. ${esc(t('stampHint'))}</p>
    <div class="stamps">${UNITS.map((u, i) => stampHTML(i, !!unitState(u.id).reto)).join('')}</div>
    <h2>${esc(t('achievements'))}</h2>
    <div class="achs">${ACH.map((a) => `<div class="ach ${S.ach[a.id] ? 'got' : ''}"><span class="ai">${a.icon}</span><b>${esc(L(a))}</b><small>${esc(L(a.d))}</small></div>`).join('')}</div>`, 'me');
  $('#fname').onchange = (e) => { S.profile.fujiName = e.target.value || 'Fuji-chan'; save(); };
  $$('.sw').forEach((b) => b.onclick = () => {
    if (b.classList.contains('locked')) return toast(needs({ face: FACES, acc: ACCS, skin: SKINS, comp: COMPS }[b.dataset.k].find((x) => x.id === b.dataset.v)));
    S.look[b.dataset.k] = b.dataset.v; save(); sfx('tap'); renderMe();
  });
}

// ---------- Aprender: diccionario + tabla de kana ----------
function renderLearn(sub = 'dict') {
  const seenIds = ITEMS.filter((i) => S.items[i.id]).map((i) => get(i.id));
  const kanaCell = (ch) => {
    if (!ch || ch === ' ') return '<span class="kc empty"></span>';
    const st = S.items[ch]; const lvl = st?.lv || 0;
    return `<button class="kc ${st ? 'seen' : ''} ${lvl >= 3 ? 'master' : ''}" data-say="${ch}"><b>${ch}</b><small>${KANA[ch]?.romaji || ''}</small></button>`;
  };
  const table = (kata) => GOJUON.map((row) => `<div class="krow">${Array.from(row.padEnd(5, ' ')).map((c) => kanaCell(c === ' ' ? ' ' : kata ? toKata(c) : c)).join('')}</div>`).join('');
  const learnedKana = Object.keys(S.items).filter((k) => KANA[k]).length;
  shell(`<header class="page-h"><h1>${esc(t('learn'))}</h1>
      <div class="seg"><button class="${sub === 'dict' ? 'on' : ''}" data-sub="dict">${esc(t('dictionary'))}</button><button class="${sub === 'hira' ? 'on' : ''}" data-sub="hira">${esc(t('hiragana'))}</button><button class="${sub === 'kata' ? 'on' : ''}" data-sub="kata">${esc(t('katakana'))}</button></div></header>
    ${sub === 'dict' ? `<input class="search" id="q" placeholder="${esc(t('search'))}"><p class="muted">${seenIds.length} ${esc(t('learned'))}</p>
      <div class="dict">${seenIds.map((it) => `<button class="drow" data-say="${esc(it.jp)}"><div><b class="jp">${esc(it.char ? it.char + ' · ' + it.jp : it.jp)}</b><small>${esc(it.ro)}${it.c ? ` · ${esc(t('casual'))}: ${esc(it.c.jp)}` : ''}</small></div><span>${esc(it.mean)}</span>${known(it.id) ? '<i class="star">★</i>' : ''}</button>`).join('') || `<p class="muted">—</p>`}</div>`
      : `<p class="muted">${learnedKana} · ★ = ${esc(t('mastered'))}</p><div class="ktable">${table(sub === 'kata')}</div>`}`, 'learn');
  $$('.seg [data-sub]').forEach((b) => b.onclick = () => renderLearn(b.dataset.sub));
  $('.screen').addEventListener('click', (e) => { const s = e.target.closest('[data-say]'); if (s) say(s.dataset.say); });
  const q = $('#q'); if (q) q.oninput = () => { const v = q.value.toLowerCase(); $$('.drow').forEach((r) => (r.style.display = r.textContent.toLowerCase().includes(v) ? '' : 'none')); };
}

// ---------- Ajustes ----------
async function renderSettings() {
  const s = S.settings, p = S.profile;
  const opt = (v, cur, label) => `<option value="${v}" ${String(v) === String(cur) ? 'selected' : ''}>${esc(label)}</option>`;
  const voices = await listVoices();
  shell(`<header class="page-h"><h1>${esc(t('settings'))}</h1></header>
    <section class="set"><h3>${esc(t('color'))}</h3><div class="colors">${COLORS.map((c) => `<button class="col ${s.color === c.id ? 'on' : ''}" data-col="${c.id}" style="--cc:${c.hex}"><i></i><small>${esc(L(c))}</small></button>`).join('')}</div>
      <label>${esc(t('theme'))}<select id="theme">${opt('auto', s.theme, t('auto'))}${opt('light', s.theme, t('light'))}${opt('dark', s.theme, t('dark'))}</select></label>
      <label>${esc(t('season'))}<select id="season">${opt('auto', s.season, t('seasonAuto'))}${['spring', 'summer', 'autumn', 'winter'].map((x) => opt(x, s.season, t(x))).join('')}</select></label>
      <label class="tog">${esc(t('photoBg'))}<input type="checkbox" id="photo" ${s.photo ? 'checked' : ''}></label>
      <label>${esc(t('goal'))}<select id="goal">${[5, 10, 15].map((m) => opt(m, s.goalMin, `${m} ${t('min')}`)).join('')}</select></label></section>
    <section class="set"><h3>${esc(t('sound'))} · ${esc(t('voice'))}</h3>
      <label class="tog">${esc(t('sound'))}<input type="checkbox" id="snd" ${s.sound ? 'checked' : ''}></label>
      <label class="tog">${esc(t('vibration'))}<input type="checkbox" id="vib" ${s.vibration ? 'checked' : ''}></label>
      <label class="tog">${esc(t('speakEx'))}<input type="checkbox" id="spk" ${s.speak ? 'checked' : ''}></label>
      <label>${esc(t('voice'))}<select id="voice">${opt(-1, s.voice, t('voiceDefault'))}${voices.map((v, i) => opt(v.index, s.voice, `${t('voice')} ${i + 1} · ${v.name}`)).join('')}</select></label>
      <label>${esc(t('voiceSpeed'))} <input type="range" id="rate" min="0.6" max="1.2" step="0.05" value="${s.voiceRate}"></label>
      <button class="btn ghost" id="test">🔊 こんにちは</button> ${native ? `<button class="btn ghost" id="inst">${esc(t('installVoice'))}</button>` : ''}</section>
    <section class="set"><h3>${esc(t('profile'))}</h3>
      <label>${esc(t('language'))}<select id="lang">${opt('es', p.lang, 'Español')}${opt('en', p.lang, 'English')}</select></label>
      <label>${esc(t('yourName'))}<input id="nm" value="${esc(p.name)}"></label>
      <label>${esc(t('yourNameJp'))}<input id="nro" value="${esc(p.nameRo)}" autocapitalize="off"></label><div class="name-kata" id="nk">${esc(p.nameJp)}</div>
      <label>${esc(t('yourCountry'))}<select id="country">${COUNTRIES.map((c) => opt(c.id, p.country, L(c.label))).join('')}</select></label>
      <label>${esc(t('yourJob'))}<select id="job">${JOBS.map((j) => opt(j.id, p.job, L(j.label))).join('')}</select></label></section>
    <section class="set"><h3>${esc(t('backup'))}</h3><button class="btn ghost wide" id="exp">⬆️ ${esc(t('export'))}</button>
      <label class="btn ghost wide filebtn">⬇️ ${esc(t('import'))}<input type="file" id="imp" accept="application/json,.json"></label></section>
    <section class="set"><h3>${esc(t('about'))}</h3>
      <div class="about">${fujiSVG({ ...look(), size: 80 })}<p>${esc(t('dedication'))}</p><small>${esc(t('version'))} ${esc(VERSION)}</small></div>
      <button class="btn ghost wide" id="creds">📷 ${esc(t('photoCredits'))}</button>
      <button class="btn ghost wide" id="upd">🔄 ${esc(t('update'))}</button>
      <button class="btn danger wide" id="reset">${esc(t('reset'))}</button></section>`, 'settings');
  const on = (id, ev, fn) => { const e = $('#' + id); if (e) e[ev] = fn; };
  $$('.col').forEach((b) => b.onclick = () => { s.color = b.dataset.col; save(); applyTheme(); renderSettings(); });
  on('theme', 'onchange', (e) => { s.theme = e.target.value; save(); applyTheme(); renderSettings(); });
  on('season', 'onchange', (e) => { s.season = e.target.value; save(); });
  on('goal', 'onchange', (e) => { s.goalMin = +e.target.value; save(); });
  on('snd', 'onchange', (e) => { s.sound = e.target.checked; save(); });
  on('vib', 'onchange', (e) => { s.vibration = e.target.checked; save(); });
  on('spk', 'onchange', (e) => { s.speak = e.target.checked; s.speakOffUntil = 0; save(); });
  on('voice', 'onchange', (e) => { s.voice = +e.target.value; save(); say('こんにちは'); });
  on('rate', 'onchange', (e) => { s.voiceRate = +e.target.value; save(); say('こんにちは'); });
  on('test', 'onclick', () => say('こんにちは'));
  on('inst', 'onclick', () => installVoice());
  on('lang', 'onchange', (e) => { p.lang = e.target.value; setLang(p.lang); save(); renderSettings(); });
  on('nm', 'onchange', (e) => { p.name = e.target.value; save(); });
  on('nro', 'oninput', (e) => { p.nameRo = e.target.value.toLowerCase(); p.nameJp = romajiToKana(p.nameRo, { kata: true }); $('#nk').textContent = p.nameJp; save(); });
  on('country', 'onchange', (e) => { p.country = e.target.value; save(); });
  on('job', 'onchange', (e) => { p.job = e.target.value; save(); });
  on('exp', 'onclick', exportBackup);
  on('imp', 'onchange', importBackup);
  on('photo', 'onchange', (e) => { s.photo = e.target.checked; save(); });
  on('creds', 'onclick', () => modal(`<h2>${esc(t('photoCredits'))}</h2><div class="creds">${PLACES.filter((p2) => PHOTOS[p2.id]).map((p2) => { const c = PHOTOS[p2.id]; return `<p><b>${esc(L(p2))}</b><br><a href="${esc(c.page)}" target="_blank">${esc(c.title)}</a><br>${esc(c.author)}, <a href="${esc(c.licurl)}" target="_blank">${esc(c.lic)}</a></p>`; }).join('')}<p>${esc(t('photoNote'))}</p></div>`, [{ label: t('close'), value: true }]));
  on('upd', 'onclick', () => checkUpdate(false));
  on('reset', 'onclick', async () => {
    if (await modal(`<p>${esc(t('resetConfirm'))}</p>`, [{ label: t('cancel'), value: false, cls: 'btn ghost' }, { label: t('reset'), value: true, cls: 'btn danger' }])) { resetAll(); location.reload(); }
  });
}

// ---------- Copia de seguridad ----------
async function exportBackup() {
  const data = JSON.stringify({ app: 'fuji-chan', at: new Date().toISOString(), state: S });
  const name = `fujichan-${(S.profile.name || 'backup').toLowerCase().replace(/[^a-z0-9]/g, '')}-${new Date().toISOString().slice(0, 10)}.json`;
  try {
    if (native) {
      const r = await Filesystem.writeFile({ path: name, data, directory: Directory.Cache, encoding: Encoding.UTF8 });
      await Share.share({ title: 'Fuji-chan', files: [r.uri] });
    } else {
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type: 'application/json' })); a.download = name; a.click();
    }
  } catch (e) { if (!String(e).includes('cancel')) toast(String(e.message || e)); }
}
async function importBackup(e) {
  const f = e.target.files[0]; if (!f) return;
  try {
    const j = JSON.parse(await f.text());
    if (j.app !== 'fuji-chan' || !j.state?.profile) throw 0;
    replaceState(j.state); setLang(S.profile.lang); applyTheme(); toast(t('importOk')); go('home');
  } catch { toast(t('importBad')); }
}

// ---------- Actualizaciones (GitHub Releases) ----------
async function checkUpdate(silent) {
  try {
    const r = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, { headers: { Accept: 'application/vnd.github+json' } });
    if (!r.ok) throw new Error(r.status);
    const j = await r.json();
    const n = +(String(j.tag_name).match(/(\d+)$/)?.[1] || 0);
    if (n > BUILD) {
      const apk = j.assets?.find((a) => a.name.endsWith('.apk'));
      const yes = await modal(`<div class="celebrate">${fujiSVG({ ...look(), mood: 'cheer', size: 110 })}<h2>${esc(t('updateAvail'))}</h2><p>${esc(j.name || j.tag_name)}</p></div>`,
        [{ label: t('close'), value: false, cls: 'btn ghost' }, { label: t('download'), value: true }]);
      if (yes) Browser.open({ url: apk?.browser_download_url || j.html_url }).catch(() => (location.href = j.html_url));
    } else if (!silent) toast(t('upToDate'));
  } catch { if (!silent) toast(t('noNet')); }
}

boot();
