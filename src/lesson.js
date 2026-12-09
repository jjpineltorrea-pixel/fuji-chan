// Motor de lecciones: genera ejercicios, corrige y actualiza el progreso.
import { UNITS } from './content/units.js';
import { KANA } from './content/kana.js';
import { get, showRomaji, allLessonItems } from './content.js';
import { S, save, seen, grade, dueItems, addXp, level, unitState } from './store.js';
import { t, L } from './i18n.js';
import { $, $$, esc, shuffle, pick, modal, toast } from './ui.js';
import { say, listen, srAvailable, stopListening } from './speech.js';
import { romajiToKana, normRo, normJp, similarity, asrToKana } from './romaji.js';
import { sfx, buzz } from './fx.js';
import { fujiSVG, npcSVG } from './art.js';
import { ITEMS } from './content/units.js';

let SR_OK = null;
const speakOn = () => S.settings.speak && Date.now() > (S.settings.speakOffUntil || 0) && SR_OK;
const tokens = (jp) => jp.split(/\s+/).filter(Boolean);

// ---------------- Generación ----------------
function typesFor(id) {
  const it = get(id);
  if (!it) return [];
  if (it.kind === 'kana') return it.jp === 'ー' ? [] : ['kanaRo', 'roKana', 'listenKana'];
  if (it.kind === 'kanji') return ['kanjiMean', 'kanjiRead'];
  const ts = ['meaning', 'listen', 'sayChoose'];
  if (it.kind === 'phrase' && tokens(it.jp).length >= 2) ts.push('tiles', 'tiles');
  if (speakOn()) ts.push('speak');
  if (it.ro.replace(/\s/g, '').length <= 22) ts.push('type');
  return ts;
}

function build(mode, unit, li) {
  const out = [];
  const used = new Set();
  const add = (type, id, extra = {}) => { used.add(type + id); out.push({ type, id, ...extra }); };
  const mixFrom = (pool, n) => {
    let guard = 0;
    while (n > 0 && guard++ < 200) {
      const id = pick(pool);
      const ty = pick(typesFor(id));
      if (!ty || used.has(ty + id)) continue;
      add(ty, id); n--;
    }
  };
  if (mode === 'lesson') {
    const les = unit.lessons[li];
    const fresh = [...les.k, ...les.n];
    for (const ch of les.k) { add('introKana', ch); if (ch !== 'ー') add('kanaRo', ch); }
    for (const id of les.n) {
      const it = get(id);
      add(it.kind === 'kanji' ? 'introKanji' : 'introPhrase', id);
      add(it.kind === 'kanji' ? 'kanjiMean' : 'meaning', id);
    }
    const earlier = unit.lessons.slice(0, li).flatMap((l) => [...l.k, ...l.n]);
    const due = dueItems().filter((id) => !fresh.includes(id)).slice(0, 3);
    const pool = [...fresh, ...fresh, ...earlier, ...due];
    const practiced = out.filter((e) => !e.type.startsWith('intro')).length;
    mixFrom(pool, Math.max(12 - practiced, 5));
    const phr = [...fresh, ...earlier].filter((id) => ['phrase', 'word'].includes(get(id).kind));
    const kn = [...fresh, ...earlier].filter((id) => KANA[id] && id !== 'ー');
    if (kn.length >= 4) out.splice(out.length - 2, 0, { type: 'match', ids: shuffle(kn).slice(0, 5), pairKind: 'kana' });
    else if (phr.length >= 4) out.splice(out.length - 2, 0, { type: 'match', ids: shuffle(phr).slice(0, 4), pairKind: 'phrase' });
    const known = new Set([...fresh, ...earlier]);
    const dls = unit.dialogues.filter((d) => known.has(d.ok));
    if (dls.length && li > 0) out.splice(out.length - 1, 0, { type: 'dialog', d: pick(dls), id: null });
  } else if (mode === 'review') {
    const pool = dueItems().slice(0, 12);
    if (!pool.length) return [];
    mixFrom(pool, Math.min(14, pool.length * 2 + 2));
  } else if (mode === 'exam') {
    const pool = allLessonItems(unit);
    const srWas = SR_OK; SR_OK = false; // el examen no pide hablar
    mixFrom(pool, 15);
    SR_OK = srWas;
  }
  return out;
}

// ---------------- Distractores ----------------
function meaningOptions(id) {
  const it = get(id);
  const sameKind = ITEMS.filter((x) => x.id !== id && (it.kind === 'kanji' ? x.kind === 'kanji' : x.kind !== 'kanji')).map((x) => get(x.id).mean);
  const opts = [...new Set(shuffle(sameKind))].filter((m) => m !== it.mean).slice(0, 3);
  return shuffle([it.mean, ...opts]);
}
function jpOptions(id) {
  const it = get(id);
  const others = ITEMS.filter((x) => x.id !== id && x.kind !== 'kanji').map((x) => get(x.id));
  const near = shuffle(others.filter((x) => tokens(x.jp).length === tokens(it.jp).length));
  const pool = [...near, ...shuffle(others)];
  const opts = [];
  for (const o of pool) { if (o.jp !== it.jp && !opts.some((p) => p.jp === o.jp)) opts.push(o); if (opts.length === 3) break; }
  return shuffle([it, ...opts]);
}
function kanaOptions(ch, field) {
  const k = KANA[ch];
  const same = Object.values(KANA).filter((x) => x.script === k.script && x.char !== ch && x.romaji !== k.romaji && x.char !== 'ー');
  const learned = same.filter((x) => S.items[x.char]);
  const pool = shuffle(learned.length >= 3 ? learned : same);
  const opts = [];
  for (const o of pool) { if (!opts.some((p) => p[field] === o[field])) opts.push(o); if (opts.length === 3) break; }
  return shuffle([k, ...opts]).map((x) => x[field]);
}

// ---------------- Piezas de interfaz ----------------
function jpBlock(it, { big = false, audio = true } = {}) {
  const ro = showRomaji(it.jp);
  return `<div class="jp-block ${big ? 'big' : ''}">
    ${audio ? `<button class="spk" data-say="${esc(it.jp)}" aria-label="audio">🔊</button>` : ''}
    <div><div class="jp">${esc(it.jp)}</div>
    <div class="ro ${ro ? '' : 'hidden-ro'}" data-ro="${esc(it.ro)}" ${ro ? '' : 'data-reveal'}>${ro ? esc(it.ro) : '···'}</div></div></div>`;
}
const opt = (label, val, sub = '', cls = '') => `<button class="opt ${cls}" data-v="${esc(val)}"><span>${esc(label)}</span>${sub ? `<small>${esc(sub)}</small>` : ''}</button>`;

// ---------------- Pantalla de lección ----------------
export async function runLesson({ mode, unitId, li = 0 }, onExit) {
  if (SR_OK === null) SR_OK = await srAvailable();
  const unit = UNITS.find((u) => u.id === unitId) || UNITS[0];
  const queue = build(mode, unit, li);
  if (!queue.length) { toast(t('noReview')); return onExit(null); }
  const total = queue.length;
  let done = 0, wrong = 0, right = 0;
  const failed = new Set();
  const helpPen = new Map(); let usedHelp = false; // frases hechas con ayuda (pendientes de recuperar XP)
  const root = $('#app');
  root.innerHTML = `<div class="lesson">
    <header class="lhead"><button class="x" aria-label="close">✕</button><div class="pbar"><i></i></div></header>
    <main class="ex"></main>
    <footer class="cbar"><div class="fb"></div><button class="btn big" id="go" disabled>${t('check')}</button></footer></div>`;
  const ex = $('.ex', root), go = $('#go', root), fb = $('.fb', root), bar = $('.pbar i', root), cbar = $('.cbar', root);
  $('.x', root).onclick = async () => { if (await modal(`<p>${esc(t('quit'))}</p>`, [{ label: t('no'), value: false, cls: 'btn ghost' }, { label: t('yes'), value: true, cls: 'btn danger' }])) { stopListening(); onExit(null); } };
  ex.addEventListener('click', (e) => {
    const s = e.target.closest('[data-say]'); if (s) say(s.dataset.say, { slow: s.classList.contains('slow') });
    const r = e.target.closest('[data-reveal]'); if (r) { r.classList.remove('hidden-ro'); r.removeAttribute('data-reveal'); r.textContent = r.dataset.ro; }
  });

  let cur = null; // { check(): {ok, answer} , onReady }
  const setReady = (v) => { go.disabled = !v; };
  const progress = () => { bar.style.width = Math.round((done / total) * 100) + '%'; };

  function finishEx(ok, answerHtml, item) {
    cbar.className = 'cbar ' + (ok ? 'good' : 'bad');
    fb.innerHTML = ok ? `<b>${esc(pick(t('correct')))}</b>` : `<b>${esc(t('wrong'))}</b><div>${t('answer')} ${answerHtml}</div>`;
    sfx(ok ? 'ok' : 'bad'); buzz(ok ? 'ok' : 'bad');
    go.disabled = false; go.textContent = t('cont');
    go.onclick = next;
    if (item?.ids) item.ids.forEach((id) => grade(id, ok));
    else if (item?.id && mode !== 'exam') grade(item.id, ok);
    else if (item?.id && mode === 'exam') grade(item.id, ok);
    if (ok && item?.wasHelped) helpPen.delete(item.id);
    if (ok) right++; else { wrong++; if (mode !== 'exam' && !item?.noRequeue) { failed.add(item); queue.push({ ...item, retry: true }); } }
  }

  function next() {
    cbar.className = 'cbar'; fb.innerHTML = ''; go.textContent = t('check'); go.disabled = true;
    stopListening();
    const item = queue.shift();
    if (!item) return finish();
    if (!item.retry) done++;
    progress();
    render(item);
  }

  function render(item) {
    ex.innerHTML = ''; ex.scrollTop = 0;
    const it = item.id ? get(item.id) : null;
    if (it?.ro) ex.dataset.ro = it.ro;
    const T = item.type;
    const head = (k) => `<h2 class="q">${esc(t(k))}</h2>`;
    const choice = (html, correct, answerHtml, onPick) => {
      ex.innerHTML = html;
      let sel = null;
      $$('.opt', ex).forEach((b) => b.onclick = () => { $$('.opt', ex).forEach((x) => x.classList.remove('sel')); b.classList.add('sel'); sel = b.dataset.v; sfx('tap'); setReady(true); onPick?.(b.dataset.v); });
      go.onclick = () => { const ok = sel === correct; $$('.opt', ex).forEach((b) => { b.disabled = true; if (b.dataset.v === correct) b.classList.add('right'); else if (b.dataset.v === sel) b.classList.add('wrongopt'); }); finishEx(ok, answerHtml, item); };
    };
    const ansJp = (x) => `<span class="ans-jp">${esc(x.jp)}</span> <span class="ans-ro">${esc(x.ro)}</span> · ${esc(x.mean)}`;

    if (T === 'introKana') {
      seen(item.id);
      ex.innerHTML = `<div class="intro">${head('newKana')}<button class="kana-hero" data-say="${esc(it.jp)}">${esc(it.jp)}</button>
        <div class="ro-big">${esc(it.ro)}</div><p class="tip">💡 ${esc(it.tip)}</p></div>`;
      say(it.jp); setReady(true); go.textContent = t('cont'); go.onclick = next; return;
    }
    if (T === 'introPhrase') {
      seen(item.id);
      ex.innerHTML = `<div class="intro">${head('newWord')}
        <div class="card-jp"><div class="tag">${esc(t('polite'))}</div>${jpBlock(it, { big: true })}
        <button class="slow spk-s" data-say="${esc(it.jp)}">🐢 ${esc(t('slow'))}</button></div>
        <div class="mean">${esc(it.mean)}</div>
        ${it.c ? `<div class="card-jp casual"><div class="tag">${esc(t('casual'))}</div>${jpBlock({ ...it, jp: it.c.jp, ro: it.c.ro })}</div>` : ''}
        ${it.note ? `<p class="tip">💡 ${esc(it.note)}</p>` : ''}</div>`;
      say(it.jp); setReady(true); go.textContent = t('cont'); go.onclick = next; return;
    }
    if (T === 'introKanji') {
      seen(item.id);
      ex.innerHTML = `<div class="intro">${head('newKanji')}<div class="sign"><span>${esc(it.char)}</span></div>
        ${jpBlock(it)}<div class="mean">${esc(it.mean)}</div></div>`;
      say(it.jp); setReady(true); go.textContent = t('cont'); go.onclick = next; return;
    }
    if (T === 'meaning') {
      return choice(`${head('q_meaning')}${jpBlock(it, { big: true })}<div class="opts">${meaningOptions(it.id).map((m) => opt(m, m)).join('')}</div>`, it.mean, ansJp(it));
    }
    if (T === 'listen') {
      setTimeout(() => say(it.jp), 250);
      return choice(`${head('q_listen')}<div class="listen-row"><button class="spk huge" data-say="${esc(it.jp)}">🔊</button><button class="spk slow" data-say="${esc(it.jp)}">🐢</button></div>
        <div class="opts">${meaningOptions(it.id).map((m) => opt(m, m)).join('')}</div>`, it.mean, ansJp(it));
    }
    if (T === 'sayChoose') {
      return choice(`${head('q_say')}<div class="prompt">${esc(it.mean)}</div><div class="opts">${jpOptions(it.id).map((o) => opt(o.jp, o.jp, showRomaji(o.jp) ? o.ro : '', 'jpopt')).join('')}</div>`, it.jp, ansJp(it), (v) => say(v));
    }
    if (T === 'kanaRo') {
      return choice(`${head('q_kanaRo')}<button class="kana-hero" data-say="${esc(it.jp)}">${esc(it.jp)}</button><div class="opts grid">${kanaOptions(it.id, 'romaji').map((r) => opt(r, r)).join('')}</div>`, it.ro, `${esc(it.jp)} = ${esc(it.ro)}`);
    }
    if (T === 'roKana') {
      return choice(`${head('q_roKana')}<div class="prompt ro-prompt">${esc(it.ro)}</div><div class="opts grid">${kanaOptions(it.id, 'char').map((c) => opt(c, c, '', 'kanaopt')).join('')}</div>`, it.jp, `${esc(it.ro)} = ${esc(it.jp)}`, (v) => say(v));
    }
    if (T === 'listenKana') {
      setTimeout(() => say(it.jp), 250);
      return choice(`${head('q_listenKana')}<div class="listen-row"><button class="spk huge" data-say="${esc(it.jp)}">🔊</button></div><div class="opts grid">${kanaOptions(it.id, 'char').map((c) => opt(c, c, '', 'kanaopt')).join('')}</div>`, it.jp, `${esc(it.jp)} (${esc(it.ro)})`);
    }
    if (T === 'kanjiMean') {
      return choice(`${head('q_kanji')}<div class="sign"><span>${esc(it.char)}</span></div><div class="opts">${meaningOptions(it.id).map((m) => opt(m, m)).join('')}</div>`, it.mean, `${esc(it.char)} · ${esc(it.jp)} (${esc(it.ro)}) · ${esc(it.mean)}`);
    }
    if (T === 'kanjiRead') {
      const others = shuffle(ITEMS.filter((x) => x.kind === 'kanji' && x.id !== it.id)).slice(0, 3).map((x) => get(x.id));
      const os = shuffle([it, ...others]);
      return choice(`${head('q_kanaRo')}<div class="sign"><span>${esc(it.char)}</span></div><div class="opts">${os.map((o) => opt(o.jp, o.jp, o.ro, 'jpopt')).join('')}</div>`, it.jp, `${esc(it.char)} = ${esc(it.jp)} (${esc(it.ro)})`, (v) => say(v));
    }
    if (T === 'tiles') return tilesEx(item, it);
    if (T === 'match') return matchEx(item);
    if (T === 'speak') return speakEx(item, it);
    if (T === 'type') return typeEx(item, it);
    if (T === 'dialog') return dialogEx(item);
    next();
  }

  // Ordenar la frase: nunca se da la solución. Al fallar, lo bien colocado se queda en verde
  // y aparecen pistas (oír despacio, colocar la siguiente palabra). Con ayuda da menos XP
  // y la frase se repite; si luego la aciertas sola, recuperas esa XP.
  function tilesEx(item, it) {
    const ans = tokens(it.jp);
    const roOf = tileRomaji();
    const roA = it.ro.split(/\s+/).filter(Boolean);
    if (roA.length === ans.length) ans.forEach((w, i) => { if (!roOf.has(w)) roOf.set(w, roA[i].replace(/[?!.,]/g, '')); });
    const extra = tileDistractors(ans);
    const bank = shuffle([...ans, ...extra].map((w, i) => ({ w, i })));
    const tileHtml = (w, i) => {
      const r = showRomaji(w) && roOf.get(w);
      return `<button class="tile" data-i="${i}" data-w="${esc(w)}"><span>${esc(w)}</span>${r ? `<small>${esc(r)}</small>` : ''}</button>`;
    };
    ex.innerHTML = `<h2 class="q">${esc(t('q_tiles'))}</h2><div class="prompt">${esc(it.mean)}</div>
      <div class="tline"></div><div class="tbank">${bank.map((b) => tileHtml(b.w, b.i)).join('')}</div>
      <div class="hintrow"></div>`;
    const line = $('.tline', ex), hintRow = $('.hintrow', ex);
    let picked = []; // [{c: botón en la línea, b: botón del banco, lock: bool}]
    let fails = 0, helped = false, hints = 0, heardSlow = false;
    const free = () => $$('.tbank .tile', ex).filter((b) => !b.classList.contains('used'));
    const place = (b, lock = false) => {
      if (cbar.classList.contains('bad')) { cbar.className = 'cbar'; fb.innerHTML = ''; }
      b.classList.add('used'); sfx('tap'); say(b.dataset.w);
      const c = b.cloneNode(true); c.classList.remove('used'); if (lock) c.classList.add('lock');
      const e = { c, b, lock }; picked.push(e); line.appendChild(c);
      c.onclick = () => { if (e.lock) return; b.classList.remove('used'); c.remove(); picked = picked.filter((x) => x !== e); setReady(picked.length > 0); };
      setReady(true);
    };
    $$('.tbank .tile', ex).forEach((b) => (b.onclick = () => { if (!b.classList.contains('used')) place(b); }));
    const lockedCount = () => picked.filter((e) => e.lock).length;
    const clearLoose = () => { picked.filter((e) => !e.lock).forEach((e) => { e.b.classList.remove('used'); e.c.remove(); }); picked = picked.filter((e) => e.lock); };
    const showHints = () => {
      hintRow.innerHTML = `<button class="hint" id="h-slow">🐢 ${esc(t('hintListen'))}</button><button class="hint" id="h-word">💡 ${esc(t('hintWord'))}</button>`;
      $('#h-slow', ex).onclick = () => { helped = true; heardSlow = true; hints++; say(it.jp, { slow: true }); };
      $('#h-word', ex).onclick = () => {
        helped = true; hints++;
        clearLoose();
        const need = ans[lockedCount()];
        const b = free().find((x) => x.dataset.w === need);
        if (b) place(b, true);
        setReady(picked.length > 0);
      };
    };
    go.onclick = () => {
      const got = picked.map((e) => e.c.dataset.w);
      if (got.join(' ') === ans.join(' ')) {
        $$('.tile, .hint', ex).forEach((b) => (b.disabled = true));
        say(it.jp);
        if (!helped) return finishEx(true, '', item);
        return finishHelped(item);
      }
      // Fallo: se quedan en verde las palabras bien colocadas desde el principio; el resto vuelve.
      fails++; sfx('bad'); buzz('bad');
      let k = 0; while (k < got.length && got[k] === ans[k]) k++;
      picked.forEach((e, i) => { if (i < k) { e.lock = true; e.c.classList.add('lock'); } });
      clearLoose();
      ex.classList.remove('shake'); void ex.offsetWidth; ex.classList.add('shake');
      cbar.className = 'cbar bad'; fb.innerHTML = `<b>${esc(t('wrong'))}</b><div>${esc(t(k ? 'tilesKeep' : 'tilesRetry'))}</div>`;
      if (!hintRow.innerHTML) showHints();
      setReady(picked.length > 0);
    };
  }

  // Frase resuelta con ayuda: cuenta, pero da menos XP y se repite al final de la lección.
  function finishHelped(item) {
    cbar.className = 'cbar help';
    fb.innerHTML = `<b>${esc(t('helpedOk'))}</b><div>${esc(t(item.retry ? 'helpedAgain' : 'helpedNote'))}</div>`;
    sfx('ok'); buzz('ok');
    go.disabled = false; go.textContent = t('cont'); go.onclick = next;
    if (item.id) grade(item.id, false);
    helpPen.set(item.id, true); usedHelp = true;
    if (mode === 'exam') wrong++; else right++;
    if (mode !== 'exam' && !item.retry) queue.push({ ...item, retry: true, wasHelped: true });
  }

  // Romaji de cada palabra (para las fichas), sacado de las frases ya vistas.
  function tileRomaji() {
    const m = new Map();
    for (const id of learnedIds()) {
      const x = get(id); if (!x || x.kind === 'kanji' || x.kind === 'kana') continue;
      const a = tokens(x.jp), b = x.ro.split(/\s+/).filter(Boolean);
      if (a.length === b.length) a.forEach((w, i) => { if (!m.has(w)) m.set(w, b[i].replace(/[?!.,]/g, '')); });
    }
    return m;
  }
  // Lo que ya ha estudiado: lo visto en repasos + esta unidad hasta la lección actual.
  function learnedIds() {
    const upto = mode === 'lesson' ? unit.lessons.slice(0, li + 1) : unit.lessons;
    const cur = mode === 'review' ? [] : upto.flatMap((l) => l.n);
    return [...new Set([...cur, ...Object.keys(S.items).filter((id) => !KANA[id])])];
  }
  // Palabras de relleno: solo de lo estudiado, y parecidas (partículas y palabras de la misma unidad).
  function tileDistractors(ans) {
    const PART = ['は', 'が', 'を', 'に', 'で', 'の', 'も', 'か', 'と', 'へ', 'ね', 'よ', 'です', 'ます'];
    const words = [...new Set(learnedIds().flatMap((id) => { const x = get(id); return x && x.kind !== 'kanji' ? tokens(x.jp) : []; }))].filter((w) => !ans.includes(w));
    const parts = shuffle(words.filter((w) => PART.includes(w)));
    const near = shuffle(words.filter((w) => !PART.includes(w)));
    const n = ans.length >= 5 ? 2 : 3;
    const out = [];
    if (parts.length) out.push(parts[0]);
    for (const w of [...near, ...parts.slice(1)]) { if (out.length >= n) break; if (!out.includes(w)) out.push(w); }
    return out;
  }

  function matchEx(item) {
    const its = item.ids.map(get);
    const left = shuffle(its.map((x) => ({ id: x.id, label: x.jp })));
    const right = shuffle(its.map((x) => ({ id: x.id, label: item.pairKind === 'kana' ? x.ro : x.mean })));
    ex.innerHTML = `<h2 class="q">${esc(t('q_match'))}</h2><div class="match"><div>${left.map((x) => `<button class="opt m jpopt" data-id="${esc(x.id)}" data-side="l">${esc(x.label)}</button>`).join('')}</div>
      <div>${right.map((x) => `<button class="opt m" data-id="${esc(x.id)}" data-side="r">${esc(x.label)}</button>`).join('')}</div></div>`;
    let sel = null, misses = 0, matched = 0;
    $$('.m', ex).forEach((b) => b.onclick = () => {
      if (b.classList.contains('right')) return;
      if (b.dataset.side === 'l') say(b.textContent);
      if (!sel || sel.dataset.side === b.dataset.side) { $$('.m', ex).forEach((x) => x.classList.remove('sel')); sel = b; b.classList.add('sel'); return; }
      if (sel.dataset.id === b.dataset.id) { sel.classList.add('right'); b.classList.add('right'); sel.disabled = b.disabled = true; sfx('ok'); matched++; }
      else { misses++; sfx('bad'); const s = sel; s.classList.add('wrongopt'); b.classList.add('wrongopt'); setTimeout(() => { s.classList.remove('wrongopt', 'sel'); b.classList.remove('wrongopt'); }, 450); }
      sel.classList.remove('sel'); sel = null;
      if (matched === its.length) { setReady(true); go.onclick = () => finishEx(misses <= 1, its.map((x) => `${esc(x.jp)} = ${esc(item.pairKind === 'kana' ? x.ro : x.mean)}`).join(' · '), { ...item, ids: misses <= 1 ? item.ids : [], noRequeue: true }); }
    });
  }

  function speakEx(item, it) {
    ex.innerHTML = `<h2 class="q">${esc(t('q_speak'))}</h2>${jpBlock(it, { big: true })}<div class="mean small">${esc(it.mean)}</div>
      <button class="mic" aria-label="mic">🎤</button><div class="mic-lbl">${esc(t('tapMic'))}</div><div class="heard"></div>
      <div class="speak-skip"><button class="btn ghost sm" id="cant">${esc(t('cantTalk'))}</button><button class="btn ghost sm" id="skipsay">${esc(t('saySkip'))}</button></div>`;
    say(it.jp);
    const mic = $('.mic', ex), lbl = $('.mic-lbl', ex), heard = $('.heard', ex);
    const targets = [it.jp, it.c?.jp].filter(Boolean).map(normJp);
    const thr = Math.min(0.55 + level() * 0.015, 0.82); // permisivo al principio
    let tries = 0;
    mic.onclick = async () => {
      mic.classList.add('on'); lbl.textContent = t('listening'); heard.textContent = '';
      try {
        const res = await listen();
        mic.classList.remove('on'); lbl.textContent = t('tapMic');
        let best = 0, bestTxt = res[0] || '';
        for (const r of res) { const n = normJp(asrToKana(r)); for (const tg of targets) { const s = n.includes(tg) ? 1 : similarity(n, tg); if (s > best) { best = s; bestTxt = r; } } }
        heard.innerHTML = `${esc(t('heard'))} <b>${esc(bestTxt || '…')}</b>`;
        tries++;
        if (best >= thr) { S.stats.spoken++; finishEx(true, '', item); fb.innerHTML += `<div>${esc(t('sayOk'))}</div>`; }
        else if (tries >= 3) finishEx(false, `<span class="ans-jp">${esc(it.jp)}</span> <span class="ans-ro">${esc(it.ro)}</span>`, { ...item, noRequeue: true });
        else { sfx('bad'); heard.innerHTML += `<div class="retry">${esc(t('sayRetry'))}</div>`; }
      } catch (e) {
        mic.classList.remove('on'); lbl.textContent = t('tapMic');
        if (e.message === 'denied') toast(t('micDenied'));
        else if (!(await srAvailable())) toast(t('micMissing'));
        else heard.innerHTML = `<div class="retry">${esc(t('sayRetry'))}</div>`;
      }
    };
    const skip = () => { stopListening(); next(); };
    $('#cant', ex).onclick = () => { S.settings.speakOffUntil = Date.now() + 3600e3; save(); toast(t('speakOffUntil')); for (let i = queue.length - 1; i >= 0; i--) if (queue[i].type === 'speak') queue[i].type = 'listen'; skip(); };
    $('#skipsay', ex).onclick = () => skip();
    setReady(false);
  }

  function typeEx(item, it) {
    const kata = /[゠-ヿ]/.test(it.jp) && !/[ぁ-ゖ]/.test(it.jp);
    ex.innerHTML = `<h2 class="q">${esc(t('q_type'))}</h2><div class="listen-row"><button class="spk huge" data-say="${esc(it.jp)}">🔊</button><button class="spk slow" data-say="${esc(it.jp)}">🐢</button></div>
      <div class="kana-preview"></div><input class="tin" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${esc(t('typeHere'))}">`;
    setTimeout(() => say(it.jp), 250);
    const inp = $('.tin', ex), pv = $('.kana-preview', ex);
    // Vista previa: cada palabra que coincide con la frase se muestra tal cual se escribe (コーヒー, を…).
    const jpT = tokens(it.jp), roT = it.ro.split(/\s+/);
    const isKata = (w) => /^[\u30a0-\u30ff]+$/.test(w || '');
    inp.oninput = () => {
      pv.textContent = inp.value.trim().split(/\s+/).map((w, i) => (jpT.length === roT.length && roT[i] && normRo(w) === normRo(roT[i]) ? jpT[i] : romajiToKana(w, { kata: isKata(jpT[i]) || kata, final: false }))).join(' ');
      setReady(inp.value.trim().length > 0);
    };
    inp.onkeydown = (e) => { if (e.key === 'Enter' && !go.disabled) go.click(); };
    go.onclick = () => {
      inp.disabled = true;
      const u = normRo(inp.value);
      const best = Math.max(...[it.ro, it.c?.ro].filter(Boolean).map((r) => similarity(u, normRo(r))));
      S.stats.typed++;
      finishEx(best >= 0.85, `<span class="ans-jp">${esc(it.jp)}</span> <span class="ans-ro">${esc(it.ro)}</span>`, item);
      if (best >= 0.85 && best < 1) fb.innerHTML += `<div>${esc(it.ro)}</div>`;
    };
  }

  function dialogEx(item) {
    const d = item.d;
    const ok = get(d.ok);
    const opts = shuffle([ok, ...d.wrong.map(get)]);
    ex.innerHTML = `<h2 class="q">${esc(t('q_dialog'))}</h2><div class="dialog">${npcSVG(d.npc, 84)}
      <div class="bubble"><button class="spk" data-say="${esc(d.jp)}">🔊</button><div><div class="jp">${esc(d.jp)}</div><div class="ro">${esc(d.ro)}</div><div class="mean small">${esc(L({ es: d.es, en: d.en }))}</div></div></div></div>
      <div class="opts">${opts.map((o) => opt(o.jp, o.id, showRomaji(o.jp) ? o.ro : '', 'jpopt')).join('')}</div>`;
    setTimeout(() => say(d.jp), 250);
    let sel = null;
    $$('.opt', ex).forEach((b) => b.onclick = () => { $$('.opt', ex).forEach((x) => x.classList.remove('sel')); b.classList.add('sel'); sel = b.dataset.v; say(get(sel).jp); setReady(true); });
    go.onclick = () => { $$('.opt', ex).forEach((b) => { b.disabled = true; if (b.dataset.v === ok.id) b.classList.add('right'); else if (b.dataset.v === sel) b.classList.add('wrongopt'); }); finishEx(sel === ok.id, `<span class="ans-jp">${esc(ok.jp)}</span> <span class="ans-ro">${esc(ok.ro)}</span> · ${esc(ok.mean)}`, { ...item, id: d.ok }); };
  }

  function finish() {
    stopListening();
    const answered = right + wrong;
    const acc = answered ? right / answered : 1;
    const perfect = wrong === 0 && !usedHelp;
    const pen = 2 * helpPen.size; // XP que se pierde por frases hechas con ayuda y no recuperadas
    let xp = 0, passed = null;
    const prevLevel = level();
    if (mode === 'lesson') {
      const st = unitState(unit.id);
      S.units[unit.id] = { ...st, done: Math.max(st.done, li + 1) };
      S.stats.lessons++; if (perfect) S.stats.perfect++;
      xp = Math.max(5, 10 + (perfect ? 5 : 0) - pen);
    } else if (mode === 'review') { S.stats.lessons++; if (perfect) S.stats.perfect++; xp = Math.max(4, 8 + (perfect ? 4 : 0) - pen); }
    else if (mode === 'exam') {
      passed = acc >= 0.8;
      if (passed) {
        S.units[unit.id] = { ...unitState(unit.id), passed: true };
        for (const id of allLessonItems(unit)) { seen(id); if (S.items[id].lv < 2) S.items[id].lv = 2; }
        xp = 15;
      } else xp = 5;
    }
    const bonus = addXp(xp);
    save();
    onExit({ mode, xp: xp + bonus, acc, perfect: mode !== 'exam' && perfect, passed, prevLevel, unitId: unit.id });
  }

  next();
}

export { fujiSVG };
