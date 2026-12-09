// รูปของ 20 ชิ้น (+ของสลับตามเทศกาล) ในฟีเจอร์ก้าวก่ายเสี่ยงทาย อ้างด้วย id (ใช้ร่วมกันทั้งสองภาษา)
// ทุกรูปอยู่ใน viewBox 120x120 เส้นขอบสีน้ำตาลเข้มแบบการ์ตูน เหมือน gift-art.js

const RED = '#C8102E', RED_D = '#8E0B20', GOLD = '#E6B54A', GOLD_D = '#C4902C', CREAM = '#FFFAF2',
  GREEN = '#3F9A5C', GREEN_D = '#2C7344', BROWN = '#8B4A2B', INK = '#2B1B12', PINK = '#F4A6B4',
  SILVER = '#AFC3CF', SILVER_D = '#7F96A6';
const N = 'stroke="none"';
export const LINE = '#5A3A22';

const fish = (x, y, r = 0, s = 1) => `
  <g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">
    <path d="M-30 0 Q-14 -15 14 -9 L26 -17 Q24 0 26 17 L14 9 Q-14 15 -30 0Z" fill="${SILVER}"/>
    <path d="M-26 1 Q-8 8 12 4" stroke="${SILVER_D}" stroke-width="2" fill="none"/>
    <circle cx="-20" cy="-3" r="2.6" fill="${INK}" ${N}/>
    <path d="M-12 -8 Q-9 0 -12 7" stroke="${SILVER_D}" stroke-width="2" fill="none"/>
  </g>`;

const art = {
  // ── อาหาร ──
  platu: `
    <path d="M18 66 L102 66 L94 96 Q60 106 26 96Z" fill="#D9A55B"/>
    <g stroke="#B07A34" stroke-width="2" fill="none"><path d="M24 76 L96 76 M27 86 L93 86"/><path d="M38 68 L36 98 M52 68 L51 101 M68 68 L69 101 M82 68 L84 98"/></g>
    <path d="M18 66 L102 66 L94 96 Q60 106 26 96Z" fill="none"/>
    <ellipse cx="60" cy="66" rx="44" ry="6" fill="#E9BF78"/>
    ${fish(46, 58, -12, .95)}${fish(76, 56, 14, .95)}`,

  kibble: `
    <path d="M30 56 Q36 26 60 26 Q84 26 90 56Z" fill="#B8743C"/>
    <g fill="#8E5326" ${N}><ellipse cx="46" cy="44" rx="7" ry="4" transform="rotate(-20 46 44)"/><ellipse cx="62" cy="34" rx="7" ry="4"/><ellipse cx="76" cy="46" rx="7" ry="4" transform="rotate(25 76 46)"/><ellipse cx="58" cy="50" rx="7" ry="4" transform="rotate(10 58 50)"/></g>
    <path d="M18 56 L102 56 Q98 92 60 94 Q22 92 18 56Z" fill="${RED}"/>
    <ellipse cx="60" cy="56" rx="42" ry="7" fill="${RED_D}"/>
    <path d="M44 74 Q52 66 62 74 Q52 82 44 74Z M62 74 L70 69 L70 79Z" fill="${CREAM}" ${N}/>`,

  salmon: `
    <ellipse cx="60" cy="80" rx="50" ry="16" fill="${CREAM}"/>
    <ellipse cx="60" cy="78" rx="38" ry="10" fill="#EFE3CF" ${N}/>
    <path d="M28 70 Q22 40 50 30 Q82 22 94 46 Q100 64 86 74 Q60 84 28 70Z" fill="#F08A5D"/>
    <g stroke="${CREAM}" stroke-width="3.5" fill="none"><path d="M40 38 Q56 50 46 72"/><path d="M58 30 Q72 46 62 76"/><path d="M78 32 Q90 48 80 72"/></g>
    <path d="M28 70 Q22 40 50 30 Q82 22 94 46 Q100 64 86 74 Q60 84 28 70Z" fill="none"/>
    <path d="M86 26 Q96 20 100 28 Q92 30 90 36Z" fill="${GREEN}"/>`,

  shrimp: `
    <ellipse cx="60" cy="86" rx="50" ry="14" fill="${CREAM}"/>
    <g transform="translate(40 60)">
      <path d="M-18 -10 Q-4 -28 14 -14 Q24 0 12 14 Q2 22 -8 16 L-2 8 Q8 8 6 -2 Q2 -12 -12 -4Z" fill="#F27B5B"/>
      <g stroke="#C9553A" stroke-width="2" fill="none"><path d="M4 -18 L0 -6 M12 -10 L4 0 M14 2 L4 6"/></g>
      <path d="M-8 16 L-16 24 L-2 22Z" fill="#F27B5B"/>
      <circle cx="-12" cy="-12" r="2.2" fill="${INK}" ${N}/>
      <path d="M-18 -12 Q-32 -24 -30 -34 M-16 -14 Q-24 -30 -18 -38" stroke="${LINE}" stroke-width="1.6" fill="none"/>
    </g>
    <g transform="translate(80 62) scale(-1 1)">
      <path d="M-18 -10 Q-4 -28 14 -14 Q24 0 12 14 Q2 22 -8 16 L-2 8 Q8 8 6 -2 Q2 -12 -12 -4Z" fill="#F58F70"/>
      <g stroke="#C9553A" stroke-width="2" fill="none"><path d="M4 -18 L0 -6 M12 -10 L4 0 M14 2 L4 6"/></g>
      <path d="M-8 16 L-16 24 L-2 22Z" fill="#F58F70"/>
      <circle cx="-12" cy="-12" r="2.2" fill="${INK}" ${N}/>
      <path d="M-18 -12 Q-32 -24 -30 -34" stroke="${LINE}" stroke-width="1.6" fill="none"/>
    </g>
    <path d="M52 84 Q60 78 68 84" stroke="${GREEN}" stroke-width="4" fill="none"/>`,

  turkey: `
    <ellipse cx="60" cy="90" rx="46" ry="12" fill="${CREAM}"/>
    <path d="M30 62 Q24 34 52 30 Q78 28 82 52 Q84 70 64 78 Q40 84 30 62Z" fill="#C67B3C"/>
    <path d="M40 46 Q50 38 62 42" stroke="#E9A766" stroke-width="5" fill="none"/>
    <path d="M72 64 L94 84" stroke="${LINE}" stroke-width="14"/>
    <path d="M72 64 L94 84" stroke="${CREAM}" stroke-width="8"/>
    <g fill="${CREAM}"><circle cx="96" cy="80" r="7"/><circle cx="91" cy="89" r="7"/></g>
    <path d="M70 70 l4 -6 l4 6 l4 -6 l4 6" stroke="${RED}" stroke-width="2.5" fill="none"/>
    <g fill="${GREEN}" ${N}><circle cx="30" cy="88" r="4"/><circle cx="38" cy="92" r="4"/></g>
    <circle cx="34" cy="86" r="2.5" fill="${RED}" ${N}/>`,

  // ── ขนม ──
  lick: `
    <path d="M44 22 L76 22 L74 96 Q60 104 46 96Z" fill="${PINK}" transform="rotate(14 60 60)"/>
    <g transform="rotate(14 60 60)">
      <rect x="44" y="22" width="32" height="12" fill="#E07A93"/>
      <path d="M50 22 L54 10 Q60 4 66 10 L70 22" fill="#E0B07A"/>
      <path d="M52 60 Q60 52 68 60 Q60 68 52 60Z M68 60 L74 56 L74 64Z" fill="${CREAM}" ${N}/>
      <g fill="${CREAM}" ${N}><circle cx="54" cy="78" r="2.5"/><circle cx="62" cy="82" r="2.5"/><circle cx="66" cy="74" r="2.5"/></g>
    </g>
    <path d="M26 30 Q30 24 34 30 M90 92 Q94 86 98 92" stroke="${RED}" stroke-width="2.5" fill="none"/>`,

  thongyip: `
    <path d="M14 84 Q60 112 106 84 Q100 70 60 70 Q20 70 14 84Z" fill="${GREEN}"/>
    <path d="M24 84 Q60 98 96 84" stroke="${GREEN_D}" stroke-width="2" fill="none"/>
    <g transform="translate(60 62)">
      ${[0, 72, 144, 216, 288].map(a => `<path d="M0 0 Q-11 -20 0 -34 Q11 -20 0 0Z" fill="#F2B530" transform="rotate(${a})"/>`).join('')}
      <circle r="10" fill="#F7C948"/>
      <circle r="4" fill="#E09A1A" ${N}/>
    </g>
    <g fill="#FFE59A" ${N}><circle cx="52" cy="40" r="2"/><circle cx="74" cy="54" r="2"/></g>`,

  cookie: `
    <path d="M14 60 Q34 30 72 38 L94 22 Q90 60 94 98 L72 82 Q34 90 14 60Z" fill="#D49A55"/>
    <path d="M26 60 Q40 44 66 48 M26 60 Q40 76 66 72" stroke="${CREAM}" stroke-width="3" fill="none"/>
    <circle cx="30" cy="54" r="4" fill="${INK}" ${N}/>
    <path d="M74 46 L84 40 M74 60 L88 60 M74 74 L84 80" stroke="${CREAM}" stroke-width="3"/>
    <g fill="${RED}" ${N}><circle cx="50" cy="60" r="3.5"/></g>
    <g fill="${GREEN}" ${N}><circle cx="60" cy="60" r="3.5"/></g>`,

  candycane: `
    <path d="M44 104 L44 42 Q44 16 66 16 Q88 16 88 40 L88 48" stroke="${LINE}" stroke-width="20" fill="none" stroke-linecap="round"/>
    <path d="M44 104 L44 42 Q44 16 66 16 Q88 16 88 40 L88 48" stroke="${CREAM}" stroke-width="14" fill="none" stroke-linecap="round"/>
    <path d="M44 104 L44 42 Q44 16 66 16 Q88 16 88 40 L88 48" stroke="${RED}" stroke-width="14" fill="none" stroke-dasharray="9 9" stroke-linecap="butt"/>
    <path d="M78 76 Q86 72 92 78 Q86 84 78 80Z" fill="${GREEN}"/>
    <path d="M78 76 L68 72 L70 82Z" fill="${GREEN_D}"/>
    <circle cx="78" cy="78" r="4" fill="${RED}"/>`,

  cupcake: `
    <path d="M28 66 L36 104 L84 104 L92 66Z" fill="#E8A3B4"/>
    <g stroke="#C77A8E" stroke-width="2"><path d="M42 68 L46 102 M56 68 L57 102 M68 68 L66 102 M80 68 L76 102"/></g>
    <path d="M28 66 L36 104 L84 104 L92 66Z" fill="none"/>
    <path d="M24 66 Q22 40 40 34 L36 18 L52 30 Q60 28 68 30 L84 18 L80 34 Q98 40 96 66Z" fill="${CREAM}"/>
    <circle cx="48" cy="50" r="3.5" fill="${INK}" ${N}/><circle cx="72" cy="50" r="3.5" fill="${INK}" ${N}/>
    <path d="M56 58 L64 58 L60 62Z" fill="${PINK}" ${N}/>
    <path d="M60 62 Q56 67 52 64 M60 62 Q64 67 68 64" stroke="${LINE}" stroke-width="2" fill="none"/>
    <g fill="${PINK}" opacity=".7" ${N}><ellipse cx="40" cy="58" rx="5" ry="3"/><ellipse cx="80" cy="58" rx="5" ry="3"/></g>`,

  // ── ของเล่น ──
  wand: `
    <path d="M20 106 L66 30" stroke="${BROWN}" stroke-width="6"/>
    <path d="M66 30 Q90 30 92 60" stroke="${LINE}" stroke-width="2" fill="none" stroke-dasharray="4 3"/>
    <g transform="translate(92 66)">
      <path d="M0 0 Q-16 14 -10 34 Q2 22 0 0Z" fill="${RED}"/>
      <path d="M0 0 Q16 12 12 32 Q0 22 0 0Z" fill="${GOLD}"/>
      <path d="M0 0 Q-2 20 2 38 Q8 18 0 0Z" fill="${GREEN}"/>
      <circle r="5" fill="${PINK}"/>
    </g>`,

  yarn: `
    <circle cx="56" cy="60" r="36" fill="${RED}"/>
    <g stroke="${RED_D}" stroke-width="2.5" fill="none">
      <path d="M26 46 Q56 34 86 52"/><path d="M22 62 Q56 48 90 68"/><path d="M28 80 Q56 66 84 84"/>
      <path d="M44 26 Q30 60 48 94"/><path d="M62 24 Q76 60 64 96"/>
    </g>
    <circle cx="56" cy="60" r="36" fill="none"/>
    <path d="M88 76 Q106 82 100 96 Q94 108 108 110" stroke="${RED}" stroke-width="4" fill="none"/>`,

  box: `
    <path d="M22 50 L98 50 L98 104 L22 104Z" fill="#C99A62"/>
    <path d="M22 50 L8 36 L40 30 L50 50Z" fill="#DDB17A"/>
    <path d="M98 50 L112 36 L80 30 L70 50Z" fill="#DDB17A"/>
    <path d="M22 50 L40 64 L80 64 L98 50" fill="#A87C48"/>
    <path d="M48 80 L72 80" stroke="#A87C48" stroke-width="3"/>
    <path d="M40 92 Q46 88 52 92 M68 92 Q74 88 80 92" stroke="#A87C48" stroke-width="2.5" fill="none"/>`,

  mouse: `
    <path d="M90 76 Q108 72 106 92 Q104 104 112 108" stroke="${LINE}" stroke-width="3" fill="none"/>
    <path d="M20 80 Q24 50 56 46 Q88 46 92 80Z" fill="#B9B4AE"/>
    <circle cx="40" cy="48" r="11" fill="#B9B4AE"/><circle cx="40" cy="48" r="6" fill="${PINK}" ${N}/>
    <circle cx="58" cy="44" r="11" fill="#B9B4AE"/><circle cx="58" cy="44" r="6" fill="${PINK}" ${N}/>
    <circle cx="30" cy="66" r="3" fill="${INK}" ${N}/>
    <circle cx="20" cy="76" r="4" fill="${PINK}"/>
    <path d="M20 80 L92 80" stroke="${LINE}" stroke-width="3"/>
    <path d="M24 72 L8 68 M24 76 L8 78" stroke="${LINE}" stroke-width="1.5"/>`,

  bell: `
    <path d="M60 28 C44 28 38 42 38 58 L36 76 Q34 81 30 83 L90 83 Q86 81 84 76 L82 58 C82 42 76 28 60 28Z" fill="${GOLD}"/>
    <path d="M48 42 Q44 54 44 68" stroke="#FFF1C2" stroke-width="5" fill="none"/>
    <circle cx="60" cy="93" r="7" fill="${GOLD_D}"/>
    <rect x="27" y="80" width="66" height="9" rx="4.5" fill="${GOLD_D}"/>
    <path d="M60 26 Q44 12 45 27 Q49 34 60 26Z" fill="${RED}"/><path d="M60 26 Q76 12 75 27 Q71 34 60 26Z" fill="${RED}"/>
    <circle cx="60" cy="26" r="4.5" fill="${RED_D}"/>`,

  // ── เครื่องแต่งตัว ──
  antlers: `
    <path d="M18 92 Q60 40 102 92" stroke="${LINE}" stroke-width="12" fill="none" stroke-linecap="round"/>
    <path d="M18 92 Q60 40 102 92" stroke="${RED}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M38 66 L30 30 M32 40 L18 30 M34 50 L46 38 M30 30 L24 16 M30 30 L38 18" stroke="${LINE}" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path d="M38 66 L30 30 M32 40 L18 30 M34 50 L46 38 M30 30 L24 16 M30 30 L38 18" stroke="#B8743C" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M82 66 L90 30 M88 40 L102 30 M86 50 L74 38 M90 30 L96 16 M90 30 L82 18" stroke="${LINE}" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path d="M82 66 L90 30 M88 40 L102 30 M86 50 L74 38 M90 30 L96 16 M90 30 L82 18" stroke="#B8743C" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="60" cy="98" r="9" fill="${RED}"/><circle cx="57" cy="95" r="3" fill="#FF8A8A" ${N}/>`,

  // ที่คาดผมดาวเด้งดึ๋ง (ของชุดปีใหม่ ใช้แทนหมวกกวางเรนเดียร์)
  boppers: `
    <path d="M18 92 Q60 40 102 92" stroke="${LINE}" stroke-width="12" fill="none" stroke-linecap="round"/>
    <path d="M18 92 Q60 40 102 92" stroke="#2E4FB0" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M40 66 L32 60 L44 54 L32 48 L44 42 L32 36 L38 32" stroke="${LINE}" stroke-width="3" fill="none"/>
    <path d="M80 66 L88 60 L76 54 L88 48 L76 42 L88 36 L82 32" stroke="${LINE}" stroke-width="3" fill="none"/>
    <path d="M37.0,6.0 L41.2,16.2 L52.2,17.1 L43.8,24.2 L46.4,34.9 L37.0,29.2 L27.6,34.9 L30.2,24.2 L21.8,17.1 L32.8,16.2Z" fill="#F2C230"/>
    <path d="M83.0,6.0 L87.2,16.2 L98.2,17.1 L89.8,24.2 L92.4,34.9 L83.0,29.2 L73.6,34.9 L76.2,24.2 L67.8,17.1 L78.8,16.2Z" fill="#F2C230"/>
    <g ${N} fill="#FFF3B0"><circle cx="33" cy="18" r="2.5"/><circle cx="79" cy="18" r="2.5"/></g>`,

  crown: `
    <path d="M20 88 L16 38 L38 60 L60 26 L82 60 L104 38 L100 88Z" fill="#F2C230"/>
    <path d="M20 88 L100 88 L100 100 L20 100Z" fill="${GOLD_D}"/>
    <g ${N}><circle cx="16" cy="36" r="6" fill="${RED}"/><circle cx="60" cy="24" r="6" fill="${GREEN}"/><circle cx="104" cy="36" r="6" fill="${RED}"/></g>
    <g ${N}><circle cx="40" cy="94" r="4" fill="${RED}"/><circle cx="60" cy="94" r="4" fill="#5AA9E6"/><circle cx="80" cy="94" r="4" fill="${GREEN}"/></g>
    <path d="M30 76 L40 70 L50 76 L60 70 L70 76 L80 70 L90 76" stroke="#FFE59A" stroke-width="2.5" fill="none"/>`,

  scarf: `
    <path d="M14 40 Q60 62 106 40 L106 62 Q60 84 14 62Z" fill="${GREEN}"/>
    <path d="M72 64 L68 108 L90 108 L92 60Z" fill="${GREEN}"/>
    <g stroke="${RED}" stroke-width="5" fill="none"><path d="M30 50 L30 70 M50 56 L50 76 M70 56 L70 76 M90 50 L90 70"/><path d="M69 90 L91 90"/></g>
    <path d="M14 40 Q60 62 106 40 L106 62 Q60 84 14 62Z" fill="none"/>
    <path d="M72 64 L68 108 L90 108 L92 60Z" fill="none"/>
    <path d="M68 108 l0 8 M74 108 l0 8 M80 108 l0 8 M86 108 l0 8" stroke="${GREEN_D}" stroke-width="3"/>`,

  shades: `
    <path d="M8 48 L20 50 M112 48 L100 50" stroke="${LINE}" stroke-width="5"/>
    <path d="M18 46 L54 46 Q56 74 38 78 Q20 78 18 46Z" fill="#2E2A33"/>
    <path d="M66 46 L102 46 Q100 78 82 78 Q64 74 66 46Z" fill="#2E2A33"/>
    <path d="M54 50 Q60 44 66 50" stroke="${LINE}" stroke-width="4" fill="none"/>
    <path d="M26 52 L34 52 L26 64Z M74 52 L82 52 L74 64Z" fill="#8C8696" ${N}/>`,

  pakhaoma: `
    <defs><pattern id="pkm-i" width="24" height="24" patternUnits="userSpaceOnUse">
      <rect width="24" height="24" fill="#D9384A"/><rect width="24" height="8" y="8" fill="#2E6FB0" opacity=".8"/><rect width="8" height="24" x="8" fill="#3F9A5C" opacity=".7"/>
    </pattern></defs>
    <path d="M10 50 Q60 30 110 50 L110 72 Q60 52 10 72Z" fill="url(#pkm-i)"/>
    <path d="M86 58 L104 92 L92 96 L80 64Z" fill="url(#pkm-i)"/>
    <path d="M90 56 L112 84 L100 92 L84 62Z" fill="url(#pkm-i)"/>
    <ellipse cx="86" cy="58" rx="10" ry="9" fill="url(#pkm-i)"/>`,
};

// ตัวรูปอย่างเดียว (ไม่มีวงพื้นหลัง) ไว้วางบนตัวน้องก้าวก่าย
export function itemBody(id) {
  return `<g stroke="${LINE}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${art[id] || ''}</g>`;
}

export function itemSVG(id, label = '') {
  if (!art[id]) return '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" role="img" aria-label="${label}">
    <circle cx="60" cy="62" r="54" fill="${GOLD}" opacity=".16"/>
    ${itemBody(id)}
  </svg>`;
}

export const itemIds = Object.keys(art);
