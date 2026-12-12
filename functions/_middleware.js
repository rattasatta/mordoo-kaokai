// Cloudflare Pages Function: เปลี่ยนรูปพรีวิวลิงก์ (og:image) กับหัวข้อตามธีมของวันนั้น (เวลาไทย)
// LINE / Facebook / X อ่านแค่ HTML ไม่รัน JavaScript เลยต้องเปลี่ยนที่ฝั่งเซิร์ฟเวอร์
// ทดสอบธีมอื่นได้ด้วย ?theme=newyear (เหมือนหน้าเว็บ) ทำงานเฉพาะหน้า HTML ตามที่ตั้งใน _routes.json
import { themeIdFor } from '../js/schedule.js';
import { SITE, PAGES, pageTitle } from '../js/seo.js';

const META = {
  christmas: {
    title: 'สำนักก้าวก่าย — เสี่ยงทายรับคริสต์มาส',
    description: 'ดูดวงออนไลน์ฟรีกับน้องก้าวก่าย เขย่าเซียมซี เปิดไพ่ยิปซีธีมแมว ดูสีมงคล แขวนคำอธิษฐาน รับคริสต์มาสและปีใหม่ 2570 กับน้องก้าวก่าย',
    image: `${SITE}/og-image.png?v=2571`,
  },
  newyear: {
    title: 'สำนักก้าวก่าย — เคาท์ดาวน์เปิดดวงแรกของปี 2570',
    description: 'ดูดวงออนไลน์ฟรีกับน้องก้าวก่าย นับถอยหลังเข้าปี 2570 เปิดดวงแรกของปีตอนเที่ยงคืน เขย่าเซียมซี ดูดวง 12 เดือน กับน้องก้าวก่าย',
    image: `${SITE}/og-newyear.png?v=1`,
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
    const base = META[q] || META[themeIdFor()] || META.newyear;
    // หน้าเกม: หัวข้อ/คำอธิบายสำหรับเครื่องมือค้นหาจาก js/seo.js (บางหน้ามีพรีวิวแชร์ของตัวเองใน og)
    const id = path.slice(1);
    const page = Object.hasOwn(PAGES, id) ? PAGES[id] : null;
    const known = path === '/' || page;
    const m = page ? { title: pageTitle(id), description: page.description } : base;
    const og = { image: base.image, ...m, ...(page?.og || {}) };
    // ที่อยู่หลักของหน้า (ไม่มี ?theme= ?lang=) ที่อยู่ที่ไม่มีเกมนี้ชี้กลับหน้าแรก
    const canonical = `${SITE}${known && path !== '/' ? path : '/'}`;
    return new HTMLRewriter()
      .on('title', { element(el) { el.setInnerContent(m.title); } })
      .on('meta[name="description"]', setContent(m.description))
      .on('meta[property="og:title"]', setContent(og.title))
      .on('meta[property="og:description"]', setContent(og.description))
      .on('meta[property="og:image"]', setContent(og.image))
      .on('meta[property="og:url"]', setContent(canonical))
      .on('link[rel="canonical"]', { element(el) { el.setAttribute('href', canonical); } })
      .on('meta[name="app-version"]', setContent(env?.CF_PAGES_COMMIT_SHA || ''))
      .transform(res);
  } catch {
    return res; // มีปัญหาอะไรก็ส่งหน้าเดิม เว็บต้องไม่ล่มเพราะรูปพรีวิว
  }
}
