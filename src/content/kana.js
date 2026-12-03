// Kana: carácter, romaji y truco para recordarlo (es / en).
// Solo los hiragana básicos llevan truco; los de dakuten se explican con una regla.

const H = [
  ['あ', 'a', 'Una "a" con una cruz delante: ¡Ah, una espada!', 'An "a" with a cross in front: "Ah, a sword!"'],
  ['い', 'i', 'Dos palitos, como dos "i" juntas.', 'Two little sticks, like two "i"s side by side.'],
  ['う', 'u', 'Una oreja con un sombrero: "¡Uuuh!".', 'An ear with a hat on, going "oooh!".'],
  ['え', 'e', 'Un pájaro exótico que dice "¡eh!".', 'An exotic bird calling "eh!".'],
  ['お', 'o', 'Parece una "a" con un bollo en el hombro: ¡Oh!', 'Like あ carrying a donut: "Oh!"'],
  ['か', 'ka', 'Un karateka dando un golpe: ¡Ka!', 'A karate kick: "Ka!"'],
  ['き', 'ki', 'Una llave (key) con dos dientes.', 'A key with two teeth: "ki".'],
  ['く', 'ku', 'El pico de un cuco: "ku-ku".', 'A cuckoo\'s beak: "ku-ku".'],
  ['け', 'ke', 'Un barril de ketchup con una tapa.', 'A keg with a tap: "ke".'],
  ['こ', 'ko', 'Dos gusanos en la coca-cola.', 'Two worms in a coconut: "ko".'],
  ['さ', 'sa', 'Un samurái con la espada en alto.', 'A sign with a sock hanging: "sa".'],
  ['し', 'shi', 'Un anzuelo: "¡shi, pica!".', 'A fishing hook: "she" is fishing.'],
  ['す', 'su', 'Un columpio con una cuerda: ¡suuube!', 'A swing that goes "suuu".'],
  ['せ', 'se', 'La boca de alguien diciendo "¡sé!".', 'A mouth saying "say!".'],
  ['そ', 'so', 'Un zigzag como una sopa que se derrama.', 'A zigzag like sewing thread: "so".'],
  ['た', 'ta', 'Una "t" y una "a" pegadas: ta.', 'A "t" and an "a" glued together: "ta".'],
  ['ち', 'chi', 'Un chico con la barriga fuera: "chi".', 'A cheerleader with a big "chi"-st.'],
  ['つ', 'tsu', 'Una ola de tsunami.', 'A tsunami wave.'],
  ['て', 'te', 'Una "T" doblada: ¡te pillé!', 'A bent "T" - "te".'],
  ['と', 'to', 'Un dedo del pie (toe) con una astilla.', 'A toe with a splinter in it.'],
  ['な', 'na', 'Una monja (nun) rezando con una cruz.', 'A nun praying next to a cross.'],
  ['に', 'ni', 'Una rodilla (knee) y dos líneas.', 'A knee next to two lines: "ni".'],
  ['ぬ', 'nu', 'Fideos (noodles) con palillos.', 'Noodles with chopsticks: "nu".'],
  ['ね', 'ne', 'Un gato (neko) con la cola enroscada.', 'A cat (neko) with a curly tail.'],
  ['の', 'no', 'Una señal de prohibido: ¡NO!', 'A "no entry" sign: "no!"'],
  ['は', 'ha', 'Alguien riendo con la boca abierta: ¡ja!', 'Someone laughing: "ha!"'],
  ['ひ', 'hi', 'Una sonrisa enorme: "¡hi hi hi!".', 'A big grin going "hee hee".'],
  ['ふ', 'fu', 'El monte Fuji con nubes alrededor.', 'Mount Fuji with clouds around it.'],
  ['へ', 'he', 'Una montañita: "¡eh, una cuesta!".', 'A little hill: "hey, a hill!"'],
  ['ほ', 'ho', 'Una "h" con un hombre de nieve: ¡jo jo jo!', 'Santa\'s sack next to an "h": "ho ho ho".'],
  ['ま', 'ma', 'Una mamá con dos cinturones.', 'A mama with two belts.'],
  ['み', 'mi', 'Un 21: "¡mi número!".', 'Looks like "21": "me" at 21.'],
  ['む', 'mu', 'Una vaca diciendo "¡muuu!".', 'A cow going "moo".'],
  ['め', 'me', 'Un ojo (me = ojo en japonés).', 'An eye ("me" means eye in Japanese).'],
  ['も', 'mo', 'Un anzuelo con más cebo: ¡más (more)!', 'A hook with more bait: "mo(re)".'],
  ['や', 'ya', 'Un yak con cuernos.', 'A yak with horns.'],
  ['ゆ', 'yu', 'Un pez U-boat: "yu".', 'A fish swimming in a U-turn: "yu".'],
  ['よ', 'yo', 'Un yo-yo colgando.', 'A yo-yo on a string.'],
  ['ら', 'ra', 'Un rapero con la gorra al revés.', 'A rapper with a cap: "ra".'],
  ['り', 'ri', 'Dos juncos al lado de un río.', 'Two reeds by a river: "ri".'],
  ['る', 'ru', 'Una ruta en bucle: ru-ta.', 'A loop on a route: "ru".'],
  ['れ', 're', 'Alguien remando una barca.', 'Someone rowing: "re".'],
  ['ろ', 'ro', 'Una carretera (road) en zigzag.', 'A zigzag road: "ro".'],
  ['わ', 'wa', 'Un cisne nadando en el agua (water).', 'A swan in the water: "wa".'],
  ['を', 'o', 'Alguien que hace "¡wo-oh!" (se lee "o").', 'Someone shouting "whoa!" (read "o").'],
  ['ん', 'n', 'Una "n" escrita a mano rápida.', 'A handwritten "n".'],
];

// Dakuten (゛) y handakuten (゜).
const D = [
  ['が', 'ga'], ['ぎ', 'gi'], ['ぐ', 'gu'], ['げ', 'ge'], ['ご', 'go'],
  ['ざ', 'za'], ['じ', 'ji'], ['ず', 'zu'], ['ぜ', 'ze'], ['ぞ', 'zo'],
  ['だ', 'da'], ['ぢ', 'ji'], ['づ', 'zu'], ['で', 'de'], ['ど', 'do'],
  ['ば', 'ba'], ['び', 'bi'], ['ぶ', 'bu'], ['べ', 'be'], ['ぼ', 'bo'],
  ['ぱ', 'pa'], ['ぴ', 'pi'], ['ぷ', 'pu'], ['ぺ', 'pe'], ['ぽ', 'po'],
];

const DAKU_TIP = {
  es: 'Las dos rayitas (゛) hacen el sonido más fuerte: か→が, さ→ざ, た→だ, は→ば. El circulito (゜) convierte は en ぱ.',
  en: 'The two little marks (゛) make the sound voiced: か→が, さ→ざ, た→だ, は→ば. The small circle (゜) turns は into ぱ.',
};

const toKata = (s) => s.replace(/[ぁ-ゖ]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60));

export const KANA = {};
for (const [c, r, es, en] of H) {
  KANA[c] = { char: c, romaji: r, script: 'h', tip: { es, en } };
  const k = toKata(c);
  KANA[k] = { char: k, romaji: r, script: 'k', tip: {
    es: `Katakana de ${c} (${r}). El katakana es la versión recta y angulosa, para palabras extranjeras.`,
    en: `Katakana for ${c} (${r}). Katakana is the straight, angular version used for foreign words.` } };
}
for (const [c, r] of D) {
  KANA[c] = { char: c, romaji: r, script: 'h', tip: DAKU_TIP };
  const k = toKata(c);
  KANA[k] = { char: k, romaji: r, script: 'k', tip: DAKU_TIP };
}
KANA['ー'] = { char: 'ー', romaji: '(-)', script: 'k', tip: {
  es: 'La raya larga del katakana alarga la vocal anterior: コーヒー = koohii.',
  en: 'The long dash in katakana stretches the vowel before it: コーヒー = koohii.' } };

// Orden de la tabla (filas de 5).
export const GOJUON = [
  'あいうえお', 'かきくけこ', 'さしすせそ', 'たちつてと', 'なにぬねの',
  'はひふへほ', 'まみむめも', 'や ゆ よ', 'らりるれろ', 'わ   を', 'ん    ',
  'がぎぐげご', 'ざじずぜぞ', 'だぢづでど', 'ばびぶべぼ', 'ぱぴぷぺぽ',
];
export { toKata };
