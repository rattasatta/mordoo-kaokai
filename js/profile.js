// โปรไฟล์ดวงส่วนตัว (ไม่บังคับสักช่อง): ชื่อเล่น, วันเกิด, สถานะหัวใจ
// เก็บไว้ในเครื่องนี้เท่านั้น ไม่ส่งไปไหน
import { store, todayKey, dayColor } from './util.js';
import { tr } from './i18n.js';

export const STATUSES = ['single', 'talking', 'taken'];

export function getProfile() {
  const p = store.get('profile', null);
  return p && (p.name || p.birth || p.status) ? p : null;
}

export function setProfile({ name = '', birth = '', status = '', wedNight = false }) {
  const p = {
    name: String(name).trim().slice(0, 12),
    birth: birth || '',
    status: STATUSES.includes(status) ? status : '',
    wedNight: !!(birth && wedNight && weekdayOf(birth) === 3),
  };
  if (!p.name && !p.birth && !p.status) clearProfile();
  else store.set('profile', p);
}

export function clearProfile() {
  try { localStorage.removeItem('kaokai.profile'); } catch { /* ignore */ }
}

export const profileName = () => getProfile()?.name || '';

// ---------- ข้อมูลที่ได้จากวันเกิด ----------
const parse = (birth) => {
  const [y, m, d] = String(birth || '').split('-').map(Number);
  return y && m && d ? { y, m, d } : null;
};

export function weekdayOf(birth) {
  const b = parse(birth);
  return b ? new Date(b.y, b.m - 1, b.d).getDay() : null;
}

// ราศีแบบไทย (ดวงอาทิตย์ย้ายราศีราวกลางเดือน) เรียงจากมังกร
const ZODIAC = [
  // [เดือนที่เริ่ม, วันที่เริ่ม, ไทย, อังกฤษ]
  [1, 14, 'มังกร', 'Capricorn'], [2, 13, 'กุมภ์', 'Aquarius'], [3, 14, 'มีน', 'Pisces'],
  [4, 13, 'เมษ', 'Aries'], [5, 15, 'พฤษภ', 'Taurus'], [6, 15, 'เมถุน', 'Gemini'],
  [7, 17, 'กรกฎ', 'Cancer'], [8, 17, 'สิงห์', 'Leo'], [9, 17, 'กันย์', 'Virgo'],
  [10, 17, 'ตุลย์', 'Libra'], [11, 16, 'พิจิก', 'Scorpio'], [12, 16, 'ธนู', 'Sagittarius'],
];
export function zodiacOf(birth) {
  const b = parse(birth);
  if (!b) return null;
  let z = ZODIAC[11]; // ต้นเดือนมกราคมยังเป็นธนู
  for (const row of ZODIAC) if (b.m > row[0] || (b.m === row[0] && b.d >= row[1])) z = row;
  return tr(`ราศี${z[2]}`, z[3]);
}

// ปีนักษัตร (นับตามปีปฏิทิน)
const ANIMALS_TH = ['ชวด', 'ฉลู', 'ขาล', 'เถาะ', 'มะโรง', 'มะเส็ง', 'มะเมีย', 'มะแม', 'วอก', 'ระกา', 'จอ', 'กุน'];
const ANIMALS_EN = ['Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake', 'Horse', 'Goat', 'Monkey', 'Rooster', 'Dog', 'Pig'];
export function animalOf(birth) {
  const b = parse(birth);
  if (!b) return null;
  const i = (((b.y - 4) % 12) + 12) % 12;
  return tr(`ปี${ANIMALS_TH[i]}`, `Year of the ${ANIMALS_EN[i]}`);
}

// "เกิดวันพุธกลางคืน" / "Born on a Wednesday night"
export function bornDayOf(p) {
  const w = weekdayOf(p?.birth);
  if (w == null) return null;
  const day = dayColor(w).day;
  if (w === 3 && p.wedNight) return tr('เกิดวันพุธกลางคืน', 'Born on a Wednesday night');
  return tr(`เกิดวัน${day}`, `Born on a ${day}`);
}

export const statusLabel = (s) => ({
  single: tr('โสด', 'Single'),
  talking: tr('กำลังคุย', 'Talking to someone'),
  taken: tr('มีคู่แล้ว', 'Taken'),
}[s] || '');

// ความแม่น 0..4: ชื่อ 1, วันเกิด 2, สถานะหัวใจ 1
export function accuracy(p) {
  if (!p) return 0;
  return (p.name ? 1 : 0) + (p.birth ? 2 : 0) + (p.status ? 1 : 0);
}

// ---------- สุ่มแบบมีเมล็ด: คนเดิม วันเดิม ได้ผลเดิม ----------
function hash(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function mulberry32(a) {
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// สุ่มแบบมีเมล็ดจากข้อความใดๆ (ใช้กับดวงที่ไม่เปลี่ยนรายวัน เช่น ดวง 12 เดือน)
export const seededRng = (key) => mulberry32(hash(String(key)));

// คืนฟังก์ชันสุ่ม 0..1 ต้องมีชื่อหรือวันเกิดถึงจะผูกกับคนได้ ไม่มีก็สุ่มปกติ
export function rngFor(feature) {
  const p = getProfile();
  if (!p || (!p.name && !p.birth)) return Math.random;
  return mulberry32(hash(`${p.name.toLowerCase()}|${p.birth}|${todayKey()}|${feature}`));
}

export const isPersonal = () => { const p = getProfile(); return !!(p && (p.name || p.birth)); };

// เลขจากวันเกิด 3 หลัก: หลักหน่วยของวันที่, หลักหน่วยของเดือน, ผลรวมหลักของปี
export function birthNumber(birth) {
  const b = parse(birth);
  if (!b) return null;
  const ysum = String(b.y).split('').reduce((a, c) => a + +c, 0);
  return `${b.d % 10}${b.m % 10}${ysum % 10}`;
}

// ---------- ข้อความ ----------
// หัวรูปแชร์: "เซียมซีซานต้าของมิ้นท์" / "Mint's Santa Fortune Sticks"
export function forName(th, en) {
  const n = profileName();
  if (!n) return tr(th, en);
  return tr(`${th}ของ${n}`, `${n}'s ${en}`);
}

// "ก้าวก่ายบอกมิ้นท์ว่า:" / "Kaokai says to Mint:"
export function kaokaiSays() {
  const n = profileName();
  return n ? tr(`ก้าวก่ายบอก${n}ว่า:`, `Kaokai says to ${n}:`) : tr('ก้าวก่ายบอกว่า:', 'Kaokai says:');
}
