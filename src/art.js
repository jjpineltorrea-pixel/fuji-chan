// Dibujos en SVG: el Fuji, sus complementos, los compañeros, el paisaje y los personajes.

const SKIN = {
  classic: { a: '#6aa1ea', b: '#3d6fc4', snow: '#ffffff', cheek: '#ff9bb3' },
  sunset: { a: '#f08d7e', b: '#b84d74', snow: '#ffe6cf', cheek: '#ff6f8f' },
  night: { a: '#4250a0', b: '#1f2763', snow: '#dfe6ff', cheek: '#c58cff' },
  autumn: { a: '#d9773b', b: '#9b3d1c', snow: '#fff2db', cheek: '#ff8a6b' },
  sakura: { a: '#f2a7c3', b: '#c9668f', snow: '#fff4f9', cheek: '#ff6fa3' },
};

let uid = 0;

// mood: happy | wink | cool | kawaii | cheer | sad | think | sleep
export function fujiSVG({ skin = 'classic', acc = 'none', comp = 'none', face = 'happy', mood = null, size = 200, cls = '' } = {}) {
  const p = SKIN[skin] || SKIN.classic;
  const id = `f${++uid}`;
  const m = mood || face;
  const eyes = {
    happy: '<path d="M78 104q6-7 12 0M110 104q6-7 12 0" stroke="#22223a" stroke-width="4" fill="none" stroke-linecap="round"/>',
    cheer: '<path d="M77 102q7-9 14 0M109 102q7-9 14 0" stroke="#22223a" stroke-width="4.5" fill="none" stroke-linecap="round"/>',
    wink: '<circle cx="84" cy="102" r="5" fill="#22223a"/><circle cx="86" cy="100" r="1.6" fill="#fff"/><path d="M110 103q6-6 12 0" stroke="#22223a" stroke-width="4" fill="none" stroke-linecap="round"/>',
    cool: '<circle cx="84" cy="102" r="5" fill="#22223a"/><circle cx="116" cy="102" r="5" fill="#22223a"/>',
    kawaii: '<circle cx="84" cy="102" r="7" fill="#22223a"/><circle cx="116" cy="102" r="7" fill="#22223a"/><circle cx="86.5" cy="99" r="2.6" fill="#fff"/><circle cx="118.5" cy="99" r="2.6" fill="#fff"/><circle cx="82" cy="105" r="1.2" fill="#fff"/><circle cx="114" cy="105" r="1.2" fill="#fff"/>',
    sad: '<path d="M78 100q6 5 12 2M110 102q6 3 12-2" stroke="#22223a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M123 108q3 8 0 10q-4-2 0-10z" fill="#7cc6ff"/>',
    think: '<circle cx="84" cy="102" r="5" fill="#22223a"/><circle cx="116" cy="100" r="5" fill="#22223a"/><path d="M108 90l14-3" stroke="#22223a" stroke-width="3" stroke-linecap="round"/>',
    sleep: '<path d="M78 103q6 4 12 0M110 103q6 4 12 0" stroke="#22223a" stroke-width="4" fill="none" stroke-linecap="round"/>',
  }[m] || '';
  const mouth = {
    happy: '<path d="M92 114q8 8 16 0" stroke="#22223a" stroke-width="4" fill="none" stroke-linecap="round"/>',
    wink: '<path d="M92 114q8 8 16 0" stroke="#22223a" stroke-width="4" fill="none" stroke-linecap="round"/>',
    cool: '<path d="M93 116q9 4 15-3" stroke="#22223a" stroke-width="4" fill="none" stroke-linecap="round"/>',
    kawaii: '<path d="M94 113q3 4 6 0q3 4 6 0" stroke="#22223a" stroke-width="3" fill="none" stroke-linecap="round"/>',
    cheer: '<path d="M89 112q11 0 22 0q-2 14-11 14q-9 0-11-14z" fill="#22223a"/><path d="M94 121q6-5 12 0q-6 5-12 0z" fill="#ff7b93"/>',
    sad: '<path d="M93 120q7-7 14 0" stroke="#22223a" stroke-width="4" fill="none" stroke-linecap="round"/>',
    think: '<circle cx="100" cy="118" r="4" fill="#22223a"/>',
    sleep: '<path d="M95 116h10" stroke="#22223a" stroke-width="4" stroke-linecap="round"/><text x="132" y="70" font-size="16" font-weight="800" fill="#fff">z</text><text x="142" y="56" font-size="12" font-weight="800" fill="#fff">z</text>',
  }[m] || '';
  const blush = m === 'kawaii' || m === 'cheer' ? 0.9 : 0.55;
  const skinExtra = {
    night: '<g fill="#fff"><circle cx="60" cy="140" r="1.6"/><circle cx="140" cy="132" r="1.3"/><circle cx="72" cy="122" r="1"/><circle cx="128" cy="150" r="1.4"/></g>',
    autumn: '<g fill="#ffcf5c"><path d="M58 142l4-6 4 6-4 2z"/><path d="M136 136l4-6 4 6-4 2z"/></g>',
    sakura: '<g fill="#fff"><circle cx="62" cy="140" r="3"/><circle cx="140" cy="146" r="3"/><circle cx="130" cy="128" r="2"/></g>',
  }[skin] || '';
  const accs = {
    hachimaki: '<path d="M52 82q48-14 96 0l-2 10q-46-13-92 0z" fill="#fff"/><circle cx="100" cy="82" r="7" fill="#e8412c"/><path d="M146 84l18-6-4 10 10 4-22 0z" fill="#fff" stroke="#e5e5e5"/>',
    shades: '<g><rect x="70" y="93" width="26" height="16" rx="7" fill="#16161f"/><rect x="104" y="93" width="26" height="16" rx="7" fill="#16161f"/><path d="M96 99h8" stroke="#16161f" stroke-width="4"/><path d="M74 97l8-1" stroke="#fff" stroke-width="2" opacity=".6"/></g>',
    winter: '<path d="M78 34q22-26 44 0z" fill="#e8412c"/><rect x="74" y="31" width="52" height="9" rx="4.5" fill="#fff"/><circle cx="100" cy="14" r="7" fill="#fff"/><path d="M40 150q60 16 120 0v12q-60 14-120 0z" fill="#e8412c"/><path d="M128 156l8 22h12l-6-24z" fill="#c4321f"/>',
    crown: '<path d="M80 36l4-20 9 12 7-16 7 16 9-12 4 20z" fill="#ffcc33" stroke="#e0a400" stroke-width="2"/><circle cx="100" cy="18" r="3" fill="#e8412c"/>',
  }[acc] || '';
  const coolShades = m === 'cool' && acc !== 'shades' ? accs.shades || '' : '';
  return `<svg class="fuji ${cls}" viewBox="0 0 200 180" width="${size}" height="${size * 0.9}" aria-hidden="true">
  <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.a}"/><stop offset="1" stop-color="${p.b}"/></linearGradient></defs>
  <ellipse cx="100" cy="172" rx="78" ry="7" fill="#000" opacity=".12"/>
  <path d="M86 30q14-8 28 0l64 128q4 12-10 12H32q-14 0-10-12z" fill="url(#${id})"/>
  <path d="M86 30q14-8 28 0l20 42q-7 7-13 0q-6 8-12 1q-6 8-12 0q-6 7-12-1q-7 6-13 0z" fill="${p.snow}"/>
  ${skinExtra}
  <ellipse cx="72" cy="114" rx="9" ry="5" fill="${p.cheek}" opacity="${blush}"/><ellipse cx="128" cy="114" rx="9" ry="5" fill="${p.cheek}" opacity="${blush}"/>
  ${eyes}${mouth}${accs}${coolShades}
  ${comp !== 'none' ? `<g transform="translate(150 118) scale(.55)">${companionSVG(comp)}</g>` : ''}
</svg>`;
}

export function companionSVG(c) {
  return {
    shiba: '<ellipse cx="50" cy="70" rx="34" ry="26" fill="#e39b4c"/><path d="M22 40l8-26 18 18zM78 40l-8-26-18 18z" fill="#e39b4c"/><circle cx="50" cy="48" r="30" fill="#e39b4c"/><path d="M28 56q22 26 44 0q-4 18-22 18q-18 0-22-18z" fill="#fff6ea"/><circle cx="39" cy="46" r="4" fill="#222"/><circle cx="61" cy="46" r="4" fill="#222"/><ellipse cx="50" cy="56" rx="5" ry="3.5" fill="#222"/><path d="M46 62q4 4 8 0" stroke="#222" stroke-width="2" fill="none"/>',
    llama: '<rect x="38" y="10" width="24" height="60" rx="12" fill="#fbf6ee"/><path d="M38 14l-4-14 10 8zM62 14l4-14-10 8z" fill="#fbf6ee"/><ellipse cx="50" cy="82" rx="34" ry="18" fill="#fbf6ee"/><circle cx="44" cy="26" r="3.5" fill="#222"/><circle cx="56" cy="26" r="3.5" fill="#222"/><ellipse cx="50" cy="38" rx="8" ry="6" fill="#f0d9c4"/><path d="M47 40q3 3 6 0" stroke="#222" stroke-width="2" fill="none"/><path d="M36 54h28" stroke="#8e1b2e" stroke-width="6"/><circle cx="50" cy="60" r="4" fill="#ffcc33"/>',
    crane: '<path d="M10 70l40-50 40 50z" fill="#f2f2f2" stroke="#cfcfcf"/><path d="M50 20l-6 50h12z" fill="#e0e0e0"/><path d="M90 70l6-30-14 20z" fill="#e8412c"/><path d="M10 70l-6-26 18 14z" fill="#e8412c"/>',
    maneki: '<circle cx="50" cy="44" r="30" fill="#fff"/><path d="M24 30l4-22 16 14zM76 30l-4-22-16 14z" fill="#fff" stroke="#eee"/><ellipse cx="50" cy="84" rx="30" ry="22" fill="#fff"/><circle cx="40" cy="42" r="3.5" fill="#222"/><circle cx="60" cy="42" r="3.5" fill="#222"/><path d="M45 52q5 4 10 0" stroke="#222" stroke-width="2" fill="none"/><rect x="72" y="20" width="16" height="30" rx="8" fill="#fff" stroke="#eee"/><path d="M30 66h40" stroke="#e8412c" stroke-width="6"/><circle cx="50" cy="72" r="6" fill="#ffcc33"/><circle cx="34" cy="26" r="6" fill="#ff9a3c" opacity=".8"/>',
    tanuki: '<circle cx="50" cy="48" r="30" fill="#8b5e3c"/><circle cx="26" cy="24" r="9" fill="#5b3a22"/><circle cx="74" cy="24" r="9" fill="#5b3a22"/><path d="M26 46q12-10 22 0q-10 10-22 0zM52 46q12-10 22 0q-10 10-22 0z" fill="#3a2414"/><circle cx="38" cy="46" r="3.5" fill="#fff"/><circle cx="62" cy="46" r="3.5" fill="#fff"/><ellipse cx="50" cy="60" rx="12" ry="9" fill="#f3e2cc"/><circle cx="50" cy="56" r="3" fill="#222"/><ellipse cx="50" cy="88" rx="30" ry="18" fill="#f3e2cc"/>',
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

// Personajes animales de las lecciones.
export function npcSVG(kind, size = 72) {
  const body = {
    tanuki: companionSVG('tanuki'),
    kitsune: '<path d="M18 30l10-26 20 20zM82 30l-10-26-20 20z" fill="#f08a24"/><circle cx="50" cy="50" r="32" fill="#f08a24"/><path d="M20 54q30 40 60 0q-10 26-30 26t-30-26z" fill="#fff"/><path d="M36 44q4-6 8 0M56 44q4-6 8 0" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="50" cy="60" r="4" fill="#222"/>',
    fukurou: '<ellipse cx="50" cy="54" rx="34" ry="38" fill="#7d6a58"/><path d="M20 22l12 14M80 22l-12 14" stroke="#7d6a58" stroke-width="8" stroke-linecap="round"/><circle cx="36" cy="44" r="13" fill="#fff"/><circle cx="64" cy="44" r="13" fill="#fff"/><circle cx="36" cy="44" r="6" fill="#222"/><circle cx="64" cy="44" r="6" fill="#222"/><path d="M45 56l5 8 5-8z" fill="#f2b33d"/><ellipse cx="50" cy="76" rx="18" ry="12" fill="#c9b49c"/>',
    neko: '<path d="M20 30l6-24 20 16zM80 30l-6-24-20 16z" fill="#f2b880"/><circle cx="50" cy="50" r="32" fill="#f2b880"/><path d="M30 38q6-4 10 0" stroke="#d98a4a" stroke-width="4" fill="none"/><circle cx="38" cy="50" r="4" fill="#222"/><circle cx="62" cy="50" r="4" fill="#222"/><path d="M45 60q5 5 10 0" stroke="#222" stroke-width="2.5" fill="none"/><path d="M20 58h14M66 58h14" stroke="#b57b4b" stroke-width="2"/><rect x="34" y="80" width="32" height="10" rx="4" fill="#2e8b57"/>',
    usagi: '<rect x="30" y="0" width="14" height="40" rx="7" fill="#e8e8f0"/><rect x="56" y="0" width="14" height="40" rx="7" fill="#e8e8f0"/><circle cx="50" cy="56" r="30" fill="#f2f2f8"/><path d="M26 34h48v8H26z" fill="#1d3b7a"/><rect x="34" y="22" width="32" height="14" rx="3" fill="#1d3b7a"/><circle cx="40" cy="56" r="4" fill="#222"/><circle cx="60" cy="56" r="4" fill="#222"/><path d="M47 66q3 3 6 0" stroke="#222" stroke-width="2.5" fill="none"/><circle cx="34" cy="64" r="4" fill="#ffb3c6"/><circle cx="66" cy="64" r="4" fill="#ffb3c6"/>',
    panda: '<circle cx="24" cy="22" r="12" fill="#222"/><circle cx="76" cy="22" r="12" fill="#222"/><circle cx="50" cy="50" r="34" fill="#fafafa"/><ellipse cx="36" cy="48" rx="9" ry="11" fill="#222" transform="rotate(-20 36 48)"/><ellipse cx="64" cy="48" rx="9" ry="11" fill="#222" transform="rotate(20 64 48)"/><circle cx="37" cy="47" r="3" fill="#fff"/><circle cx="63" cy="47" r="3" fill="#fff"/><ellipse cx="50" cy="62" rx="6" ry="4" fill="#222"/><path d="M28 30q22-12 44 0" stroke="#e8412c" stroke-width="5" fill="none"/>',
  }[kind] || '';
  return `<svg class="npc" viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true">${body}</svg>`;
}

// Iconos sencillos para cada lugar del mapa.
export const PLACE_ICON = {
  haneda: '✈️', shibuya: '🚦', asakusa: '⛩️', konbini: '🏪', shinjuku: '🚉', akihabara: '🎮', tokyotower: '🗼', barrio: '🏘️',
  trabajo: '🏫', kamakura: '🧘', hakone: '♨️', kyoto: '⛩️', nara: '🦌', osaka: '🍜', hiroshima: '🏥', kyushu: '⛴️', hokkaido: '❄️', okinawa: '🏝️',
};
