// Temario de Fuji-chan.
// Cada frase: jp (kana, palabras separadas por espacios), ro (romaji), c = versión casual,
// es/en = significado, n = nota que sale con el botón "?".
// Plantillas: {name} {nameRo} {nameLat} {country} {countryRo} {countryEs} {countryEn}
// {job} {jobRo} {jobEs} {jobEn} {jobC} {jobCRo}

const P = (id, jp, ro, es, en, c, n) => ({ id, kind: 'phrase', jp, ro, es, en, c: c ? { jp: c[0], ro: c[1] } : null, n: n || null });
const W = (id, jp, ro, es, en, n) => ({ id, kind: 'word', jp, ro, es, en, c: null, n: n || null });
const K = (id, char, jp, ro, es, en) => ({ id, kind: 'kanji', char, jp, ro, es, en, c: null, n: null });

export const ITEMS = [
  // ---------- Unidad 1 · Haneda · Saludos ----------
  P('konnichiwa', 'こんにちは', 'konnichiwa', 'Hola / Buenas tardes', 'Hello / Good afternoon', null,
    { es: 'El saludo comodín de día. Ojo: la última は se lee "wa".', en: 'The all-purpose daytime hello. The last は is read "wa".' }),
  W('hai', 'はい', 'hai', 'Sí', 'Yes', { es: 'También se usa para decir "le escucho" o "aquí tiene".', en: 'Also used to mean "I\'m listening" or "here you go".' }),
  P('iie', 'いいえ', 'iie', 'No', 'No', ['ううん', 'uun'], { es: 'いいえ es educado. Entre amigos se dice ううん, como un "nop".', en: 'いいえ is polite. With friends people say ううん, like "nope".' }),
  P('ohayou', 'おはよう ございます', 'ohayou gozaimasu', 'Buenos días', 'Good morning', ['おはよう', 'ohayou'],
    { es: 'Hasta media mañana. ございます lo hace educado.', en: 'Until mid-morning. ございます makes it polite.' }),
  P('konbanwa', 'こんばんは', 'konbanwa', 'Buenas noches (al llegar)', 'Good evening', null,
    { es: 'Para saludar por la noche. Para despedirte antes de dormir se usa おやすみなさい.', en: 'A greeting for the evening. Before bed you say おやすみなさい instead.' }),
  P('arigatou', 'ありがとう ございます', 'arigatou gozaimasu', 'Muchas gracias', 'Thank you very much', ['ありがとう', 'arigatou'],
    { es: 'Con desconocidos, siempre la larga.', en: 'With strangers, always use the long one.' }),
  P('sumimasen', 'すみません', 'sumimasen', 'Perdone / Disculpe', 'Excuse me / Sorry', ['すいません', 'suimasen'],
    { es: 'La palabra mágica: para llamar al camarero, pedir paso o disculparte.', en: 'The magic word: to call a waiter, get past someone, or apologise.' }),
  P('sayounara', 'さようなら', 'sayounara', 'Adiós', 'Goodbye', ['じゃあ ね', 'jaa ne'],
    { es: 'さようなら suena a despedida larga. Entre amigos: じゃあね, "venga, hasta luego".', en: 'さようなら sounds like a long goodbye. With friends: じゃあね, "see ya".' }),
  P('oyasumi', 'おやすみなさい', 'oyasuminasai', 'Buenas noches (a dormir)', 'Good night', ['おやすみ', 'oyasumi']),
  P('douitashimashite', 'どう いたしまして', 'dou itashimashite', 'De nada', 'You\'re welcome', ['いえいえ', 'ieie']),
  P('genkidesuka', 'げんき です か', 'genki desu ka', '¿Qué tal estás?', 'How are you?', ['げんき？', 'genki?'],
    { es: 'か al final convierte la frase en pregunta, como los signos ¿?', en: 'か at the end turns a sentence into a question.' }),
  P('genkidesu', 'げんき です', 'genki desu', 'Estoy bien', 'I\'m fine', ['げんき だよ', 'genki da yo']),

  // ---------- Unidad 2 · Shibuya · Presentarte ----------
  P('hajimemashite', 'はじめまして', 'hajimemashite', 'Encantado (primera vez)', 'Nice to meet you', null,
    { es: 'Solo la primera vez que conoces a alguien.', en: 'Only the first time you meet someone.' }),
  P('watashiwa', 'わたし は {name} です', 'watashi wa {nameRo} desu', 'Soy {nameLat}', 'I\'m {nameLat}', ['{name} だよ', '{nameRo} da yo'],
    { es: 'わたし = yo, は (wa) marca el tema, です = es/soy. Los nombres extranjeros van en katakana.', en: 'わたし = I, は (wa) marks the topic, です = am/is. Foreign names are written in katakana.' }),
  P('countryjin', '{country}じん です', '{countryRo}jin desu', 'Soy {countryEs}', 'I\'m {countryEn}', ['{country}じん だよ', '{countryRo}jin da yo'],
    { es: 'País + じん = persona de ese país.', en: 'Country + じん = a person from that country.' }),
  P('yoroshiku', 'よろしく おねがいします', 'yoroshiku onegaishimasu', 'Encantado / Cuento contigo', 'Nice to meet you / Please treat me well', ['よろしく', 'yoroshiku'],
    { es: 'Se dice al terminar de presentarte. No tiene traducción exacta: "espero que nos llevemos bien".', en: 'Said at the end of an introduction. No exact translation: "I hope we get on well".' }),
  P('onamae', 'おなまえ は なん です か', 'onamae wa nan desu ka', '¿Cómo te llamas?', 'What\'s your name?', ['なまえ は？', 'namae wa?']),
  P('dokokara', 'どこ から きました か', 'doko kara kimashita ka', '¿De dónde eres?', 'Where are you from?', ['どこ から きた の？', 'doko kara kita no?']),
  P('job', '{job}', '{jobRo}', '{jobEs}', '{jobEn}', ['{jobC}', '{jobCRo}']),
  P('tokyosunde', 'とうきょう に すんで います', 'toukyou ni sunde imasu', 'Vivo en Tokio', 'I live in Tokyo', ['とうきょう に すんでる', 'toukyou ni sunderu']),

  // ---------- Unidad 3 · Asakusa · Sobrevivir ----------
  P('wakarimasen', 'わかりません', 'wakarimasen', 'No entiendo', 'I don\'t understand', ['わかんない', 'wakannai'],
    { es: 'La frase que más vas a usar al principio. ¡Sin vergüenza!', en: 'The phrase you\'ll use most at first. No shame!' }),
  P('wakarimashita', 'わかりました', 'wakarimashita', 'Entendido / De acuerdo', 'Understood / OK', ['わかった', 'wakatta']),
  P('mouichido', 'もう いちど おねがいします', 'mou ichido onegaishimasu', 'Otra vez, por favor', 'Once more, please', ['もう いっかい', 'mou ikkai'],
    { es: 'おねがいします = por favor (cuando pides algo).', en: 'おねがいします = please (when asking for something).' }),
  P('yukkuri', 'ゆっくり おねがいします', 'yukkuri onegaishimasu', 'Más despacio, por favor', 'Slowly, please', ['ゆっくり で', 'yukkuri de']),
  P('eigo', 'えいご は だいじょうぶ です か', 'eigo wa daijoubu desu ka', '¿Puede ser en inglés?', 'Is English OK?', ['えいご だいじょうぶ？', 'eigo daijoubu?']),
  P('daijoubu', 'だいじょうぶ です', 'daijoubu desu', 'Estoy bien / No pasa nada', 'I\'m OK / It\'s fine', ['だいじょうぶ', 'daijoubu'],
    { es: 'Sirve para "estoy bien", "vale" y también "no, gracias".', en: 'Means "I\'m fine", "OK", and also "no, thanks".' }),
  P('gomennasai', 'ごめんなさい', 'gomen nasai', 'Lo siento', 'I\'m sorry', ['ごめん', 'gomen']),
  P('chottomatte', 'ちょっと まって ください', 'chotto matte kudasai', 'Espere un momento', 'Wait a moment, please', ['ちょっと まって', 'chotto matte'],
    { es: 'ください = por favor, después de un verbo.', en: 'ください = please, after a verb.' }),
  K('k_otoko', '男', 'おとこ', 'otoko', 'Hombre (baños)', 'Man (toilets)'),
  K('k_onna', '女', 'おんな', 'onna', 'Mujer (baños)', 'Woman (toilets)'),

  // ---------- Unidad 4 · Konbini · Comprar y números ----------
  P('korekudasai', 'これ を ください', 'kore o kudasai', 'Esto, por favor', 'This one, please', ['これ ちょうだい', 'kore choudai'],
    { es: 'これ = esto. を (o) marca lo que pides. Señalas y listo.', en: 'これ = this. を (o) marks the thing. Point and say it.' }),
  P('ikura', 'いくら です か', 'ikura desu ka', '¿Cuánto es?', 'How much is it?', ['いくら？', 'ikura?']),
  K('k_en', '円', 'えん', 'en', 'Yen (precio)', 'Yen (price)'),
  W('n1', 'いち', 'ichi', '1 · uno', '1 · one'), W('n2', 'に', 'ni', '2 · dos', '2 · two'),
  W('n3', 'さん', 'san', '3 · tres', '3 · three'), W('n4', 'よん', 'yon', '4 · cuatro', '4 · four'),
  W('n5', 'ご', 'go', '5 · cinco', '5 · five'), W('n6', 'ろく', 'roku', '6 · seis', '6 · six'),
  W('n7', 'なな', 'nana', '7 · siete', '7 · seven'), W('n8', 'はち', 'hachi', '8 · ocho', '8 · eight'),
  W('n9', 'きゅう', 'kyuu', '9 · nueve', '9 · nine'), W('n10', 'じゅう', 'juu', '10 · diez', '10 · ten'),
  P('koohii', 'コーヒー を ください', 'koohii o kudasai', 'Un café, por favor', 'A coffee, please', ['コーヒー ちょうだい', 'koohii choudai'],
    { es: 'コーヒー va en katakana porque viene del inglés "coffee".', en: 'コーヒー is in katakana because it comes from English "coffee".' }),
  P('omizu', 'おみず を ください', 'omizu o kudasai', 'Agua, por favor', 'Water, please', ['おみず ちょうだい', 'omizu choudai']),
  P('fukuro', 'ふくろ は いりません', 'fukuro wa irimasen', 'No necesito bolsa', 'I don\'t need a bag', ['ふくろ いらない', 'fukuro iranai'],
    { es: 'En el konbini te preguntarán si quieres bolsa (ふくろ).', en: 'At the konbini they\'ll ask if you want a bag (ふくろ).' }),
  P('kaado', 'カード で おねがいします', 'kaado de onegaishimasu', 'Con tarjeta, por favor', 'By card, please', ['カード で', 'kaado de']),
  P('atatamete', 'あたためて ください', 'atatamete kudasai', 'Caliéntelo, por favor', 'Please heat it up', ['あたためて', 'atatamete'],
    { es: 'En el konbini te calientan el bento. Te preguntarán: あたためますか？', en: 'Konbini staff heat your bento. They\'ll ask: あたためますか？' }),

  // ---------- Unidad 5 · Shinjuku · Moverte ----------
  P('ekidoko', 'えき は どこ です か', 'eki wa doko desu ka', '¿Dónde está la estación?', 'Where is the station?', ['えき どこ？', 'eki doko?'],
    { es: 'Cambia えき por cualquier sitio: X は どこ です か.', en: 'Swap えき for any place: X は どこ です か.' }),
  P('toiredoko', 'トイレ は どこ です か', 'toire wa doko desu ka', '¿Dónde está el baño?', 'Where is the toilet?', ['トイレ どこ？', 'toire doko?']),
  K('k_eki', '駅', 'えき', 'eki', 'Estación', 'Station'),
  W('migi', 'みぎ', 'migi', 'Derecha', 'Right'), W('hidari', 'ひだり', 'hidari', 'Izquierda', 'Left'),
  W('massugu', 'まっすぐ', 'massugu', 'Todo recto', 'Straight ahead', { es: 'La っ pequeña dobla la consonante siguiente: ma-s-su-gu.', en: 'The small っ doubles the next consonant: ma-s-su-gu.' }),
  K('k_deguchi', '出口', 'でぐち', 'deguchi', 'Salida', 'Exit'),
  K('k_iriguchi', '入口', 'いりぐち', 'iriguchi', 'Entrada', 'Entrance'),
  P('densha', 'この でんしゃ は しんじゅく に いきます か', 'kono densha wa shinjuku ni ikimasu ka', '¿Este tren va a Shinjuku?', 'Does this train go to Shinjuku?', ['この でんしゃ しんじゅく いく？', 'kono densha shinjuku iku?']),
  P('nanbansen', 'なんばんせん です か', 'nanbansen desu ka', '¿Qué andén es?', 'Which platform is it?', ['なんばんせん？', 'nanbansen?']),
  K('k_higashi', '東', 'ひがし', 'higashi', 'Este (salida este)', 'East (east exit)'),
  K('k_nishi', '西', 'にし', 'nishi', 'Oeste (salida oeste)', 'West (west exit)'),
  P('chikai', 'ちかい です か', 'chikai desu ka', '¿Está cerca?', 'Is it close?', ['ちかい？', 'chikai?']),
  P('tooi', 'とおい です', 'tooi desu', 'Está lejos', 'It\'s far', ['とおい', 'tooi']),
  K('k_minami', '南', 'みなみ', 'minami', 'Sur (salida sur)', 'South (south exit)'),
  K('k_kita', '北', 'きた', 'kita', 'Norte (salida norte)', 'North (north exit)'),

  // ---------- Unidad 6 · Akihabara · Gustos ----------
  P('geemu', 'ゲーム が すき です', 'geemu ga suki desu', 'Me gustan los videojuegos', 'I like video games', ['ゲーム が すき', 'geemu ga suki'],
    { es: 'X が すき です = me gusta X.', en: 'X が すき です = I like X.' }),
  P('naniga', 'なに が すき です か', 'nani ga suki desu ka', '¿Qué te gusta?', 'What do you like?', ['なに が すき？', 'nani ga suki?']),
  P('anime', 'アニメ は すき です か', 'anime wa suki desu ka', '¿Te gusta el anime?', 'Do you like anime?', ['アニメ すき？', 'anime suki?']),
  P('sugoi', 'すごい です ね', 'sugoi desu ne', '¡Qué pasada!', 'That\'s amazing!', ['すごい！', 'sugoi!'],
    { es: 'ね al final busca complicidad: "¿a que sí?".', en: 'ね at the end invites agreement: "isn\'t it?".' }),
  P('oishii', 'おいしい です', 'oishii desu', '¡Está rico!', 'It\'s delicious!', ['おいしい！', 'oishii!']),
  P('tanoshii', 'たのしい です', 'tanoshii desu', '¡Es divertido!', 'It\'s fun!', ['たのしい！', 'tanoshii!']),
  P('amarisuki', 'あまり すき じゃ ない です', 'amari suki ja nai desu', 'No me gusta mucho', 'I don\'t really like it', ['あんまり すき じゃ ない', 'anmari suki ja nai']),
  P('watashimo', 'わたし も です', 'watashi mo desu', 'Yo también', 'Me too', ['わたし も', 'watashi mo']),
];

export const ITEM = Object.fromEntries(ITEMS.map((i) => [i.id, i]));

// Personajes de las lecciones (animales).
export const NPC = {
  tanuki: { es: 'Tanuki del aeropuerto', en: 'Airport Tanuki', color: '#9a6b45' },
  kitsune: { es: 'Kitsune de Shibuya', en: 'Shibuya Fox', color: '#f08a24' },
  fukurou: { es: 'Búho del templo', en: 'Temple Owl', color: '#7d6a58' },
  neko: { es: 'Neko del konbini', en: 'Konbini Cat', color: '#f2b880' },
  usagi: { es: 'Usagi revisora', en: 'Conductor Rabbit', color: '#e8e8f0' },
  panda: { es: 'Panda otaku', en: 'Otaku Panda', color: '#f5f5f5' },
};

// Diálogos: el personaje dice algo y eliges la respuesta.
const D = (npc, jp, ro, es, en, ok, wrong) => ({ npc, jp, ro, es, en, ok, wrong });

// Lecciones: n = frases nuevas, k = kana nuevos, card = explicación al empezar.
export const UNITS = [
  { id: 1, place: 'haneda', npc: 'tanuki',
    title: { es: 'Saludos', en: 'Greetings' },
    lessons: [
      { n: ['konnichiwa', 'hai', 'iie'], k: ['あ', 'い', 'う', 'え', 'お'],
        card: { es: '¡Bienvenido a Japón! Empezamos con lo que dirás nada más aterrizar. Y tus primeros 5 hiragana: las vocales, que suenan igual que en español.', en: 'Welcome to Japan! We start with what you\'ll say as soon as you land. And your first 5 hiragana: the vowels.' } },
      { n: ['ohayou', 'konbanwa', 'arigatou'], k: ['か', 'き', 'く', 'け', 'こ'],
        card: { es: 'En japonés casi todo tiene una versión educada y otra casual. Aprende primero la educada: con desconocidos es la buena.', en: 'Almost everything in Japanese has a polite and a casual version. Learn the polite one first: it\'s right for strangers.' } },
      { n: ['sumimasen', 'sayounara', 'oyasumi'], k: [],
        card: { es: 'すみません es la palabra más útil de Japón: sirve para disculparte, pedir paso y llamar al camarero.', en: 'すみません is the most useful word in Japan: to apologise, get past people and call the waiter.' } },
      { n: ['douitashimashite', 'genkidesuka', 'genkidesu'], k: [],
        card: { es: 'Preguntas con か: añade か al final y ya es una pregunta. Fácil, ¿no?', en: 'Questions with か: add か at the end and it becomes a question. Easy!' } },
    ],
    dialogues: [
      D('tanuki', 'こんにちは！', 'konnichiwa!', '¡Hola!', 'Hello!', 'konnichiwa', ['sayounara', 'oyasumi']),
      D('tanuki', 'ありがとう ございます！', 'arigatou gozaimasu!', '¡Muchas gracias!', 'Thank you very much!', 'douitashimashite', ['sumimasen', 'konbanwa']),
      D('tanuki', 'げんき です か？', 'genki desu ka?', '¿Qué tal?', 'How are you?', 'genkidesu', ['iie', 'ohayou']),
    ] },
  { id: 2, place: 'shibuya', npc: 'kitsune',
    title: { es: 'Presentarte', en: 'Introductions' },
    lessons: [
      { n: ['hajimemashite', 'watashiwa'], k: ['さ', 'し', 'す', 'せ', 'そ'],
        card: { es: 'Presentarse en japonés tiene su ritual: はじめまして, tu nombre y よろしくおねがいします. ¡Y una pequeña reverencia!', en: 'Introductions have a ritual: はじめまして, your name, and よろしくおねがいします. Plus a small bow!' } },
      { n: ['countryjin', 'yoroshiku'], k: ['た', 'ち', 'つ', 'て', 'と'],
        card: { es: 'です es como "ser/estar" educado. Lo pones al final de la frase y suena amable.', en: 'です is the polite "to be". Put it at the end and you sound friendly.' } },
      { n: ['onamae', 'dokokara'], k: [],
        card: { es: 'En Japón se evita decir "tú" (あなた): se usa el nombre de la persona. Por eso preguntamos おなまえは？', en: 'Japanese avoids saying "you" (あなた): people use names instead. That\'s why we ask おなまえは？' } },
      { n: ['job', 'tokyosunde'], k: [],
        card: { es: 'Ya puedes contar quién eres, de dónde vienes, a qué te dedicas y dónde vives. ¡Presentación completa!', en: 'Now you can say who you are, where you\'re from, what you do and where you live!' } },
    ],
    dialogues: [
      D('kitsune', 'はじめまして！', 'hajimemashite!', '¡Encantado!', 'Nice to meet you!', 'hajimemashite', ['sayounara', 'wakarimasen']),
      D('kitsune', 'おなまえ は なん です か？', 'onamae wa nan desu ka?', '¿Cómo te llamas?', 'What\'s your name?', 'watashiwa', ['tokyosunde', 'genkidesu']),
      D('kitsune', 'どこ から きました か？', 'doko kara kimashita ka?', '¿De dónde eres?', 'Where are you from?', 'countryjin', ['yoroshiku', 'hai']),
    ] },
  { id: 3, place: 'asakusa', npc: 'fukurou',
    title: { es: 'Sobrevivir', en: 'Survival' },
    lessons: [
      { n: ['wakarimasen', 'wakarimashita'], k: ['な', 'に', 'ぬ', 'ね', 'の'],
        card: { es: 'No entender es normal. Con estas frases controlas la conversación aunque no pilles nada.', en: 'Not understanding is normal. These phrases keep you in control even when you\'re lost.' } },
      { n: ['mouichido', 'yukkuri'], k: ['は', 'ひ', 'ふ', 'へ', 'ほ'],
        card: { es: 'おねがいします es "por favor" al pedir algo. Pégalo detrás de lo que quieras.', en: 'おねがいします is "please" when asking for something. Stick it after what you want.' } },
      { n: ['eigo', 'daijoubu'], k: [],
        card: { es: 'だいじょうぶ es comodín: "estoy bien", "vale" o "no hace falta, gracias".', en: 'だいじょうぶ is a joker: "I\'m fine", "OK", or "no need, thanks".' } },
      { n: ['gomennasai', 'chottomatte', 'k_otoko', 'k_onna'], k: [],
        card: { es: 'Tus primeros kanji: 男 (hombre) y 女 (mujer). Los verás en la puerta de los baños.', en: 'Your first kanji: 男 (man) and 女 (woman). You\'ll see them on toilet doors.' } },
    ],
    dialogues: [
      D('fukurou', 'あのう… *#@%&!', 'anou… *#@%&!', '(Te habla muy rápido)', '(Speaks very fast)', 'yukkuri', ['arigatou', 'hai']),
      D('fukurou', 'だいじょうぶ です か？', 'daijoubu desu ka?', '¿Estás bien?', 'Are you OK?', 'daijoubu', ['gomennasai', 'onamae']),
      D('fukurou', 'わかりました か？', 'wakarimashita ka?', '¿Lo has entendido?', 'Did you understand?', 'wakarimasen', ['chottomatte', 'konbanwa']),
    ] },
  { id: 4, place: 'konbini', npc: 'neko',
    title: { es: 'Comprar y números', en: 'Shopping & numbers' },
    lessons: [
      { n: ['korekudasai', 'ikura', 'k_en'], k: ['ま', 'み', 'む', 'め', 'も'],
        card: { es: 'En el konbini lo resuelves casi todo señalando y diciendo これをください.', en: 'At the konbini you can do almost anything by pointing and saying これをください.' } },
      { n: ['n1', 'n2', 'n3', 'n4', 'n5'], k: [],
        card: { es: 'Los números del 1 al 5. El 4 se dice よん (también し, pero suena a "muerte" y se evita).', en: 'Numbers 1 to 5. 4 is よん (also し, but it sounds like "death" so people avoid it).' } },
      { n: ['n6', 'n7', 'n8', 'n9', 'n10'], k: ['や', 'ゆ', 'よ'],
        card: { es: 'Del 6 al 10. El 7 es なな y el 9 きゅう.', en: '6 to 10. 7 is なな and 9 is きゅう.' } },
      { n: ['koohii', 'omizu', 'fukuro'], k: ['コ', 'ー', 'ヒ'],
        card: { es: '¡Primer katakana! コーヒー (café). La raya ー alarga el sonido.', en: 'First katakana! コーヒー (coffee). The dash ー stretches the sound.' } },
      { n: ['kaado', 'atatamete'], k: ['カ', 'ド'],
        card: { es: 'Pagar con tarjeta (カード) ya es normal en Tokio, aunque todavía hay sitios solo en efectivo.', en: 'Paying by card (カード) is normal in Tokyo now, though some places are still cash only.' } },
    ],
    dialogues: [
      D('neko', 'いらっしゃいませ！', 'irasshaimase!', '¡Bienvenido! (al entrar en la tienda)', 'Welcome! (as you walk in)', 'korekudasai', ['wakarimashita', 'hajimemashite']),
      D('neko', 'ふくろ は いります か？', 'fukuro wa irimasu ka?', '¿Quiere bolsa?', 'Do you need a bag?', 'fukuro', ['ikura', 'omizu']),
      D('neko', 'あたためます か？', 'atatamemasu ka?', '¿Se lo caliento?', 'Shall I heat it up?', 'atatamete', ['kaado', 'tooi']),
    ] },
  { id: 5, place: 'shinjuku', npc: 'usagi',
    title: { es: 'Moverte por Tokio', en: 'Getting around' },
    lessons: [
      { n: ['ekidoko', 'toiredoko', 'k_eki'], k: ['ら', 'り', 'る', 'れ', 'ろ'],
        card: { es: 'X は どこ です か: con esta plantilla encuentras cualquier sitio.', en: 'X は どこ です か: with this pattern you can find any place.' } },
      { n: ['migi', 'hidari', 'massugu', 'k_deguchi', 'k_iriguchi'], k: ['わ', 'を', 'ん'],
        card: { es: 'Las estaciones de Tokio son enormes. 出口 (salida) e 入口 (entrada) son los carteles que más verás.', en: 'Tokyo stations are huge. 出口 (exit) and 入口 (entrance) are the signs you\'ll see most.' } },
      { n: ['densha', 'nanbansen', 'k_higashi', 'k_nishi'], k: [],
        card: { es: 'En Shinjuku hay salida este (東口) y oeste (西口). ¡Elige bien o caminarás 15 minutos!', en: 'Shinjuku has an east exit (東口) and a west exit (西口). Pick the wrong one and you\'ll walk 15 minutes!' } },
      { n: ['chikai', 'tooi', 'k_minami', 'k_kita'], k: [],
        card: { es: 'Con los cuatro puntos cardinales ya puedes leer las salidas de cualquier estación.', en: 'With the four directions you can read the exits of any station.' } },
    ],
    dialogues: [
      D('usagi', 'なにか おこまり です か？', 'nanika okomari desu ka?', '¿Le puedo ayudar?', 'Can I help you?', 'densha', ['oishii', 'gomennasai']),
      D('usagi', 'トイレ は あちら です。', 'toire wa achira desu.', 'El baño está por allí.', 'The toilet is over there.', 'arigatou', ['wakarimasen', 'ikura']),
      D('usagi', 'さんばんせん です。', 'sanbansen desu.', 'Es el andén 3.', 'It\'s platform 3.', 'wakarimashita', ['nanbansen', 'iie']),
    ] },
  { id: 6, place: 'akihabara', npc: 'panda',
    title: { es: 'Gustos y charla', en: 'Likes & small talk' },
    lessons: [
      { n: ['geemu', 'naniga'], k: ['が', 'ぎ', 'ぐ', 'げ', 'ご', 'ゲ', 'ム'],
        card: { es: 'Las dos rayitas ゛ hacen el sonido más fuerte: か (ka) → が (ga).', en: 'The two marks ゛ make the sound voiced: か (ka) → が (ga).' } },
      { n: ['anime', 'sugoi'], k: ['ざ', 'じ', 'ず', 'ぜ', 'ぞ', 'だ', 'で', 'ど', 'ア', 'ニ', 'メ'],
        card: { es: 'は (wa) presenta el tema; が marca lo que te gusta. No te agobies: se pilla con la práctica.', en: 'は (wa) introduces the topic; が marks what you like. Don\'t worry, it comes with practice.' } },
      { n: ['oishii', 'tanoshii'], k: ['ば', 'び', 'ぶ', 'べ', 'ぼ'],
        card: { es: 'Adjetivos en い: おいしい, たのしい, すごい. Añade です para ser educado.', en: 'い-adjectives: おいしい, たのしい, すごい. Add です to be polite.' } },
      { n: ['amarisuki', 'watashimo'], k: ['ぱ', 'ぴ', 'ぷ', 'ぺ', 'ぽ'],
        card: { es: 'Con esto ya puedes tener tu primera charla de verdad sobre lo que te gusta.', en: 'Now you can have your first real chat about what you like.' } },
    ],
    dialogues: [
      D('panda', 'なに が すき です か？', 'nani ga suki desu ka?', '¿Qué te gusta?', 'What do you like?', 'geemu', ['daijoubu', 'chikai']),
      D('panda', 'わたし は アニメ が すき です！', 'watashi wa anime ga suki desu!', '¡A mí me gusta el anime!', 'I like anime!', 'watashimo', ['ikura', 'sumimasen']),
      D('panda', 'この ラーメン、どう？', 'kono raamen, dou?', '¿Qué tal este ramen?', 'How\'s this ramen?', 'oishii', ['tooi', 'eigo']),
    ] },
];

// Mapa completo: 18 lugares de Japón. Las 6 primeras unidades son jugables en la v1.
export const PLACES = [
  { id: 'haneda', es: 'Aeropuerto de Haneda', en: 'Haneda Airport', tag: { es: 'Saludos', en: 'Greetings' } },
  { id: 'shibuya', es: 'Shibuya', en: 'Shibuya', tag: { es: 'Presentarte', en: 'Introductions' } },
  { id: 'asakusa', es: 'Asakusa · Senso-ji', en: 'Asakusa · Senso-ji', tag: { es: 'Sobrevivir', en: 'Survival' } },
  { id: 'konbini', es: 'Konbini de barrio', en: 'Local konbini', tag: { es: 'Comprar', en: 'Shopping' } },
  { id: 'shinjuku', es: 'Estación de Shinjuku', en: 'Shinjuku Station', tag: { es: 'Trenes', en: 'Trains' } },
  { id: 'akihabara', es: 'Akihabara', en: 'Akihabara', tag: { es: 'Gustos', en: 'Likes' } },
  { id: 'tokyotower', es: 'Torre de Tokio', en: 'Tokyo Tower', tag: { es: 'Horas y días', en: 'Time & days' } },
  { id: 'barrio', es: 'Tu barrio', en: 'Your neighbourhood', tag: { es: 'Vecinos', en: 'Neighbours' } },
  { id: 'trabajo', es: 'Oficina o colegio', en: 'Office or school', tag: { es: 'Trabajo', en: 'Work' } },
  { id: 'kamakura', es: 'Kamakura · Gran Buda', en: 'Kamakura · Great Buddha', tag: { es: 'El tiempo', en: 'Weather' } },
  { id: 'hakone', es: 'Hakone y el Fuji', en: 'Hakone & Mt Fuji', tag: { es: 'Onsen y hotel', en: 'Onsen & hotel' } },
  { id: 'kyoto', es: 'Kioto · Fushimi Inari', en: 'Kyoto · Fushimi Inari', tag: { es: 'Turismo', en: 'Sightseeing' } },
  { id: 'nara', es: 'Nara y sus ciervos', en: 'Nara\'s deer', tag: { es: 'Familia', en: 'Family' } },
  { id: 'osaka', es: 'Osaka · Dotonbori', en: 'Osaka · Dotonbori', tag: { es: 'Restaurantes', en: 'Restaurants' } },
  { id: 'hiroshima', es: 'Hiroshima y Miyajima', en: 'Hiroshima & Miyajima', tag: { es: 'Médico', en: 'Doctor' } },
  { id: 'kyushu', es: 'Kyushu · Fukuoka', en: 'Kyushu · Fukuoka', tag: { es: 'Viajar lejos', en: 'Long trips' } },
  { id: 'hokkaido', es: 'Hokkaido · Sapporo', en: 'Hokkaido · Sapporo', tag: { es: 'Invierno', en: 'Winter' } },
  { id: 'okinawa', es: 'Okinawa', en: 'Okinawa', tag: { es: 'Repaso final', en: 'Final review' } },
];

export const COUNTRIES = [
  { id: 'es', jp: 'スペイン', ro: 'supein', es: 'español/a', en: 'Spanish', label: { es: 'España', en: 'Spain' } },
  { id: 'gb', jp: 'イギリス', ro: 'igirisu', es: 'británico/a', en: 'British', label: { es: 'Reino Unido', en: 'United Kingdom' } },
  { id: 'us', jp: 'アメリカ', ro: 'amerika', es: 'estadounidense', en: 'American', label: { es: 'Estados Unidos', en: 'United States' } },
  { id: 'mx', jp: 'メキシコ', ro: 'mekishiko', es: 'mexicano/a', en: 'Mexican', label: { es: 'México', en: 'Mexico' } },
  { id: 'ar', jp: 'アルゼンチン', ro: 'aruzenchin', es: 'argentino/a', en: 'Argentinian', label: { es: 'Argentina', en: 'Argentina' } },
  { id: 'fr', jp: 'フランス', ro: 'furansu', es: 'francés/a', en: 'French', label: { es: 'Francia', en: 'France' } },
  { id: 'it', jp: 'イタリア', ro: 'itaria', es: 'italiano/a', en: 'Italian', label: { es: 'Italia', en: 'Italy' } },
  { id: 'de', jp: 'ドイツ', ro: 'doitsu', es: 'alemán/a', en: 'German', label: { es: 'Alemania', en: 'Germany' } },
];

export const JOBS = [
  { id: 'it', jp: 'アイティー の しごと です', ro: 'aitii no shigoto desu', c: ['アイティー の しごと だよ', 'aitii no shigoto da yo'],
    es: 'Trabajo en informática', en: 'I work in IT', label: { es: 'Informática', en: 'IT' } },
  { id: 'school', jp: 'しょうがっこう の せんせい です', ro: 'shougakkou no sensei desu', c: ['しょうがっこう の せんせい だよ', 'shougakkou no sensei da yo'],
    es: 'Soy profe de primaria', en: 'I\'m a primary school teacher', label: { es: 'Colegio (profe de primaria)', en: 'School (primary teacher)' } },
];

// Datos curiosos que suelta el Fuji.
export const TRIVIA = {
  es: [
    'El monte Fuji mide 3.776 m. ¡Y yo estoy en forma!',
    'En Japón no se deja propina. A veces hasta te persiguen para devolvértela.',
    'Hay más de 55.000 konbinis en Japón. Nunca pasarás hambre.',
    'En el tren no se habla por teléfono. Silencio total, como en una biblioteca.',
    'La estación de Shinjuku mueve unos 3 millones de personas al día.',
    'Los ciervos de Nara hacen reverencias si tú haces una primero.',
    'En casa y en algunos restaurantes te quitas los zapatos. ¡Calcetines sin agujeros!',
    'Las basuras se separan en muchos tipos. Cada barrio tiene su calendario.',
    'Se camina por la izquierda… salvo en Osaka, ¡donde las escaleras van por la derecha!',
    'いただきます se dice antes de comer, como un "¡que aproveche!".',
    'Los japoneses dicen "チーズ" (chiizu) para las fotos, igual que nosotros "patata".',
    'El tren bala (shinkansen) llega con menos de un minuto de retraso de media.',
  ],
  en: [
    'Mount Fuji is 3,776 m tall. And I\'m in great shape!',
    'There\'s no tipping in Japan. Sometimes they\'ll chase you to give it back.',
    'There are over 55,000 konbinis in Japan. You\'ll never go hungry.',
    'No phone calls on trains. Total silence, like a library.',
    'Shinjuku Station handles about 3 million people a day.',
    'Nara\'s deer bow back if you bow to them first.',
    'You take your shoes off at home and in some restaurants. No holey socks!',
    'Rubbish is sorted into many types, and each area has its own calendar.',
    'People walk on the left… except in Osaka, where escalators keep to the right!',
    'いただきます is said before eating, a bit like "bon appétit".',
    'Japanese people say "チーズ" (chiizu) for photos, just like "cheese".',
    'The shinkansen bullet train is, on average, less than a minute late.',
  ],
};
