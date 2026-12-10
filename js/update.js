// โหลดโค้ดใหม่ให้คนที่เปิดเว็บค้างไว้
// เว็บนี้เปลี่ยนหน้าโดยไม่โหลดใหม่ คนที่เปิดแท็บค้างไว้ข้ามวันจะยังใช้โค้ดเก่าอยู่ แม้เราจะขึ้นเว็บใหม่ไปแล้ว
// หน้าเว็บรู้เวอร์ชันของตัวเองจาก <meta name="app-version"> (functions/_middleware.js ใส่ให้ตอนส่ง HTML)
// แล้วเช็ก /version เป็นระยะ ถ้าไม่ตรง:
//   - ตอนกดเปลี่ยนหน้า: โหลดหน้าใหม่ทั้งหน้าแทนการเปลี่ยนหน้าในที่ (ผู้ใช้แทบไม่รู้สึก)
//   - ตอนกลับมาที่แท็บ: ขึ้นปุ่มเล็ก ๆ ชวนโหลดใหม่ ไม่โหลดเอง เผื่อกำลังเล่นอะไรค้างอยู่
// รันในเครื่อง (ไม่มี meta) จะไม่เช็กอะไรเลย
import { tr } from './i18n.js';

const mine = document.querySelector('meta[name="app-version"]')?.content || '';
let stale = false, last = 0, toast = null;

async function check() {
  if (!mine || stale || Date.now() - last < 60_000) return stale;
  last = Date.now();
  try {
    const { v } = await (await fetch('/version', { cache: 'no-store' })).json();
    if (v && v !== mine) stale = true;
  } catch { /* ออฟไลน์หรือเซิร์ฟเวอร์มีปัญหา ไว้เช็กรอบหน้า */ }
  return stale;
}

function showToast() {
  if (toast) return;
  toast = document.createElement('button');
  toast.type = 'button';
  toast.className = 'update-toast';
  toast.textContent = tr('สำนักมีของใหม่ แตะเพื่อโหลด', 'Something new at the shrine. Tap to reload');
  toast.addEventListener('click', () => location.reload());
  document.body.append(toast);
}

export const isStale = () => stale;

export function watchUpdates() {
  if (!mine) return;
  check();
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) check().then(s => { if (s) showToast(); });
  });
  setInterval(() => { if (!document.hidden) check().then(s => { if (s) showToast(); }); }, 15 * 60_000);
}
