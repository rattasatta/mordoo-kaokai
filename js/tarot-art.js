// ภาพไพ่ยิปซีธีมแมว วาดด้วย SVG ทั้งหมด (200 x 320)
// แมวทุกใบคือน้องก้าวก่ายเวอร์ชันชิบิ แต่ละใบต่างกันที่ฉาก สี และของประกอบ
import { romans } from './data/tarot-data.js';

const GOLD = '#E6B54A', GOLD_DEEP = '#B8862E', RED = '#B81D2B', RED_DEEP = '#861422', PAPER = '#F3E2BE', INK = '#2B1B12';
const KAOKAI = { fur: '#E2AA6C', light: '#F3CF9C', dark: '#B07A44' };
const GREY = { fur: '#A9AAB5', light: '#D9DAE2', dark: '#7D7F8C' };

// ---------- the cat ----------
function eyes(kind) {
  const one = (x) => {
    if (kind === 'closed') return `<path d="M${x - 8} -29 Q${x} -24 ${x + 8} -29" stroke="${INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
    if (kind === 'happy') return `<path d="M${x - 8} -27 Q${x} -36 ${x + 8} -27" stroke="${INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
    const py = kind === 'up' ? -34 : -29;
    return `<circle cx="${x}" cy="-30" r="10.5" fill="#34352a"/><circle cx="${x}" cy="-30" r="9.5" fill="#8FD3B4"/>
      <circle cx="${x}" cy="${py + 0.5}" r="6.6" fill="#1b1b19"/>
      <circle cx="${x + 2.6}" cy="${py - 3}" r="3" fill="#fff"/><circle cx="${x - 3}" cy="${py + 3.6}" r="1.5" fill="#fff"/>`;
  };
  return one(-14) + one(14);
}

// pose: sit (ค่าเดิม) | wave โบกมือ | cheer ชูสองแขน | jump กระโดด | loaf หมอบ | sleep ขดนอน
export function cat({ x = 100, y = 218, s = 1.1, colors = KAOKAI, eye = 'open', body = true, back = '', outfit = '', front = '', flip = false, pose = 'sit' }) {
  const { fur, light, dark } = colors;
  const TIP = '#5a4636';
  const arm = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${fur}" stroke-width="12" stroke-linecap="round"/><circle cx="${x2}" cy="${y2}" r="7" fill="${light}"/>`;
  const tailUp = (m = 1) => `<path d="M${22 * m} 32 C${50 * m} 32 ${54 * m} 8 ${41 * m} -4" stroke="${fur}" stroke-width="9" fill="none" stroke-linecap="round"/>
      <path d="M${46 * m} 6 C${46 * m} 0 ${44 * m} -2 ${41 * m} -4" stroke="${TIP}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
  const sitBody = `<ellipse cx="0" cy="18" rx="28" ry="25" fill="${fur}"/>
      <ellipse cx="0" cy="24" rx="15" ry="17" fill="#FBF3E6"/>
      ${outfit}`;
  const feet = `<ellipse cx="-11" cy="41" rx="9" ry="6" fill="${light}"/><ellipse cx="11" cy="41" rx="9" ry="6" fill="${light}"/>`;

  let lift = 0, headT = '', bodyHtml = '', after = '', shadow = '';
  if (pose === 'wave') {
    bodyHtml = `${tailUp(-1)}${sitBody}${feet}${arm(18, 8, 44, -22)}`;
  } else if (pose === 'cheer') {
    bodyHtml = `<path d="M22 36 C44 46 62 42 62 30" stroke="${fur}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M62 30 L61 24" stroke="${TIP}" stroke-width="9" stroke-linecap="round"/>
      ${sitBody}${feet}${arm(-18, 8, -44, -22)}${arm(18, 8, 44, -22)}`;
  } else if (pose === 'jump') {
    lift = -16;
    shadow = `<ellipse cx="0" cy="47" rx="26" ry="5" fill="#000" opacity="0.14"/>`;
    bodyHtml = `<path d="M20 34 C34 50 50 54 58 48" stroke="${fur}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M58 48 L63 44" stroke="${TIP}" stroke-width="9" stroke-linecap="round"/>
      ${sitBody}
      <ellipse cx="-13" cy="44" rx="7" ry="9" fill="${light}" transform="rotate(18 -13 44)"/><ellipse cx="13" cy="44" rx="7" ry="9" fill="${light}" transform="rotate(-18 13 44)"/>
      ${arm(-18, 6, -46, -6)}${arm(18, 6, 46, -6)}`;
  } else if (pose === 'loaf') {
    lift = -14; headT = 'translate(0 16)';
    bodyHtml = `<ellipse cx="2" cy="30" rx="44" ry="18" fill="${fur}"/>${outfit}`;
    after = `<ellipse cx="-13" cy="44" rx="9" ry="5.5" fill="${light}"/><ellipse cx="13" cy="44" rx="9" ry="5.5" fill="${light}"/>
      <path d="M40 34 C60 40 56 50 34 50" stroke="${fur}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M34 50 L28 50" stroke="${TIP}" stroke-width="9" stroke-linecap="round"/>`;
  } else if (pose === 'sleep') {
    eye = 'closed';
    lift = -14; headT = 'translate(-6 22) rotate(-14)';
    bodyHtml = `<ellipse cx="4" cy="30" rx="46" ry="19" fill="${fur}"/><path d="M-12 22 Q8 14 34 22" stroke="${dark}" stroke-width="2" fill="none" opacity="0.5"/>${outfit}`;
    after = `<path d="M46 30 C56 52 10 56 -30 48" stroke="${fur}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-30 48 L-37 45" stroke="${TIP}" stroke-width="10" stroke-linecap="round"/>
      <g fill="${PAPER}" font-family="Chonburi, serif" opacity="0.9"><text x="30" y="-30" font-size="13">z</text><text x="42" y="-44" font-size="17">Z</text></g>`;
  } else {
    bodyHtml = `${tailUp(1)}${sitBody}${feet}`;
  }

  return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
    ${shadow}
    <g transform="translate(0 ${lift})">
    ${back && !headT ? back : ''}
    ${body ? bodyHtml : ''}
    <g transform="${headT}">
    ${back && headT ? back : ''}
    <path d="M-31 -42 Q-35 -68 -23 -74 Q-10 -66 -6 -55 Z" fill="${fur}"/>
    <path d="M-27 -47 Q-29 -63 -22 -67 Q-14 -61 -12 -54 Z" fill="#F4BCB4"/>
    <path d="M31 -42 Q35 -68 23 -74 Q10 -66 6 -55 Z" fill="${fur}"/>
    <path d="M27 -47 Q29 -63 22 -67 Q14 -61 12 -54 Z" fill="#F4BCB4"/>
    <ellipse cx="0" cy="-30" rx="37" ry="32" fill="${fur}"/>
    <ellipse cx="0" cy="-36" rx="28" ry="20" fill="${light}" opacity="0.45"/>
    <g stroke="${dark}" stroke-width="2.2" stroke-linecap="round" opacity="0.6">
      <path d="M0 -58 L0 -50"/><path d="M-7 -56 L-6 -49"/><path d="M7 -56 L6 -49"/>
    </g>
    <ellipse cx="0" cy="-16" rx="13" ry="9" fill="#FBF3E6"/>
    ${eyes(eye)}
    <ellipse cx="-24" cy="-18" rx="6" ry="3.5" fill="#F58F98" opacity="0.6"/>
    <ellipse cx="24" cy="-18" rx="6" ry="3.5" fill="#F58F98" opacity="0.6"/>
    <path d="M-3.5 -21 Q0 -22.5 3.5 -21 Q2 -18 0 -17.5 Q-2 -18 -3.5 -21 Z" fill="#F09AA4"/>
    <path d="M0 -17.5 L0 -15.5 M0 -15.5 Q-3 -12.5 -6 -14.5 M0 -15.5 Q3 -12.5 6 -14.5" stroke="#7a5a48" stroke-width="1.3" fill="none" stroke-linecap="round"/>
    <g stroke="#FFFAF0" stroke-width="1" opacity="0.9"><path d="M-12 -16 L-36 -19 M-12 -13 L-36 -12 M-12 -10 L-34 -5 M12 -16 L36 -19 M12 -13 L36 -12 M12 -10 L34 -5"/></g>
    ${front}
    </g>
    ${body ? after : ''}
    </g>
  </g>`;
}

// ---------- accessories (cat-local coordinates) ----------
const acc = {
  crown: `<path d="M-17 -58 L-19 -75 L-9 -66 L0 -80 L9 -66 L19 -75 L17 -58 Z" fill="${GOLD}" stroke="${GOLD_DEEP}" stroke-width="1.5"/><circle cx="0" cy="-66" r="2.6" fill="${RED}"/>`,
  moon: `<path d="M2 -88 A11 11 0 1 0 2 -66 A8.5 8.5 0 1 1 2 -88 Z" fill="${GOLD}"/>`,
  infinity: `<path d="M-13 -84 C-13 -92 -3 -92 0 -84 C3 -76 13 -76 13 -84 C13 -92 3 -92 0 -84 C-3 -76 -13 -76 -13 -84 Z" fill="none" stroke="${GOLD}" stroke-width="2.6"/>`,
  flowers: [[-30, -46, '#F4A6B8'], [-21, -56, '#FFFFFF'], [-8, -61, '#E5383B'], [6, -61, '#FFFFFF'], [19, -56, '#F4A6B8'], [29, -46, '#E5383B']]
    .map(([x, y, c]) => `<ellipse cx="${x + 4}" cy="${y + 3}" rx="4" ry="2" fill="#4E9A3E" transform="rotate(30 ${x} ${y})"/><circle cx="${x}" cy="${y}" r="4.6" fill="${c}"/><circle cx="${x}" cy="${y}" r="1.5" fill="${GOLD}"/>`).join(''),
  horns: `<path d="M-21 -55 Q-30 -70 -20 -79 Q-21 -66 -12 -59 Z" fill="#D00000"/><path d="M21 -55 Q30 -70 20 -79 Q21 -66 12 -59 Z" fill="#D00000"/>`,
  antlers: `<g stroke="#7A4A2A" stroke-width="3" fill="none" stroke-linecap="round">
    <path d="M-16 -58 L-24 -82 M-21 -73 L-32 -78 M-23 -79 L-18 -90"/><path d="M16 -58 L24 -82 M21 -73 L32 -78 M23 -79 L18 -90"/></g>`,
  hood: `<path d="M-46 -22 Q-50 -82 0 -84 Q50 -82 46 -22 Q44 14 34 30 L-34 30 Q-44 14 -46 -22 Z" fill="#6B5B7B"/><path d="M-40 -24 Q-42 -74 0 -76 Q42 -74 40 -24" fill="none" stroke="#8E7EA0" stroke-width="3"/>`,
  mane: Array.from({ length: 16 }, (_, i) => {
    const a = (i / 16) * Math.PI * 2;
    return `<circle cx="${(Math.cos(a) * 42).toFixed(1)}" cy="${(-30 + Math.sin(a) * 38).toFixed(1)}" r="13" fill="${i % 2 ? '#B85C1E' : '#D27A2C'}"/>`;
  }).join(''),
};

// ---------- small shared shapes ----------
const star = (cx, cy, r, fill = GOLD) => {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const rr = i % 2 ? r * 0.45 : r; const a = -Math.PI / 2 + i * Math.PI / 5;
    return `${(cx + Math.cos(a) * rr).toFixed(1)},${(cy + Math.sin(a) * rr).toFixed(1)}`;
  }).join(' ');
  return `<polygon points="${pts}" fill="${fill}"/>`;
};
const sparkle = (cx, cy, r, fill = '#FFF6D6') => `<path d="M${cx} ${cy - r} Q${cx + r * 0.18} ${cy - r * 0.18} ${cx + r} ${cy} Q${cx + r * 0.18} ${cy + r * 0.18} ${cx} ${cy + r} Q${cx - r * 0.18} ${cy + r * 0.18} ${cx - r} ${cy} Q${cx - r * 0.18} ${cy - r * 0.18} ${cx} ${cy - r} Z" fill="${fill}"/>`;
const snow = (n, seed = 1, color = '#FFFFFF') => Array.from({ length: n }, (_, i) => {
  const x = 30 + ((i * 53 + seed * 31) % 140); const y = 50 + ((i * 89 + seed * 17) % 200);
  return `<circle cx="${x}" cy="${y}" r="${1.2 + (i % 3) * 0.8}" fill="${color}" opacity="0.85"/>`;
}).join('');
const tinyStars = (n, seed = 1) => Array.from({ length: n }, (_, i) => {
  const x = 34 + ((i * 47 + seed * 23) % 132); const y = 48 + ((i * 71 + seed * 13) % 110);
  return `<circle cx="${x}" cy="${y}" r="${0.8 + (i % 3) * 0.5}" fill="#FFF6D6" opacity="0.9"/>`;
}).join('');
const pine = (x, y, h = 70, c = '#2F6B4F') => `<g><path d="M${x} ${y - h} L${x + h * 0.38} ${y - h * 0.35} L${x + h * 0.2} ${y - h * 0.35} L${x + h * 0.45} ${y} L${x - h * 0.45} ${y} L${x - h * 0.2} ${y - h * 0.35} L${x - h * 0.38} ${y - h * 0.35} Z" fill="${c}"/><rect x="${x - 4}" y="${y}" width="8" height="8" fill="#6B3A22"/></g>`;

// ---------- the 22 scenes ----------
const scenes = {
  0: { sky: ['#F7B58F', '#FDE8CF'], ground: '#FFFFFF',
    back: `<circle cx="150" cy="88" r="20" fill="#FFD56B"/><circle cx="150" cy="88" r="30" fill="#FFD56B" opacity="0.3"/>${pine(48, 238, 60, '#5C8A70')}`,
    cat: { eye: 'happy', pose: 'jump' },
    front: `<line x1="128" y1="236" x2="150" y2="150" stroke="#7A4A2A" stroke-width="4" stroke-linecap="round"/><circle cx="152" cy="146" r="15" fill="${RED}"/><circle cx="147" cy="142" r="2" fill="#fff"/><circle cx="157" cy="149" r="2" fill="#fff"/><circle cx="150" cy="152" r="2" fill="#fff"/>${sparkle(62, 96, 7, '#fff')}` },
  1: { sky: ['#2D1B4E', '#6A3D8F'], ground: '#E8DDF2',
    back: tinyStars(14, 2),
    cat: { front: acc.infinity, pose: 'wave' },
    front: `<line x1="134" y1="236" x2="158" y2="170" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>${star(160, 164, 9)}${sparkle(46, 120, 6)}${sparkle(150, 112, 5)}${sparkle(60, 176, 4)}` },
  2: { sky: ['#0E1A38', '#2A3F7A'], ground: '#DCE6F0',
    back: `${tinyStars(12, 3)}<rect x="30" y="110" width="24" height="160" fill="#262636"/><text x="42" y="132" font-family="serif" font-size="14" fill="${PAPER}" text-anchor="middle">B</text><rect x="146" y="110" width="24" height="160" fill="#EEE7D6"/><text x="158" y="132" font-family="serif" font-size="14" fill="${INK}" text-anchor="middle">J</text>`,
    cat: { front: acc.moon } },
  3: { sky: ['#F6B5C4', '#FDE4E8'], ground: '#FFFFFF',
    back: `${pine(46, 246, 76)}${pine(156, 246, 66)}${star(46, 166, 5)}${star(156, 176, 5)}`,
    cat: { front: acc.flowers, eye: 'happy', pose: 'loaf' } },
  4: { sky: ['#7E1520', '#C3202D'], ground: PAPER,
    back: `<rect x="50" y="112" width="100" height="170" rx="46" fill="${GOLD}"/><rect x="60" y="122" width="80" height="160" rx="38" fill="${RED_DEEP}"/>`,
    cat: { front: acc.crown } },
  5: { sky: ['#264537', '#5C8A70'], ground: '#F3F7F2',
    back: `<path d="M80 108 Q80 74 100 71 Q120 74 120 108 L127 117 L73 117 Z" fill="${GOLD}"/><circle cx="100" cy="121" r="5" fill="${GOLD_DEEP}"/><path d="M92 68 Q100 60 108 68 M96 66 L104 66" stroke="${RED}" stroke-width="4" fill="none" stroke-linecap="round"/>${snow(8, 5)}` },
  6: { sky: ['#F59AB0', '#FFD9E2'], ground: '#FFFFFF',
    back: `<g><ellipse cx="92" cy="66" rx="10" ry="5" fill="#3A7D44" transform="rotate(-25 92 66)"/><ellipse cx="108" cy="66" rx="10" ry="5" fill="#3A7D44" transform="rotate(25 108 66)"/><circle cx="100" cy="70" r="3.5" fill="#fff"/><circle cx="95" cy="73" r="3" fill="#fff"/><circle cx="105" cy="73" r="3" fill="#fff"/><line x1="100" y1="36" x2="100" y2="62" stroke="${RED}" stroke-width="2"/></g><path d="M100 132 C86 118 78 104 90 98 C96 95 100 100 100 104 C100 100 104 95 110 98 C122 104 114 118 100 132 Z" fill="#E5383B"/>`,
    cats: [{ x: 70, s: 0.9, eye: 'happy' }, { x: 130, s: 0.9, colors: GREY, eye: 'happy', flip: true }] },
  7: { sky: ['#1D3557', '#457B9D'], ground: '#EAF2F5',
    back: `${tinyStars(10, 7)}<path d="M30 96 L70 90 M24 112 L58 108" stroke="#fff" stroke-width="1.5" opacity="0.5" stroke-linecap="round"/>`,
    cat: { y: 212, front: acc.antlers },
    front: `<path d="M36 232 L162 232 Q172 232 168 246 L162 262 L48 262 Q34 262 34 248 Z" fill="${RED}" stroke="${GOLD}" stroke-width="2.5"/><path d="M50 246 Q100 256 150 246" stroke="${GOLD}" stroke-width="2" fill="none"/><path d="M30 272 L166 272 Q180 272 180 260" stroke="${GOLD}" stroke-width="3.5" fill="none" stroke-linecap="round"/><line x1="60" y1="262" x2="60" y2="272" stroke="${GOLD}" stroke-width="3"/><line x1="140" y1="262" x2="140" y2="272" stroke="${GOLD}" stroke-width="3"/>` },
  8: { sky: ['#E76F51', '#F4A261'], ground: '#FFF3E4',
    cat: { back: acc.mane, front: acc.infinity } },
  9: { sky: ['#121C33', '#33415C'], ground: '#DDE5EE',
    back: `${snow(14, 9)}`,
    cat: { back: acc.hood, x: 92 },
    front: `<line x1="150" y1="262" x2="150" y2="140" stroke="#7A4A2A" stroke-width="4" stroke-linecap="round"/><circle cx="150" cy="156" r="24" fill="#FFD56B" opacity="0.28"/><rect x="142" y="146" width="16" height="20" rx="3" fill="#FFE08A" stroke="${GOLD_DEEP}" stroke-width="2"/>${star(150, 156, 5, '#FFF6D6')}` },
  10: { sky: ['#1F4652', '#2A9D8F'], ground: '#EAF6F4',
    back: (() => {
      const spokes = Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<line x1="100" y1="140" x2="${(100 + Math.cos(a) * 60).toFixed(1)}" y2="${(140 + Math.sin(a) * 60).toFixed(1)}" stroke="${GOLD}" stroke-width="3"/>`; }).join('');
      const bulbs = Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<circle cx="${(100 + Math.cos(a) * 64).toFixed(1)}" cy="${(140 + Math.sin(a) * 64).toFixed(1)}" r="5" fill="${['#E5383B', '#FFD56B', '#8FD3B4'][i % 3]}"/>`; }).join('');
      return `<circle cx="100" cy="140" r="64" fill="none" stroke="${GOLD}" stroke-width="6"/>${spokes}<circle cx="100" cy="140" r="14" fill="${GOLD}"/>${bulbs}`;
    })(),
    cat: { y: 226, pose: 'loaf' } },
  11: { sky: ['#3D405B', '#6D6875'], ground: '#EDEBF0',
    back: `<line x1="100" y1="78" x2="100" y2="126" stroke="${GOLD}" stroke-width="3"/><line x1="58" y1="88" x2="142" y2="88" stroke="${GOLD}" stroke-width="3" stroke-linecap="round"/>
      <line x1="58" y1="88" x2="48" y2="112" stroke="${GOLD}" stroke-width="1.5"/><line x1="58" y1="88" x2="68" y2="112" stroke="${GOLD}" stroke-width="1.5"/><path d="M44 112 Q58 128 72 112 Z" fill="${GOLD}"/>
      <line x1="142" y1="88" x2="132" y2="112" stroke="${GOLD}" stroke-width="1.5"/><line x1="142" y1="88" x2="152" y2="112" stroke="${GOLD}" stroke-width="1.5"/><path d="M128 112 Q142 128 156 112 Z" fill="${GOLD}"/>
      <circle cx="100" cy="76" r="5" fill="${GOLD}"/>`,
    cat: { y: 226 } },
  12: { sky: ['#2B2D42', '#4A4E69'], ground: '#E4E6EE',
    back: `<path d="M18 58 Q100 78 182 58" stroke="#6B3A22" stroke-width="2" fill="none"/>${[30, 56, 144, 170].map((x, i) => `<circle cx="${x}" cy="${62 + (i % 2) * 6}" r="4.5" fill="${['#E5383B', '#FFD56B', '#8FD3B4', '#F4A6B8'][i]}"/>`).join('')}
      <path d="M76 96 L124 96 L124 196 Q124 224 96 228 L70 228 Q52 226 54 208 Q56 194 76 194 Z" fill="${RED}"/><path d="M80 134 L120 134 M80 162 L120 162" stroke="#fff" stroke-width="3" opacity="0.5"/>`,
    cat: { y: 104, s: 0.85, body: false, eye: 'open' },
    front: `<rect x="68" y="94" width="64" height="24" rx="9" fill="#FFFAF2"/><ellipse cx="80" cy="96" rx="7" ry="5" fill="#F3CF9C"/><ellipse cx="120" cy="96" rx="7" ry="5" fill="#F3CF9C"/>` },
  13: { sky: ['#5A3A2E', '#B5643A'], ground: '#F6E7D8',
    back: [[46, 80, 20, '#E07A2F'], [150, 70, -30, '#C2452D'], [70, 130, 50, '#F2A541'], [138, 124, -10, '#E07A2F'], [40, 170, 70, '#C2452D'], [160, 176, 15, '#F2A541']]
      .map(([x, y, r, c]) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="4" fill="${c}" transform="rotate(${r} ${x} ${y})"/>`).join(''),
    cat: { x: 92, pose: 'sleep' },
    front: `<path d="M152 266 Q152 248 156 238" stroke="#4E9A3E" stroke-width="3" fill="none"/><ellipse cx="149" cy="242" rx="7" ry="4" fill="#6BBF59" transform="rotate(-30 149 242)"/><ellipse cx="162" cy="238" rx="7" ry="4" fill="#6BBF59" transform="rotate(25 162 238)"/>` },
  14: { sky: ['#9FD3D6', '#F1FAEE'], ground: '#FFFFFF',
    back: `${sparkle(150, 76, 6, '#fff')}${sparkle(52, 90, 5, '#fff')}`,
    cat: { eye: 'happy' },
    front: `<path d="M142 104 Q96 46 54 140 Q46 162 48 186" stroke="#8B5A3C" stroke-width="5" fill="none" stroke-linecap="round"/>
      <g transform="rotate(-40 150 104)"><rect x="140" y="94" width="22" height="22" rx="4" fill="${RED}"/><path d="M162 99 q8 0 8 7 t-8 7" stroke="${RED}" stroke-width="3" fill="none"/><rect x="140" y="96" width="22" height="4" fill="#fff"/></g>
      <rect x="34" y="188" width="28" height="28" rx="4" fill="#2F6B4F"/><path d="M34 193 q-8 0 -8 8 t8 8" stroke="#2F6B4F" stroke-width="3" fill="none"/><ellipse cx="48" cy="190" rx="13" ry="3" fill="#8B5A3C"/>` },
  15: { sky: ['#370617', '#9D0208'], ground: '#F5E1E1',
    cat: { front: acc.horns },
    front: [[40, 1], [160, -1]].map(([x, d]) => `<g><path d="M${x} 268 L${x} 204 Q${x} 188 ${x + 13 * d} 188 Q${x + 26 * d} 188 ${x + 26 * d} 202" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M${x} 268 L${x} 204 Q${x} 188 ${x + 13 * d} 188 Q${x + 26 * d} 188 ${x + 26 * d} 202" stroke="#E5383B" stroke-width="9" fill="none" stroke-dasharray="6 7"/></g>`).join('') },
  16: { sky: ['#05081F', '#3A0A1E'], ground: '#E6E1EA',
    back: (() => {
      const burst = (cx, cy, c, n = 12, r = 26) => Array.from({ length: n }, (_, i) => { const a = i * 2 * Math.PI / n; return `<line x1="${(cx + Math.cos(a) * 6).toFixed(1)}" y1="${(cy + Math.sin(a) * 6).toFixed(1)}" x2="${(cx + Math.cos(a) * r).toFixed(1)}" y2="${(cy + Math.sin(a) * r).toFixed(1)}" stroke="${c}" stroke-width="2.5" stroke-linecap="round"/>`; }).join('');
      return `<rect x="122" y="96" width="40" height="176" fill="#6C584C"/><path d="M118 96 L118 84 L128 84 L128 92 L136 92 L136 84 L148 84 L148 92 L156 92 L156 84 L166 84 L166 96 Z" fill="#6C584C"/><rect x="136" y="120" width="12" height="18" rx="6" fill="#FFD56B"/>${burst(66, 80, '#FFD56B')}${burst(150, 56, '#F4A6B8', 10, 20)}${burst(48, 140, '#8FD3B4', 10, 16)}`;
    })(),
    cat: { x: 76, eye: 'open', pose: 'jump' } },
  17: { sky: ['#0A1A4A', '#3E5C9A'], ground: '#DCE6F5',
    back: `<circle cx="100" cy="88" r="34" fill="${GOLD}" opacity="0.18"/>${star(100, 88, 24)}${star(52, 74, 6, '#FFF6D6')}${star(150, 112, 7, '#FFF6D6')}${star(60, 140, 4, '#FFF6D6')}${star(148, 64, 4, '#FFF6D6')}${tinyStars(10, 17)}`,
    cat: { eye: 'up', y: 224, pose: 'cheer' } },
  18: { sky: ['#18233A', '#415A77'], ground: '#E3EAF2',
    back: `<circle cx="100" cy="88" r="40" fill="#F1F1E6" opacity="0.15"/><circle cx="100" cy="88" r="30" fill="#F1F1E6"/><circle cx="90" cy="80" r="5" fill="#DADAC9"/><circle cx="110" cy="96" r="7" fill="#DADAC9"/><circle cx="106" cy="76" r="3" fill="#DADAC9"/>${snow(18, 18)}`,
    cat: { y: 224, pose: 'sleep' } },
  19: { sky: ['#FFB703', '#FFE8A3'], ground: '#FFF6E0',
    back: `${Array.from({ length: 12 }, (_, i) => `<path d="M100 104 L${(100 + Math.cos(i * Math.PI / 6 - 0.12) * 66).toFixed(1)} ${(104 + Math.sin(i * Math.PI / 6 - 0.12) * 66).toFixed(1)} L${(100 + Math.cos(i * Math.PI / 6 + 0.12) * 66).toFixed(1)} ${(104 + Math.sin(i * Math.PI / 6 + 0.12) * 66).toFixed(1)} Z" fill="#FB8500" opacity="0.55"/>`).join('')}<circle cx="100" cy="104" r="34" fill="#FFD166"/>`,
    cat: { eye: 'happy', pose: 'cheer' } },
  20: { sky: ['#5E4B6E', '#B56576'], ground: '#F5E9EE',
    back: `<g fill="#fff"><circle cx="138" cy="72" r="18"/><circle cx="160" cy="78" r="14"/><circle cx="118" cy="80" r="13"/><rect x="118" y="78" width="44" height="14"/></g>
      <path d="M124 90 L74 116" stroke="${GOLD}" stroke-width="5" stroke-linecap="round"/><path d="M78 110 L58 104 L66 128 Z" fill="${GOLD}"/><path d="M104 100 L104 124 L88 118 Z" fill="${RED}"/>${sparkle(52, 150, 5, '#fff')}`,
    cat: { eye: 'up', y: 224, pose: 'wave' } },
  21: { sky: ['#173B2C', '#40916C'], ground: '#EAF5EE',
    back: `${tinyStars(10, 21)}<circle cx="100" cy="176" r="72" fill="none" stroke="#2D6A4F" stroke-width="18"/><circle cx="100" cy="176" r="72" fill="none" stroke="#52B788" stroke-width="4" stroke-dasharray="3 9"/>${Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5 + 0.3; return `<circle cx="${(100 + Math.cos(a) * 72).toFixed(1)}" cy="${(176 + Math.sin(a) * 72).toFixed(1)}" r="4.5" fill="#E5383B"/>`; }).join('')}`,
    cat: { y: 222, eye: 'happy', pose: 'jump' },
    front: `<path d="M100 250 L80 238 L80 262 Z M100 250 L120 238 L120 262 Z" fill="${RED}"/><circle cx="100" cy="250" r="6" fill="${RED_DEEP}"/>` },
};

export function cardSVG(card) {
  const n = card.no;
  const sc = scenes[n];
  const id = `tc${n}`;
  const cats = sc.cats ? sc.cats.map(c => cat(c)).join('') : cat(sc.cat || {});
  return `<svg viewBox="0 0 200 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${card.th}">
  <defs>
    <linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sc.sky[0]}"/><stop offset="1" stop-color="${sc.sky[1]}"/></linearGradient>
    <clipPath id="${id}w"><path d="M26 268 L26 96 Q26 38 100 34 Q174 38 174 96 L174 268 Z"/></clipPath>
  </defs>
  <rect width="200" height="320" rx="14" fill="${PAPER}"/>
  <rect x="5" y="5" width="190" height="310" rx="11" fill="none" stroke="${RED}" stroke-width="1.5"/>
  <rect x="10" y="10" width="180" height="300" rx="8" fill="none" stroke="${GOLD}" stroke-width="2.5"/>
  <g clip-path="url(#${id}w)">
    <rect width="200" height="320" fill="url(#${id}s)"/>
    ${sc.back || ''}
    <ellipse cx="100" cy="274" rx="96" ry="26" fill="${sc.ground}"/>
    ${cats}
    ${sc.front || ''}
  </g>
  <path d="M26 268 L26 96 Q26 38 100 34 Q174 38 174 96 L174 268 Z" fill="none" stroke="${GOLD}" stroke-width="3"/>
  <circle cx="100" cy="22" r="13" fill="${PAPER}" stroke="${GOLD}" stroke-width="2"/>
  <text x="100" y="26.5" font-family="Chonburi, serif" font-size="${romans[n].length > 3 ? 8.5 : 11}" fill="${RED_DEEP}" text-anchor="middle">${romans[n]}</text>
  <path d="M16 278 L184 278 L176 291 L184 304 L16 304 L24 291 Z" fill="${RED}"/>
  <path d="M16 278 L184 278 L176 291 L184 304 L16 304 L24 291 Z" fill="none" stroke="${GOLD}" stroke-width="1.5"/>
  <text x="100" y="296" font-family="Chonburi, 'Leelawadee UI', serif" font-size="${card.th.length > 15 ? 9 : card.th.length > 12 ? 10 : 12.5}" fill="#F2D58C" text-anchor="middle">${card.th}</text>
  ${[[18, 18], [182, 18], [18, 268], [182, 268]].map(([x, y]) => `<path d="M${x} ${y - 4} L${x + 4} ${y} L${x} ${y + 4} L${x - 4} ${y} Z" fill="${GOLD}"/>`).join('')}
</svg>`;
}

export function backSVG() {
  return `<svg viewBox="0 0 200 320" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect width="200" height="320" rx="14" fill="#A3182A"/>
  <g stroke="${GOLD}" stroke-opacity="0.16" stroke-width="2">${Array.from({ length: 14 }, (_, i) => `<line x1="${-120 + i * 30}" y1="0" x2="${80 + i * 30}" y2="320"/>`).join('')}</g>
  <rect x="9" y="9" width="182" height="302" rx="10" fill="none" stroke="${GOLD}" stroke-width="3.5"/>
  <rect x="16" y="16" width="168" height="288" rx="7" fill="none" stroke="${GOLD}" stroke-width="1.2" opacity="0.7"/>
  <circle cx="100" cy="160" r="62" fill="${RED_DEEP}" stroke="${GOLD}" stroke-width="2.5"/>
  <path d="M116 112 A50 50 0 1 0 116 208 A39 39 0 1 1 116 112 Z" fill="${GOLD}"/>
  <g fill="#5E0E18">
    <path d="M72 142 L74 122 L84 133 Z"/><path d="M96 142 L94 122 L84 133 Z"/>
    <ellipse cx="84" cy="144" rx="14" ry="12"/>
    <path d="M70 186 Q66 154 84 152 Q102 154 98 186 Z"/>
    <path d="M96 182 Q118 184 116 166" stroke="#5E0E18" stroke-width="5" fill="none" stroke-linecap="round"/>
  </g>
  <circle cx="79" cy="143" r="2.2" fill="#8FD3B4"/><circle cx="89" cy="143" r="2.2" fill="#8FD3B4"/>
  ${star(128, 136, 6)}${star(136, 176, 4)}${star(58, 120, 4)}
  ${[[100, 30], [100, 290], [30, 160], [170, 160]].map(([x, y]) => star(x, y, 7)).join('')}
</svg>`;
}
