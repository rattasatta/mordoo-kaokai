// Cloudflare Pages Function: เปลี่ยนรูปพรีวิวลิงก์ (og:image) กับหัวข้อตามธีมของวันนั้น (เวลาไทย)
// LINE / Facebook / X อ่านแค่ HTML ไม่รัน JavaScript เลยต้องเปลี่ยนที่ฝั่งเซิร์ฟเวอร์
// ทดสอบธีมอื่นได้ด้วย ?theme=newyear (เหมือนหน้าเว็บ) ทำงานเฉพาะหน้า HTML ตามที่ตั้งใน _routes.json
import { themeIdFor } from '../js/schedule.js';

const SITE = 'https://duang.kaokai.cc';
const META = {
  christmas: {
    title: 'สำนักก้าวก่าย — เสี่ยงทายรับคริสต์มาส',
    description: 'เขย่าเซียมซี เปิดไพ่ยิปซีธีมแมว ดูสีมงคล แขวนคำอธิษฐาน รับคริสต์มาสและปีใหม่ 2570 กับน้องก้าวก่าย',
    image: `${SITE}/og-image.png?v=2571`,
  },
  newyear: {
    title: 'สำนักก้าวก่าย — เคาท์ดาวน์เปิดดวงแรกของปี 2570',
    description: 'นับถอยหลังเข้าปี 2570 เปิดดวงแรกของปีตอนเที่ยงคืน เขย่าเซียมซี ดูดวง 12 เดือน กับน้องก้าวก่าย',
    image: `${SITE}/og-newyear.png?v=1`,
  },
};

// บางหน้ามีพรีวิวของตัวเอง ไม่ขึ้นกับธีม (แชร์ลิงก์หน้านั้นแล้วขึ้นรูปของหน้านั้น)
const PAGES = {
  '/pet': {
    title: 'มาลูบพุงน้องก้าวก่ายกัน — สำนักก้าวก่าย',
    description: 'น้องก้าวก่ายนอนหงายรออยู่ ลูบพุงนาน ๆ จนน้องฟิน แล้วน้องจะฝันเห็นเลขนำโชคให้',
    image: `${SITE}/og-pet.jpg?v=2`,
  },
};

const setContent = (value) => ({ element(el) { el.setAttribute('content', value); } });

export async function onRequest({ request, next, env }) {
  const res = await next();
  try {
    if (!(res.headers.get('content-type') || '').includes('text/html')) return res;
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, '') || '/';
    const q = url.searchParams.get('theme');
    const m = PAGES[path] || META[q] || META[themeIdFor()] || META.newyear;
    return new HTMLRewriter()
      .on('title', { element(el) { el.setInnerContent(m.title); } })
      .on('meta[name="description"]', setContent(m.description))
      .on('meta[property="og:title"]', setContent(m.title))
      .on('meta[property="og:description"]', setContent(m.description))
      .on('meta[property="og:image"]', setContent(m.image))
      .on('meta[property="og:url"]', setContent(`${SITE}${path === '/' ? '/' : path}`))
      .on('meta[name="app-version"]', setContent(env?.CF_PAGES_COMMIT_SHA || ''))
      .transform(res);
  } catch {
    return res; // มีปัญหาอะไรก็ส่งหน้าเดิม เว็บต้องไม่ล่มเพราะรูปพรีวิว
  }
}
