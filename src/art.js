// Dibujos en SVG: el Fuji, sus complementos, los compañeros, el paisaje y los personajes.

// Estilo v2: contorno oscuro, cara en sombra, brillos, ojos con reflejo y animaciones (parpadeo, bote).
const SKIN = {
  classic: { a: '#5b8fe0', b: '#3f6fc4', line: '#1c2a55', hl: '#8fb6f2', snow: '#ffffff', ss: '#cfe0fa', cheek: '#ff8fab' },
  sunset: { a: '#f08d7e', b: '#c9607a', line: '#5a1f33', hl: '#ffc1b0', snow: '#ffe6cf', ss: '#f6caa8', cheek: '#ff5f86' },
  night: { a: '#4a58b0', b: '#2c3580', line: '#12163d', hl: '#7b88d8', snow: '#dfe6ff', ss: '#b7c3f0', cheek: '#c58cff' },
  autumn: { a: '#e0823f', b: '#b45726', line: '#4f2110', hl: '#f6b27a', snow: '#fff2db', ss: '#f0d6ae', cheek: '#ff7a5c' },
  sakura: { a: '#f2a7c3', b: '#d47a9e', line: '#6b2a47', hl: '#ffd3e3', snow: '#fff4f9', ss: '#f7d2e2', cheek: '#ff5f97' },
};
const INK = '#1c1c2e';

// Ojos redondos con reflejo (parpadean). r = tamaño.
const eyePair = (x1, x2, y, rx = 7, ry = 9, look = 0) => `<g class="blink">${[x1, x2].map((x) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${INK}"/><circle cx="${x + 2.5 + look}" cy="${y - ry * 0.45}" r="${rx * 0.42}" fill="#fff"/><circle cx="${x - 2 + look}" cy="${y + ry * 0.45}" r="${rx * 0.2}" fill="#fff"/>`).join('')}</g>`;
const smile = (cx, y, w = 10) => `<path d="M${cx - w} ${y}Q${cx} ${y} ${cx + w} ${y}Q${cx + w * 0.8} ${y + w * 1.2} ${cx} ${y + w * 1.2}Q${cx - w * 0.8} ${y + w * 1.2} ${cx - w} ${y}Z" fill="${INK}"/><path d="M${cx - w * 0.6} ${y + w * 0.8}Q${cx} ${y + w * 0.3} ${cx + w * 0.6} ${y + w * 0.8}Q${cx} ${y + w * 1.25} ${cx - w * 0.6} ${y + w * 0.8}Z" fill="#ff7b93"/>`;

let uid = 0;

// mood: happy | wink | cool | kawaii | cheer | sad | think | sleep
export function fujiSVG({ skin = 'classic', acc = 'none', comp = 'none', face = 'happy', mood = null, size = 200, cls = '' } = {}) {
  const p = SKIN[skin] || SKIN.classic;
  const m = mood || face;
  const L = p.line;
  const arc = (x, up = true) => `<path d="M${x - 7} ${up ? 105 : 101}q7 ${up ? -10 : 8} 14 0" stroke="${INK}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
  const eyes = {
    happy: eyePair(84, 116, 103),
    cheer: arc(84) + arc(116),
    wink: `<g class="blink"><ellipse cx="84" cy="103" rx="7" ry="9" fill="${INK}"/><circle cx="86.5" cy="99" r="3" fill="#fff"/></g>${arc(116)}`,
    cool: eyePair(84, 116, 103),
    kawaii: eyePair(84, 116, 102, 8.5, 10.5) + `<path d="M140 92l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff"/>`,
    sad: eyePair(84, 116, 105, 6, 7.5) + `<path d="M74 97l14-5M126 97l-14-5" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/><path d="M124 112q4 9 0 12q-5-3 0-12z" fill="#7cc6ff" stroke="#3d8fd1" stroke-width="1.2"/>`,
    think: eyePair(84, 116, 103, 7, 9, 2) + `<path d="M108 88l14-4" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`,
    sleep: arc(84, false) + arc(116, false),
  }[m] || '';
  const mouth = {
    happy: smile(100, 116, 9),
    wink: smile(100, 116, 9),
    cool: `<path d="M92 119q10 5 17-4" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    kawaii: `<path d="M93 116q3.5 5 7 0q3.5 5 7 0" stroke="${INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
    cheer: smile(100, 114, 12),
    sad: `<path d="M92 123q8-8 16 0" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    think: `<ellipse cx="100" cy="120" rx="4" ry="5" fill="${INK}"/>`,
    sleep: `<path d="M94 118h12" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><g class="zz" fill="#fff" stroke="${L}" stroke-width="1.5" font-weight="900" font-family="sans-serif"><text x="140" y="74" font-size="18">z</text><text x="152" y="58" font-size="13">z</text></g>`,
  }[m] || '';
  const blush = m === 'kawaii' || m === 'cheer' ? 0.95 : 0.7;
  const skinExtra = {
    night: '<g fill="#fff"><path d="M60 140l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z"/><circle cx="142" cy="132" r="1.6"/><circle cx="74" cy="126" r="1.2"/><circle cx="128" cy="150" r="1.6"/></g>',
    autumn: `<g fill="#ffcf5c" stroke="${L}" stroke-width="1.5" stroke-linejoin="round"><path d="M56 142l5-8 5 8-5 3z"/><path d="M136 134l5-8 5 8-5 3z"/></g>`,
    sakura: `<g fill="#fff" stroke="${L}" stroke-width="1.2">${[[60, 140, 4], [140, 146, 4], [128, 128, 3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`,
  }[skin] || '';
  const accs = {
    hachimaki: `<path d="M58 78Q100 70 142 78L146 90Q100 82 54 90Z" fill="#fff" stroke="${L}" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="82" r="6" fill="#e8412c" stroke="${L}" stroke-width="2"/><path d="M144 82l20-8-3 9 11 5-24 2z" fill="#fff" stroke="${L}" stroke-width="2.5" stroke-linejoin="round"/>`,
    shades: `<g><path d="M68 96q0-4 4-4h22q4 0 4 4v4q0 10-11 10h-8q-11 0-11-10z" fill="#16161f" stroke="${L}" stroke-width="2"/><path d="M102 96q0-4 4-4h22q4 0 4 4v4q0 10-11 10h-8q-11 0-11-10z" fill="#16161f" stroke="${L}" stroke-width="2"/><path d="M98 96h4" stroke="#16161f" stroke-width="4"/><path d="M74 97l9-1M108 97l9-1" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".7"/></g>`,
    winter: `<path d="M77 40Q78 6 100 6Q122 6 123 40Z" fill="#e8412c" stroke="${L}" stroke-width="3" stroke-linejoin="round"/><path d="M84 22q16-6 32 0" stroke="#fff" stroke-width="4" fill="none" opacity=".8"/><rect x="72" y="34" width="56" height="11" rx="5.5" fill="#fff" stroke="${L}" stroke-width="3"/><circle cx="100" cy="6" r="7" fill="#fff" stroke="${L}" stroke-width="2.5"/><path d="M36 132Q100 148 164 132L170 146Q100 164 30 146Z" fill="#e8412c" stroke="${L}" stroke-width="3" stroke-linejoin="round"/><path d="M128 148l6 24h13l-5-26z" fill="#c4321f" stroke="${L}" stroke-width="3" stroke-linejoin="round"/><path d="M136 160h9" stroke="#fff" stroke-width="3" opacity=".7"/>`,
    crown: `<path d="M78 34l4-24 10 12 8-17 8 17 10-12 4 24z" fill="#ffcc33" stroke="${L}" stroke-width="3" stroke-linejoin="round"/><path d="M82 30h36" stroke="#e0a400" stroke-width="3"/><circle cx="100" cy="22" r="3.5" fill="#e8412c" stroke="${L}" stroke-width="1.5"/><circle cx="88" cy="26" r="2.2" fill="#4fc3f7"/><circle cx="112" cy="26" r="2.2" fill="#4fc3f7"/>`,
    flower: `<g transform="translate(134 56)" stroke="${L}" stroke-width="2.5">${[0, 72, 144, 216, 288].map((a) => `<path transform="rotate(${a})" d="M0 0Q-12 -10 -6 -21L0 -17L6 -21Q12 -10 0 0Z" fill="#ff9fc2" stroke-linejoin="round"/>`).join('')}<circle r="4.5" fill="#ffe08a" stroke-width="2"/></g>`,
    phones: `<path d="M52 104Q50 46 100 44Q150 46 148 104" stroke="${L}" stroke-width="12" fill="none"/><path d="M52 104Q50 46 100 44Q150 46 148 104" stroke="#e8412c" stroke-width="6" fill="none"/><rect x="41" y="90" width="20" height="32" rx="9" fill="#2b2b3a" stroke="${L}" stroke-width="3"/><rect x="139" y="90" width="20" height="32" rx="9" fill="#2b2b3a" stroke="${L}" stroke-width="3"/><path d="M47 98v14M153 98v14" stroke="#e8412c" stroke-width="3" stroke-linecap="round"/>`,
    kasa: `<path d="M34 60Q72 40 100 4Q128 40 166 60Q100 78 34 60Z" fill="#e8c983" stroke="${L}" stroke-width="3.5" stroke-linejoin="round"/><path d="M100 8Q92 40 70 65M100 8Q108 40 130 65M100 8V69M58 51Q100 62 142 51M76 36Q100 43 124 36" stroke="#b98f45" stroke-width="2.2" fill="none"/>`,
    kabuto: `<path d="M80 26Q56 14 54 -8Q72 8 94 16ZM120 26Q144 14 146 -8Q128 8 106 16Z" fill="#ffcc33" stroke="${L}" stroke-width="3" stroke-linejoin="round"/><path d="M62 66Q62 14 100 12Q138 14 138 66Q100 52 62 66Z" fill="#9c1f2e" stroke="${L}" stroke-width="3.5" stroke-linejoin="round"/><path d="M62 66Q48 74 44 92L60 88Q62 78 70 72ZM138 66Q152 74 156 92L140 88Q138 78 130 72Z" fill="#7a1522" stroke="${L}" stroke-width="3" stroke-linejoin="round"/><path d="M58 70Q100 50 142 70L140 77Q100 60 60 77Z" fill="#ffcc33" stroke="${L}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="100" cy="36" r="8" fill="#ffcc33" stroke="${L}" stroke-width="2.5"/>`,
  }[acc] || '';
  const coolShades = m === 'cool' && acc !== 'shades' ? `<g><path d="M68 96q0-4 4-4h22q4 0 4 4v4q0 10-11 10h-8q-11 0-11-10z" fill="#16161f"/><path d="M102 96q0-4 4-4h22q4 0 4 4v4q0 10-11 10h-8q-11 0-11-10z" fill="#16161f"/><path d="M98 96h4" stroke="#16161f" stroke-width="4"/><path d="M74 97l9-1M108 97l9-1" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".7"/></g>` : '';
  return `<svg class="fuji ${cls}" viewBox="0 0 200 180" width="${size}" height="${size * 0.9}" aria-hidden="true">
  <ellipse cx="100" cy="174" rx="80" ry="6" fill="#000" opacity=".14"/>
  <g class="fbody">
  <ellipse cx="70" cy="167" rx="16" ry="8" fill="${p.b}" stroke="${L}" stroke-width="4"/><ellipse cx="130" cy="167" rx="16" ry="8" fill="${p.b}" stroke="${L}" stroke-width="4"/>
  <ellipse cx="37" cy="128" rx="9" ry="14" fill="${p.a}" stroke="${L}" stroke-width="4" transform="rotate(35 37 128)"/>
  <ellipse cx="163" cy="128" rx="9" ry="14" fill="${p.b}" stroke="${L}" stroke-width="4" transform="rotate(-35 163 128)"/>
  <path d="M84 28Q100 18 116 28L168 147Q176 165 156 165H44Q24 165 32 147Z" fill="${p.a}" stroke="${L}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M118 34L166 147Q172 161 156 161H128Q150 110 118 34Z" fill="${p.b}"/>
  <path d="M52 140Q60 120 70 112" stroke="${p.hl}" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M84 28Q100 18 116 28L134 68Q127 76 120 69Q115 82 107 71Q100 84 93 71Q85 82 80 69Q73 76 66 68Z" fill="${p.snow}" stroke="${L}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M90 32Q100 26 110 32" stroke="${p.ss}" stroke-width="4" fill="none" stroke-linecap="round"/>
  ${skinExtra}
  <ellipse cx="70" cy="118" rx="10" ry="6" fill="${p.cheek}" opacity="${blush}"/><ellipse cx="130" cy="118" rx="10" ry="6" fill="${p.cheek}" opacity="${blush}"/>
  ${eyes}${mouth}${accs}${coolShades}
  </g>
  ${comp !== 'none' ? `<g transform="translate(134 102) scale(.66)"><g class="comp">${companionSVG(comp)}</g></g>` : ''}
</svg>`;
}

// Compañeros (dibujados en un cuadro de 100x100).
export function companionSVG(c) {
  const O = '#4a3424';
  return {
    shiba: `<path d="M78 74q20-4 14-22q-4 10-14 12z" fill="#e39b4c" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>
      <ellipse cx="50" cy="78" rx="30" ry="20" fill="#e39b4c" stroke="${O}" stroke-width="3"/><ellipse cx="50" cy="84" rx="16" ry="12" fill="#fff6ea"/>
      <path d="M22 38l4-28 22 16zM78 38l-4-28-22 16z" fill="#e39b4c" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><path d="M28 30l2-12 10 8zM72 30l-2-12-10 8z" fill="#ffc9a8"/>
      <ellipse cx="50" cy="46" rx="30" ry="26" fill="#e39b4c" stroke="${O}" stroke-width="3"/>
      <path d="M26 54q24 28 48 0q-4 18-24 18t-24-18z" fill="#fff6ea"/><ellipse cx="36" cy="36" rx="5" ry="3" fill="#fff6ea"/><ellipse cx="64" cy="36" rx="5" ry="3" fill="#fff6ea"/>
      ${eyePair(39, 61, 46, 4, 5)}<ellipse cx="50" cy="56" rx="5" ry="3.5" fill="${INK}"/><path d="M45 61q5 5 10 0" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>
      <ellipse cx="30" cy="56" rx="5" ry="3" fill="#ff9bb3" opacity=".7"/><ellipse cx="70" cy="56" rx="5" ry="3" fill="#ff9bb3" opacity=".7"/>`,
    llama: `<g transform="translate(-1 6) scale(.74)">
      <rect x="34" y="96" width="10" height="28" rx="5" fill="#efe3d0" stroke="#5e4a38" stroke-width="2.5"/><rect x="50" y="98" width="10" height="26" rx="5" fill="#e3d4bd" stroke="#5e4a38" stroke-width="2.5"/>
      <rect x="68" y="98" width="10" height="26" rx="5" fill="#e3d4bd" stroke="#5e4a38" stroke-width="2.5"/><rect x="84" y="96" width="10" height="28" rx="5" fill="#efe3d0" stroke="#5e4a38" stroke-width="2.5"/>
      <g fill="#5e4a38"><circle cx="20" cy="84" r="9.5"/><circle cx="40" cy="84" r="20.5"/><circle cx="58" cy="79" r="22.5"/><circle cx="78" cy="84" r="20.5"/><circle cx="30" cy="96" r="16.5"/><circle cx="52" cy="98" r="18.5"/><circle cx="72" cy="98" r="18.5"/><rect x="73.5" y="26.5" width="27" height="63" rx="13.5"/><ellipse cx="87" cy="34" rx="22.5" ry="19.5"/><circle cx="79" cy="17" r="9.5"/><circle cx="87" cy="13" r="10.5"/><circle cx="95" cy="17" r="9.5"/><ellipse cx="72" cy="12" rx="6.5" ry="12.5" transform="rotate(-20 72 12)"/><ellipse cx="102" cy="12" rx="6.5" ry="12.5" transform="rotate(20 102 12)"/></g>
      <g fill="#f8f0e3"><circle cx="20" cy="84" r="7"/><circle cx="40" cy="84" r="18"/><circle cx="58" cy="79" r="20"/><circle cx="78" cy="84" r="18"/><circle cx="30" cy="96" r="14"/><circle cx="52" cy="98" r="16"/><circle cx="72" cy="98" r="16"/><rect x="76" y="29" width="22" height="60" rx="11"/><ellipse cx="87" cy="34" rx="20" ry="17"/><circle cx="79" cy="17" r="7"/><circle cx="87" cy="13" r="8"/><circle cx="95" cy="17" r="7"/><ellipse cx="72" cy="12" rx="4" ry="10" transform="rotate(-20 72 12)"/><ellipse cx="102" cy="12" rx="4" ry="10" transform="rotate(20 102 12)"/></g>
      <ellipse cx="72" cy="13" rx="1.8" ry="6" fill="#ffb3c6" transform="rotate(-20 72 13)"/><ellipse cx="102" cy="13" rx="1.8" ry="6" fill="#ffb3c6" transform="rotate(20 102 13)"/>
      <path d="M44 76Q52 70 60 74M62 90Q70 86 78 90" stroke="#e6d6bf" stroke-width="3" fill="none" stroke-linecap="round"/>
      <ellipse cx="87" cy="44" rx="11" ry="7.5" fill="#fffaf2" stroke="#5e4a38" stroke-width="2"/>
      <path d="M84 42Q87 44 90 42M87 44V47M84 48Q87 50 90 48" stroke="#5e4a38" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      ${eyePair(80, 94, 33, 3.5, 4.5)}<path d="M76 29l-3-2M98 29l3-2" stroke="${INK}" stroke-width="1.5" stroke-linecap="round"/>
      <ellipse cx="74" cy="40" rx="3.5" ry="2" fill="#ff9bb3" opacity=".8"/><ellipse cx="100" cy="40" rx="3.5" ry="2" fill="#ff9bb3" opacity=".8"/>
      <rect x="72" y="58" width="30" height="10" rx="5" fill="#8e1b2e" stroke="#4d0d18" stroke-width="2"/>
      <path d="M78 66L74 84L82 82L84 66Z" fill="#8e1b2e" stroke="#4d0d18" stroke-width="2" stroke-linejoin="round"/><path d="M75 84v4M78 83v4M81 82v4" stroke="#8e1b2e" stroke-width="1.6" stroke-linecap="round"/></g>`,
    crane: `<g stroke="#5b6b7a" stroke-width="2.5" stroke-linejoin="round">
      <path d="M50 52L20 10L44 66Z" fill="#ffffff"/><path d="M50 52L84 14L58 66Z" fill="#e3e9f0"/>
      <path d="M36 68L12 38L18 35L44 64Z" fill="#ffffff"/><path d="M12 38L4 44L14 41Z" fill="#e8412c"/>
      <path d="M64 66L92 40L95 46L68 72Z" fill="#eef2f6"/>
      <path d="M30 70L50 54L70 70L50 84Z" fill="#f4f7fa"/><path d="M50 54L50 84L30 70Z" fill="#dfe6ee"/></g>`,
    maneki: `<rect x="70" y="16" width="18" height="34" rx="9" fill="#fff" stroke="#5b4a40" stroke-width="3"/><path d="M73 22h12" stroke="#ffb3c6" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="48" cy="80" rx="30" ry="20" fill="#fff" stroke="#5b4a40" stroke-width="3"/>
      <path d="M22 32l2-24 18 14zM74 32l-2-24-18 14z" fill="#fff" stroke="#5b4a40" stroke-width="3" stroke-linejoin="round"/><path d="M27 24l1-10 8 7zM69 24l-1-10-8 7z" fill="#ffb3c6"/>
      <ellipse cx="48" cy="44" rx="30" ry="26" fill="#fff" stroke="#5b4a40" stroke-width="3"/>
      <path d="M30 26q6-8 14-6q-4 6-14 6z" fill="#ff9a3c"/><circle cx="66" cy="62" r="6" fill="#333" opacity=".85"/>
      ${eyePair(38, 58, 44, 4, 5)}<path d="M44 53l4 3 4-3" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M48 56v3" stroke="${INK}" stroke-width="2"/>
      <path d="M18 48h10M18 54h10M68 48h10M68 54h10" stroke="#9a8a80" stroke-width="1.5"/>
      <path d="M24 66q24 8 48 0" stroke="#e8412c" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="48" cy="74" r="6.5" fill="#ffcc33" stroke="#b8860b" stroke-width="2"/><path d="M45 74h6" stroke="#b8860b" stroke-width="1.5"/>`,
    tanuki: `<path d="M78 82q22 4 16-16q-8 10-16 8z" fill="#8b5e3c" stroke="#3a2414" stroke-width="3" stroke-linejoin="round"/><path d="M88 74l6-6" stroke="#3a2414" stroke-width="3"/>
      <ellipse cx="50" cy="80" rx="30" ry="19" fill="#8b5e3c" stroke="#3a2414" stroke-width="3"/><ellipse cx="50" cy="84" rx="18" ry="13" fill="#f3e2cc"/>
      <circle cx="25" cy="24" r="10" fill="#5b3a22" stroke="#3a2414" stroke-width="3"/><circle cx="75" cy="24" r="10" fill="#5b3a22" stroke="#3a2414" stroke-width="3"/>
      <ellipse cx="50" cy="46" rx="31" ry="27" fill="#8b5e3c" stroke="#3a2414" stroke-width="3"/>
      <path d="M50 18q-8-14 4-16q2 8-4 16z" fill="#6fbf4a" stroke="#2f6b1f" stroke-width="2"/>
      <path d="M24 46q12-12 22 0q-10 10-22 0zM54 46q10-12 22 0q-12 10-22 0z" fill="#3a2414"/>
      ${eyePair(37, 63, 45, 4, 4.5)}<ellipse cx="50" cy="60" rx="13" ry="9" fill="#f3e2cc"/><ellipse cx="50" cy="56" rx="4" ry="3" fill="${INK}"/><path d="M46 62q4 3 8 0" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>`,
  }[c] || '';
}

// Estación automática según el mes (hemisferio norte).
export function seasonNow() { const m = new Date().getMonth(); return m <= 1 || m === 11 ? 'winter' : m <= 4 ? 'spring' : m <= 7 ? 'summer' : 'autumn'; }

const SKY = {
  spring: ['#bfe6ff', '#ffe4ef'], summer: ['#7fd0ff', '#d9f3ff'], autumn: ['#ffd6a5', '#ffeedd'], winter: ['#cfe0f5', '#f4f8ff'],
};
const GROUND = { spring: ['#8fd16a', '#6fb54d'], summer: ['#5fbf4a', '#47a23a'], autumn: ['#d9a441', '#b9792b'], winter: ['#f4f8ff', '#dbe6f5'] };

// Paisaje del inicio: estación + detalles que se desbloquean con el nivel + el Fuji del usuario.
export const skyTop = (season, dark) => (dark ? '#1b2350' : SKY[season][0]);
export function sceneSVG({ season, lvl, look, dark = false, mood = 'happy', fit = 'slice' }) {
  const [s1, s2] = dark ? ['#1b2350', '#3a3f78'] : SKY[season];
  const [g1, g2] = dark ? ['#2d4a3a', '#22382c'] : GROUND[season];
  const has = (n) => lvl >= n;
  const parts = [];
  parts.push(`<rect width="400" height="260" fill="url(#sky)"/>`);
  parts.push(dark ? '<circle cx="330" cy="50" r="22" fill="#fff6d6"/><g fill="#fff" opacity=".8"><circle cx="60" cy="40" r="1.5"/><circle cx="120" cy="25" r="1"/><circle cx="250" cy="35" r="1.4"/><circle cx="380" cy="90" r="1"/><circle cx="200" cy="60" r="1"/></g>'
    : '<circle cx="330" cy="54" r="26" fill="#fff3b0" opacity=".9"/><g fill="#fff" opacity=".85"><ellipse cx="80" cy="60" rx="34" ry="12"/><ellipse cx="104" cy="52" rx="22" ry="12"/><ellipse cx="270" cy="90" rx="28" ry="9"/></g>');
  parts.push(`<path d="M0 200q100-40 200-10t200-20v90H0z" fill="${g1}"/>`);
  if (has(3)) parts.push('<g transform="translate(40 150)"><rect x="6" y="10" width="6" height="44" fill="#d63a26"/><rect x="40" y="10" width="6" height="44" fill="#d63a26"/><path d="M-4 6q30-8 60 0v6q-30-6-60 0z" fill="#222"/><rect x="0" y="16" width="52" height="5" fill="#d63a26"/></g>');
  if (has(5)) parts.push('<g transform="translate(330 150)"><rect x="-3" y="10" width="7" height="48" fill="#6b4226"/><circle cx="0" cy="4" r="22" fill="#ffb7cf"/><circle cx="-16" cy="14" r="14" fill="#ffc8da"/><circle cx="16" cy="14" r="14" fill="#ffa9c6"/></g>');
  if (has(7)) parts.push('<g transform="translate(270 176)"><rect x="0" y="12" width="40" height="24" fill="#f3e6cf"/><path d="M-6 14l26-16 26 16z" fill="#4b4f6b"/><rect x="16" y="22" width="9" height="14" fill="#8a5a33"/></g>');
  if (has(10)) parts.push('<g transform="translate(96 120)" fill="#b2392b"><rect x="8" y="58" width="16" height="22"/><path d="M-2 60h36l-6-8H4z"/><rect x="10" y="36" width="12" height="16"/><path d="M0 38h32l-6-8H6z"/><rect x="12" y="16" width="8" height="14"/><path d="M2 18h28l-6-8H8z"/><rect x="15" y="0" width="2" height="12"/></g>');
  if (has(13)) parts.push('<g><path d="M150 214q50 14 100 0" stroke="#333" stroke-width="1.5" fill="none"/>' + [165, 190, 215, 238].map((x) => `<ellipse cx="${x}" cy="${222 - Math.abs(200 - x) / 8}" rx="6" ry="8" fill="#e8412c"/>`).join('') + '</g>');
  parts.push(`<path d="M0 226q120-26 260-6t140 0v40H0z" fill="${g2}"/>`);
  if (has(16)) parts.push('<g transform="translate(0 228)"><path d="M0 14q200-18 400 0v18H0z" fill="#7cc6f2"/><path d="M150 12q30-22 60 0" stroke="#d63a26" stroke-width="6" fill="none"/></g>');
  if (has(20)) parts.push('<g transform="translate(-20 238)"><rect x="0" y="0" width="150" height="14" rx="7" fill="#fff"/><path d="M150 0q22 2 30 14h-30z" fill="#fff"/><rect x="0" y="5" width="168" height="3" fill="#1d6fd1"/></g>');
  const fx = { spring: '<g fill="#ffc0d6">' + [[40, 90], [150, 40], [230, 120], [360, 140], [300, 30]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="4" ry="2.5" transform="rotate(30 ${x} ${y})"/>`).join('') + '</g>',
    autumn: '<g fill="#e5642b">' + [[50, 100], [180, 40], [240, 130], [350, 120]].map(([x, y]) => `<path d="M${x} ${y}l4-6 4 6-4 3z"/>`).join('') + '</g>',
    winter: '<g fill="#fff">' + [[30, 50], [90, 120], [160, 30], [220, 90], [300, 140], [370, 60], [260, 20]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4"/>`).join('') + '</g>',
    summer: '' }[season];
  parts.push(fx);
  return `<svg class="scene" viewBox="0 0 400 260" preserveAspectRatio="xMidYMax ${fit}" aria-hidden="true"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s1}"/><stop offset="1" stop-color="${s2}"/></linearGradient></defs>${parts.join('')}<g transform="translate(110 60)">${fujiSVG({ ...look, mood, size: 180 }).replace('<svg', '<svg x="0" y="0"')}</g></svg>`;
}

// Personajes animales de las lecciones (100x100).
export function npcSVG(kind, size = 72) {
  const O = '#3a2a20';
  const body = {
    tanuki: companionSVG('tanuki'),
    shiba: companionSVG('shiba'),
    pengin: `<ellipse cx="36" cy="94" rx="11" ry="5" fill="#f5a623" stroke="${O}" stroke-width="2.5"/><ellipse cx="64" cy="94" rx="11" ry="5" fill="#f5a623" stroke="${O}" stroke-width="2.5"/>
      <path d="M18 58Q4 70 10 84Q20 82 24 70ZM82 58Q96 70 90 84Q80 82 76 70Z" fill="#2f3c55" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M50 6Q84 8 82 56Q82 94 50 94Q18 94 18 56Q16 8 50 6Z" fill="#3b4a63" stroke="${O}" stroke-width="3"/>
      <path d="M50 30Q58 20 68 26Q76 32 72 46Q76 88 50 88Q24 88 28 46Q24 32 32 26Q42 20 50 30Z" fill="#fff"/>
      ${eyePair(39, 61, 38, 4.5, 5.5)}<path d="M42 48Q50 43 58 48Q50 58 42 48Z" fill="#f5a623" stroke="${O}" stroke-width="2" stroke-linejoin="round"/>
      <ellipse cx="32" cy="49" rx="5" ry="3" fill="#ff9bb3" opacity=".8"/><ellipse cx="68" cy="49" rx="5" ry="3" fill="#ff9bb3" opacity=".8"/>
      <path d="M38 60l12 4 12-4-2 8-10-3-10 3z" fill="#fff" stroke="${O}" stroke-width="2" stroke-linejoin="round"/><path d="M47 63h6l3 16-6 7-6-7z" fill="#8e1b2e" stroke="${O}" stroke-width="2" stroke-linejoin="round"/>`,
    kaeru: `<ellipse cx="24" cy="90" rx="13" ry="6" fill="#5fb343" stroke="${O}" stroke-width="3"/><ellipse cx="70" cy="90" rx="13" ry="6" fill="#5fb343" stroke="${O}" stroke-width="3"/>
      <path d="M86 88V20" stroke="${O}" stroke-width="6" stroke-linecap="round"/><path d="M86 88V20" stroke="#4d9a35" stroke-width="3" stroke-linecap="round"/>
      <path d="M12 26Q24 2 54 2Q88 0 98 24Q84 18 72 25Q58 17 42 25Q28 18 12 26Z" fill="#3f9b57" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><path d="M54 4Q50 14 42 23M56 4Q64 12 72 23" stroke="#2c7a42" stroke-width="2" fill="none"/>
      <circle cx="30" cy="42" r="12" fill="#7ccf5b" stroke="${O}" stroke-width="3"/><circle cx="64" cy="42" r="12" fill="#7ccf5b" stroke="${O}" stroke-width="3"/>
      <path d="M47 44Q82 44 80 70Q78 92 47 92Q16 92 14 70Q12 44 47 44Z" fill="#7ccf5b" stroke="${O}" stroke-width="3"/><path d="M47 76Q66 76 62 90Q47 93 32 90Q28 76 47 76Z" fill="#e6f7d4"/>
      <circle cx="30" cy="43" r="9" fill="#7ccf5b"/><circle cx="64" cy="43" r="9" fill="#7ccf5b"/><circle cx="30" cy="42" r="8" fill="#fff"/><circle cx="64" cy="42" r="8" fill="#fff"/>
      ${eyePair(30, 64, 42, 5, 6)}<path d="M28 62Q47 76 66 62" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>
      <ellipse cx="23" cy="62" rx="5" ry="3" fill="#ff9bb3" opacity=".85"/><ellipse cx="71" cy="62" rx="5" ry="3" fill="#ff9bb3" opacity=".85"/>`,
    kitsune: `<path d="M14 34l8-30 24 20zM86 34l-8-30-24 20z" fill="#f08a24" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><path d="M22 26l3-14 10 9zM78 26l-3-14-10 9z" fill="#3a2a20"/>
      <path d="M50 88Q14 86 16 52Q18 24 50 22Q82 24 84 52Q86 86 50 88Z" fill="#f08a24" stroke="${O}" stroke-width="3"/>
      <path d="M18 56q12 30 32 30t32-30q-12 10-32 10t-32-10z" fill="#fff"/>
      <path d="M33 47q5-7 10 0M57 47q5-7 10 0" stroke="${INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <ellipse cx="50" cy="62" rx="5" ry="3.5" fill="${INK}"/><path d="M45 68q5 4 10 0" stroke="${INK}" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <ellipse cx="28" cy="58" rx="5" ry="3" fill="#ff9bb3" opacity=".8"/><ellipse cx="72" cy="58" rx="5" ry="3" fill="#ff9bb3" opacity=".8"/>`,
    fukurou: `<path d="M18 20l14 18M82 20l-14 18" stroke="${O}" stroke-width="10" stroke-linecap="round"/><path d="M18 20l14 18M82 20l-14 18" stroke="#7d6a58" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="50" cy="56" rx="34" ry="38" fill="#7d6a58" stroke="${O}" stroke-width="3"/>
      <path d="M16 60q-4 20 10 28M84 60q4 20-10 28" stroke="#5e4e40" stroke-width="6" fill="none" stroke-linecap="round"/>
      <ellipse cx="50" cy="76" rx="20" ry="15" fill="#c9b49c"/><path d="M40 72l4 3 4-3M52 72l4 3 4-3M46 80l4 3 4-3" stroke="#a8927a" stroke-width="2" fill="none"/>
      <circle cx="35" cy="45" r="14" fill="#fff" stroke="${O}" stroke-width="2.5"/><circle cx="65" cy="45" r="14" fill="#fff" stroke="${O}" stroke-width="2.5"/>
      ${eyePair(35, 65, 45, 6.5, 7)}<path d="M45 56l5 9 5-9z" fill="#f2b33d" stroke="#b37a12" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="35" cy="45" r="17" fill="none" stroke="#3a2a20" stroke-width="2.5"/><circle cx="65" cy="45" r="17" fill="none" stroke="#3a2a20" stroke-width="2.5"/><path d="M52 45h-4" stroke="#3a2a20" stroke-width="2.5"/>`,
    neko: `<path d="M18 34l4-28 22 16zM82 34l-4-28-22 16z" fill="#f2b880" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><path d="M24 26l2-12 10 8zM76 26l-2-12-10 8z" fill="#ffb3c6"/>
      <rect x="28" y="74" width="44" height="22" rx="8" fill="#2e8b57" stroke="${O}" stroke-width="3"/><rect x="40" y="80" width="20" height="8" rx="2" fill="#fff" opacity=".85"/>
      <ellipse cx="50" cy="50" rx="33" ry="29" fill="#f2b880" stroke="${O}" stroke-width="3"/>
      <path d="M38 26l4 10M50 24v11M62 26l-4 10" stroke="#d98a4a" stroke-width="4" stroke-linecap="round"/>
      ${eyePair(38, 62, 50, 4.5, 5.5)}<path d="M46 59l4 3 4-3" stroke="${INK}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M14 56h14M14 62h14M72 56h14M72 62h14" stroke="#b57b4b" stroke-width="1.8"/>
      <ellipse cx="30" cy="62" rx="5" ry="3" fill="#ff9bb3" opacity=".8"/><ellipse cx="70" cy="62" rx="5" ry="3" fill="#ff9bb3" opacity=".8"/>`,
    usagi: `<rect x="28" y="0" width="15" height="42" rx="7.5" fill="#f2f2f8" stroke="${O}" stroke-width="3"/><rect x="57" y="0" width="15" height="42" rx="7.5" fill="#f2f2f8" stroke="${O}" stroke-width="3"/>
      <rect x="32" y="6" width="7" height="30" rx="3.5" fill="#ffc6d6"/><rect x="61" y="6" width="7" height="30" rx="3.5" fill="#ffc6d6"/>
      <ellipse cx="50" cy="60" rx="32" ry="30" fill="#f2f2f8" stroke="${O}" stroke-width="3"/>
      <path d="M26 40h48l-4-14H30z" fill="#1d3b7a" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><rect x="22" y="38" width="56" height="7" rx="3.5" fill="#142b5c" stroke="${O}" stroke-width="2.5"/><circle cx="50" cy="32" r="4" fill="#ffcc33" stroke="#b8860b" stroke-width="1.5"/>
      ${eyePair(39, 61, 60, 4.5, 5.5)}<path d="M47 70q3 3 6 0" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/><ellipse cx="50" cy="67" rx="3" ry="2" fill="#ff8fab"/>
      <ellipse cx="31" cy="70" rx="5" ry="3" fill="#ffb3c6"/><ellipse cx="69" cy="70" rx="5" ry="3" fill="#ffb3c6"/>`,
    panda: `<circle cx="22" cy="24" r="13" fill="#222" stroke="${O}" stroke-width="2"/><circle cx="78" cy="24" r="13" fill="#222" stroke="${O}" stroke-width="2"/>
      <ellipse cx="50" cy="54" rx="36" ry="33" fill="#fafafa" stroke="${O}" stroke-width="3"/>
      <ellipse cx="35" cy="52" rx="10" ry="12" fill="#222" transform="rotate(-22 35 52)"/><ellipse cx="65" cy="52" rx="10" ry="12" fill="#222" transform="rotate(22 65 52)"/>
      <g class="blink"><circle cx="36" cy="51" r="4" fill="#fff"/><circle cx="64" cy="51" r="4" fill="#fff"/><circle cx="37" cy="51" r="2.2" fill="${INK}"/><circle cx="63" cy="51" r="2.2" fill="${INK}"/></g>
      <ellipse cx="50" cy="66" rx="6" ry="4" fill="#222"/><path d="M45 72q5 4 10 0" stroke="#222" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <path d="M18 34q32-18 64 0" stroke="#e8412c" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="50" cy="25" r="5" fill="#fff" stroke="#e8412c" stroke-width="2"/><circle cx="50" cy="25" r="2" fill="#e8412c"/>
      <ellipse cx="26" cy="66" rx="5" ry="3" fill="#ff9bb3" opacity=".8"/><ellipse cx="74" cy="66" rx="5" ry="3" fill="#ff9bb3" opacity=".8"/>`,
    kame: `<ellipse cx="26" cy="86" rx="9" ry="7" fill="#8fd48a" stroke="${O}" stroke-width="3"/><ellipse cx="74" cy="86" rx="9" ry="7" fill="#8fd48a" stroke="${O}" stroke-width="3"/>
      <path d="M12 78Q12 40 50 40Q88 40 88 78Z" fill="#3f9b57" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M36 46l-6 30M64 46l6 30M22 62h56" stroke="#2c7a42" stroke-width="3" fill="none"/>
      <rect x="10" y="74" width="80" height="10" rx="5" fill="#f2d27a" stroke="${O}" stroke-width="3"/>
      <ellipse cx="50" cy="34" rx="22" ry="20" fill="#8fd48a" stroke="${O}" stroke-width="3"/>
      ${eyePair(42, 58, 32, 4, 5)}<path d="M45 42q5 4 10 0" stroke="${INK}" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <ellipse cx="35" cy="40" rx="4" ry="2.5" fill="#ff9bb3" opacity=".8"/><ellipse cx="65" cy="40" rx="4" ry="2.5" fill="#ff9bb3" opacity=".8"/>
      <circle cx="50" cy="60" r="11" fill="#fff" stroke="${O}" stroke-width="2.5"/><path d="M50 53v7l5 3" stroke="${INK}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
  }[kind] || '';
  return `<svg class="npc" viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true">${body}</svg>`;
}

// Iconos sencillos para cada lugar del mapa.
export const PLACE_ICON = {
  haneda: '✈️', shibuya: '🚦', asakusa: '⛩️', konbini: '🏪', shinjuku: '🚉', akihabara: '🎮', tokyotower: '🗼', barrio: '🏘️',
  trabajo: '🏫', kamakura: '🧘', hakone: '♨️', kyoto: '⛩️', nara: '🦌', osaka: '🍜', hiroshima: '🏥', kyushu: '⛴️', hokkaido: '❄️', okinawa: '🏝️',
};
