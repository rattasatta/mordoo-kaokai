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
  // มงกุฎสวมลงบนหัว ขอบมงกุฎกว้างทับโคนหูทั้งสองข้าง (อยู่หน้าหู ไม่ลอยอยู่ระหว่างหู)
  crown: `<path d="M-27 -50 L-30 -74 L-15 -62 L0 -82 L15 -62 L30 -74 L27 -50 Z" fill="${GOLD}" stroke="${GOLD_DEEP}" stroke-width="1.5" stroke-linejoin="round"/><rect x="-29" y="-54" width="58" height="9" rx="3" fill="${GOLD}" stroke="${GOLD_DEEP}" stroke-width="1.5"/><circle cx="0" cy="-49.5" r="2.8" fill="${RED}"/><circle cx="-16" cy="-49.5" r="2" fill="#8FD3B4"/><circle cx="16" cy="-49.5" r="2" fill="#8FD3B4"/><circle cx="0" cy="-82" r="2.4" fill="${GOLD}"/>`,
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


// ---------- ไพ่ชุดเล็ก 56 ใบ (no 22-77) ----------
// ไม้เท้า = ไม้เท้าลูกกวาด, ถ้วย = แก้วโกโก้, ดาบ = ดาบน้ำแข็ง, เหรียญ = เหรียญทองประดับต้นคริสต์มาส
const pip = {
  wands: (x, y, k = 1, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">
    <path d="M-4 16 L-4 -6 Q-4 -15 4 -15 Q12 -15 12 -7" stroke="#FFFFFF" stroke-width="5.5" fill="none" stroke-linecap="round"/>
    <path d="M-4 16 L-4 -6 Q-4 -15 4 -15 Q12 -15 12 -7" stroke="#D62839" stroke-width="5.5" fill="none" stroke-dasharray="3.5 3.5"/></g>`,
  cups: (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">
    <path d="M-4 -12 Q-7 -17 -3 -21 M3 -12 Q0 -17 4 -21" stroke="#FFFFFF" stroke-width="1.6" fill="none" opacity="0.8" stroke-linecap="round"/>
    <path d="M9 -4 A6 6 0 0 1 9 8" stroke="${GOLD}" stroke-width="3" fill="none"/>
    <rect x="-10" y="-9" width="20" height="21" rx="4" fill="${RED}" stroke="${GOLD}" stroke-width="1.5"/>
    <ellipse cx="0" cy="-8" rx="9" ry="2.6" fill="#6B3A22"/><path d="M-6 3 L6 3" stroke="#FFFFFF" stroke-width="2" opacity="0.8"/></g>`,
  swords: (x, y, k = 1, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">
    <path d="M0 -22 L4 -16 L3 8 L-3 8 L-4 -16 Z" fill="#CFE8F6" stroke="#7FB3D5" stroke-width="1"/>
    <path d="M0 -19 L0 6" stroke="#FFFFFF" stroke-width="1.2" opacity="0.9"/>
    <rect x="-9" y="8" width="18" height="3.5" rx="1.5" fill="${GOLD}"/><rect x="-2" y="11" width="4" height="8" fill="#6B3A22"/><circle cx="0" cy="20.5" r="2.6" fill="${GOLD}"/></g>`,
  pentacles: (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">
    <rect x="-3" y="-17" width="6" height="4" rx="1" fill="${GOLD_DEEP}"/>
    <circle cx="0" cy="0" r="13" fill="${GOLD}" stroke="${GOLD_DEEP}" stroke-width="2"/>
    ${star(0, 0, 8.5, RED)}</g>`,
};
const SUIT = {
  wands: { sky: ['#7A2E1F', '#E9935A'], ground: '#FFF1E0' },
  cups: { sky: ['#283E6B', '#93BCE3'], ground: '#F0F6FC' },
  swords: { sky: ['#232C3A', '#8DA2B8'], ground: '#E8EEF4' },
  pentacles: { sky: ['#1E4D2B', '#74AE70'], ground: '#F5F1DC' },
};
// แถวของสัญลักษณ์ตามเลขไพ่ 2-10
const ROWS = { 2: [2], 3: [3], 4: [2, 2], 5: [3, 2], 6: [3, 3], 7: [4, 3], 8: [4, 4], 9: [3, 3, 3], 10: [4, 3, 3] };
const POSE = { 1: 'cheer', 2: 'sit', 3: 'wave', 4: 'loaf', 5: 'sit', 6: 'wave', 7: 'jump', 8: 'sit', 9: 'cheer', 10: 'jump', 11: 'wave', 12: 'jump', 13: 'sit', 14: 'sit' };
// ใบที่ความหมายเศร้าหรือเหนื่อย ให้น้องก้าวก่ายหลับตาหรือหมอบ
const MOOD = {
  'wands-10': { pose: 'loaf', eye: 'closed' }, 'cups-5': { pose: 'loaf', eye: 'closed' }, 'cups-8': { pose: 'sit', eye: 'closed' },
  'swords-3': { pose: 'sit', eye: 'closed' }, 'swords-4': { pose: 'sleep' }, 'swords-5': { pose: 'sit', eye: 'closed' },
  'swords-8': { pose: 'loaf', eye: 'closed' }, 'swords-9': { pose: 'sleep' }, 'swords-10': { pose: 'sleep' },
  'pentacles-5': { pose: 'loaf', eye: 'closed' }, 'cups-9': { pose: 'cheer', eye: 'happy' }, 'cups-10': { pose: 'cheer', eye: 'happy' },
};
const tiara = `<path d="M-27 -47 Q0 -57 27 -47 L22 -55 L14 -58 L8 -66 L0 -61 L-8 -66 L-14 -58 L-22 -55 Z" fill="${GOLD}" stroke="${GOLD_DEEP}" stroke-width="1.2" stroke-linejoin="round"/><path d="M-27 -47 Q0 -57 27 -47" stroke="${GOLD_DEEP}" stroke-width="2.4" fill="none"/><circle cx="0" cy="-58" r="2.6" fill="#8FD3B4"/><circle cx="-13" cy="-53.5" r="1.6" fill="#F4A6B8"/><circle cx="13" cy="-53.5" r="1.6" fill="#F4A6B8"/>`;
const scarf = `<path d="M-24 -2 Q0 10 24 -2 L24 6 Q0 18 -24 6 Z" fill="${RED}"/><path d="M12 6 L18 26 L8 24 Z" fill="${RED_DEEP}"/>`;
export const minorLabel = r => (r === 1 ? 'A' : r <= 10 ? String(r) : ['P', 'Kn', 'Q', 'K'][r - 11]);


// ---------- ภาพเฉพาะของไพ่ชุดเล็กแต่ละใบ (ตามภาพดั้งเดิมของไพ่ ในธีมคริสต์มาส) ----------
const CREAM = { fur: '#F1D7B0', light: '#FFF0DA', dark: '#C9A577' };
const BLACK = { fur: '#34343E', light: '#55555F', dark: '#1C1C22' };
const NIGHT = ['#101C3A', '#3D5A80'];
// ของประกอบบนตัวแมว (พิกัดของแมว)
const blindfold = `<path d="M-38 -39 Q0 -31 38 -39 L37 -23 Q0 -15 -37 -23 Z" fill="#F3E2BE" stroke="#C9B48A" stroke-width="1.2"/><path d="M35 -33 L50 -24 L46 -19 Z M35 -31 L48 -40 L50 -34 Z" fill="#F3E2BE" stroke="#C9B48A" stroke-width="1"/>`;
const rope = `<path d="M-27 8 Q0 16 27 8 M-28 22 Q0 30 28 22" stroke="#C9A577" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
const bandage = `<g transform="rotate(-20 18 -52)"><rect x="8" y="-56" width="22" height="8" rx="3" fill="#F7E7CE"/><rect x="16" y="-56" width="6" height="8" fill="#E8CFA8"/></g>`;
const wreath = Array.from({ length: 11 }, (_, i) => {
  const a = Math.PI + (i / 10) * Math.PI; const x = (Math.cos(a) * 34).toFixed(1), y = (-36 + Math.sin(a) * 30).toFixed(1);
  return `<ellipse cx="${x}" cy="${y}" rx="6" ry="3.4" fill="#3A7D44" transform="rotate(${(a * 180 / Math.PI + 90).toFixed(0)} ${x} ${y})"/>${i % 3 === 1 ? `<circle cx="${x}" cy="${y}" r="2.6" fill="#E5383B"/>` : ''}`;
}).join('');
const coinHat = `<g transform="translate(0 -80) scale(0.8)"><circle r="13" fill="${GOLD}" stroke="${GOLD_DEEP}" stroke-width="2"/>${star(0, 0, 8.5, RED)}</g>`;

// ฉากและของประกอบ (พิกัดของไพ่ 200 x 320)
const fireplace = (x, y) => `<g><rect x="${x - 34}" y="${y - 58}" width="68" height="58" fill="#9C4A32"/>
  <g stroke="#7A3424" stroke-width="1.2">${[12, 24, 36, 48].map(d => `<line x1="${x - 34}" y1="${y - 58 + d}" x2="${x + 34}" y2="${y - 58 + d}"/>`).join('')}</g>
  <rect x="${x - 40}" y="${y - 64}" width="80" height="8" rx="2" fill="#5A3020"/>
  <path d="M${x - 20} ${y} L${x - 20} ${y - 30} Q${x} ${y - 44} ${x + 20} ${y - 30} L${x + 20} ${y} Z" fill="#2B1B12"/>
  <path d="M${x - 12} ${y} Q${x - 14} ${y - 14} ${x - 4} ${y - 24} Q${x - 2} ${y - 12} ${x + 4} ${y - 16} Q${x + 12} ${y - 8} ${x + 12} ${y} Z" fill="#FB8500"/>
  <path d="M${x - 6} ${y} Q${x - 6} ${y - 10} ${x} ${y - 14} Q${x + 6} ${y - 8} ${x + 6} ${y} Z" fill="#FFD166"/></g>`;
const warmWin = (x, y, w = 44, h = 52, inner = '') => `<g><rect x="${x - w / 2 - 4}" y="${y - h / 2 - 4}" width="${w + 8}" height="${h + 8}" rx="3" fill="#5A3020"/><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" fill="#FFD56B"/>${inner}<path d="M${x} ${y - h / 2} L${x} ${y + h / 2} M${x - w / 2} ${y} L${x + w / 2} ${y}" stroke="#5A3020" stroke-width="3"/></g>`;
const gift = (x, y, w, c = RED, r = GOLD) => `<g><rect x="${x - w / 2}" y="${y - w}" width="${w}" height="${w}" fill="${c}"/><rect x="${x - w * 0.1}" y="${y - w}" width="${w * 0.2}" height="${w}" fill="${r}"/><path d="M${x} ${y - w} q-${w * 0.32} -${w * 0.3} -${w * 0.3} 0 q0 ${w * 0.1} ${w * 0.3} 0 q${w * 0.3} -${w * 0.32} ${w * 0.3} 0 q0 ${w * 0.1} -${w * 0.3} 0" fill="none" stroke="${r}" stroke-width="2"/></g>`;
const heartAt = (x, y, s, fill, stroke = 'none') => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 14 C-14 2 -20 -8 -12 -14 C-6 -18 0 -14 0 -9 C0 -14 6 -18 12 -14 C20 -8 14 2 0 14 Z" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>`;
const reindeer = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
  <g stroke="#6B4423" stroke-width="5" stroke-linecap="round"><path d="M-22 6 L-26 30"/><path d="M-10 8 L-8 30"/><path d="M14 8 L12 30"/><path d="M26 6 L32 28"/></g>
  <ellipse cx="2" cy="0" rx="34" ry="15" fill="#8B5A2B"/><path d="M33 -4 Q46 0 42 10" stroke="#8B5A2B" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M-26 -6 L-38 -26" stroke="#8B5A2B" stroke-width="11" stroke-linecap="round"/>
  <ellipse cx="-44" cy="-30" rx="12" ry="9" fill="#8B5A2B"/><circle cx="-55" cy="-29" r="4.5" fill="#E5383B"/><circle cx="-44" cy="-33" r="1.8" fill="${INK}"/>
  <g stroke="#7A4A2A" stroke-width="2.6" fill="none" stroke-linecap="round"><path d="M-42 -38 L-46 -54 M-45 -48 L-54 -52 M-38 -38 L-30 -52 M-33 -46 L-24 -48"/></g>
  <path d="M-14 -13 Q2 -19 18 -13 L16 -2 L-12 -2 Z" fill="${RED}"/><path d="M-14 -13 Q2 -19 18 -13" stroke="${GOLD}" stroke-width="2" fill="none"/></g>`;
const sleigh = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-44 -26 L30 -26 Q44 -26 44 -40 L52 -40 Q52 0 30 0 L-38 0 Q-48 0 -44 -26 Z" fill="${RED}" stroke="${GOLD}" stroke-width="2.5"/><path d="M-34 -14 L28 -14" stroke="${GOLD}" stroke-width="1.6" opacity="0.8"/><path d="M-50 12 L42 12 Q56 12 56 0" stroke="${GOLD}" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M-30 0 L-30 12 M24 0 L24 12" stroke="${GOLD}" stroke-width="3"/></g>`;
const cloud = (x, y, s = 1, c = '#FFFFFF', o = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}" opacity="${o}"><circle cx="-14" cy="2" r="11"/><circle cx="2" cy="-5" r="14"/><circle cx="17" cy="2" r="10"/><rect x="-14" y="2" width="31" height="10"/></g>`;
const crescent = (x, y, r = 16, c = '#F6EFC8') => `<path d="M${x} ${y - r} A${r} ${r} 0 1 0 ${x} ${y + r} A${r * 0.78} ${r * 0.78} 0 1 1 ${x} ${y - r} Z" fill="${c}"/>`;
const globe = (x, y) => `<g><rect x="${x - 10}" y="${y + 9}" width="20" height="7" rx="2" fill="${GOLD}"/><circle cx="${x}" cy="${y}" r="12" fill="#DDEEFF" opacity="0.9" stroke="#FFFFFF" stroke-width="1.5"/>${pine(x, y + 7, 13, '#2F6B4F')}<circle cx="${x - 5}" cy="${y - 5}" r="1" fill="#fff"/><circle cx="${x + 4}" cy="${y - 2}" r="1" fill="#fff"/></g>`;
const ginger = (x, y, w = 76) => `<g><rect x="${x - w / 2}" y="${y - w * 0.55}" width="${w}" height="${w * 0.55}" fill="#B5733A"/><path d="M${x - w / 2 - 8} ${y - w * 0.52} L${x} ${y - w * 1.05} L${x + w / 2 + 8} ${y - w * 0.52} Z" fill="#8C5426"/>
  <path d="M${x - w / 2 - 8} ${y - w * 0.52} ${Array.from({ length: 6 }, (_, i) => `q${(w + 16) / 12} 8 ${(w + 16) / 6} 0`).join(' ')}" fill="none" stroke="#FFFFFF" stroke-width="3"/>
  <path d="M${x - 9} ${y} L${x - 9} ${y - 20} Q${x} ${y - 28} ${x + 9} ${y - 20} L${x + 9} ${y} Z" fill="#6B3A22"/>
  <circle cx="${x - w / 3}" cy="${y - w * 0.3}" r="5" fill="#E5383B"/><circle cx="${x + w / 3}" cy="${y - w * 0.3}" r="5" fill="#3A7D44"/></g>`;
const oven = (x, y, inner = '') => `<g><rect x="${x - 32}" y="${y - 74}" width="64" height="74" rx="5" fill="#4A4E58"/><rect x="${x - 24}" y="${y - 50}" width="48" height="34" rx="4" fill="#FB8500"/><rect x="${x - 24}" y="${y - 50}" width="48" height="34" rx="4" fill="#FFD166" opacity="0.5"/>${inner}<circle cx="${x - 16}" cy="${y - 63}" r="3.5" fill="#C9CDD6"/><circle cx="${x}" cy="${y - 63}" r="3.5" fill="#C9CDD6"/><circle cx="${x + 16}" cy="${y - 63}" r="3.5" fill="#C9CDD6"/></g>`;
const snowball = (x, y, r = 6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFFFFF" stroke="#D6E2EE" stroke-width="1"/>`;
const rot = (deg, x, y, inner) => `<g transform="rotate(${deg} ${x} ${y})">${inner}</g>`;
const arc = (n, cx, cy, r, a0, a1, fn) => Array.from({ length: n }, (_, i) => { const a = (a0 + (a1 - a0) * (n === 1 ? 0.5 : i / (n - 1))) * Math.PI / 180; return fn(+(cx + Math.cos(a) * r).toFixed(1), +(cy + Math.sin(a) * r).toFixed(1), i); }).join('');
const row = (n, x0, x1, y, fn) => Array.from({ length: n }, (_, i) => fn(+(x0 + (n === 1 ? 0 : (x1 - x0) * i / (n - 1))).toFixed(1), y, i)).join('');
const flying = n => Array.from({ length: n }, (_, i) => `<path d="M${30 + i * 9} ${(130 + i * 6)} l-16 10" stroke="#fff" stroke-width="1.5" opacity="0.6"/>`).join('');

const W = pip.wands, Cu = pip.cups, Sw = pip.swords, Pe = pip.pentacles;
// ไม้เท้ากลับด้าน ให้ขอไม้เท้าหันเข้าหากลาง
const Wm = (x, y, k = 1, r = 0) => `<g transform="translate(${x} ${y}) scale(-1 1) translate(${-x} ${-y})">${W(x, y, k, -r)}</g>`;
// มัดไม้เท้าลูกกวาด 10 แท่ง ผูกโบว์ (วาดเป็นมัดเดียว ไม่ใช่แท่งซ้อนกันมั่วๆ)
const caneBundle = (x, y, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})">
  ${Array.from({ length: 10 }, (_, i) => { const cx = -20.25 + i * 4.5; return `<path d="M${cx} 32 L${cx} -26" stroke="#FFFFFF" stroke-width="4.2"/><path d="M${cx} 32 L${cx} -26" stroke="#D62839" stroke-width="4.2" stroke-dasharray="3 3" stroke-dashoffset="${i % 2 ? 1.5 : 0}"/>`; }).join('')}
  ${Array.from({ length: 10 }, (_, i) => { const cx = -20.25 + i * 4.5; return `<path d="M${cx} -26 Q${cx} -34 ${cx + 4} -34 Q${cx + 8} -34 ${cx + 8} -29" stroke="${i % 2 ? '#D62839' : '#FFFFFF'}" stroke-width="3" fill="none" stroke-linecap="round"/>`; }).join('')}
  <rect x="-24" y="2" width="48" height="8" rx="2" fill="#3A7D44"/><path d="M0 6 q-12 -10 -12 0 q0 10 12 0 q12 -10 12 0 q0 10 -12 0" fill="#52B788" stroke="#3A7D44" stroke-width="1.5"/><circle cx="0" cy="6" r="2.6" fill="#3A7D44"/></g>`;
const family = (y = 242, eye = 'happy', pose = 'cheer') => [
  { x: 72, y, s: 0.66, pose, eye }, { x: 128, y, s: 0.66, colors: GREY, pose, eye, flip: true },
  { x: 40, y: y + 14, s: 0.42, colors: CREAM, pose, eye }, { x: 160, y: y + 14, s: 0.42, pose, eye, flip: true },
];

const CUSTOM = {
  // ---- ไม้เท้า ----
  'wands-2': () => ({ back: `${W(40, 150, 1.8)}${W(160, 150, 1.8, 6)}<rect x="20" y="236" width="160" height="7" fill="#5A3020"/>${row(9, 28, 172, 244, x => `<rect x="${x - 2}" y="243" width="4" height="22" fill="#5A3020"/>`)}`, cat: { y: 226, s: 0.86, pose: 'wave', eye: 'up' }, front: globe(138, 196) }),
  'wands-3': () => ({ sky: ['#7A2E1F', '#F2B06B'], back: `${tinyStars(6, 3)}${sleigh(150, 80, 0.36)}${W(42, 178, 1.3)}${W(70, 172, 1.3)}${W(98, 178, 1.3)}`, cat: { x: 142, y: 238, s: 0.8, eye: 'up' } }),
  'wands-4': () => ({ back: `${W(36, 156, 1.4)}${W(66, 156, 1.4)}${Wm(134, 156, 1.4)}${Wm(164, 156, 1.4)}<path d="M46 118 Q100 92 154 118" stroke="#3A7D44" stroke-width="8" fill="none" stroke-linecap="round"/>${arc(5, 100, 172, 62, 236, 304, (x, y) => `<circle cx="${x}" cy="${y}" r="3.4" fill="${RED}"/>`)}`, cat: { y: 240, s: 0.8, pose: 'cheer', eye: 'happy' } }),
  'wands-5': () => ({ back: `${W(54, 100, 1.25, -25)}${Wm(146, 100, 1.25, -25)}${W(100, 76, 1.25)}${W(52, 150, 1.15, -45)}${Wm(148, 150, 1.15, -45)}${snowball(40, 204, 5)}${snowball(162, 208, 5)}`, cat: { y: 238, s: 0.86, pose: 'jump' } }),
  'wands-6': () => ({ back: `${row(3, 60, 140, 80, x => W(x, 80, 1.1))}${row(3, 60, 140, 126, x => W(x, 126, 1.1))}`, cat: { y: 238, s: 0.86, pose: 'cheer', eye: 'happy', front: wreath } }),
  'wands-7': () => ({ back: `<path d="M24 270 L24 222 L52 206 L148 206 L176 222 L176 270 Z" fill="#FFFFFF"/><g stroke="#D6E2EE" stroke-width="1.5"><path d="M24 236 L176 236 M24 252 L176 252 M60 206 L60 270 M100 206 L100 236 M140 206 L140 270 M80 236 L80 252 M120 236 L120 252"/></g>${W(40, 250, 1.4, 30)}${W(160, 250, 1.4, -30)}${W(60, 262, 1.3, 18)}${W(140, 262, 1.3, -18)}${W(28, 236, 1.2, 46)}${W(172, 236, 1.2, -46)}`, cat: { y: 172, s: 0.82, pose: 'wave' }, front: W(138, 150, 1.5, 20) }),
  'wands-8': () => ({ back: `${[0, 1].map(j => row(4, 54, 150, 80 + j * 44, (x, y) => `<path d="M${x - 16} ${y + 16} l-12 12 M${x - 10} ${y + 20} l-8 8" stroke="#fff" stroke-width="1.6" opacity="0.55" stroke-linecap="round"/>${W(x, y, 0.9, 45)}`)).join('')}`, cat: { y: 238, s: 0.84, eye: 'up' } }),
  'wands-9': () => ({ back: `<rect x="28" y="150" width="144" height="4" rx="2" fill="#7A4A2A"/>${row(8, 34, 166, 140, x => W(x - 4, 140, 0.78))}${snow(12, 9)}`, cat: { y: 238, s: 0.86, front: bandage }, front: W(140, 214, 1.5, 8) }),
  'wands-10': () => ({ back: caneBundle(134, 200, 14), cat: { x: 84, y: 228, s: 0.88, pose: 'loaf', eye: 'closed' } }),
  'wands-11': () => ({ back: `${sparkle(50, 80, 6, '#fff')}${sparkle(150, 70, 5, '#fff')}${sparkle(70, 130, 4, '#fff')}${sparkle(140, 120, 4, '#fff')}${snow(10, 11)}`, cat: { y: 228, s: 1.02, pose: 'wave', eye: 'up', outfit: scarf }, front: W(146, 174, 1.6, 10) }),
  'wands-12': () => ({ back: `${reindeer(104, 226, 0.95)}${flying(4)}`, cat: { x: 108, y: 176, s: 0.74, pose: 'wave' }, front: W(146, 140, 1.4, 30) }),
  'wands-13': () => ({ back: fireplace(54, 250), cats: [{ y: 226, s: 1.02, front: tiara }, { x: 160, y: 250, s: 0.42, colors: BLACK }], front: W(140, 196, 1.6, 6) }),
  'wands-14': () => ({ back: `${sleigh(56, 236, 0.62)}${sparkle(150, 80, 6)}`, cat: { x: 110, y: 226, s: 1.02, front: acc.crown }, front: W(150, 192, 1.7, 8) }),

  // ---- ถ้วย ----
  'cups-1': () => ({ back: `<circle cx="100" cy="104" r="34" fill="#FFF6D6" opacity="0.18"/>${Cu(100, 104, 2.3)}<path d="M80 86 Q78 100 82 106 Q85 100 84 88 Z M118 86 Q122 98 118 108 Q115 100 116 88 Z" fill="#6B3A22"/><rect x="86" y="74" width="9" height="9" rx="2" fill="#fff"/><rect x="99" y="72" width="9" height="9" rx="2" fill="#FBE3EA"/>${sparkle(60, 80, 6)}${sparkle(142, 130, 5)}`, cat: { y: 232, s: 0.95, pose: 'cheer', eye: 'happy' } }),
  'cups-2': () => ({ back: `${fireplace(100, 214)}${heartAt(100, 96, 1.2, '#E5383B')}${sparkle(60, 90, 4)}${sparkle(142, 84, 4)}`, cats: [{ x: 66, y: 238, s: 0.78, pose: 'wave', eye: 'happy' }, { x: 134, y: 238, s: 0.78, pose: 'wave', eye: 'happy', colors: GREY, flip: true }], front: `${Cu(94, 214, 0.9)}${Cu(108, 214, 0.9)}` }),
  'cups-3': () => ({ back: `${tinyStars(8, 3)}${sparkle(100, 96, 6)}`, cats: [{ x: 50, y: 244, s: 0.6, pose: 'cheer', eye: 'happy', colors: GREY }, { x: 100, y: 236, s: 0.62, pose: 'cheer', eye: 'happy' }, { x: 150, y: 244, s: 0.6, pose: 'cheer', eye: 'happy', colors: CREAM }], front: `${Cu(76, 224, 0.8)}${Cu(127, 216, 0.8)}${Cu(176, 224, 0.8)}` }),
  'cups-4': () => ({ back: `${cloud(146, 86, 1.1)}${Cu(146, 78, 1)}${sparkle(122, 70, 4)}${sparkle(170, 100, 4)}`, cat: { x: 100, y: 222, s: 0.9, pose: 'loaf', eye: 'closed' }, front: `${Cu(56, 262, 0.9)}${Cu(100, 266, 0.9)}${Cu(144, 262, 0.9)}` }),
  'cups-5': () => ({ sky: ['#283E6B', '#7F9DBF'], back: snow(12, 5), cat: { x: 112, y: 234, s: 0.86, eye: 'closed' }, front: `<ellipse cx="48" cy="262" rx="22" ry="5" fill="#6B3A22" opacity="0.8"/>${rot(90, 40, 254, Cu(40, 254, 0.85))}${rot(-80, 60, 260, Cu(60, 260, 0.85))}${rot(100, 84, 262, Cu(84, 262, 0.85))}${Cu(154, 252, 0.9)}${Cu(172, 260, 0.9)}` }),
  'cups-6': () => ({ back: `${warmWin(140, 104, 40, 46)}${row(3, 40, 90, 86, x => Cu(x, 86, 0.85))}${row(3, 40, 90, 120, x => Cu(x, 120, 0.85))}`, cats: [{ x: 72, y: 240, s: 0.72, pose: 'wave', eye: 'happy' }, { x: 138, y: 248, s: 0.56, colors: GREY, eye: 'happy', flip: true }], front: `<circle cx="104" cy="212" r="5" fill="#fff"/>${[0, 72, 144, 216, 288].map(a => `<circle cx="${(104 + Math.cos(a * Math.PI / 180) * 5).toFixed(1)}" cy="${(212 + Math.sin(a * Math.PI / 180) * 5).toFixed(1)}" r="3.2" fill="#F4A6B8"/>`).join('')}` }),
  'cups-7': () => {
    const tops = [star(0, 0, 6), heartAt(0, 2, 0.4, '#E5383B'), gift(0, 5, 10), `<path d="M-6 3 L-7 -5 L-2 -1 L0 -7 L2 -1 L7 -5 L6 3 Z" fill="${GOLD}"/>`, crescent(0, 0, 6, '#F6EFC8'), sparkle(0, 0, 6, '#fff'), `<path d="M-4 6 L-4 -2 Q-4 -6 0 -6 Q4 -6 4 -2" stroke="#fff" stroke-width="2.6" fill="none"/>`];
    const pos = [[44, 92], [80, 80], [120, 80], [156, 92], [62, 140], [100, 128], [138, 140]];
    return { back: `${cloud(100, 112, 3.2, '#FFFFFF', 0.25)}${pos.map(([x, y], i) => `${cloud(x, y + 14, 0.7, '#FFFFFF', 0.7)}${Cu(x, y, 0.85)}<g transform="translate(${x} ${y - 26})">${tops[i]}</g>`).join('')}`, cat: { y: 238, s: 0.84, eye: 'up' } };
  },
  'cups-8': () => ({ sky: NIGHT, back: `${tinyStars(12, 8)}${crescent(150, 70, 15)}${Cu(36, 210, 0.8)}${Cu(56, 210, 0.8)}${Cu(76, 210, 0.8)}${Cu(46, 186, 0.8)}${Cu(66, 186, 0.8)}${Cu(36, 162, 0.8)}${Cu(56, 162, 0.8)}${Cu(76, 162, 0.8)}`, cat: { x: 140, y: 240, s: 0.72, eye: 'closed', flip: true }, front: row(4, 92, 120, 266, x => `<ellipse cx="${x}" cy="266" rx="2.6" ry="1.6" fill="#B9C7D8"/>`) }),
  'cups-9': () => ({ back: `<rect x="28" y="118" width="144" height="6" rx="2" fill="#5A3020"/><rect x="38" y="76" width="124" height="6" rx="2" fill="#5A3020"/>${row(4, 52, 148, 66, x => Cu(x, 66, 0.85))}${row(5, 40, 160, 108, x => Cu(x, 108, 0.85))}`, cat: { y: 236, s: 0.9, pose: 'cheer', eye: 'happy' } }),
  'cups-10': () => ({ back: `${['#E5383B', '#FB8500', '#FFD166', '#52B788', '#5E9BD1'].map((c, i) => `<path d="M${18 + i * 7} 170 A${82 - i * 7} ${82 - i * 7} 0 0 1 ${182 - i * 7} 170" stroke="${c}" stroke-width="6" fill="none" opacity="0.85"/>`).join('')}${arc(10, 100, 170, 92, 196, 344, (x, y) => Cu(x, y, 0.62))}`, cats: family(244) }),
  'cups-11': () => ({ back: `${sparkle(48, 90, 5)}${sparkle(150, 78, 5)}${tinyStars(6, 11)}`, cat: { y: 228, s: 1.02, pose: 'wave', outfit: scarf }, front: `${Cu(146, 186, 1.5)}<rect x="138" y="160" width="16" height="12" rx="5" fill="#FFFFFF"/><circle cx="143" cy="166" r="1.2" fill="${INK}"/><circle cx="149" cy="166" r="1.2" fill="${INK}"/>` }),
  'cups-12': () => ({ back: `${reindeer(104, 226, 0.95)}${sparkle(150, 80, 5)}`, cat: { x: 108, y: 176, s: 0.74, pose: 'wave' }, front: Cu(144, 146, 1.2) }),
  'cups-13': () => ({ back: `${snow(14, 13)}${sparkle(50, 86, 7, '#fff')}${sparkle(152, 96, 6, '#fff')}`, cat: { y: 224, s: 1.04, front: tiara, eye: 'happy' }, front: Cu(100, 236, 1.5) }),
  'cups-14': () => ({ sky: ['#283E6B', '#6F8FB8'], back: snow(32, 14), cat: { y: 226, s: 1.02, front: acc.crown, pose: 'wave', eye: 'happy' }, front: Cu(140, 196, 1.3) }),

  // ---- ดาบ ----
  'swords-2': () => ({ sky: NIGHT, back: `${crescent(150, 70, 14)}${snow(16, 2)}`, cat: { y: 226, s: 1, eye: 'closed', front: blindfold }, front: `${Sw(100, 252, 1.6, -50)}${Sw(100, 252, 1.6, 50)}` }),
  'swords-3': () => ({ sky: ['#2C3542', '#7D8FA3'], back: `${cloud(52, 62, 1.3, '#5C6878')}${cloud(148, 56, 1.2, '#5C6878')}${heartAt(100, 108, 2.7, '#BFE3F5', '#7FB3D5')}${Sw(100, 100, 1.4, -38)}${Sw(100, 96, 1.4, 0)}${Sw(100, 100, 1.4, 38)}${snow(14, 3)}`, cat: { y: 238, s: 0.84, eye: 'closed' } }),
  'swords-4': () => ({ back: `${fireplace(148, 250)}${[78, 100, 122].map(y => Sw(80, y, 1.1, 90)).join('')}`, cat: { x: 74, y: 230, s: 0.9, pose: 'sleep' }, front: Sw(80, 262, 1.1, 90) }),
  'swords-5': () => ({ back: `${snow(10, 5)}${snowball(44, 120)}${snowball(150, 136, 5)}`, cats: [{ x: 90, y: 232, s: 0.88, pose: 'wave' }, { x: 164, y: 230, s: 0.38, colors: GREY, eye: 'closed', flip: true }], front: `${Sw(124, 200, 1.2, 18)}${Sw(130, 204, 1.2, 34)}${Sw(118, 204, 1.2, 2)}${Sw(50, 262, 1.1, 82)}${Sw(146, 266, 1.1, -78)}` }),
  'swords-6': () => ({ ground: '#CFE8F6', back: `<ellipse cx="100" cy="256" rx="100" ry="22" fill="#A9D2EA"/>${row(6, 68, 132, 186, (x, _, i) => Sw(x, 186, 1, (i - 2.5) * 4))}`, cat: { x: 100, y: 206, s: 0.7, eye: 'up' }, front: sleigh(100, 246, 0.95) }),
  'swords-7': () => ({ back: `${pine(46, 250, 96)}${gift(30, 252, 14)}${gift(60, 254, 12, '#3A7D44')}${Sw(34, 226, 1.1, 172)}${Sw(70, 230, 1.1, 186)}`, cat: { x: 128, y: 232, s: 0.84, pose: 'jump', eye: 'open' }, front: `<g transform="translate(150 196) rotate(55)">${row(5, -12, 12, 0, x => Sw(x, 0, 1))}</g>${gift(98, 230, 18, '#3A7D44')}` }),
  'swords-8': () => ({ sky: ['#2C3542', '#8DA2B8'], back: `${snow(14, 8)}${[30, 50, 70].map(x => Sw(x, 226, 1.3, 180)).join('')}${[130, 150, 170].map(x => Sw(x, 226, 1.3, 180)).join('')}${Sw(44, 252, 1.2, 180)}${Sw(156, 252, 1.2, 180)}`, cat: { y: 232, s: 0.9, eye: 'closed', front: blindfold, outfit: rope } }),
  'swords-9': () => ({ sky: NIGHT, back: `${tinyStars(10, 9)}${[64, 100, 136].map(x => [62, 86, 110].map(y => Sw(x, y, 0.95, 90)).join('')).join('')}`, cat: { y: 222, s: 0.9, eye: 'up' }, front: `<rect x="22" y="238" width="156" height="44" rx="12" fill="#5A6E9A"/><path d="M22 252 L178 252" stroke="#7D90B8" stroke-width="3"/>${row(5, 40, 160, 266, x => `<circle cx="${x}" cy="266" r="3" fill="#7D90B8"/>`)}` }),
  'swords-10': () => ({ sky: ['#3D2C5A', '#F6A65A'], back: `<circle cx="100" cy="246" r="34" fill="#FFD166"/><circle cx="100" cy="246" r="48" fill="#FFD166" opacity="0.3"/>${row(10, 32, 168, 218, x => Sw(x, 218, 1.1, 180))}`, cat: { y: 228, s: 0.88, pose: 'loaf', eye: 'closed' } }),
  'swords-11': () => ({ back: `${snow(14, 11)}${[70, 100, 130].map(y => `<path d="M30 ${y} q20 -8 40 0 t40 0" stroke="#fff" stroke-width="2" fill="none" opacity="0.5"/>`).join('')}`, cat: { y: 228, s: 1.02, pose: 'wave', outfit: scarf }, front: Sw(146, 168, 1.8, 6) }),
  'swords-12': () => ({ back: `${reindeer(104, 226, 0.95)}${flying(6)}${snow(10, 12)}`, cat: { x: 108, y: 176, s: 0.74, pose: 'wave' }, front: Sw(140, 134, 1.6, 58) }),
  'swords-13': () => ({ back: `${cloud(48, 70, 1.1, '#E8EEF4', 0.8)}${cloud(150, 86, 1, '#E8EEF4', 0.8)}`, cat: { y: 226, s: 1.02, front: tiara }, front: Sw(146, 172, 1.9) }),
  'swords-14': () => ({ back: `<path d="M26 230 L74 104 L100 150 L126 92 L174 230 Z" fill="#BFE3F5"/><path d="M74 104 L84 132 L66 128 Z M126 92 L138 124 L116 120 Z" fill="#FFFFFF"/>`, cat: { y: 226, s: 1.02, front: acc.crown }, front: Sw(150, 190, 1.9) }),

  // ---- เหรียญ ----
  'pentacles-1': () => ({ back: `<path d="M20 64 Q80 58 150 70" stroke="#5C3A1E" stroke-width="5" fill="none"/>${row(9, 30, 140, 64, x => `<path d="M${x} 64 l-6 -9 M${x} 64 l6 -9 M${x} 64 l-6 9 M${x} 64 l6 9" stroke="#2F6B4F" stroke-width="2.4"/>`)}<line x1="100" y1="66" x2="100" y2="76" stroke="${GOLD}" stroke-width="2"/>${Pe(100, 108, 2.3)}${sparkle(60, 120, 6)}${sparkle(142, 132, 5)}`, cat: { y: 232, s: 0.95, pose: 'cheer', eye: 'happy' } }),
  'pentacles-2': () => ({ back: `<path d="M58 196 C58 150 100 150 100 176 C100 202 142 202 142 156 C142 120 100 120 100 176 C100 232 58 232 58 196 Z" fill="none" stroke="#52B788" stroke-width="3" opacity="0.8"/>${snow(8, 2)}`, cat: { y: 238, s: 0.88, pose: 'cheer', eye: 'happy' }, front: `${Pe(60, 204, 1.2)}${Pe(140, 160, 1.2)}` }),
  'pentacles-3': () => ({ back: `${ginger(70, 252, 80)}${Pe(70, 190, 0.85)}${Pe(52, 216, 0.75)}${Pe(88, 216, 0.75)}`, cats: [{ x: 146, y: 238, s: 0.74, pose: 'wave', eye: 'happy' }, { x: 176, y: 254, s: 0.38, colors: GREY, eye: 'happy', flip: true }] }),
  'pentacles-4': () => ({ back: fireplace(150, 250), cat: { x: 96, y: 228, s: 0.92, front: coinHat }, front: `${Pe(96, 240, 1.4)}${Pe(78, 270, 0.9)}${Pe(114, 270, 0.9)}` }),
  'pentacles-5': () => ({ sky: NIGHT, back: `${warmWin(138, 100, 50, 60, `${Pe(124, 84, 0.6)}${Pe(152, 84, 0.6)}${Pe(138, 100, 0.6)}${Pe(124, 116, 0.6)}${Pe(152, 116, 0.6)}`)}${snow(30, 5)}`, cats: [{ x: 70, y: 230, s: 0.82, pose: 'loaf', eye: 'closed', outfit: scarf }, { x: 120, y: 238, s: 0.66, pose: 'loaf', eye: 'closed', colors: GREY }] }),
  'pentacles-6': () => ({ back: `${Pe(150, 100, 0.8)}${Pe(160, 140, 0.8)}${Pe(46, 140, 0.8)}${Pe(40, 184, 0.8)}${sparkle(60, 90, 5)}`, cats: [{ y: 218, s: 0.86, pose: 'wave', eye: 'happy' }, { x: 40, y: 256, s: 0.4, colors: GREY, pose: 'cheer', eye: 'happy' }, { x: 160, y: 256, s: 0.4, colors: CREAM, pose: 'cheer', eye: 'happy', flip: true }], front: `${Pe(140, 200, 0.9)}${Pe(162, 182, 0.7)}` }),
  'pentacles-7': () => ({ back: `${oven(146, 254, `${row(4, 130, 162, 222, x => `<circle cx="${x}" cy="222" r="5" fill="#B5733A" stroke="#8C5426"/>`)}`)}${row(3, 40, 80, 90, x => Pe(x, 90, 0.8))}${row(4, 30, 90, 120, x => Pe(x, 120, 0.8))}`, cat: { x: 70, y: 236, s: 0.82, eye: 'up' } }),
  'pentacles-8': () => ({ back: `<rect x="34" y="62" width="132" height="70" rx="4" fill="#7A4A2A"/>${row(3, 60, 140, 82, x => Pe(x, 82, 0.8))}${row(3, 60, 140, 112, x => Pe(x, 112, 0.8))}`, cat: { y: 222, s: 0.86, pose: 'wave' }, front: `<rect x="22" y="240" width="156" height="12" rx="3" fill="#7A4A2A"/><rect x="34" y="252" width="8" height="24" fill="#5A3020"/><rect x="158" y="252" width="8" height="24" fill="#5A3020"/>${Pe(60, 232, 0.7)}${Pe(84, 232, 0.7)}<g transform="translate(140 188) rotate(-30)"><rect x="-2" y="0" width="4" height="22" fill="#7A4A2A"/><rect x="-9" y="-6" width="18" height="8" rx="2" fill="#8E9AAB"/></g>` }),
  'pentacles-9': () => ({ back: `${[[40, 196, 30], [160, 196, 30], [44, 140, 22], [156, 140, 22]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#2F6B4F"/>`).join('')}${[[34, 186], [50, 206], [28, 210], [164, 186], [150, 208], [172, 210], [44, 134], [156, 134], [100, 80]].map(([x, y]) => Pe(x, y, 0.62)).join('')}`, cat: { y: 236, s: 0.86, pose: 'wave', eye: 'happy' }, front: Cu(136, 208, 0.9) }),
  'pentacles-10': () => ({ back: `${pine(100, 238, 176, '#2F6B4F')}${star(100, 60, 9)}${[[100, 98], [86, 124], [114, 124], [76, 152], [100, 150], [124, 152], [66, 182], [92, 180], [116, 180], [138, 182]].map(([x, y]) => Pe(x, y, 0.55)).join('')}`, cats: family(246) }),
  'pentacles-11': () => ({ back: `${sparkle(150, 120, 5)}${sparkle(130, 90, 4)}${sparkle(52, 90, 5)}`, cat: { y: 228, s: 1.02, pose: 'wave', eye: 'up', outfit: scarf }, front: Pe(146, 166, 1.6) }),
  'pentacles-12': () => ({ back: `${row(4, 30, 170, 246, x => `<path d="M${x - 14} 246 q14 -6 28 0" stroke="#E2DCC2" stroke-width="2" fill="none"/>`)}${reindeer(104, 226, 0.95)}`, cat: { x: 108, y: 176, s: 0.74 }, front: Pe(130, 196, 1.1) }),
  'pentacles-13': () => ({ back: `${warmWin(46, 100, 36, 42)}${sparkle(150, 80, 5)}`, cat: { y: 222, s: 1.02, front: tiara, eye: 'happy' }, front: `<rect x="64" y="238" width="72" height="8" rx="3" fill="${GOLD_DEEP}"/>${row(3, 80, 120, 232, x => `<circle cx="${x}" cy="232" r="7" fill="#B5733A" stroke="#8C5426" stroke-width="1.5"/>${star(x, 232, 3.5, '#FFFFFF')}`)}` }),
  'pentacles-14': () => ({ back: `${warmWin(46, 96, 36, 42)}`, cat: { x: 92, y: 226, s: 1, front: acc.crown }, front: `${Pe(140, 262, 0.9)}${Pe(160, 262, 0.9)}${Pe(180, 262, 0.9)}${Pe(150, 244, 0.9)}${Pe(170, 244, 0.9)}${Pe(160, 226, 0.9)}${Pe(128, 200, 1.1)}` }),
};

function minorScene(card) {
  const { suit, rank } = card;
  const custom = CUSTOM[`${suit}-${rank}`];
  if (custom) return { ...SUIT[suit], back: '', front: '', ...custom() };
  const P = pip[suit];
  const tilt = suit === 'wands' || suit === 'swords';
  const mood = MOOD[`${suit}-${rank}`] || {};
  const catOpt = { pose: mood.pose || POSE[rank], eye: mood.eye || (rank === 1 || rank === 9 ? 'happy' : 'open') };
  let back = suit === 'swords' ? snow(10, rank) : suit === 'cups' ? tinyStars(8, rank) : '';
  let front = '';
  if (rank === 1) {
    back += `<circle cx="100" cy="104" r="34" fill="#FFF6D6" opacity="0.18"/>${P(100, 104, 2.3)}${sparkle(62, 82, 6)}${sparkle(140, 128, 5)}${sparkle(136, 72, 4)}`;
    catOpt.y = 232; catOpt.s = 0.95;
  } else if (rank <= 10) {
    const rows = ROWS[rank];
    const k = rank >= 9 ? 0.95 : rank >= 7 ? 1.05 : 1.2;
    const top = rows.length === 3 ? 70 : rows.length === 2 ? 82 : 100;
    const gapY = rows.length === 3 ? 34 : 40;
    rows.forEach((cnt, ri) => {
      const span = cnt === 4 ? 108 : cnt === 3 ? 84 : 60;
      for (let i = 0; i < cnt; i++) {
        const x = cnt === 1 ? 100 : 100 - span / 2 + (span / (cnt - 1)) * i;
        back += tilt ? P(x, top + ri * gapY, k, (i - (cnt - 1) / 2) * 12) : P(x, top + ri * gapY, k);
      }
    });
    catOpt.y = 236; catOpt.s = 0.9;
  } else {
    // ไพ่ราชสำนัก: น้องก้าวก่ายตัวใหญ่ ถือสัญลักษณ์ของชุดไว้ข้างตัว
    const extra = { 11: { outfit: scarf }, 12: { front: acc.antlers }, 13: { front: tiara }, 14: { front: acc.crown } }[rank];
    Object.assign(catOpt, extra, { y: 224, s: 1.08 });
    front = P(150, 196, 1.5, tilt ? 14 : 0);
    back += `${sparkle(52, 92, 5)}${sparkle(146, 80, 6)}`;
  }
  return { ...SUIT[suit], back, cat: catOpt, front };
}

export function cardSVG(card) {
  const n = card.no;
  const sc = n < 22 ? scenes[n] : minorScene(card);
  const label = n < 22 ? romans[n] : minorLabel(card.rank);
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
  <text x="100" y="26.5" font-family="Chonburi, serif" font-size="${label.length > 3 ? 8.5 : 11}" fill="${RED_DEEP}" text-anchor="middle">${label}</text>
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
