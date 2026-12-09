// เวลาปัจจุบันของเว็บ ตอนทดสอบในเครื่องลองเวลาอื่นได้ด้วย ?now=2026-12-31T23:59:50+07:00 (นาฬิกาเดินต่อจากเวลานั้น)
// ใช้ตรวจเคาท์ดาวน์ / ดวงแรกของปี / ธีมตามวันที่ ก่อนถึงวันจริง
// ใช้ได้เฉพาะตอนทดสอบในเครื่อง (localhost) บนเว็บจริงไม่สนใจ ?now= กันเปิดดวงแรกของปีก่อนเวลา
const LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])$|\.(localhost|test)$/.test(location.hostname);
const q = LOCAL ? new URLSearchParams(location.search).get('now') : null;
const sim = q ? Date.parse(/[zZ]|[+-]\d\d:?\d\d$/.test(q) ? q : `${q}+07:00`) : NaN;
const offset = Number.isFinite(sim) ? sim - Date.now() : 0;

export const nowMs = () => Date.now() + offset;
export const now = () => new Date(nowMs());

// เที่ยงคืนเข้าปี 2570 ตามเวลาไทย (1 ม.ค. 2027 00:00 +07:00)
export const NEW_YEAR = Date.parse('2027-01-01T00:00:00+07:00');
