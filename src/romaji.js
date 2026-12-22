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
// Un kanji puede leerse de varias formas (何 = なに / なん), así que se generan todas las variantes.
const ASR = {
  '今日は': ['こんにちは', 'きょうは'], '今日': 'きょう', '今晩は': 'こんばんは', '明日': ['あした', 'あす'], '昨日': 'きのう', '今': 'いま',
  'お早う': 'おはよう', '早う': 'はよう', '御座います': 'ございます', '有難う': 'ありがとう', '有り難う': 'ありがとう', '休み': 'やすみ', '休む': 'やすむ', '済みません': 'すみません',
  '元気': 'げんき', '初めまして': 'はじめまして', '始めまして': 'はじめまして', '宜しく': 'よろしく', '私': 'わたし', '名前': 'なまえ', '何': ['なに', 'なん'],
  '来ました': 'きました', '来ます': 'きます', '来た': 'きた', '来る': 'くる', '東京': 'とうきょう', '住んで': 'すんで', '人': ['じん', 'ひと'],
  '仕事': 'しごと', '小学校': 'しょうがっこう', '学校': 'がっこう', '先生': 'せんせい', '校長': 'こうちょう', 'it': 'あいてぃ', 'IT': 'あいてぃ',
  '分かりました': 'わかりました', '分かりません': 'わかりません', '分かん': 'わかん', '分かった': 'わかった', '一度': 'いちど', '一回': 'いっかい', '1回': 'いっかい', '1度': 'いちど',
  '英語': 'えいご', '大丈夫': 'だいじょうぶ', '御免': 'ごめん', '待って': 'まって', '待ち': 'まち', '下さい': 'ください', '頂戴': 'ちょうだい', '此れ': 'これ', '幾ら': 'いくら', '願い': 'ねがい',
  '水': ['みず', 'すい'], '袋': 'ふくろ', '要りません': 'いりません', '要らない': 'いらない', '入りません': 'いりません', '入らない': 'いらない', '温めて': 'あたためて', '暖めて': 'あたためて', '珈琲': 'こーひー',
  '駅': 'えき', '何処': 'どこ', '右': 'みぎ', '左': 'ひだり', '真っ直ぐ': 'まっすぐ', '真っすぐ': 'まっすぐ', '電車': 'でんしゃ', '新宿': 'しんじゅく',
  '行きます': 'いきます', '行く': 'いく', '行って': 'いって', '番線': 'ばんせん', '近い': 'ちかい', '遠い': 'とおい',
  '好き': 'すき', '凄い': 'すごい', '美味しい': 'おいしい', '楽しい': 'たのしい', '余り': 'あまり', '無い': 'ない',
  '出口': 'でぐち', '入口': 'いりぐち', '入り口': 'いりぐち', '男': 'おとこ', '女': 'おんな', '円': 'えん',
  '時半': 'じはん', '時': 'じ', '半': 'はん', '午後': 'ごご', '午前': 'ごぜん', '曜日': 'ようび', '日曜': 'にちよう', '月曜': 'げつよう', '火曜': 'かよう', '水曜': 'すいよう', '木曜': 'もくよう', '金曜': 'きんよう', '土曜': 'どよう', '日': ['ひ', 'にち', 'び'],
  '会いましょう': 'あいましょう', '会おう': 'あおう', '会う': 'あう', '又': 'また',
  '隣': 'となり', '引っ越して': 'ひっこして', '引越して': 'ひっこして', '気持ち': 'きもち', '気持': 'きもち', '只今': 'ただいま', '帰りなさい': 'かえりなさい', '帰り': 'かえり', '行ってらっしゃい': 'いってらっしゃい', '行ってきます': 'いってきます', '行って来ます': 'いってきます', '行ってき': 'いってき',
  '燃える': 'もえる', '久しぶり': 'ひさしぶり', '久し振り': 'ひさしぶり', '出かけ': 'でかけ', '出掛け': 'でかけ', '一寸': 'ちょっと', '迄': 'まで', '其処': 'そこ', '気': 'き', '付けて': 'つけて', '着けて': 'つけて',
  '手伝って': 'てつだって', '手伝い': 'てつだい', '手伝おう': 'てつだおう', '助かり': 'たすかり', '助かる': 'たすかる', '鍵': 'かぎ', '無くし': 'なくし', '失くし': 'なくし', '亡くし': 'なくし', '煩くて': 'うるさくて',
  '疲れ様': 'つかれさま', '疲れさま': 'つかれさま', '疲れ': 'つかれ', '先': 'さき', '失礼': 'しつれい', '会社': 'かいしゃ', '同僚': 'どうりょう', '子供': 'こども', '子ども': 'こども', '達': 'たち', '上司': 'じょうし', '客様': 'きゃくさま', '客さま': 'きゃくさま', '保護者': 'ほごしゃ',
  '担当': 'たんとう', '年生': 'ねんせい', '担任': 'たんにん', '会議': 'かいぎ', '授業': 'じゅぎょう', '動き': 'うごき', '動か': 'うごか', '皆さん': 'みなさん', '皆': ['みんな', 'みな'], '座って': 'すわって', '再起動': 'さいきどう', '静か': 'しずか', '送り': 'おくり', '送った': 'おくった',
  '宿題': 'しゅくだい', '出して': 'だして', '確認': 'かくにん', '良く': 'よく', '出来': 'でき', '世話': 'せわ', '成って': 'なって', '少々': 'しょうしょう',
  '天気': 'てんき', '良い': ['いい', 'よい'], '雨': 'あめ', '降って': 'ふって', '暑い': 'あつい', '熱い': 'あつい', '厚い': 'あつい', '寒い': 'さむい', '蒸し': 'むし', '晴れ': 'はれ', '曇り': 'くもり', '雪': 'ゆき', '傘': 'かさ', '有ります': 'あります', '有る': 'ある', '持って': 'もって',
  '台風': 'たいふう', '地震': 'じしん', '自信': 'じしん', '自身': 'じしん', '逃げて': 'にげて', '避難所': 'ひなんじょ', '避難': 'ひなん', '所': 'じょ',
  '10': 'じゅう', '1': 'いち', '2': 'に', '3': 'さん', '4': ['よん', 'よ', 'し'], '5': 'ご', '6': 'ろく', '7': ['なな', 'しち'], '8': 'はち', '9': ['きゅう', 'く'],
  '一': 'いち', '二': 'に', '三': 'さん', '四': ['よん', 'よ', 'し'], '五': 'ご', '六': 'ろく', '七': ['なな', 'しち'], '八': 'はち', '九': ['きゅう', 'く'], '十': 'じゅう',
};
const ASR_KEYS = Object.keys(ASR).sort((a, b) => b.length - a.length);

// Todas las lecturas posibles de lo que ha entendido el móvil (como mucho 48).
export function asrVariants(raw) {
  const s = String(raw).replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0)).replace(/:00/g, '時').replace(/:30/g, '時半');
  let outs = [''];
  for (let i = 0; i < s.length;) {
    const k = ASR_KEYS.find((x) => s.startsWith(x, i));
    const rs = k ? [].concat(ASR[k]) : [s[i]];
    outs = outs.flatMap((o) => rs.map((r) => o + r)).slice(0, 48);
    i += k ? k.length : 1;
  }
  return outs;
}

// Parecido (0 a 1) entre lo que ha entendido el móvil y las respuestas válidas.
export function speechScore(raw, targets) {
  let best = 0;
  for (const v of asrVariants(raw)) {
    const n = normJp(v);
    for (const t of targets) {
      const tg = normJp(t);
      if (!tg) continue;
      const s = n.includes(tg) ? 1 : similarity(n, tg);
      if (s > best) best = s;
    }
  }
  return best;
}
