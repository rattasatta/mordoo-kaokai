// ธีมเทศกาลของสำนักก้าวก่าย
// เว็บเลือกธีมเองตามวันที่ (เวลาไทย) ไม่ต้อง deploy ใหม่ในวันเปลี่ยนเทศกาล
// ดูธีมไหนก่อนก็ได้ด้วย ?theme=newyear (ใช้ตรวจงานก่อนถึงวันจริง)
//
// เพิ่มธีมใหม่: ใส่ object ใน THEMES แล้วใส่ช่วงวันใน SCHEDULE (js/schedule.js) และรูปพรีวิวลิงก์ใน functions/_middleware.js
//   vars    : ค่าสีที่จะทับตัวแปรใน css/style.css (ไม่ใส่ = ใช้สีเดิมของคริสต์มาส)
//   effect  : ฉากหลัง snow | fireworks
//   hat     : หมวกของน้องก้าวก่ายใน kaokaiLook (santa | party)
//   suit    : สีชุดของน้องก้าวก่ายใน kaokaiLook [สีสว่าง, สีเข้ม]
//   mascot  : รูปน้องก้าวก่ายถือกระบอกเซียมซี ใช้ในหน้าเซียมซีและรูปแชร์
//   homeMascot : รูปน้องก้าวก่ายถือลูกแก้วพยากรณ์ บนหน้าแรก (สร้างด้วย tools/make-home-mascot.py)
//   hide    : id ของเกมที่ซ่อนจากโต๊ะหมอดูในช่วงนี้ (ยังเปิดจากลิงก์ตรงได้)
//   siamsiPair / wishHint / wishBless : ชื่อเซียมซี และข้อความต้นไม้ขอพรตามเทศกาล
//   tribute : ชื่อชุดของแทนใน tribute-data (swaps) ไม่ใส่ = ของชุดปกติ
import { tr } from './i18n.js';
import { now } from './clock.js';
import { themeIdFor as idFor } from './schedule.js';

export const THEMES = {
  christmas: {
    id: 'christmas',
    vars: {},
    themeColor: '#0F2B23',
    share: { bg: '#0F2B23', bgDeep: '#091C17' },
    effect: 'snow',
    hat: 'santa',
    suit: ['#e5474f', '#aa202c'],
    mascot: 'character/kaokai-santa.svg',
    homeMascot: 'character/kaokai-santa-orb.svg',
    homeMascotAlt: () => tr('น้องก้าวก่ายแต่งชุดซานต้า ถือลูกแก้วพยากรณ์', 'Kaokai the cat in a Santa suit, holding a crystal ball'),
    mascotAlt: () => tr('น้องก้าวก่ายแต่งชุดซานต้า ถือกระบอกเซียมซี', 'Kaokai the cat in a Santa suit, holding a fortune-stick cup'),
    festival: () => tr('คริสต์มาส', 'Christmas'),
    tagline: () => tr('เสี่ยงทายรับคริสต์มาส', 'Christmas fortunes'),
    lede: () => tr('<span>คริสต์มาสนี้ ขอน้องก้าวก่ายก้าวก่ายดวงคุณหน่อย</span> <span>เลือกของบนโต๊ะหมอดู แล้วตั้งจิตถึงปี 2570</span>', '<span>This Christmas, let Kaokai meddle with your fortune.</span> <span>Pick something from the fortune table and think of 2027.</span>'),
    invite: () => tr('มาให้น้องก้าวก่ายก้าวก่ายดวงรับคริสต์มาสกัน มีเซียมซี ไพ่ยิปซี ล้วงขนม และอีกเพียบ', 'Let Kaokai the cat meddle with your Christmas fortune: fortune sticks, tarot, a lucky dip and more.'),
    siamsiPair: ['เซียมซีซานต้า', 'Santa Fortune Sticks'],
    wishHint: () => tr('เขียนคำอธิษฐานสำหรับปีใหม่ เลือกสีลูกบอล แล้วแขวนบนต้นคริสต์มาส', 'Write a wish for the new year, pick an ornament colour, and hang it on the Christmas tree.'),
    wishBless: () => tr('ก้าวก่ายแขวนให้แล้ว ซานต้าผ่านมาเห็นแน่นอน', 'Kaokai hung it up for you. Santa will definitely see it.'),
    hide: ['months', 'first'],
  },
  newyear: {
    id: 'newyear',
    vars: { '--pine': '#16204A', '--pine-deep': '#0A0F28', '--pine-soft': '#25306A' },
    themeColor: '#16204A',
    share: { bg: '#16204A', bgDeep: '#0A0F28' },
    effect: 'fireworks',
    hat: 'party',
    suit: ['#4a6fd0', '#1d2c70'],
    mascot: 'character/kaokai-newyear.svg',
    homeMascot: 'character/kaokai-newyear-orb.svg',
    homeMascotAlt: () => tr('น้องก้าวก่ายใส่หมวกปาร์ตี้ปีใหม่ ถือลูกแก้วพยากรณ์', 'Kaokai the cat in a New Year party hat, holding a crystal ball'),
    mascotAlt: () => tr('น้องก้าวก่ายใส่หมวกปาร์ตี้ปีใหม่ ถือกระบอกเซียมซี', 'Kaokai the cat in a New Year party hat, holding a fortune-stick cup'),
    festival: () => tr('ปีใหม่', 'New Year'),
    tagline: () => tr('เสี่ยงทายรับปีใหม่ 2570', 'New Year fortunes for 2027'),
    lede: () => tr('<span>ปีใหม่นี้ ขอน้องก้าวก่ายก้าวก่ายดวงคุณหน่อย</span> <span>เลือกของบนโต๊ะหมอดู แล้วตั้งจิตรับปี 2570</span>', '<span>This New Year, let Kaokai meddle with your fortune.</span> <span>Pick something from the fortune table and welcome 2027.</span>'),
    invite: () => tr('มาให้น้องก้าวก่ายก้าวก่ายดวงรับปีใหม่ 2570 กัน มีเซียมซี ไพ่ยิปซี ล้วงขนม และอีกเพียบ', 'Let Kaokai the cat meddle with your fortune for 2027: fortune sticks, tarot, a lucky dip and more.'),
    siamsiPair: ['เซียมซีปีใหม่', 'New Year Fortune Sticks'],
    wishHint: () => tr('เขียนคำอธิษฐานสำหรับปีใหม่ เลือกสีลูกบอล แล้วแขวนบนต้นไม้ขอพร', 'Write a wish for the new year, pick an ornament colour, and hang it on the wishing tree.'),
    wishBless: () => tr('ก้าวก่ายแขวนให้แล้ว เที่ยงคืนพลุแตกเมื่อไรคำอธิษฐานลอยขึ้นฟ้าแน่นอน', 'Kaokai hung it up for you. When the midnight fireworks go off, your wish goes up with them.'),
    // ของในก้าวก่ายเสี่ยงทายที่สลับตามธีม (id เดิม -> ของชุดปีใหม่ใน tribute-data)
    tribute: 'newyear',
    hide: ['socks', 'advent'],
  },
};

// ช่วงวันของแต่ละธีมอยู่ใน schedule.js (ใช้ร่วมกับ Cloudflare Function ที่เปลี่ยนรูปพรีวิวลิงก์ตามวัน)
export { SCHEDULE, bangkokMonthDay } from './schedule.js';
export const themeIdFor = (at = now()) => idFor(at);

function pick() {
  const q = new URLSearchParams(location.search).get('theme');
  return THEMES[q] || THEMES[themeIdFor()];
}

export const theme = pick();

// ใส่สีของธีมลงหน้าเว็บ
export function applyTheme() {
  const root = document.documentElement;
  root.dataset.theme = theme.id;
  for (const [k, v] of Object.entries(theme.vars)) root.style.setProperty(k, v);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme.themeColor);
}

// ฉากหลังเคลื่อนไหว (ไม่ทำเลยถ้าผู้ใช้ตั้งค่าลดการเคลื่อนไหว)
export function startEffect(box) {
  if (!box || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (theme.effect === 'fireworks') return fireworks(box);
  for (let i = 0; i < 28; i++) {
    const s = document.createElement('i');
    s.style.left = `${Math.random() * 100}%`;
    s.style.animationDuration = `${9 + Math.random() * 10}s`;
    s.style.animationDelay = `${-Math.random() * 18}s`;
    s.style.setProperty('--size', `${2 + Math.random() * 4}px`);
    s.style.setProperty('--drift', `${-20 + Math.random() * 40}px`);
    box.append(s);
  }
}

// พลุปีใหม่: พลุแตกเป็นจุดๆ ทีละลูก ย้ายที่ทุกรอบ และกระดาษสีโปรยลงมาเบาๆ
function fireworks(box) {
  const COLORS = ['#F2D58C', '#E6B54A', '#F58F98', '#8FD3B4', '#9CC3FF', '#FFFFFF'];
  const place = (b) => {
    b.style.left = `${8 + Math.random() * 84}%`;
    b.style.top = `${6 + Math.random() * 46}%`;
    b.style.setProperty('--c', COLORS[Math.floor(Math.random() * COLORS.length)]);
  };
  for (let n = 0; n < 5; n++) {
    const b = document.createElement('div');
    b.className = 'fx-burst';
    place(b);
    const dur = 3.4 + Math.random() * 1.8, delay = -Math.random() * dur + n * 0.9;
    const count = 14, r = 54 + Math.random() * 36;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const p = document.createElement('i');
      p.style.setProperty('--x', `${(Math.cos(a) * r).toFixed(1)}px`);
      p.style.setProperty('--y', `${(Math.sin(a) * r + 22).toFixed(1)}px`);
      p.style.animationDuration = `${dur}s`;
      p.style.animationDelay = `${delay}s`;
      b.append(p);
    }
    b.firstChild.addEventListener('animationiteration', () => place(b));
    box.append(b);
  }
  for (let i = 0; i < 18; i++) {
    const s = document.createElement('i');
    s.className = 'fx-confetti';
    s.style.left = `${Math.random() * 100}%`;
    s.style.background = COLORS[i % COLORS.length];
    s.style.animationDuration = `${10 + Math.random() * 10}s`;
    s.style.animationDelay = `${-Math.random() * 20}s`;
    s.style.setProperty('--drift', `${-30 + Math.random() * 60}px`);
    s.style.setProperty('--spin', `${Math.random() > 0.5 ? 1 : -1}`);
    box.append(s);
  }
}
