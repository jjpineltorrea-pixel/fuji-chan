// Conversión romaji → kana (como un teclado japonés) y utilidades de comparación.
const T = {
  a: 'あ', i: 'い', u: 'う', e: 'え', o: 'お',
  ka: 'か', ki: 'き', ku: 'く', ke: 'け', ko: 'こ', ga: 'が', gi: 'ぎ', gu: 'ぐ', ge: 'げ', go: 'ご',
  sa: 'さ', shi: 'し', si: 'し', su: 'す', se: 'せ', so: 'そ', za: 'ざ', ji: 'じ', zi: 'じ', zu: 'ず', ze: 'ぜ', zo: 'ぞ',
  ta: 'た', chi: 'ち', ti: 'ち', tsu: 'つ', tu: 'つ', te: 'て', to: 'と', da: 'だ', di: 'ぢ', du: 'づ', de: 'で', do: 'ど',
  na: 'な', ni: 'に', nu: 'ぬ', ne: 'ね', no: 'の',
  ha: 'は', hi: 'ひ', fu: 'ふ', hu: 'ふ', he: 'へ', ho: 'ほ', ba: 'ば', bi: 'び', bu: 'ぶ', be: 'べ', bo: 'ぼ',
  pa: 'ぱ', pi: 'ぴ', pu: 'ぷ', pe: 'ぺ', po: 'ぽ',
  ma: 'ま', mi: 'み', mu: 'む', me: 'め', mo: 'も', ya: 'や', yu: 'ゆ', yo: 'よ',
  ra: 'ら', ri: 'り', ru: 'る', re: 'れ', ro: 'ろ', la: 'ら', li: 'り', lu: 'る', le: 'れ', lo: 'ろ',
  wa: 'わ', wo: 'を', nn: 'ん', "n'": 'ん',
  kya: 'きゃ', kyu: 'きゅ', kyo: 'きょ', gya: 'ぎゃ', gyu: 'ぎゅ', gyo: 'ぎょ',
  sha: 'しゃ', shu: 'しゅ', she: 'しぇ', sho: 'しょ', ja: 'じゃ', ju: 'じゅ', je: 'じぇ', jo: 'じょ',
  cha: 'ちゃ', chu: 'ちゅ', che: 'ちぇ', cho: 'ちょ', nya: 'にゃ', nyu: 'にゅ', nyo: 'にょ',
  hya: 'ひゃ', hyu: 'ひゅ', hyo: 'ひょ', bya: 'びゃ', byu: 'びゅ', byo: 'びょ', pya: 'ぴゃ', pyu: 'ぴゅ', pyo: 'ぴょ',
  mya: 'みゃ', myu: 'みゅ', myo: 'みょ', rya: 'りゃ', ryu: 'りゅ', ryo: 'りょ',
  fa: 'ふぁ', fi: 'ふぃ', fe: 'ふぇ', fo: 'ふぉ', ti_: 'てぃ', thi: 'てぃ', di_: 'でぃ', dhi: 'でぃ', tyu: 'てゅ', wi: 'うぃ', we: 'うぇ', va: 'ゔぁ', vi: 'ゔぃ', vu: 'ゔ', ve: 'ゔぇ', vo: 'ゔぉ',
  '-': 'ー',
};
const KEYS = Object.keys(T).sort((a, b) => b.length - a.length);
const VOW = 'aiueo';

export const hiraToKata = (s) => s.replace(/[ぁ-ゖ]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60));
export const kataToHira = (s) => s.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));

// Convierte lo que el usuario teclea en kana. `final` = true convierte también una "n" suelta al final.
export function romajiToKana(input, { kata = false, final = true } = {}) {
  let s = input.toLowerCase();
  let out = '';
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (ch === ' ') { out += ' '; i++; continue; }
    // Consonante doble → っ
    if (i + 1 < s.length && ch === s[i + 1] && /[bcdfghjklmpqrstvwxyz]/.test(ch) && ch !== 'n') { out += 'っ'; i++; continue; }
    if (ch === 't' && s.slice(i, i + 3) === 'tch') { out += 'っ'; i++; continue; }
    // "nn": ん. Si detrás viene vocal o y, la segunda n empieza la sílaba siguiente (konnichiwa → こんにちは).
    if (ch === 'n' && s[i + 1] === 'n') { out += 'ん'; i += VOW.includes(s[i + 2] || '') || s[i + 2] === 'y' ? 1 : 2; continue; }
    // n antes de consonante (no y) → ん
    if (ch === 'n' && i + 1 < s.length && !VOW.includes(s[i + 1]) && s[i + 1] !== 'y' && s[i + 1] !== 'n' && s[i + 1] !== "'") { out += 'ん'; i++; continue; }
    if (ch === 'n' && i + 1 === s.length && final) { out += 'ん'; i++; continue; }
    let hit = null;
    for (const k of KEYS) if (s.startsWith(k, i)) { hit = k; break; }
    if (hit) { out += T[hit]; i += hit.length; } else { out += ch; i++; }
  }
  if (kata) out = hiraToKata(out);
  return out;
}

// Romaji del usuario a una forma comparable (sin espacios, puntuación ni mayúsculas).
export const normRo = (s) => s.toLowerCase().replace(/ō/g, 'oo').replace(/ū/g, 'uu').replace(/ā/g, 'aa').replace(/ē/g, 'ee').replace(/ī/g, 'ii')
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z]/g, '')
  .replace(/oh(?=[^aiueo]|$)/g, 'o').replace(/ou|oo/g, 'o').replace(/uu/g, 'u').replace(/aa/g, 'a').replace(/ee|ei/g, 'e').replace(/ii/g, 'i');

// Japonés a forma comparable: todo en hiragana, sin espacios ni signos.
export const normJp = (s) => kataToHira(s).replace(/[\s、。！？!?.,・「」『』…~〜]/g, '').replace(/ー/g, '');

export function levenshtein(a, b) {
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}
export const similarity = (a, b) => (a === b ? 1 : 1 - levenshtein(a, b) / Math.max(a.length, b.length, 1));

// El reconocimiento de voz devuelve kanji y números: los pasamos a kana antes de comparar.
const ASR = [
  ['お願いします', 'おねがいします'], ['願い', 'ねがい'], ['有難う', 'ありがとう'], ['御座います', 'ございます'],
  ['今日は', 'こんにちは'], ['今晩は', 'こんばんは'], ['お早う', 'おはよう'], ['お休みなさい', 'おやすみなさい'], ['お休み', 'おやすみ'],
  ['済みません', 'すみません'], ['元気', 'げんき'], ['初めまして', 'はじめまして'], ['宜しく', 'よろしく'], ['私', 'わたし'],
  ['お名前', 'おなまえ'], ['名前', 'なまえ'], ['何', 'なに'], ['来ました', 'きました'], ['来た', 'きた'],
  ['東京', 'とうきょう'], ['住んで', 'すんで'], ['住んでる', 'すんでる'], ['人', 'じん'], ['仕事', 'しごと'], ['小学校', 'しょうがっこう'], ['先生', 'せんせい'],
  ['分かりません', 'わかりません'], ['分かりました', 'わかりました'], ['分かんない', 'わかんない'], ['分かった', 'わかった'],
  ['一度', 'いちど'], ['一回', 'いっかい'], ['英語', 'えいご'], ['大丈夫', 'だいじょうぶ'], ['御免なさい', 'ごめんなさい'], ['御免', 'ごめん'],
  ['待って', 'まって'], ['下さい', 'ください'], ['此れ', 'これ'], ['幾ら', 'いくら'], ['お水', 'おみず'], ['水', 'みず'], ['袋', 'ふくろ'],
  ['要りません', 'いりません'], ['要らない', 'いらない'], ['温めて', 'あたためて'], ['暖めて', 'あたためて'],
  ['駅', 'えき'], ['何処', 'どこ'], ['右', 'みぎ'], ['左', 'ひだり'], ['真っ直ぐ', 'まっすぐ'], ['真っすぐ', 'まっすぐ'], ['電車', 'でんしゃ'], ['新宿', 'しんじゅく'],
  ['行きます', 'いきます'], ['行く', 'いく'], ['何番線', 'なんばんせん'], ['番線', 'ばんせん'], ['近い', 'ちかい'], ['遠い', 'とおい'],
  ['好き', 'すき'], ['凄い', 'すごい'], ['美味しい', 'おいしい'], ['楽しい', 'たのしい'], ['余り', 'あまり'], ['無い', 'ない'],
  ['出口', 'でぐち'], ['入口', 'いりぐち'], ['男', 'おとこ'], ['女', 'おんな'], ['円', 'えん'],
  ['10', 'じゅう'], ['1', 'いち'], ['2', 'に'], ['3', 'さん'], ['4', 'よん'], ['5', 'ご'], ['6', 'ろく'], ['7', 'なな'], ['8', 'はち'], ['9', 'きゅう'],
  ['一', 'いち'], ['二', 'に'], ['三', 'さん'], ['四', 'よん'], ['五', 'ご'], ['六', 'ろく'], ['七', 'なな'], ['八', 'はち'], ['九', 'きゅう'], ['十', 'じゅう'],
];
export const asrToKana = (s) => { let r = s; for (const [k, v] of ASR) r = r.split(k).join(v); return r; };
