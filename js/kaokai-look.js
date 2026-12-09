// น้องก้าวก่ายแบบเปลี่ยนลุคได้ (ใช้ในฟีเจอร์ก้าวก่ายเสี่ยงทาย)
// วาดจาก character/kaokai-santa.svg แต่ไม่มีกระบอกเซียมซี แล้วสลับชั้นตามของที่น้องเลือก
//
// ส่ง id ของที่น้องได้ในแต่ละหมวด ได้หลายหมวดพร้อมกัน (หมวดไหนไม่ได้ก็ไม่ต้องส่ง)
//   kaokaiLook()                    ท่าปกติ ใส่หมวกซานต้า
//   kaokaiLook({ wear })            ใส่ของชิ้นนั้น (antlers, boppers, crown, scarf, shades, pakhaoma)
//   kaokaiLook({ food })            ตาหยีฟิน อ้าปากงับ มีจานตรงหน้า
//   kaokaiLook({ snack })           ถือขนมสองมือ แก้มแดง
//   kaokaiLook({ toy })             ถือของเล่น (ถ้าได้ขนมด้วย ของเล่นวางพื้นข้างตัว)
//   kaokaiLook({ hold })            ถือของที่ส่งมาเป็น SVG markup (กรอบ 120x120) เช่น ขนมสามเหลี่ยมมีเลข
//   kaokaiLook({ sleep: true })     หลับบนถาด

import { theme } from './theme.js';
import { itemBody } from './tribute-art.js';

const place = (id, x, y, s, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s}) translate(-60 -60)">${itemBody(id)}</g>`;

const EYE_OPEN = (cx) => `
  <g class="eye">
    <circle cx="${cx}" cy="222" r="40" fill="#34352a"/>
    <circle cx="${cx}" cy="222" r="37" fill="url(#kl-iris)"/>
    <circle cx="${cx}" cy="225" r="28" fill="url(#kl-pupil)"/>
    <circle cx="${cx + 10}" cy="211" r="11" fill="#fff"/>
    <circle cx="${cx - 11}" cy="238" r="5.5" fill="#fff" opacity="0.9"/>
    <circle cx="${cx + 17}" cy="231" r="2.5" fill="#fff" opacity="0.7"/>
  </g>`;
// ตาหยีฟิน ^ ^
const EYE_HAPPY = (cx) => `<path d="M${cx - 30} 232 Q${cx} 196 ${cx + 30} 232" fill="none" stroke="#34352a" stroke-width="9" stroke-linecap="round"/>`;
// ตาหลับ
const EYE_SLEEP = (cx) => `<path d="M${cx - 30} 222 Q${cx} 246 ${cx + 30} 222" fill="none" stroke="#34352a" stroke-width="8" stroke-linecap="round"/>`;

const SANTA_HAT = `
  <g transform="rotate(12 205 105)">
    <path d="M150 108 C158 40 228 18 270 48 C292 64 302 90 304 114 L288 112 C284 92 274 80 262 78 L262 108 Z" fill="url(#kl-suit)"/>
    <rect x="128" y="96" width="156" height="30" rx="15" fill="#fffaf2"/>
  </g>`;
const PARTY_HAT = `
  <g transform="rotate(12 205 105)">
      <clipPath id="kl-cone"><path d="M150 112 L214 16 L272 112 Z"/></clipPath>
      <path d="M150 112 L214 16 L272 112 Z" fill="#F2C230"/>
      <g clip-path="url(#kl-cone)" fill="#2E4FB0">
        <path d="M120 20 L320 56 L320 76 L120 40 Z"/><path d="M120 62 L320 98 L320 118 L120 82 Z"/>
      </g>
      <g fill="#fffaf2"><circle cx="196" cy="58" r="4"/><circle cx="232" cy="88" r="4"/><circle cx="214" cy="40" r="3.5"/><circle cx="182" cy="96" r="3.5"/></g>
      <rect x="132" y="98" width="158" height="28" rx="14" fill="#C8102E"/>
      <g fill="#F2D58C"><circle cx="160" cy="112" r="4.5"/><circle cx="190" cy="112" r="4.5"/><circle cx="220" cy="112" r="4.5"/><circle cx="250" cy="112" r="4.5"/></g>
    </g>`;
const PARTY_POM = `<g transform="rotate(12 205 105)"><g class="pom">
      <path d="M214 18 L198 6 M214 18 L230 6 M214 18 L214 -2 M214 18 L202 0 M214 18 L226 0" stroke="#F2D58C" stroke-width="5" stroke-linecap="round"/>
      <circle cx="214" cy="16" r="11" fill="#F58F98"/></g></g>`;
const SANTA_POM = `<g transform="rotate(12 205 105)"><circle class="pom" cx="304" cy="120" r="16" fill="#fffaf2"/></g>`;

const COLLAR = `
  <g fill="#fffaf2">
    <circle cx="124" cy="326" r="16"/><circle cx="144" cy="332" r="16"/><circle cx="164" cy="336" r="16"/>
    <circle cx="184" cy="338" r="16"/><circle cx="204" cy="339" r="16"/><circle cx="224" cy="338" r="16"/>
    <circle cx="244" cy="336" r="16"/><circle cx="262" cy="332" r="16"/><circle cx="280" cy="326" r="16"/>
  </g>`;

const L = 'stroke="#5A3A22" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';

// ของที่สวมบนตัว แบ่งเป็นชั้น: back = หลังหู (เช่น เขากวาง), front = หน้าหู (หมวก มงกุฎ ผ้า), neck = แทนปลอกคอ
const WEAR = {
  antlers: {
    hat: false,
    back: `
      <path d="M96 150 Q200 52 304 150" stroke="#5A3A22" stroke-width="20" fill="none" stroke-linecap="round"/>
      <path d="M96 150 Q200 52 304 150" stroke="#C8102E" stroke-width="12" fill="none" stroke-linecap="round"/>
      ${['M148 96 L128 28 M134 50 L100 34 M140 72 L172 48 M128 28 L114 4 M128 28 L148 8',
        'M252 96 L272 28 M266 50 L300 34 M260 72 L228 48 M272 28 L286 4 M272 28 L252 8'].map(d => `
        <path d="${d}" stroke="#5A3A22" stroke-width="20" fill="none" stroke-linecap="round"/>
        <path d="${d}" stroke="#B8743C" stroke-width="12" fill="none" stroke-linecap="round"/>`).join('')}`,
    // จมูกแดงแบบกวางเรนเดียร์
    face: `<circle cx="200" cy="265" r="15" fill="#E0202E" ${L}/><circle cx="195" cy="260" r="5" fill="#FF9A9A"/>`,
  },
  // ที่คาดผมดาวเด้งดึ๋ง: คาดบนหัว สปริงกับดาวโผล่ขึ้นไปด้านบน (อยู่หลังหูเหมือนที่คาดผมจริง)
  boppers: {
    hat: false,
    back: `
      <path d="M96 150 Q200 52 304 150" stroke="#5A3A22" stroke-width="20" fill="none" stroke-linecap="round"/>
      <path d="M96 150 Q200 52 304 150" stroke="#2E4FB0" stroke-width="12" fill="none" stroke-linecap="round"/>
      <path d="M150 100 L132 88 L156 76 L132 64 L156 52 L132 40 L144 32" stroke="#5A3A22" stroke-width="6" fill="none" stroke-linejoin="round"/>
      <path d="M250 100 L268 88 L244 76 L268 64 L244 52 L268 40 L256 32" stroke="#5A3A22" stroke-width="6" fill="none" stroke-linejoin="round"/>
      <g transform="translate(0 10)"><path d="M144.0,-10.0 L151.9,9.1 L172.5,10.7 L156.8,24.2 L161.6,44.3 L144.0,33.5 L126.4,44.3 L131.2,24.2 L115.5,10.7 L136.1,9.1Z" fill="#F2C230" ${L}/>
      <path d="M256.0,-10.0 L263.9,9.1 L284.5,10.7 L268.8,24.2 L273.6,44.3 L256.0,33.5 L238.4,44.3 L243.2,24.2 L227.5,10.7 L248.1,9.1Z" fill="#F2C230" ${L}/></g>`,
  },
  crown: {
    hat: false,
    // มงกุฎสวมบนหัว ขอบมงกุฎอยู่หน้าโคนหู
    front: `
      <g transform="translate(200 118) rotate(-6) scale(1.2) translate(-200 -78)">
        <path d="M128 112 L120 36 L162 74 L200 14 L238 74 L280 36 L272 112Z" fill="#F2C230" ${L}/>
        <path d="M128 106 L272 106 L272 128 L128 128Z" fill="#C4902C" ${L}/>
        <circle cx="120" cy="34" r="10" fill="#C8102E" ${L}/><circle cx="200" cy="12" r="11" fill="#3F9A5C" ${L}/><circle cx="280" cy="34" r="10" fill="#C8102E" ${L}/>
        <circle cx="160" cy="117" r="6" fill="#C8102E"/><circle cx="200" cy="117" r="6" fill="#5AA9E6"/><circle cx="240" cy="117" r="6" fill="#3F9A5C"/>
        <path d="M142 92 L158 82 L174 92 L190 82 L206 92 L222 82 L238 92 L254 82" stroke="#FFE59A" stroke-width="4" fill="none"/>
      </g>`,
  },
  pakhaoma: {
    hat: false,
    defs: `<pattern id="kl-plaid" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)">
      <rect width="26" height="26" fill="#D9384A"/><rect width="26" height="9" y="9" fill="#2E6FB0" opacity=".85"/><rect width="9" height="26" x="9" fill="#3F9A5C" opacity=".75"/></pattern>`,
    front: `
      <path d="M66 166 Q200 96 334 166 L330 192 Q200 126 70 192Z" fill="url(#kl-plaid)" ${L}/>
      <path d="M318 168 L352 226 L330 234 L306 178Z" fill="url(#kl-plaid)" ${L}/>
      <path d="M322 164 L366 206 L348 222 L310 174Z" fill="url(#kl-plaid)" ${L}/>
      <ellipse cx="318" cy="172" rx="17" ry="15" fill="url(#kl-plaid)" ${L}/>`,
  },
  shades: {
    hat: true,
    face: `
      <path d="M66 214 L100 212 M334 214 L300 212" stroke="#2E2A33" stroke-width="8" stroke-linecap="round"/>
      <path d="M96 196 L190 196 Q192 262 146 266 Q100 264 96 196Z" fill="#2E2A33" ${L}/>
      <path d="M210 196 L304 196 Q300 264 254 266 Q208 262 210 196Z" fill="#2E2A33" ${L}/>
      <path d="M188 204 Q200 192 212 204" stroke="#2E2A33" stroke-width="8" fill="none"/>
      <path d="M112 206 L134 206 L112 238Z M226 206 L248 206 L226 238Z" fill="#8C8696"/>`,
  },
  scarf: {
    hat: true,
    neck: `
      <path d="M100 318 Q200 362 300 318 L300 352 Q200 396 100 352Z" fill="#3F9A5C" ${L}/>
      <g stroke="#C8102E" stroke-width="8"><path d="M134 334 L134 366 M168 344 L168 378 M232 344 L232 378 M266 334 L266 366"/></g>
      <path d="M100 318 Q200 362 300 318 L300 352 Q200 396 100 352Z" fill="none" ${L}/>
      <path d="M234 358 L226 448 L264 448 L270 352Z" fill="#3F9A5C" ${L}/>
      <path d="M229 410 L267 410" stroke="#C8102E" stroke-width="8"/>
      <path d="M226 448 l0 14 M238 448 l0 14 M250 448 l0 14 M262 448 l0 14" stroke="#2C7344" stroke-width="5" stroke-linecap="round"/>`,
  },
};

const SPARKLES = `
  <g fill="#F2D58C">
    <path d="M44 120 l5 14 l14 5 l-14 5 l-5 14 l-5 -14 l-14 -5 l14 -5z"/>
    <path d="M356 250 l4 11 l11 4 l-11 4 l-4 11 l-4 -11 l-11 -4 l11 -4z"/>
    <path d="M60 330 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3z"/>
  </g>`;
const HEARTS = `
  <g fill="#F58F98" stroke="#C8102E" stroke-width="2.5">
    <path d="M340 140 c-8 -12 -26 -4 -18 10 l18 18 l18 -18 c8 -14 -10 -22 -18 -10z"/>
    <path d="M58 300 c-6 -9 -19 -3 -13 7 l13 13 l13 -13 c6 -10 -7 -16 -13 -7z"/>
  </g>`;
const ZZZ = `
  <g fill="none" stroke="#F2D58C" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
    <path d="M300 70 h26 l-26 28 h26"/><path d="M340 26 h18 l-18 20 h18"/>
  </g>`;
const NOM = `<g fill="#E9BF78" stroke="#5A3A22" stroke-width="2"><circle cx="150" cy="330" r="4"/><circle cx="252" cy="326" r="3.5"/><circle cx="236" cy="312" r="3"/></g>`;

export function kaokaiLook({ food = '', snack = '', toy = '', wear: wearId = '', hold = '', sleep = false, label = '' } = {}) {
  const wear = WEAR[wearId] || {};
  const hat = sleep || !wearId || wear.hat;
  const party = theme.hat === 'party';
  const eyes = sleep ? EYE_SLEEP : food ? EYE_HAPPY : EYE_OPEN;
  // ได้ทั้งขนมและของเล่น: ถือขนม ของเล่นวางพื้นข้างตัว
  const groundToy = snack && toy ? toy : '';
  const heldToy = !snack && toy;
  const holding = !!(snack || toy || hold);

  // อุ้งมือ: ถือของจะยกขึ้นมาจับสองข้าง
  const paws = holding
    ? `<g fill="#ecc28c" stroke="#b88452" stroke-width="2"><ellipse cx="150" cy="${heldToy ? 444 : 430}" rx="25" ry="19"/><ellipse cx="250" cy="430" rx="25" ry="19"/></g>`
    : `<g fill="#ecc28c"><ellipse cx="174" cy="452" rx="25" ry="18"/><ellipse cx="226" cy="452" rx="25" ry="18"/></g>
       <g stroke="#b88452" stroke-width="2.5" stroke-linecap="round">
         <line x1="167" y1="458" x2="167" y2="466"/><line x1="178" y1="458" x2="178" y2="466"/>
         <line x1="222" y1="458" x2="222" y2="466"/><line x1="233" y1="458" x2="233" y2="466"/>
       </g>`;

  const held = hold ? `<g transform="translate(200 414) scale(1.42) translate(-60 -60)">${hold}</g>`
    : snack ? place(snack, 200, 396, 1.6) : heldToy ? place(toy, 206, 398, 1.65, -8) : '';
  let plate = '';
  if (food) plate = `<ellipse cx="200" cy="488" rx="150" ry="22" fill="#FFFAF2" ${L}/><ellipse cx="200" cy="486" rx="118" ry="13" fill="#EFE3CF"/>${place(food, 200, 436, 1.6)}`;
  if (groundToy) plate += place(groundToy, 66, 446, 1.05, -12);
  if (sleep) plate = `<ellipse cx="200" cy="486" rx="150" ry="22" fill="#E6B54A" ${L}/><ellipse cx="200" cy="482" rx="122" ry="13" fill="#F2D58C"/>`;
  const extra = sleep ? ZZZ : (snack ? HEARTS : (toy || wearId) ? SPARKLES : '') + (food ? NOM : '');

  // ปากอ้างับตอนกิน
  const mouth = food
    ? `<path d="M186 282 Q200 304 214 282 Z" fill="#B8434F" stroke="#7a5a48" stroke-width="2.6" stroke-linejoin="round"/>`
    : `<path d="M200 273 L200 279 M200 279 Q193 286 186 280 M200 279 Q207 286 214 280" fill="none" stroke="#7a5a48" stroke-width="2.6" stroke-linecap="round"/>`;
  const cheeks = snack ? 0.85 : 0.5;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -10 400 520" width="400" height="520" role="img" aria-label="${label}">
  <style>
    .tail { transform-origin: 290px 430px; animation: sway 2.6s ease-in-out infinite; }
    .eye { transform-box: fill-box; transform-origin: center; animation: blink 4.5s infinite; }
    .pom { transform-box: fill-box; transform-origin: center; animation: bob 2.2s ease-in-out infinite; }
    .head { transform-origin: 200px 320px; animation: tilt ${sleep ? 7 : 5}s ease-in-out infinite; }
    @keyframes sway { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(-12deg); } }
    @keyframes blink { 0%,92%,100% { transform: scaleY(1); } 95% { transform: scaleY(0.08); } }
    @keyframes bob { 0%,100% { transform: translateY(0); } 50% { transform: translateY(4px); } }
    @keyframes tilt { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(${sleep ? 6 : 3}deg); } }
    @media (prefers-reduced-motion: reduce) { * { animation: none !important; } }
  </style>
  <defs>
    <radialGradient id="kl-iris" cx="50%" cy="38%" r="62%"><stop offset="0" stop-color="#dcf6e8"/><stop offset="0.5" stop-color="#97d6b8"/><stop offset="1" stop-color="#4c9a7d"/></radialGradient>
    <radialGradient id="kl-pupil" cx="42%" cy="36%" r="70%"><stop offset="0" stop-color="#3a3530"/><stop offset="0.7" stop-color="#16120f"/><stop offset="1" stop-color="#0b0908"/></radialGradient>
    <radialGradient id="kl-fur" cx="50%" cy="32%" r="72%"><stop offset="0" stop-color="#f1cc98"/><stop offset="1" stop-color="#d49b5f"/></radialGradient>
    <radialGradient id="kl-suit" cx="40%" cy="30%" r="80%"><stop offset="0" stop-color="${theme.suit[0]}"/><stop offset="1" stop-color="${theme.suit[1]}"/></radialGradient>
    <clipPath id="kl-body"><ellipse cx="200" cy="398" rx="106" ry="76"/></clipPath>
    ${wear.defs || ''}
  </defs>
  ${extra}
  <g class="tail">
    <path d="M290 432 C352 430 366 372 342 338" fill="none" stroke="#d39a5e" stroke-width="30" stroke-linecap="round"/>
    <path d="M354 370 C354 355 349 345 342 338" fill="none" stroke="#5a4636" stroke-width="30" stroke-linecap="round"/>
  </g>
  <ellipse cx="200" cy="398" rx="106" ry="76" fill="url(#kl-suit)"/>
  <g clip-path="url(#kl-body)">
    <rect x="188" y="320" width="24" height="160" fill="#fffaf2"/>
    <rect x="80" y="396" width="240" height="20" fill="#2b2222"/>
    <rect x="80" y="452" width="240" height="30" fill="#fffaf2"/>
  </g>
  ${hold ? wear.neck || COLLAR : ''}
  ${held}
  ${paws}
  ${hold ? '' : wear.neck || COLLAR}
  <g class="head">
    <ellipse cx="200" cy="205" rx="140" ry="122" fill="#d8a064"/>
    <ellipse cx="106" cy="280" rx="38" ry="30" fill="#d8a064"/>
    <ellipse cx="294" cy="280" rx="38" ry="30" fill="#d8a064"/>
    <ellipse cx="200" cy="214" rx="128" ry="110" fill="url(#kl-fur)"/>
    <g fill="none" stroke="#b07a44" stroke-width="5" stroke-linecap="round" opacity="0.55">
      <path d="M200 126 L200 146"/><path d="M184 130 Q186 140 189 150"/><path d="M216 130 Q214 140 211 150"/>
      <path d="M70 226 Q84 229 98 229"/><path d="M72 243 Q86 245 98 244"/>
      <path d="M330 226 Q316 229 302 229"/><path d="M328 243 Q314 245 302 244"/>
    </g>
    <ellipse cx="200" cy="278" rx="44" ry="30" fill="#fbf3e6"/>
    <ellipse cx="200" cy="303" rx="32" ry="13" fill="#fbf3e6"/>
    ${eyes(146)}${eyes(254)}
    <ellipse cx="104" cy="276" rx="22" ry="12" fill="#f58f98" opacity="${cheeks}"/>
    <ellipse cx="296" cy="276" rx="22" ry="12" fill="#f58f98" opacity="${cheeks}"/>
    <path d="M191 262 Q200 258 209 262 Q205 271 200 273 Q195 271 191 262 Z" fill="#f09aa4"/>
    ${mouth}
    <g stroke="#fffaf0" stroke-width="2" stroke-linecap="round" opacity="0.9">
      <line x1="160" y1="278" x2="66" y2="264"/><line x1="160" y1="284" x2="62" y2="284"/><line x1="160" y1="290" x2="68" y2="304"/>
      <line x1="240" y1="278" x2="334" y2="264"/><line x1="240" y1="284" x2="338" y2="284"/><line x1="240" y1="290" x2="332" y2="304"/>
    </g>
    ${wear.face || ''}
    ${wear.back || ''}
    <path d="M92 152 Q84 86 110 70 Q142 82 166 108 Z" fill="#dda669"/>
    <path d="M106 138 Q102 98 114 88 Q134 98 150 114 Z" fill="#f4bcb4"/>
    <path d="M308 152 Q316 86 290 70 Q258 82 234 108 Z" fill="#dda669"/>
    <path d="M294 138 Q298 98 286 88 Q266 98 250 114 Z" fill="#f4bcb4"/>
    ${hat ? (party ? PARTY_HAT : SANTA_HAT) : ''}
    ${hat ? (party ? PARTY_POM : SANTA_POM) : ''}
    ${wear.front || ''}
  </g>
  ${plate}
</svg>`;
}
