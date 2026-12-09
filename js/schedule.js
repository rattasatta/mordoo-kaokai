// ช่วงวันของแต่ละธีม (เดือน-วัน ตามเวลาไทย รวมวันสุดท้าย) ช่วงข้ามปีใส่ได้ เช่น 12-27 ถึง 01-15
// ไฟล์นี้ไม่แตะ window/document ใช้ร่วมกันได้ทั้งหน้าเว็บ (theme.js) และ Cloudflare Function (functions/_middleware.js)
// นอกทุกช่วงใช้ FALLBACK (ตอนนี้ยังไม่มีธีมปกติ ใช้ธีมปีใหม่ไปก่อน)
export const SCHEDULE = [
  { theme: 'christmas', from: '11-25', to: '12-26' },
  { theme: 'newyear', from: '12-27', to: '01-15' },
];
export const FALLBACK = 'newyear';

// วันที่ตามเวลาไทยเป็น "MM-DD"
export function bangkokMonthDay(at = new Date()) {
  const d = new Date(at.getTime() + 7 * 3600 * 1000);
  return `${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(d.getUTCDate()).padStart(2, '0')}`;
}

export function themeIdFor(at = new Date()) {
  const md = bangkokMonthDay(at);
  const hit = SCHEDULE.find(({ from, to }) => (from <= to ? md >= from && md <= to : md >= from || md <= to));
  return hit ? hit.theme : FALLBACK;
}
