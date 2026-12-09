// รูปของฟีเจอร์ล้วงขนมเสี่ยงทาย: โหลขนม + ขนมสามเหลี่ยมมีเลข
// ขนมอยู่ในกรอบ 120x120 (ใช้ถือในมือน้องผ่าน kaokaiLook({ hold }) ได้)

const LINE = '#5A3A22';

// ขนมสามเหลี่ยมมุมมน โรยผงปรุงรส มีเลขตรงกลาง (digit = '?' ตอนยังไม่ได้)
export function triSnack(digit, { tilt = 0 } = {}) {
  const unknown = digit === '?';
  return `<g transform="rotate(${tilt} 60 62)" stroke="${LINE}" stroke-width="3.5" stroke-linejoin="round">
    <path d="M60 10 Q66 10 70 17 L110 90 Q114 100 103 102 L17 102 Q6 100 10 90 L50 17 Q54 10 60 10Z" fill="${unknown ? '#E9D6A8' : '#F2B530'}"/>
    <path d="M60 22 L98 92 L22 92Z" fill="${unknown ? '#F3E2BE' : '#F7C948'}" stroke="none"/>
    ${unknown ? '' : `<g fill="#C8102E" stroke="none" opacity=".75"><circle cx="40" cy="80" r="2.2"/><circle cx="82" cy="84" r="2.2"/><circle cx="72" cy="46" r="1.8"/><circle cx="50" cy="52" r="1.6"/><circle cx="88" cy="70" r="1.8"/></g>
    <g fill="#3F9A5C" stroke="none" opacity=".7"><circle cx="34" cy="90" r="1.6"/><circle cx="64" cy="94" r="1.8"/><circle cx="92" cy="92" r="1.5"/></g>`}
    <text x="60" y="${unknown ? 86 : 88}" text-anchor="middle" font-family="Chonburi, Georgia, serif" font-size="${unknown ? 40 : 48}"
      fill="${unknown ? '#B9A27A' : '#861422'}" stroke="${unknown ? 'none' : '#FFFAF2'}" stroke-width="5" paint-order="stroke">${digit}</text>
  </g>`;
}

export function triSVG(digit, label = '') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" role="img" aria-label="${label || digit}">${triSnack(digit)}</svg>`;
}

// โหลแก้ว ครึ่งล่างมีขนมกองอยู่ (ทึบ บังตัวน้องตอนล้วง) ครึ่งบนเป็นแก้วใส
const PILE = [
  [44, 168, -20], [84, 160, 14], [122, 170, -6], [160, 162, 24], [62, 196, 10], [104, 192, -18], [146, 196, 6],
  [40, 132, 30], [78, 128, -12], [118, 136, 18], [156, 130, -26], [98, 104, 4],
];
export const jarSVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 230" aria-hidden="true">
  <defs>
    <clipPath id="dp-jar-in"><path d="M30 64 Q22 70 22 92 L22 196 Q22 222 50 222 L150 222 Q178 222 178 196 L178 92 Q178 70 170 64Z"/></clipPath>
    <linearGradient id="dp-glass" x1="0" x2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".38"/><stop offset=".25" stop-color="#FFFFFF" stop-opacity=".08"/><stop offset=".8" stop-color="#FFFFFF" stop-opacity=".05"/><stop offset="1" stop-color="#FFFFFF" stop-opacity=".3"/></linearGradient>
  </defs>
  <g clip-path="url(#dp-jar-in)">
    <rect x="0" y="0" width="200" height="230" fill="#CFE9F2" opacity=".18"/>
    <path d="M22 118 Q60 96 100 104 Q140 94 178 114 L178 230 L22 230Z" fill="#E8A53A"/>
    ${PILE.map(([x, y, r]) => `<g transform="translate(${x - 26} ${y - 28}) scale(.44)">${triSnack('', { tilt: r })}</g>`).join('')}
  </g>
  <path d="M30 64 Q22 70 22 92 L22 196 Q22 222 50 222 L150 222 Q178 222 178 196 L178 92 Q178 70 170 64" fill="url(#dp-glass)" stroke="#5A3A22" stroke-width="5" stroke-linejoin="round"/>
  <path d="M36 92 Q34 140 38 190" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" opacity=".55" fill="none"/>
  <rect x="24" y="44" width="152" height="24" rx="10" fill="#C8102E" stroke="#5A3A22" stroke-width="5"/>
  <rect x="24" y="52" width="152" height="5" fill="#E6B54A"/>
  <ellipse cx="100" cy="46" rx="74" ry="9" fill="#3E1F12" stroke="#5A3A22" stroke-width="4"/>
</svg>`;
